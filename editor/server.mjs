import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_PROJECT_PATH = path.resolve(__dirname, '..');

const cliPathArg = process.argv[2] && !process.argv[2].startsWith('--')
  ? path.resolve(process.argv[2])
  : DEFAULT_PROJECT_PATH;

const IS_WIN = process.platform === 'win32';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.cjs': 'application/javascript; charset=utf-8',
  '.ts': 'text/plain; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.bin': 'application/octet-stream',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.m4a': 'audio/mp4',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

const SKIP_COPY_NAMES = new Set([
  '.git',
  '.github',
  '.vscode',
  '.idea',
  '.android-build',
  'android',
  'ios',
  'node_modules',
  'editor',
  'dist-android',
  'thumbs.db',
  '.ds_store',
]);

const SKIP_BROWSER_NAMES = new Set([
  '.git',
  'node_modules',
  '.android-build',
  'thumbs.db',
  '.ds_store',
]);

const CODE_EXTS = new Set(['.js', '.mjs', '.cjs', '.ts', '.tsx', '.jsx', '.glsl', '.vert', '.frag', '.wgsl', '.py', '.bat', '.sh', '.ps1']);
const MODEL_EXTS = new Set(['.glb', '.gltf', '.obj', '.fbx']);
const TEXTURE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.ico', '.bmp', '.tga', '.hdr']);
const AUDIO_EXTS = new Set(['.wav', '.mp3', '.ogg', '.m4a', '.flac', '.aac']);
const HTML_EXTS = new Set(['.html', '.htm']);
const STYLE_EXTS = new Set(['.css', '.scss', '.sass', '.less']);
const DATA_EXTS = new Set(['.json', '.xml', '.yaml', '.yml', '.toml', '.csv', '.txt', '.md', '.env', '.gitignore', '.cfg', '.ini', '.mtl', '.map']);

const TEXT_EDITABLE_EXTS = new Set([
  ...CODE_EXTS,
  ...HTML_EXTS,
  ...STYLE_EXTS,
  ...DATA_EXTS,
  '.obj',
  '.svg',
  '.gltf',
  '.license',
]);

function classifyFile(name) {
  const lower = name.toLowerCase();
  const ext = path.extname(lower);
  if (!ext && (lower === 'license' || lower === 'readme' || lower === 'makefile' || lower.startsWith('.git'))) {
    return 'data';
  }
  if (CODE_EXTS.has(ext)) return 'code';
  if (MODEL_EXTS.has(ext)) return 'model';
  if (TEXTURE_EXTS.has(ext)) return 'texture';
  if (AUDIO_EXTS.has(ext)) return 'audio';
  if (HTML_EXTS.has(ext)) return 'html';
  if (STYLE_EXTS.has(ext)) return 'style';
  if (DATA_EXTS.has(ext)) return 'data';
  return 'other';
}

function isEditableTextFile(name) {
  const lower = name.toLowerCase();
  const ext = path.extname(lower);
  if (!ext && (lower === 'license' || lower === 'readme' || lower === 'dockerfile' || lower === '.gitignore')) {
    return true;
  }
  return TEXT_EDITABLE_EXTS.has(ext);
}

function toPosix(p) {
  return p.split(path.sep).join('/');
}

function resolveSafeProjectPath(relInput) {
  const rel = String(relInput || '').replace(/\\/g, '/').replace(/^\/+/, '');
  const root = path.resolve(activeProjectPath);
  const target = path.resolve(root, rel);
  const rootNorm = IS_WIN ? root.toLowerCase() : root;
  const targetNorm = IS_WIN ? target.toLowerCase() : target;
  const sep = path.sep;
  const rootWithSep = rootNorm.endsWith(sep) ? rootNorm : rootNorm + sep;
  if (targetNorm !== rootNorm && !targetNorm.startsWith(rootWithSep)) {
    throw new Error('Access denied: path is outside active project folder');
  }
  return target;
}

function shouldSkipBrowserEntry(name, showHidden) {
  if (showHidden) return false;
  const lower = name.toLowerCase();
  if (SKIP_BROWSER_NAMES.has(lower)) return true;
  return false;
}

function buildProjectTree(showHidden = false, maxDepth = 6) {
  const root = path.resolve(activeProjectPath);
  const counts = { all: 0, code: 0, model: 0, texture: 0, audio: 0, html: 0, style: 0, data: 0, other: 0 };
  const models = [];

  function walkDir(absDir, relDir, depth) {
    const node = {
      name: relDir ? path.basename(absDir) : path.basename(root),
      path: relDir,
      children: [],
      fileCount: 0,
    };
    if (depth > maxDepth) return node;
    let entries;
    try {
      entries = fs.readdirSync(absDir, { withFileTypes: true });
    } catch {
      return node;
    }
    entries.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));

    for (const ent of entries) {
      if (shouldSkipBrowserEntry(ent.name, showHidden)) continue;
      const absChild = path.join(absDir, ent.name);
      const relChild = relDir ? `${relDir}/${ent.name}` : ent.name;
      if (ent.isDirectory()) {
        node.children.push(walkDir(absChild, relChild, depth + 1));
      } else if (ent.isFile()) {
        node.fileCount++;
        const cat = classifyFile(ent.name);
        counts.all++;
        counts[cat] = (counts[cat] || 0) + 1;
        if (cat === 'model') {
          let size = 0;
          try { size = fs.statSync(absChild).size; } catch {}
          models.push({ name: ent.name, path: relChild, ext: path.extname(ent.name).toLowerCase(), size });
        }
      }
    }
    return node;
  }

  const tree = walkDir(root, '', 0);
  return { rootName: path.basename(root), tree, counts, models };
}

function listProjectFiles({ dir = '', category = 'all', q = '', showHidden = false } = {}) {
  const safeDir = resolveSafeProjectPath(dir);
  if (!isDir(safeDir)) {
    throw new Error(`Directory not found: ${dir || '/'}`);
  }
  const query = String(q || '').trim().toLowerCase();
  const recursive = Boolean(query) || (category && category !== 'all');
  const items = [];
  const root = path.resolve(activeProjectPath);

  function pushEntry(absPath, ent) {
    const rel = toPosix(path.relative(root, absPath));
    const isDirectory = ent.isDirectory();
    let size = 0;
    let mtime = '';
    try {
      const st = fs.statSync(absPath);
      size = st.size;
      mtime = st.mtime.toISOString();
    } catch {
      // ignore
    }
    const ext = isDirectory ? '' : path.extname(ent.name).toLowerCase();
    const cat = isDirectory ? 'folder' : classifyFile(ent.name);
    items.push({
      name: ent.name,
      path: rel,
      isDir: isDirectory,
      ext,
      category: cat,
      editable: isDirectory ? false : isEditableTextFile(ent.name),
      size,
      mtime,
    });
  }

  if (!recursive) {
    const entries = fs.readdirSync(safeDir, { withFileTypes: true });
    for (const ent of entries) {
      if (shouldSkipBrowserEntry(ent.name, showHidden)) continue;
      pushEntry(path.join(safeDir, ent.name), ent);
    }
  } else {
    let safety = 0;
    function walk(curDir, depth) {
      if (depth > 8 || safety > 2000) return;
      let entries;
      try {
        entries = fs.readdirSync(curDir, { withFileTypes: true });
      } catch {
        return;
      }
      for (const ent of entries) {
        if (safety > 2000) return;
        if (shouldSkipBrowserEntry(ent.name, showHidden)) continue;
        const abs = path.join(curDir, ent.name);
        if (ent.isDirectory()) {
          if (query && ent.name.toLowerCase().includes(query) && (!category || category === 'all')) {
            pushEntry(abs, ent);
            safety++;
          }
          walk(abs, depth + 1);
        } else if (ent.isFile()) {
          const cat = classifyFile(ent.name);
          const relLower = toPosix(path.relative(root, abs)).toLowerCase();
          if (category && category !== 'all' && cat !== category) continue;
          if (query && !relLower.includes(query)) continue;
          pushEntry(abs, ent);
          safety++;
        }
      }
    }
    walk(safeDir, 0);
  }

  items.sort((a, b) => {
    if (a.isDir !== b.isDir) return a.isDir ? -1 : 1;
    return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
  });

  const relDir = toPosix(path.relative(root, safeDir));
  return { dir: relDir, items, recursive };
}

// Runtime server state
let activeProjectPath = fs.existsSync(cliPathArg) && fs.statSync(cliPathArg).isDirectory()
  ? cliPathArg
  : DEFAULT_PROJECT_PATH;
let activeBuildProcess = null;
let activeBuildCancelled = false;
let isBuilding = false;
let lastArtifactPath = null;
const sseClients = new Set();

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 8 * 1024 * 1024) {
        reject(new Error('Request body too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function broadcastEvent(event, data) {
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(payload);
    } catch {
      sseClients.delete(res);
    }
  }
}

function emitLog(level, message, source = 'build') {
  const entry = {
    time: new Date().toLocaleTimeString(),
    level,
    source,
    message: String(message),
  };
  broadcastEvent('log', entry);
}

function fileExists(p) {
  try {
    return fs.existsSync(p);
  } catch {
    return false;
  }
}

function isDir(p) {
  try {
    return fs.existsSync(p) && fs.statSync(p).isDirectory();
  } catch {
    return false;
  }
}

function safeSlug(input) {
  return String(input || 'game')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, 32) || 'game';
}

function detectJavaHome(overridePath) {
  const candidates = [];
  if (overridePath) candidates.push(overridePath);
  if (process.env.JAVA_HOME) candidates.push(process.env.JAVA_HOME);

  // Common JDK / Unity OpenJDK locations on Windows
  if (IS_WIN) {
    const unityRoots = [
      'D:\\Unity\\Engines',
      'C:\\Program Files\\Unity\\Hub\\Editor',
      'D:\\Program Files\\Unity\\Hub\\Editor',
    ];
    for (const root of unityRoots) {
      if (!isDir(root)) continue;
      for (const ver of fs.readdirSync(root)) {
        candidates.push(path.join(root, ver, 'Editor', 'Data', 'PlaybackEngines', 'AndroidPlayer', 'OpenJDK'));
      }
    }
    const adoptRoots = [
      'C:\\Program Files\\Eclipse Adoptium',
      'C:\\Program Files\\Java',
      'C:\\Program Files\\Android\\Android Studio\\jbr',
    ];
    for (const root of adoptRoots) {
      if (root.endsWith('jbr')) {
        candidates.push(root);
      } else if (isDir(root)) {
        for (const sub of fs.readdirSync(root)) {
          candidates.push(path.join(root, sub));
        }
      }
    }
  }

  for (const c of candidates) {
    const javaExe = path.join(c, 'bin', IS_WIN ? 'java.exe' : 'java');
    if (fileExists(javaExe)) {
      return c;
    }
  }
  return null;
}

function detectAndroidSdk(overridePath) {
  const candidates = [];
  if (overridePath) candidates.push(overridePath);
  if (process.env.ANDROID_HOME) candidates.push(process.env.ANDROID_HOME);
  if (process.env.ANDROID_SDK_ROOT) candidates.push(process.env.ANDROID_SDK_ROOT);

  if (IS_WIN) {
    const localAppData = process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
    candidates.push(path.join(localAppData, 'Android', 'Sdk'));
    candidates.push('C:\\Android\\Sdk');
    candidates.push('D:\\Android\\Sdk');

    const unityRoots = [
      'D:\\Unity\\Engines',
      'C:\\Program Files\\Unity\\Hub\\Editor',
      'D:\\Program Files\\Unity\\Hub\\Editor',
    ];
    for (const root of unityRoots) {
      if (!isDir(root)) continue;
      for (const ver of fs.readdirSync(root)) {
        candidates.push(path.join(root, ver, 'Editor', 'Data', 'PlaybackEngines', 'AndroidPlayer', 'SDK'));
      }
    }
  } else {
    candidates.push(path.join(os.homedir(), 'Android', 'Sdk'));
    candidates.push(path.join(os.homedir(), 'Library', 'Android', 'sdk'));
  }

  for (const c of candidates) {
    if (isDir(path.join(c, 'platforms')) || isDir(path.join(c, 'platform-tools'))) {
      return c;
    }
  }
  return null;
}

function findExecutable(cmd, extraPaths = []) {
  for (const p of extraPaths) {
    if (p && fileExists(p)) return p;
  }
  return new Promise((resolve) => {
    const tool = IS_WIN ? 'where' : 'which';
    execFile(tool, [cmd], { windowsHide: true }, (err, stdout) => {
      if (err || !stdout.trim()) return resolve(null);
      resolve(stdout.trim().split(/\r?\n/)[0].trim());
    });
  });
}

function runQuickVersion(bin, args) {
  return new Promise((resolve) => {
    execFile(bin, args, { windowsHide: true, timeout: 4000, shell: IS_WIN && /\.(cmd|bat)$/i.test(bin) }, (err, stdout, stderr) => {
      const out = (stdout || stderr || '').trim().split(/\r?\n/)[0] || '';
      if (err && !out) return resolve(null);
      resolve(out);
    });
  });
}

async function detectToolchain(projectPath = activeProjectPath) {
  const javaHome = detectJavaHome();
  const androidSdk = detectAndroidSdk();

  const nodePath = process.execPath;
  const npmBin = await findExecutable(IS_WIN ? 'npm.cmd' : 'npm');
  const javaBin = javaHome ? path.join(javaHome, 'bin', IS_WIN ? 'java.exe' : 'java') : await findExecutable('java');
  const adbBin = androidSdk
    ? await findExecutable('adb', [path.join(androidSdk, 'platform-tools', IS_WIN ? 'adb.exe' : 'adb')])
    : await findExecutable('adb');

  const [nodeVer, npmVer, javaVer] = await Promise.all([
    Promise.resolve(process.version),
    npmBin ? runQuickVersion(npmBin, ['-v']) : Promise.resolve(null),
    javaBin ? runQuickVersion(javaBin, ['-version']) : Promise.resolve(null),
  ]);

  const buildDir = path.join(projectPath, '.android-build');
  const hasCapacitor =
    isDir(path.join(buildDir, 'node_modules', '@capacitor', 'android')) ||
    isDir(path.join(projectPath, 'node_modules', '@capacitor', 'android'));

  const sdkPlatforms = androidSdk && isDir(path.join(androidSdk, 'platforms'))
    ? fs.readdirSync(path.join(androidSdk, 'platforms')).sort()
    : [];

  return {
    node: { ok: Boolean(nodePath), version: nodeVer, path: nodePath },
    npm: { ok: Boolean(npmBin), version: npmVer, path: npmBin },
    java: { ok: Boolean(javaBin), version: javaVer, path: javaBin, javaHome },
    androidSdk: {
      ok: Boolean(androidSdk),
      path: androidSdk,
      platforms: sdkPlatforms,
      envSet: Boolean(process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT),
    },
    adb: { ok: Boolean(adbBin), path: adbBin },
    capacitor: { ok: hasCapacitor, buildDir },
  };
}

function findEntryHtml(projectPath) {
  const candidates = ['index.html', 'public/index.html', 'dist/index.html', 'www/index.html'];
  for (const rel of candidates) {
    if (fileExists(path.join(projectPath, rel))) return rel.replace(/\\/g, '/');
  }
  return null;
}

function extractCdnUrls(htmlContent) {
  const urls = new Set();
  const re = /https?:\/\/[^\s"'<>)]+/gi;
  let m;
  while ((m = re.exec(htmlContent)) !== null) {
    const u = m[0];
    if (!u.includes('localhost') && !u.includes('127.0.0.1') && !u.includes('w3.org')) {
      urls.add(u);
    }
  }
  return Array.from(urls);
}

function extractHtmlTitle(htmlContent, fallback) {
  const m = htmlContent.match(/<title[^>]*>([^<]+)<\/title>/i);
  return m ? m[1].trim() : fallback;
}

function scanProjectStats(rootDir, maxDepth = 4) {
  let files = 0;
  let models = 0;
  let audio = 0;
  let scripts = 0;
  let totalBytes = 0;

  function walk(dir, depth) {
    if (depth > maxDepth) return;
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      if (SKIP_COPY_NAMES.has(ent.name.toLowerCase())) continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        walk(full, depth + 1);
      } else if (ent.isFile()) {
        files++;
        const ext = path.extname(ent.name).toLowerCase();
        if (ext === '.glb' || ext === '.gltf' || ext === '.fbx' || ext === '.obj') models++;
        else if (ext === '.wav' || ext === '.mp3' || ext === '.ogg' || ext === '.m4a') audio++;
        else if (ext === '.ts' || ext === '.js' || ext === '.mjs') scripts++;
        try {
          totalBytes += fs.statSync(full).size;
        } catch {
          // ignore
        }
      }
    }
  }

  walk(rootDir, 0);
  return { files, models, audio, scripts, totalBytes };
}

function findExistingArtifacts(projectPath) {
  const candidates = [
    path.join(projectPath, '.android-build', 'android', 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk'),
    path.join(projectPath, '.android-build', 'android', 'app', 'build', 'outputs', 'bundle', 'release', 'app-release.aab'),
    path.join(projectPath, 'android', 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk'),
  ];
  const found = [];
  for (const p of candidates) {
    if (fileExists(p)) {
      const st = fs.statSync(p);
      found.push({ path: p, size: st.size, mtime: st.mtime.toISOString(), name: path.basename(p) });
    }
  }
  return found;
}

function inspectProject(projectPath) {
  const resolved = path.resolve(projectPath);
  if (!isDir(resolved)) {
    throw new Error(`Directory not found: ${resolved}`);
  }

  const entryHtml = findEntryHtml(resolved);
  const folderName = path.basename(resolved);
  let title = folderName;
  let cdnUrls = [];
  let hasImportMap = false;

  if (entryHtml) {
    const html = fs.readFileSync(path.join(resolved, entryHtml), 'utf8');
    title = extractHtmlTitle(html, folderName);
    cdnUrls = extractCdnUrls(html);
    hasImportMap = /<script[^>]*type=["']importmap["']/i.test(html);
  }

  let pkgJson = null;
  const pkgPath = path.join(resolved, 'package.json');
  if (fileExists(pkgPath)) {
    try {
      pkgJson = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    } catch {
      pkgJson = null;
    }
  }

  const stats = scanProjectStats(resolved);
  const artifacts = findExistingArtifacts(resolved);
  if (artifacts.length > 0 && !lastArtifactPath) {
    lastArtifactPath = artifacts[0].path;
  }

  const defaultAppId = `com.local.${safeSlug(title || folderName)}`;

  return {
    path: resolved,
    name: title,
    folderName,
    entryHtml,
    hasPackageJson: Boolean(pkgJson),
    hasBuildScript: Boolean(pkgJson?.scripts?.build),
    version: pkgJson?.version || '1.0.0',
    hasDist: isDir(path.join(resolved, 'dist')),
    hasSrc: isDir(path.join(resolved, 'src')),
    hasAssets: isDir(path.join(resolved, 'assets')),
    hasCapacitorConfig:
      fileExists(path.join(resolved, 'capacitor.config.json')) ||
      fileExists(path.join(resolved, 'capacitor.config.ts')) ||
      fileExists(path.join(resolved, '.android-build', 'capacitor.config.json')),
    hasAndroidDir: isDir(path.join(resolved, 'android')) || isDir(path.join(resolved, '.android-build', 'android')),
    hasImportMap,
    cdnUrls,
    defaultAppId,
    stats,
    artifacts,
  };
}

function injectPreviewBridge(html) {
  const bridge = `<script data-local-editor-bridge="true">
(function () {
  function send(level, args) {
    try {
      const msg = Array.from(args).map(function (a) {
        if (a instanceof Error) return a.stack || a.message;
        if (typeof a === 'object' && a !== null) {
          try { return JSON.stringify(a); } catch (_) { return String(a); }
        }
        return String(a);
      }).join(' ');
      parent.postMessage({ type: 'editor:console', level: level, message: msg }, '*');
    } catch (_) {}
  }
  ['log', 'info', 'warn', 'error'].forEach(function (lvl) {
    const orig = console[lvl];
    console[lvl] = function () {
      send(lvl, arguments);
      return orig.apply(console, arguments);
    };
  });
  window.addEventListener('error', function (e) {
    send('error', [e.message + (e.filename ? ' (' + e.filename + ':' + e.lineno + ')' : '')]);
  });
  window.addEventListener('unhandledrejection', function (e) {
    send('error', ['Unhandled Promise Rejection:', e.reason]);
  });
  window.addEventListener('message', function (e) {
    const d = e.data;
    if (!d || d.type !== 'editor:cmd') return;
    try {
      const g = window.game;
      if (d.action === 'eval') {
        const result = (0, eval)(d.code);
        parent.postMessage({ type: 'editor:evalResult', ok: true, result: result !== undefined ? String(result) : 'undefined' }, '*');
        return;
      }
      if (!g) {
        parent.postMessage({ type: 'editor:evalResult', ok: false, result: 'No window.game handle found' }, '*');
        return;
      }
      if (typeof g[d.action] === 'function') {
        const args = Array.isArray(d.args) ? d.args : [];
        g[d.action].apply(g, args);
      }
    } catch (err) {
      send('error', ['Command failed:', err]);
    }
  });
  setInterval(function () {
    try {
      const g = window.game;
      if (g && g.state) {
        parent.postMessage({ type: 'editor:state', hasGameHandle: true, state: g.state }, '*');
      } else {
        parent.postMessage({ type: 'editor:state', hasGameHandle: false, state: null }, '*');
      }
    } catch (_) {}
  }, 200);
})();
</script>`;

  if (/<head[^>]*>/i.test(html)) {
    return html.replace(/<head[^>]*>/i, (m) => `${m}\n${bridge}`);
  }
  return `${bridge}\n${html}`;
}

function servePreview(req, res, pathname) {
  const relRaw = decodeURIComponent(pathname.replace(/^\/preview\/?/, ''));
  const entry = findEntryHtml(activeProjectPath) || 'index.html';
  let relPath = relRaw || entry;
  if (relPath.endsWith('/')) relPath += 'index.html';

  const fullPath = path.resolve(activeProjectPath, relPath);
  const rootWithSep = activeProjectPath.endsWith(path.sep) ? activeProjectPath : activeProjectPath + path.sep;
  if (fullPath !== activeProjectPath && !fullPath.startsWith(rootWithSep)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (!fileExists(fullPath) || isDir(fullPath)) {
    res.writeHead(404);
    res.end(`Not found: ${relPath}`);
    return;
  }

  const ext = path.extname(fullPath).toLowerCase();
  const mime = MIME_TYPES[ext] || 'application/octet-stream';

  if (ext === '.html' || ext === '.htm') {
    const html = fs.readFileSync(fullPath, 'utf8');
    const injected = injectPreviewBridge(html);
    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': 'no-store',
    });
    res.end(injected);
    return;
  }

  res.writeHead(200, {
    'Content-Type': mime,
    'Cache-Control': 'no-store',
  });
  fs.createReadStream(fullPath).pipe(res);
}

function browseFolderNative() {
  if (!IS_WIN) {
    return Promise.resolve({ path: null, error: 'Native browse dialog is only implemented on Windows.' });
  }
  const script = [
    'Add-Type -AssemblyName System.Windows.Forms',
    '$dlg = New-Object System.Windows.Forms.FolderBrowserDialog',
    "$dlg.Description = 'Select your web game project folder'",
    '$dlg.ShowNewFolderButton = $false',
    `if (Test-Path '${activeProjectPath.replace(/'/g, "''")}') { $dlg.SelectedPath = '${activeProjectPath.replace(/'/g, "''")}' }`,
    'if ($dlg.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) { Write-Output $dlg.SelectedPath }',
  ].join('; ');

  return new Promise((resolve) => {
    execFile(
      'powershell.exe',
      ['-NoProfile', '-STA', '-Command', script],
      { windowsHide: false },
      (err, stdout) => {
        if (err) return resolve({ path: null, error: err.message });
        const selected = stdout.trim();
        resolve({ path: selected || null });
      },
    );
  });
}

function copyProjectToWww(srcRoot, wwwDir) {
  fs.rmSync(wwwDir, { recursive: true, force: true });
  fs.mkdirSync(wwwDir, { recursive: true });

  let copiedCount = 0;
  function copyDir(src, dst) {
    const entries = fs.readdirSync(src, { withFileTypes: true });
    for (const ent of entries) {
      if (SKIP_COPY_NAMES.has(ent.name.toLowerCase())) continue;
      if (ent.name.startsWith('.') && ent.name !== '.well-known') continue;
      const sPath = path.join(src, ent.name);
      const dPath = path.join(dst, ent.name);
      if (ent.isDirectory()) {
        fs.mkdirSync(dPath, { recursive: true });
        copyDir(sPath, dPath);
      } else if (ent.isFile()) {
        fs.copyFileSync(sPath, dPath);
        copiedCount++;
      }
    }
  }

  copyDir(srcRoot, wwwDir);
  return copiedCount;
}

function quoteForShell(arg) {
  const s = String(arg);
  if (!/[\s"&|<>^]/.test(s)) return s;
  return `"${s.replace(/"/g, '\\"')}"`;
}

function runCommandStep(label, cmd, args, cwd, env) {
  return new Promise((resolve, reject) => {
    if (activeBuildCancelled) {
      return reject(new Error('Build cancelled by user'));
    }

    const useShell = IS_WIN && /\.(cmd|bat)$/i.test(cmd);
    const spawnCmd = useShell ? quoteForShell(cmd) : cmd;
    const spawnArgs = useShell ? args.map(quoteForShell) : args;

    emitLog('info', `▶ ${label}: ${cmd} ${args.join(' ')}`);

    const child = spawn(spawnCmd, spawnArgs, {
      cwd,
      env,
      shell: useShell,
      windowsHide: true,
    });
    activeBuildProcess = child;

    let stdoutBuf = '';
    let stderrBuf = '';

    const flushLines = (chunk, isErr) => {
      const text = chunk.toString('utf8');
      if (isErr) stderrBuf += text;
      else stdoutBuf += text;
      const parts = (isErr ? stderrBuf : stdoutBuf).split(/\r?\n/);
      const remainder = parts.pop() || '';
      if (isErr) stderrBuf = remainder;
      else stdoutBuf = remainder;
      for (const line of parts) {
        if (line.trim()) emitLog(isErr ? 'warn' : 'info', line);
      }
    };

    child.stdout?.on('data', (c) => flushLines(c, false));
    child.stderr?.on('data', (c) => flushLines(c, true));

    child.on('error', (err) => {
      activeBuildProcess = null;
      reject(err);
    });

    child.on('close', (code) => {
      if (stdoutBuf.trim()) emitLog('info', stdoutBuf.trim());
      if (stderrBuf.trim()) emitLog('warn', stderrBuf.trim());
      activeBuildProcess = null;
      if (activeBuildCancelled) {
        reject(new Error('Build cancelled by user'));
      } else if (code === 0) {
        resolve();
      } else {
        reject(new Error(`${label} failed with exit code ${code}`));
      }
    });
  });
}

function cancelActiveBuild() {
  if (!isBuilding || !activeBuildProcess) return false;
  activeBuildCancelled = true;
  const pid = activeBuildProcess.pid;
  emitLog('warn', 'Cancelling active build...');
  if (IS_WIN && pid) {
    execFile('taskkill', ['/PID', String(pid), '/T', '/F'], { windowsHide: true }, () => {});
  } else {
    try {
      activeBuildProcess.kill('SIGTERM');
    } catch {
      // ignore
    }
  }
  return true;
}

function writeLocalProperties(androidDir, sdkPath) {
  const escaped = sdkPath.replace(/\\/g, '\\\\').replace(/:/g, '\\:');
  fs.writeFileSync(path.join(androidDir, 'local.properties'), `sdk.dir=${escaped}\n`, 'utf8');
}

async function runAndroidBuild(options) {
  if (isBuilding) {
    throw new Error('A build is already running');
  }
  isBuilding = true;
  activeBuildCancelled = false;
  broadcastEvent('buildStatus', { running: true, phase: 'starting' });

  const projectPath = path.resolve(options.projectPath || activeProjectPath);
  const mode = options.mode || 'debug'; // 'debug' | 'release' | 'sync'
  const appName = (options.appName || path.basename(projectPath)).trim();
  const appId = (options.appId || `com.local.${safeSlug(appName)}`).trim();
  const runNpmBuild = Boolean(options.runNpmBuild);

  const npmBin = await findExecutable(IS_WIN ? 'npm.cmd' : 'npm');
  const npxBin = await findExecutable(IS_WIN ? 'npx.cmd' : 'npx');

  try {
    emitLog('info', `=== Android Build Started (${mode.toUpperCase()}) ===`);
    emitLog('info', `Project: ${projectPath}`);
    emitLog('info', `App: ${appName} (${appId})`);

    const projectInfo = inspectProject(projectPath);
    if (!projectInfo.entryHtml) {
      throw new Error('No index.html found in project folder.');
    }
    if (!npmBin || !npxBin) {
      throw new Error('npm / npx not found in PATH. Install Node.js LTS first.');
    }

    if (projectInfo.cdnUrls.length > 0) {
      emitLog(
        'warn',
        `Detected ${projectInfo.cdnUrls.length} external URL(s) in ${projectInfo.entryHtml} (e.g. ${projectInfo.cdnUrls[0]}). Android build will require internet unless dependencies are bundled locally.`,
      );
    }

    const javaHome = detectJavaHome(options.javaHomePath);
    const androidSdk = detectAndroidSdk(options.androidSdkPath);

    if (mode !== 'sync') {
      if (!javaHome) {
        throw new Error('JDK (JAVA_HOME) not found. Install JDK 17/21 or set JAVA_HOME.');
      }
      if (!androidSdk) {
        throw new Error('Android SDK (ANDROID_HOME) not found. Install Android Studio / SDK or specify SDK path in Build Settings.');
      }
      emitLog('info', `Using JAVA_HOME: ${javaHome}`);
      emitLog('info', `Using ANDROID_HOME: ${androidSdk}`);
    }

    const env = { ...process.env };
    if (javaHome) {
      env.JAVA_HOME = javaHome;
      env.PATH = `${path.join(javaHome, 'bin')}${path.delimiter}${env.PATH || ''}`;
    }
    if (androidSdk) {
      env.ANDROID_HOME = androidSdk;
      env.ANDROID_SDK_ROOT = androidSdk;
      env.PATH = `${path.join(androidSdk, 'platform-tools')}${path.delimiter}${env.PATH || ''}`;
    }

    // Optional pre-build step if project has npm run build
    if (runNpmBuild && projectInfo.hasBuildScript) {
      broadcastEvent('buildStatus', { running: true, phase: 'npm build' });
      await runCommandStep('Web Build', npmBin, ['run', 'build'], projectPath, env);
    }

    // Isolated build directory keeps the source project completely clean
    const buildDir = path.join(projectPath, '.android-build');
    const wwwDir = path.join(buildDir, 'www');
    const androidDir = path.join(buildDir, 'android');
    fs.mkdirSync(buildDir, { recursive: true });

    broadcastEvent('buildStatus', { running: true, phase: 'copying web assets' });
    const copied = copyProjectToWww(projectPath, wwwDir);
    emitLog('info', `Copied ${copied} web file(s) into .android-build/www`);

    // Create minimal package.json inside .android-build if missing
    const buildPkgPath = path.join(buildDir, 'package.json');
    if (!fileExists(buildPkgPath)) {
      const pkg = {
        name: safeSlug(appName) || 'game-android',
        version: projectInfo.version || '1.0.0',
        private: true,
        dependencies: {},
      };
      fs.writeFileSync(buildPkgPath, JSON.stringify(pkg, null, 2), 'utf8');
    }

    // Write Capacitor config
    const capConfig = {
      appId,
      appName,
      webDir: 'www',
      android: {
        allowMixedContent: true,
      },
      server: {
        androidScheme: 'https',
      },
    };
    fs.writeFileSync(path.join(buildDir, 'capacitor.config.json'), JSON.stringify(capConfig, null, 2), 'utf8');

    // Install Capacitor packages if missing
    const capAndroidInstalled = isDir(path.join(buildDir, 'node_modules', '@capacitor', 'android'));
    if (!capAndroidInstalled) {
      broadcastEvent('buildStatus', { running: true, phase: 'installing Capacitor' });
      await runCommandStep(
        'Install Capacitor',
        npmBin,
        ['install', '--no-audit', '--no-fund', '@capacitor/core', '@capacitor/cli', '@capacitor/android'],
        buildDir,
        env,
      );
    } else {
      emitLog('info', 'Capacitor packages already installed in .android-build/node_modules');
    }

    // Add Android platform if missing
    if (!isDir(androidDir)) {
      broadcastEvent('buildStatus', { running: true, phase: 'adding Android platform' });
      await runCommandStep('Add Android Platform', npxBin, ['cap', 'add', 'android'], buildDir, env);
    }

    // Sync web assets into Android project
    broadcastEvent('buildStatus', { running: true, phase: 'syncing Capacitor' });
    await runCommandStep('Capacitor Sync', npxBin, ['cap', 'sync', 'android'], buildDir, env);

    // Ensure local.properties points to the detected SDK
    if (androidSdk) {
      writeLocalProperties(androidDir, androidSdk);
    }

    if (mode === 'sync') {
      emitLog('success', `Android project synced! Open in Android Studio: ${androidDir}`);
      broadcastEvent('buildDone', { ok: true, mode, artifactPath: androidDir, outputDir: androidDir });
      return;
    }

    // Run Gradle build
    const gradlew = path.join(androidDir, IS_WIN ? 'gradlew.bat' : 'gradlew');
    if (!fileExists(gradlew)) {
      throw new Error(`Gradle wrapper not found at ${gradlew}`);
    }
    const gradleTask = mode === 'release' ? 'bundleRelease' : 'assembleDebug';
    broadcastEvent('buildStatus', { running: true, phase: `running Gradle ${gradleTask}` });
    await runCommandStep(`Gradle ${gradleTask}`, gradlew, [gradleTask, '--no-daemon'], androidDir, env);

    const artifactPath = mode === 'release'
      ? path.join(androidDir, 'app', 'build', 'outputs', 'bundle', 'release', 'app-release.aab')
      : path.join(androidDir, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');

    if (fileExists(artifactPath)) {
      const sizeMb = (fs.statSync(artifactPath).size / (1024 * 1024)).toFixed(2);
      lastArtifactPath = artifactPath;
      emitLog('success', `BUILD SUCCEEDED! Output (${sizeMb} MB): ${artifactPath}`);
      broadcastEvent('buildDone', {
        ok: true,
        mode,
        artifactPath,
        outputDir: path.dirname(artifactPath),
        sizeMb,
      });
    } else {
      throw new Error(`Gradle finished but expected artifact was not found: ${artifactPath}`);
    }
  } catch (err) {
    emitLog('error', `Build failed: ${err.message}`);
    broadcastEvent('buildDone', { ok: false, mode, error: err.message });
  } finally {
    isBuilding = false;
    activeBuildProcess = null;
    activeBuildCancelled = false;
    broadcastEvent('buildStatus', { running: false, phase: 'idle' });
  }
}

async function runAdbInstall(apkPath, appId) {
  if (isBuilding) throw new Error('Busy running another task');
  const targetApk = apkPath || lastArtifactPath;
  if (!targetApk || !fileExists(targetApk)) {
    throw new Error('No built APK found. Build Debug APK first.');
  }
  const androidSdk = detectAndroidSdk();
  const adbBin = androidSdk
    ? await findExecutable('adb', [path.join(androidSdk, 'platform-tools', IS_WIN ? 'adb.exe' : 'adb')])
    : await findExecutable('adb');
  if (!adbBin) {
    throw new Error('adb not found. Install Android SDK platform-tools.');
  }
  isBuilding = true;
  broadcastEvent('buildStatus', { running: true, phase: 'installing via ADB' });
  try {
    await runCommandStep('ADB Install', adbBin, ['install', '-r', targetApk], activeProjectPath, process.env);
    if (appId) {
      await runCommandStep(
        'Launch App',
        adbBin,
        ['shell', 'monkey', '-p', appId, '-c', 'android.intent.category.LAUNCHER', '1'],
        activeProjectPath,
        process.env,
      );
    }
    emitLog('success', 'APK installed on connected Android device!');
  } catch (err) {
    emitLog('error', `ADB install failed: ${err.message}`);
  } finally {
    isBuilding = false;
    broadcastEvent('buildStatus', { running: false, phase: 'idle' });
  }
}

function openFolderInExplorer(targetPath) {
  const dir = isDir(targetPath) ? targetPath : path.dirname(targetPath);
  if (!fileExists(dir)) return false;
  if (IS_WIN) {
    spawn('explorer.exe', [dir], { detached: true, stdio: 'ignore' }).unref();
  } else if (process.platform === 'darwin') {
    spawn('open', [dir], { detached: true, stdio: 'ignore' }).unref();
  } else {
    spawn('xdg-open', [dir], { detached: true, stdio: 'ignore' }).unref();
  }
  return true;
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
    const pathname = reqUrl.pathname;

    if (req.method === 'GET' && pathname === '/') {
      const uiPath = path.join(__dirname, 'index.html');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      fs.createReadStream(uiPath).pipe(res);
      return;
    }

    if (req.method === 'GET' && pathname.startsWith('/editor/')) {
      const relAsset = decodeURIComponent(pathname.slice('/editor/'.length));
      const assetPath = path.resolve(__dirname, relAsset);
      const editorRoot = __dirname.endsWith(path.sep) ? __dirname : __dirname + path.sep;
      if (!assetPath.startsWith(editorRoot) || !fileExists(assetPath) || isDir(assetPath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(assetPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(assetPath).pipe(res);
      return;
    }

    if (req.method === 'GET' && pathname === '/api/files/tree') {
      const showHidden = reqUrl.searchParams.get('showHidden') === '1';
      sendJson(res, 200, buildProjectTree(showHidden));
      return;
    }

    if (req.method === 'GET' && pathname === '/api/files') {
      const dir = reqUrl.searchParams.get('dir') || '';
      const category = reqUrl.searchParams.get('category') || 'all';
      const q = reqUrl.searchParams.get('q') || '';
      const showHidden = reqUrl.searchParams.get('showHidden') === '1';
      sendJson(res, 200, listProjectFiles({ dir, category, q, showHidden }));
      return;
    }

    if (req.method === 'GET' && pathname === '/api/file/read') {
      const rel = reqUrl.searchParams.get('path') || '';
      if (!rel) return sendJson(res, 400, { error: 'path is required' });
      const target = resolveSafeProjectPath(rel);
      if (!fileExists(target) || isDir(target)) return sendJson(res, 404, { error: 'File not found' });
      const st = fs.statSync(target);
      if (st.size > 4 * 1024 * 1024) return sendJson(res, 413, { error: 'File too large to edit (>4 MB)' });
      if (!isEditableTextFile(path.basename(target))) {
        return sendJson(res, 415, { error: 'Binary file cannot be opened as text' });
      }
      const content = fs.readFileSync(target, 'utf8');
      sendJson(res, 200, {
        path: toPosix(path.relative(path.resolve(activeProjectPath), target)),
        name: path.basename(target),
        ext: path.extname(target).toLowerCase(),
        size: st.size,
        mtime: st.mtime.toISOString(),
        content,
      });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/file/write') {
      const body = await readJsonBody(req);
      const rel = String(body.path || '').trim();
      if (!rel) return sendJson(res, 400, { error: 'path is required' });
      const target = resolveSafeProjectPath(rel);
      if (!isEditableTextFile(path.basename(target))) {
        return sendJson(res, 415, { error: 'Refusing to write non-text file' });
      }
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, String(body.content ?? ''), 'utf8');
      const st = fs.statSync(target);
      emitLog('info', `Saved file: ${rel}`, 'editor');
      sendJson(res, 200, { ok: true, size: st.size, mtime: st.mtime.toISOString() });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/file/create') {
      const body = await readJsonBody(req);
      const parentDir = String(body.parentDir || '').trim();
      const name = String(body.name || '').trim();
      const kind = body.kind === 'folder' ? 'folder' : 'file';
      if (!name || /[\\/:*?"<>|]/.test(name)) {
        return sendJson(res, 400, { error: 'Invalid file or folder name' });
      }
      const target = resolveSafeProjectPath(parentDir ? `${parentDir}/${name}` : name);
      if (fileExists(target)) return sendJson(res, 409, { error: 'Already exists' });
      if (kind === 'folder') {
        fs.mkdirSync(target, { recursive: true });
      } else {
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, '', 'utf8');
      }
      const rel = toPosix(path.relative(path.resolve(activeProjectPath), target));
      emitLog('info', `Created ${kind}: ${rel}`, 'editor');
      sendJson(res, 201, { ok: true, path: rel, kind });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/file/rename') {
      const body = await readJsonBody(req);
      const rel = String(body.path || '').trim();
      const newName = String(body.newName || '').trim();
      if (!rel || !newName || /[\\/:*?"<>|]/.test(newName)) {
        return sendJson(res, 400, { error: 'Invalid rename parameters' });
      }
      const src = resolveSafeProjectPath(rel);
      if (!fileExists(src)) return sendJson(res, 404, { error: 'Source not found' });
      if (src === path.resolve(activeProjectPath)) return sendJson(res, 400, { error: 'Cannot rename project root' });
      const dst = resolveSafeProjectPath(toPosix(path.join(path.dirname(rel), newName)));
      if (fileExists(dst)) return sendJson(res, 409, { error: 'Destination already exists' });
      fs.renameSync(src, dst);
      const newRel = toPosix(path.relative(path.resolve(activeProjectPath), dst));
      emitLog('info', `Renamed: ${rel} → ${newRel}`, 'editor');
      sendJson(res, 200, { ok: true, path: newRel });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/file/delete') {
      const body = await readJsonBody(req);
      const rel = String(body.path || '').trim();
      if (!rel) return sendJson(res, 400, { error: 'path is required' });
      const target = resolveSafeProjectPath(rel);
      if (!fileExists(target)) return sendJson(res, 404, { error: 'Target not found' });
      if (target === path.resolve(activeProjectPath)) return sendJson(res, 400, { error: 'Cannot delete project root' });
      fs.rmSync(target, { recursive: true, force: true });
      emitLog('warn', `Deleted: ${rel}`, 'editor');
      sendJson(res, 200, { ok: true });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/file/raw') {
      const rel = reqUrl.searchParams.get('path') || '';
      if (!rel) return res.writeHead(400).end('path required');
      const target = resolveSafeProjectPath(rel);
      if (!fileExists(target) || isDir(target)) return res.writeHead(404).end('Not found');
      const ext = path.extname(target).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(target).pipe(res);
      return;
    }

    if (req.method === 'GET' && pathname === '/api/info') {
      sendJson(res, 200, {
        defaultProjectPath: activeProjectPath,
        isBuilding,
        lastArtifactPath,
        platform: process.platform,
      });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/toolchain') {
      const projectPath = reqUrl.searchParams.get('projectPath') || activeProjectPath;
      const toolchain = await detectToolchain(projectPath);
      sendJson(res, 200, toolchain);
      return;
    }

    if (req.method === 'POST' && pathname === '/api/browse') {
      const result = await browseFolderNative();
      sendJson(res, 200, result);
      return;
    }

    if (req.method === 'POST' && pathname === '/api/project/load') {
      const body = await readJsonBody(req);
      const nextPath = (body.projectPath || '').trim();
      if (!nextPath) return sendJson(res, 400, { error: 'Project path is required' });
      const info = inspectProject(nextPath);
      activeProjectPath = info.path;
      lastArtifactPath = info.artifacts[0]?.path || null;
      sendJson(res, 200, info);
      return;
    }

    if (req.method === 'GET' && pathname === '/api/build/events') {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      });
      res.write(`event: buildStatus\ndata: ${JSON.stringify({ running: isBuilding, phase: isBuilding ? 'running' : 'idle' })}\n\n`);
      sseClients.add(res);
      req.on('close', () => sseClients.delete(res));
      return;
    }

    if (req.method === 'POST' && pathname === '/api/build/android') {
      if (isBuilding) return sendJson(res, 409, { error: 'A build is already running' });
      const body = await readJsonBody(req);
      sendJson(res, 202, { started: true });
      runAndroidBuild(body).catch((e) => emitLog('error', e.message));
      return;
    }

    if (req.method === 'POST' && pathname === '/api/build/cancel') {
      const cancelled = cancelActiveBuild();
      sendJson(res, 200, { cancelled });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/adb/install') {
      const body = await readJsonBody(req);
      if (isBuilding) return sendJson(res, 409, { error: 'Busy running another task' });
      sendJson(res, 202, { started: true });
      runAdbInstall(body.apkPath, body.appId).catch((e) => emitLog('error', e.message));
      return;
    }

    if (req.method === 'POST' && pathname === '/api/open-folder') {
      const body = await readJsonBody(req);
      const ok = openFolderInExplorer(body.path || activeProjectPath);
      sendJson(res, ok ? 200 : 404, { ok });
      return;
    }

    if (req.method === 'GET' && (pathname === '/preview' || pathname.startsWith('/preview/'))) {
      servePreview(req, res, pathname);
      return;
    }

    sendJson(res, 404, { error: `Unknown route: ${pathname}` });
  } catch (err) {
    sendJson(res, 500, { error: err.message || 'Internal server error' });
  }
});

function startServer(port) {
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE' && port < 4210) {
      startServer(port + 1);
    } else {
      console.error('Failed to start Local Game Editor:', err);
      process.exit(1);
    }
  });
  server.listen(port, '127.0.0.1', () => {
    const url = `http://127.0.0.1:${port}`;
    console.log('');
    console.log('==============================================');
    console.log('  Local Web Game Editor (Play + Android Build)');
    console.log(`  URL:     ${url}`);
    console.log(`  Project: ${activeProjectPath}`);
    console.log('==============================================');
    console.log('Press Ctrl+C to stop.');
    if (process.argv.includes('--open')) {
      if (IS_WIN) spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).unref();
    }
  });
}

const initialPort = Number(process.env.PORT) || 4173;
startServer(initialPort);
