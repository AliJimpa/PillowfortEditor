import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as nodeModule from 'node:module';

const stripTsFn = typeof nodeModule.stripTypeScriptTypes === 'function'
  ? nodeModule.stripTypeScriptTypes
  : null;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_PROJECT_PATH = path.resolve(__dirname, '..');

const cliPathArg = process.argv[2] && !process.argv[2].startsWith('--')
  ? path.resolve(process.argv[2])
  : null;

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
const FONT_EXTS = new Set(['.ttf', '.otf', '.woff', '.woff2']);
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
  if (FONT_EXTS.has(ext)) return 'font';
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
  if (!activeProjectPath) {
    throw new Error('No project loaded');
  }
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
  const counts = { all: 0, code: 0, model: 0, texture: 0, audio: 0, font: 0, html: 0, style: 0, data: 0, other: 0 };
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

function listProjectFiles({ dir = '', category = 'all', q = '', showHidden = false, flat = false } = {}) {
  const safeDir = resolveSafeProjectPath(dir);
  if (!isDir(safeDir)) {
    throw new Error(`Directory not found: ${dir || '/'}`);
  }
  const query = String(q || '').trim().toLowerCase();
  const recursive = Boolean(flat) || Boolean(query) || (category && category !== 'all');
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
          if (!flat && query && ent.name.toLowerCase().includes(query) && (!category || category === 'all')) {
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
let activeProjectPath = cliPathArg && fs.existsSync(cliPathArg) && fs.statSync(cliPathArg).isDirectory()
  ? cliPathArg
  : null;
let activeBuildProcess = null;
let activeBuildCancelled = false;
let isBuilding = false;
let lastArtifactPath = null;
let tsLiveMode = false;
let customBrowseFolder = null;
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
  const rootHtml = path.join(projectPath, 'index.html');
  const distHtml = path.join(projectPath, 'dist', 'index.html');
  // If root index.html references raw TypeScript source (.ts/.tsx) and dist/index.html exists, play the compiled build!
  if (fileExists(rootHtml) && fileExists(distHtml)) {
    try {
      const content = fs.readFileSync(rootHtml, 'utf8');
      if (/<script[^>]+src=["'][^"']+\.tsx?["']/i.test(content)) {
        return 'dist/index.html';
      }
    } catch {
      // fall through to normal priority
    }
  }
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

  const appIconAbs = findProjectAppIcon(resolved);
  const appIcon = appIconAbs ? toPosix(path.relative(resolved, appIconAbs)) : null;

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
    appIcon,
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

function parseFunctionsFromCode(source) {
  const lines = String(source || '').split(/\r?\n/);
  const seen = new Set();
  const fns = [];
  const skipNames = new Set([
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'catch', 'finally',
    'return', 'throw', 'with', 'super', 'constructor', 'typeof', 'delete',
    'void', 'await', 'yield', 'new', 'function', 'class', 'import', 'export',
    'get', 'set',
  ]);

  const addFn = (name, rawParams, kind, line) => {
    if (!name || skipNames.has(name) || seen.has(name)) return;
    if (!/^[A-Za-z_$][\w$]*$/.test(name)) return;
    seen.add(name);
    const params = String(rawParams || '')
      .split(',')
      .map((p) => p.trim().split('=')[0].trim())
      .filter(Boolean);
    fns.push({ name, params, kind, line });
  };

  let inBlockComment = false;
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if (inBlockComment) {
      const endIdx = line.indexOf('*/');
      if (endIdx === -1) continue;
      line = line.slice(endIdx + 2);
      inBlockComment = false;
    }
    line = line.replace(/\/\*.*?\*\//g, '');
    const bcStart = line.indexOf('/*');
    if (bcStart !== -1) {
      line = line.slice(0, bcStart);
      inBlockComment = true;
    }
    line = line.replace(/\/\/.*$/, '');
    const trimmed = line.trim();
    if (!trimmed) continue;

    let m;
    // function foo(a, b) / export async function foo(a, b)
    if ((m = trimmed.match(/^(?:export\s+)?(?:default\s+)?(?:async\s+)?function\*?\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)/))) {
      addFn(m[1], m[2], 'function', i + 1);
      continue;
    }
    // const foo = async (a, b) => / let foo = function(a, b)
    if ((m = trimmed.match(/^(?:export\s+)?(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?(?:function\*?\s*)?\(([^)]*)\)\s*(?:=>|\{)/))) {
      addFn(m[1], m[2], 'arrow', i + 1);
      continue;
    }
    // const foo = x =>
    if ((m = trimmed.match(/^(?:export\s+)?(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?([A-Za-z_$][\w$]*)\s*=>/))) {
      addFn(m[1], m[2], 'arrow', i + 1);
      continue;
    }
    // Class / object method: foo(a, b) {
    if ((m = trimmed.match(/^(?:static\s+)?(?:async\s+)?([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*(?::\s*[\w<>\[\]|& ]+)?\s*\{/))) {
      addFn(m[1], m[2], 'method', i + 1);
    }
  }

  return fns;
}

function injectPreviewBridge(html) {
  const bridge = String.raw`<script data-local-editor-bridge="true">
(function () {
  function send(level, args) {
    try {
      const msg = Array.from(args).map(function (a) {
        if (a instanceof Error) return a.stack || a.message;
        if (typeof a === 'object' && a !== null) {
          try { return JSON.stringify(a); } catch (_) { return String(a); }
        }
        try { return String(a); } catch (_) { return '[value]'; }
      }).join(' ');

      if (window.parent && window.parent !== window) {
        parent.postMessage({ type: 'editor:console', level: level, message: msg }, '*');
      } else {
        const payload = JSON.stringify({ source: 'game', level: level, message: msg });
        if (typeof fetch === 'function') {
          fetch('/api/log', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: payload,
            keepalive: true,
          }).catch(function () {});
        } else if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
          navigator.sendBeacon('/api/log', new Blob([payload], { type: 'application/json' }));
        }
      }
    } catch (_) {}
  }
  ['log', 'info', 'warn', 'error'].forEach(function (lvl) {
    const orig = console[lvl];
    console[lvl] = function () {
      send(lvl, arguments);
      return orig.apply(console, arguments);
    };
  });
  try {
    if (window.parent && window.parent !== window) {
      parent.postMessage({ type: 'editor:bridgeReady', url: location.pathname }, '*');
    }
  } catch (_) {}
  window.addEventListener('error', function (e) {
    send('error', [e.message + (e.filename ? ' (' + e.filename + ':' + e.lineno + ')' : '')]);
  });
  window.addEventListener('unhandledrejection', function (e) {
    send('error', ['Unhandled Promise Rejection:', e.reason]);
  });
  window.addEventListener('message', function (e) {
    const d = e.data;
    if (!d) return;
    if (d.type === 'editor:getScene') {
      try {
        const sc = (window.game && window.game.scene) || window.scene || null;
        if (!sc || !Array.isArray(sc.children)) {
          parent.postMessage({ type: 'editor:sceneData', ok: false, objects: [] }, '*');
          return;
        }
        const out = [];
        const walk = function (obj, depth) {
          if (!obj || depth > 4 || out.length > 250) return;
          const pos = obj.position ? { x: Number(obj.position.x || 0), y: Number(obj.position.y || 0), z: Number(obj.position.z || 0) } : { x: 0, y: 0, z: 0 };
          const rot = obj.rotation ? { x: Number((obj.rotation.x || 0) * 180 / Math.PI), y: Number((obj.rotation.y || 0) * 180 / Math.PI), z: Number((obj.rotation.z || 0) * 180 / Math.PI) } : { x: 0, y: 0, z: 0 };
          const scl = obj.scale ? { x: Number(obj.scale.x ?? 1), y: Number(obj.scale.y ?? 1), z: Number(obj.scale.z ?? 1) } : { x: 1, y: 1, z: 1 };
          if (depth > 0) {
            out.push({
              id: obj.uuid || ('live_' + out.length),
              name: obj.name || obj.type || 'Object',
              type: obj.type || 'Object3D',
              depth: depth - 1,
              visible: obj.visible !== false,
              position: pos,
              rotation: rot,
              scale: scl,
            });
          }
          if (Array.isArray(obj.children)) {
            for (let i = 0; i < obj.children.length; i++) walk(obj.children[i], depth + 1);
          }
        };
        walk(sc, 0);
        parent.postMessage({ type: 'editor:sceneData', ok: true, objects: out }, '*');
      } catch (err) {
        parent.postMessage({ type: 'editor:sceneData', ok: false, error: String(err), objects: [] }, '*');
      }
      return;
    }
    if (d.type === 'editor:setSceneObject') {
      try {
        const sc = (window.game && window.game.scene) || window.scene || null;
        if (!sc) return;
        let found = null;
        const findObj = function (obj) {
          if (!obj || found) return;
          if (obj.uuid === d.id) { found = obj; return; }
          if (Array.isArray(obj.children)) {
            for (let i = 0; i < obj.children.length; i++) findObj(obj.children[i]);
          }
        };
        findObj(sc);
        if (found) {
          if (d.name !== undefined) found.name = d.name;
          if (d.visible !== undefined) found.visible = Boolean(d.visible);
          if (d.position && found.position) {
            found.position.x = Number(d.position.x);
            found.position.y = Number(d.position.y);
            found.position.z = Number(d.position.z);
          }
          if (d.rotation && found.rotation) {
            found.rotation.x = Number(d.rotation.x) * Math.PI / 180;
            found.rotation.y = Number(d.rotation.y) * Math.PI / 180;
            found.rotation.z = Number(d.rotation.z) * Math.PI / 180;
          }
          if (d.scale && found.scale) {
            found.scale.x = Number(d.scale.x);
            found.scale.y = Number(d.scale.y);
            found.scale.z = Number(d.scale.z);
          }
        }
      } catch (_) {}
      return;
    }
    if (d.type === 'editor:runFn') {
      (async function () {
        const fnName = String(d.name || '').trim();
        const args = Array.isArray(d.args) ? d.args : [];
        const filePath = String(d.filePath || '').trim();
        try {
          let target = null;
          let ctx = null;
          let where = '';

          if (window.game && typeof window.game[fnName] === 'function') {
            target = window.game[fnName];
            ctx = window.game;
            where = 'window.game.' + fnName;
          } else if (window.game && window.game.player && typeof window.game.player[fnName] === 'function') {
            target = window.game.player[fnName];
            ctx = window.game.player;
            where = 'window.game.player.' + fnName;
          } else if (window.player && typeof window.player[fnName] === 'function') {
            target = window.player[fnName];
            ctx = window.player;
            where = 'window.player.' + fnName;
          } else if (typeof window[fnName] === 'function') {
            target = window[fnName];
            ctx = window;
            where = 'window.' + fnName;
          } else if (filePath && /\.(m?js|cjs)$/i.test(filePath)) {
            const mod = await import('/preview/' + filePath.replace(/^\/+/, ''));
            if (typeof mod[fnName] === 'function') {
              target = mod[fnName];
              ctx = mod;
              where = filePath + ' → ' + fnName;
            } else if (mod.default && typeof mod.default[fnName] === 'function') {
              target = mod.default[fnName];
              ctx = mod.default;
              where = filePath + '.default.' + fnName;
            }
          }

          if (!target) {
            parent.postMessage({
              type: 'editor:fnResult',
              ok: false,
              name: fnName,
              result: 'Function "' + fnName + '" is not exposed on window/game or exported as an ES module function.',
            }, '*');
            return;
          }

          const ret = await target.apply(ctx, args);
          let formatted = 'undefined';
          if (ret !== undefined) {
            try { formatted = typeof ret === 'object' ? JSON.stringify(ret) : String(ret); }
            catch (_) { formatted = String(ret); }
          }
          parent.postMessage({ type: 'editor:fnResult', ok: true, name: fnName, where, result: formatted }, '*');
        } catch (err) {
          parent.postMessage({ type: 'editor:fnResult', ok: false, name: fnName, result: err?.message || String(err) }, '*');
        }
      })();
      return;
    }
    if (d.type === 'editor:profilerConfig') {
      _profEnabled = Boolean(d.enabled);
      return;
    }
    if (d.type === 'editor:profilerReset') {
      _profReset();
      return;
    }
    if (d.type !== 'editor:cmd') return;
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
  let _bootTime = Date.now();
  let _frames = 0;
  let _lastFpsAt = performance.now();
  let _fps = 0;

  // ---- Runtime Profiler Instrumentation (zero game-code changes needed) ----
  let _profEnabled = true;
  let _profBackend = 'rAF';
  let _origRaf = window.requestAnimationFrame.bind(window);
  let _profLastFrameAt = performance.now();
  let _profFrameIdx = 0;
  let _profCurScriptMs = 0;
  let _profCurRafCalls = 0;
  let _profCurDrawCalls = 0;
  let _profCurTris = 0;
  let _profCurProgSw = 0;
  let _profCurTexBinds = 0;
  let _profCur2dOps = 0;
  let _profBatch = [];
  let _profMinMs = Infinity;
  let _profMaxMs = 0;
  let _profDrops33 = 0;
  let _profDrops50 = 0;
  let _profPeakHeap = 0;
  let _profLongTasks = 0;
  let _profLongTaskMs = 0;
  let _profLastLongTaskMs = 0;
  let _profLastDomSample = 0;
  let _profDomNodes = 0;
  let _profCanvases = 0;
  let _profNetCount = 0;
  let _profNetBytes = 0;
  let _profActiveIntervals = new Set();
  let _profActiveTimeouts = new Set();

  function _profReset() {
    _profBatch = [];
    _profMinMs = Infinity;
    _profMaxMs = 0;
    _profDrops33 = 0;
    _profDrops50 = 0;
    _profPeakHeap = 0;
    _profLongTasks = 0;
    _profLongTaskMs = 0;
    _profLastLongTaskMs = 0;
    _profFrameIdx = 0;
  }

  function _countTris(mode, count) {
    if (!count || count <= 0) return 0;
    if (mode === 4) return Math.floor(count / 3); // TRIANGLES
    if (mode === 5 || mode === 6) return Math.max(0, count - 2); // TRIANGLE_STRIP / TRIANGLE_FAN
    return 0;
  }

  if (!window.__pfProfilerHooked) {
    window.__pfProfilerHooked = true;

    // 1) Wrap requestAnimationFrame to time game script execution per frame
    const origRaf = window.requestAnimationFrame;
    _origRaf = origRaf.bind(window);
    window.requestAnimationFrame = function (cb) {
      if (typeof cb !== 'function') return origRaf.call(this, cb);
      return origRaf.call(this, function (ts) {
        if (!_profEnabled) return cb(ts);
        _profCurRafCalls++;
        const t0 = performance.now();
        try {
          return cb(ts);
        } finally {
          _profCurScriptMs += performance.now() - t0;
        }
      });
    };

    // 2) Wrap WebGL / WebGL2 draw & state calls
    function hookWebGLProto(proto, tag) {
      if (!proto || proto.__pfHooked) return;
      proto.__pfHooked = true;
      ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced'].forEach(function (fn) {
        const orig = proto[fn];
        if (typeof orig !== 'function') return;
        proto[fn] = function () {
          if (_profEnabled) {
            _profBackend = tag;
            _profCurDrawCalls++;
            const mode = arguments[0];
            let count = 0;
            if (fn === 'drawArrays') count = arguments[2] || 0;
            else if (fn === 'drawElements') count = arguments[1] || 0;
            else if (fn === 'drawArraysInstanced') count = (arguments[2] || 0) * Math.max(1, arguments[3] || 1);
            else if (fn === 'drawElementsInstanced') count = (arguments[1] || 0) * Math.max(1, arguments[4] || 1);
            _profCurTris += _countTris(mode, count);
          }
          return orig.apply(this, arguments);
        };
      });
      if (typeof proto.useProgram === 'function') {
        const origUse = proto.useProgram;
        proto.useProgram = function () {
          if (_profEnabled) _profCurProgSw++;
          return origUse.apply(this, arguments);
        };
      }
      if (typeof proto.bindTexture === 'function') {
        const origBind = proto.bindTexture;
        proto.bindTexture = function () {
          if (_profEnabled) _profCurTexBinds++;
          return origBind.apply(this, arguments);
        };
      }
    }
    try {
      if (typeof WebGLRenderingContext !== 'undefined') hookWebGLProto(WebGLRenderingContext.prototype, 'WebGL');
      if (typeof WebGL2RenderingContext !== 'undefined') hookWebGLProto(WebGL2RenderingContext.prototype, 'WebGL2');
    } catch (_) {}

    // 3) Wrap Canvas 2D draw ops (for 2D canvas games)
    try {
      if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.__pfHooked) {
        CanvasRenderingContext2D.prototype.__pfHooked = true;
        ['fillRect', 'strokeRect', 'drawImage', 'fill', 'stroke', 'fillText'].forEach(function (fn) {
          const orig = CanvasRenderingContext2D.prototype[fn];
          if (typeof orig !== 'function') return;
          CanvasRenderingContext2D.prototype[fn] = function () {
            if (_profEnabled) {
              if (_profBackend === 'rAF') _profBackend = 'Canvas2D';
              _profCur2dOps++;
            }
            return orig.apply(this, arguments);
          };
        });
      }
    } catch (_) {}

    // 4) Lightweight timer counting
    try {
      const origSI = window.setInterval;
      const origCI = window.clearInterval;
      const origST = window.setTimeout;
      const origCT = window.clearTimeout;
      window.setInterval = function () {
        const id = origSI.apply(this, arguments);
        _profActiveIntervals.add(id);
        return id;
      };
      window.clearInterval = function (id) {
        _profActiveIntervals.delete(id);
        return origCI.apply(this, arguments);
      };
      window.setTimeout = function (fn, delay) {
        let id;
        const wrapped = function () {
          _profActiveTimeouts.delete(id);
          if (typeof fn === 'function') return fn.apply(this, arguments);
        };
        const args = Array.prototype.slice.call(arguments);
        if (typeof fn === 'function') args[0] = wrapped;
        id = origST.apply(this, args);
        if (typeof fn === 'function') _profActiveTimeouts.add(id);
        return id;
      };
      window.clearTimeout = function (id) {
        _profActiveTimeouts.delete(id);
        return origCT.apply(this, arguments);
      };
    } catch (_) {}

    // 5) Long Tasks Observer (>50ms main-thread blocks)
    try {
      if (typeof PerformanceObserver === 'function') {
        const po = new PerformanceObserver(function (list) {
          if (!_profEnabled) return;
          const entries = list.getEntries();
          for (let i = 0; i < entries.length; i++) {
            const dur = entries[i].duration || 0;
            _profLongTasks++;
            _profLongTaskMs += dur;
            _profLastLongTaskMs = dur;
          }
        });
        po.observe({ type: 'longtask', buffered: false });
      }
    } catch (_) {}
  }

  (function countFps() {
    _frames++;
    const now = performance.now();
    const dt = now - _profLastFrameAt;
    _profLastFrameAt = now;

    if (now - _lastFpsAt >= 500) {
      _fps = Math.round((_frames * 1000) / (now - _lastFpsAt));
      _frames = 0;
      _lastFpsAt = now;
    }

    if (_profEnabled && dt > 0 && dt < 2000) {
      if (dt < _profMinMs) _profMinMs = dt;
      if (dt > _profMaxMs) _profMaxMs = dt;
      if (dt > 33.4) _profDrops33++;
      if (dt > 50.0) _profDrops50++;

      let heapMB = null;
      try {
        if (performance && performance.memory && performance.memory.usedJSHeapSize) {
          heapMB = performance.memory.usedJSHeapSize / (1024 * 1024);
          if (heapMB > _profPeakHeap) _profPeakHeap = heapMB;
        }
      } catch (_) {}

      _profBatch.push({
        i: _profFrameIdx++,
        dt: Number(dt.toFixed(2)),
        scriptMs: Number(_profCurScriptMs.toFixed(2)),
        rafCalls: _profCurRafCalls,
        drawCalls: _profCurDrawCalls,
        tris: _profCurTris,
        progSw: _profCurProgSw,
        texBinds: _profCurTexBinds,
        c2dOps: _profCur2dOps,
        heapMB: heapMB !== null ? Number(heapMB.toFixed(2)) : null,
      });
      if (_profBatch.length > 90) _profBatch.shift();
    }

    _profCurScriptMs = 0;
    _profCurRafCalls = 0;
    _profCurDrawCalls = 0;
    _profCurTris = 0;
    _profCurProgSw = 0;
    _profCurTexBinds = 0;
    _profCur2dOps = 0;

    _origRaf(countFps);
  })();

  function safeSnapshot(obj, depth) {
    if (!obj || typeof obj !== 'object' || depth > 2) return null;
    const out = {};
    const keys = Object.keys(obj).slice(0, 28);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (k.startsWith('_')) continue;
      let v;
      try { v = obj[k]; } catch (_) { continue; }
      if (typeof v === 'function' || v === undefined) continue;
      if (v === null || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        out[k] = typeof v === 'number' && !Number.isFinite(v) ? String(v) : v;
      } else if (Array.isArray(v)) {
        out[k] = 'Array(' + v.length + ')';
      } else if (typeof v === 'object') {
        if (typeof v.x === 'number' && typeof v.y === 'number') {
          const x = Number(v.x).toFixed(2);
          const y = Number(v.y).toFixed(2);
          out[k] = typeof v.z === 'number' ? x + ', ' + y + ', ' + Number(v.z).toFixed(2) : x + ', ' + y;
        } else if (depth < 1) {
          const sub = safeSnapshot(v, depth + 1);
          if (sub && Object.keys(sub).length > 0) out[k] = sub;
        }
      }
    }
    return out;
  }

  setInterval(function () {
    try {
      const g = window.game;
      let source = null;
      let rawState = null;
      let rawPlayer = null;

      if (g && typeof g === 'object') {
        source = 'window.game';
        rawState = g.state && typeof g.state === 'object' ? g.state : g;
        rawPlayer = (g.state && g.state.player) || g.player || window.player || null;
      } else if (window.player && typeof window.player === 'object') {
        source = 'window.player';
        rawPlayer = window.player;
        rawState = window.state && typeof window.state === 'object' ? window.state : null;
      } else if (window.state && typeof window.state === 'object') {
        source = 'window.state';
        rawState = window.state;
        rawPlayer = window.state.player || null;
      }

      parent.postMessage({
        type: 'editor:state',
        hasGameHandle: Boolean(source),
        source: source,
        fps: _fps,
        uptime: Math.floor((Date.now() - _bootTime) / 1000),
        player: rawPlayer ? safeSnapshot(rawPlayer, 0) : null,
        state: rawState ? safeSnapshot(rawState, 0) : null,
      }, '*');

      if (_profEnabled) {
        const nowMs = Date.now();
        if (nowMs - _profLastDomSample >= 1000) {
          _profLastDomSample = nowMs;
          try {
            _profDomNodes = document.getElementsByTagName('*').length;
            _profCanvases = document.querySelectorAll('canvas').length;
          } catch (_) {}
          try {
            const resEntries = performance.getEntriesByType('resource') || [];
            _profNetCount = resEntries.length;
            let bytes = 0;
            for (let ri = 0; ri < resEntries.length; ri++) {
              bytes += resEntries[ri].transferSize || resEntries[ri].decodedBodySize || 0;
            }
            _profNetBytes = bytes;
          } catch (_) {}
        }

        let heapUsedMB = null;
        let heapTotalMB = null;
        let heapLimitMB = null;
        try {
          if (performance && performance.memory) {
            heapUsedMB = Number((performance.memory.usedJSHeapSize / (1024 * 1024)).toFixed(2));
            heapTotalMB = Number((performance.memory.totalJSHeapSize / (1024 * 1024)).toFixed(2));
            heapLimitMB = Number((performance.memory.jsHeapSizeLimit / (1024 * 1024)).toFixed(0));
          }
        } catch (_) {}

        let threeInfo = null;
        try {
          const ren = (g && g.renderer) || window.renderer || null;
          if (ren && ren.info) {
            threeInfo = {
              geometries: ren.info.memory ? ren.info.memory.geometries : null,
              textures: ren.info.memory ? ren.info.memory.textures : null,
              programs: Array.isArray(ren.info.programs) ? ren.info.programs.length : null,
              calls: ren.info.render ? ren.info.render.calls : null,
              triangles: ren.info.render ? ren.info.render.triangles : null,
            };
          }
        } catch (_) {}

        const frames = _profBatch;
        _profBatch = [];

        parent.postMessage({
          type: 'editor:profiler',
          backend: _profBackend,
          fps: _fps,
          uptime: Math.floor((nowMs - _bootTime) / 1000),
          frames: frames,
          minMs: _profMinMs === Infinity ? null : Number(_profMinMs.toFixed(2)),
          maxMs: Number(_profMaxMs.toFixed(2)),
          drops33: _profDrops33,
          drops50: _profDrops50,
          heapUsedMB: heapUsedMB,
          heapTotalMB: heapTotalMB,
          heapLimitMB: heapLimitMB,
          heapPeakMB: _profPeakHeap > 0 ? Number(_profPeakHeap.toFixed(2)) : null,
          longTasks: _profLongTasks,
          longTaskMs: Math.round(_profLongTaskMs),
          lastLongTaskMs: Math.round(_profLastLongTaskMs),
          domNodes: _profDomNodes,
          canvases: _profCanvases,
          intervals: _profActiveIntervals.size,
          timeouts: _profActiveTimeouts.size,
          netCount: _profNetCount,
          netBytes: _profNetBytes,
          threeInfo: threeInfo,
        }, '*');
      }
    } catch (_) {}
  }, 250);
})();
</script>`;

  if (/<script[^>]*type\s*=\s*["']importmap["'][^>]*>[\s\S]*?<\/script>/i.test(html)) {
    return html.replace(/<script[^>]*type\s*=\s*["']importmap["'][^>]*>[\s\S]*?<\/script>/i, (m) => `${m}\n${bridge}`);
  }
  if (/<head[^>]*>/i.test(html)) {
    return html.replace(/<head[^>]*>/i, (m) => `${m}\n${bridge}`);
  }
  return `${bridge}\n${html}`;
}

function findTsEntry(projectPath) {
  const candidates = [
    'src/main.ts',
    'src/index.ts',
    'src/app.ts',
    'src/game.ts',
    'main.ts',
    'index.ts',
    'src/main.tsx',
    'src/index.tsx',
  ];
  for (const rel of candidates) {
    if (fileExists(path.join(projectPath, rel))) return rel;
  }
  // Fallback: look in src/ for a .ts file calling boot() or window.game
  const srcDir = path.join(projectPath, 'src');
  if (isDir(srcDir)) {
    try {
      for (const ent of fs.readdirSync(srcDir, { withFileTypes: true })) {
        if (ent.isFile() && /\.(ts|tsx|mts)$/i.test(ent.name) && !ent.name.endsWith('.d.ts')) {
          const text = fs.readFileSync(path.join(srcDir, ent.name), 'utf8');
          if (/window\.game|DOMContentLoaded|function\s+boot\b/.test(text)) {
            return `src/${ent.name}`;
          }
        }
      }
    } catch {
      // ignore
    }
  }
  return null;
}

function resolveTsRelativeTarget(absFromFile, spec) {
  const baseDir = path.dirname(absFromFile);
  const direct = path.resolve(baseDir, spec);
  const exts = ['', '.ts', '.mts', '.tsx', '.js', '.mjs', '/index.ts', '/index.js'];
  for (const ext of exts) {
    const candidate = direct + ext;
    if (fileExists(candidate) && !isDir(candidate)) {
      const root = path.resolve(activeProjectPath);
      const rootNorm = IS_WIN ? root.toLowerCase() : root;
      const candNorm = IS_WIN ? candidate.toLowerCase() : candidate;
      const sep = path.sep;
      if (candNorm.startsWith(rootNorm.endsWith(sep) ? rootNorm : rootNorm + sep)) {
        return spec + ext;
      }
    }
  }
  return spec;
}

function extractImportedNames(specClause) {
  const names = new Set();
  const braceMatch = specClause.match(/\{([\s\S]*?)\}/);
  if (braceMatch) {
    for (const part of braceMatch[1].split(',')) {
      const cleaned = part.trim().replace(/^type\s+/, '');
      if (!cleaned) continue;
      // "orig as alias" -> export name is "orig"
      const orig = cleaned.split(/\s+as\s+/)[0].trim();
      if (/^[A-Za-z_$][\w$]*$/.test(orig)) names.add(orig);
    }
  }
  return Array.from(names);
}

function rewriteTsImports(jsCode, absFilePath, projectRoot) {
  // 1) Rewrite relative extensionless imports (e.g. './canvasBg' -> './canvasBg.ts')
  let out = jsCode.replace(
    /(\b(?:from|import)\s+['"])(\.\.?\/[^'"]+)(['"])/g,
    (_, pre, spec, post) => `${pre}${resolveTsRelativeTarget(absFilePath, spec)}${post}`,
  );

  // 2) Shim missing bare @pillowfort/* imports if not in local node_modules
  out = out.replace(
    /(\bimport\s+((?:(?!\bimport\b|\bfrom\b)[^;])*?)\s+from\s+['"])(@pillowfort\/[^'"]+)(['"])/g,
    (full, pre, clause, spec, post) => {
      const nmCandidate = path.join(projectRoot, 'node_modules', spec);
      if (fileExists(nmCandidate) || fileExists(nmCandidate + '.js') || fileExists(nmCandidate + '.mjs')) {
        return full;
      }
      const names = extractImportedNames(clause);
      const q = names.length ? `?exports=${encodeURIComponent(names.join(','))}` : '';
      return `${pre}/preview/__pf_shim__/${encodeURIComponent(spec)}${q}${post}`;
    },
  );

  // Also handle side-effect import '@pillowfort/...'
  out = out.replace(
    /(\bimport\s+['"])(@pillowfort\/[^'"]+)(['"])/g,
    (full, pre, spec, post) => `${pre}/preview/__pf_shim__/${encodeURIComponent(spec)}${post}`,
  );

  return out;
}

function generateShimModule(spec, exportNames) {
  const safeExports = (exportNames || []).filter((n) => /^[A-Za-z_$][\w$]*$/.test(n) && n !== 'default');
  const exportLines = safeExports.map((n) => `export const ${n} = __pfMakeStub(${JSON.stringify(n)});`).join('\n');
  return `
// Auto-generated TS Live shim for missing package: ${spec}
function __pfMakeStub(label) {
  const fn = function () { return __pfMakeStub(label + '()'); };
  return new Proxy(fn, {
    get(_t, prop) {
      if (prop === 'then') return undefined;
      if (prop === Symbol.toPrimitive) return () => 0;
      if (prop === 'toString' || prop === 'valueOf') return () => '';
      if (prop === 'isMuted' || prop === 'toggleMute') return () => false;
      if (prop === 'muted') return false;
      if (prop === 'load' || prop === 'preload' || prop === 'init' || prop === 'unlock') {
        return () => Promise.resolve(__pfMakeStub(label + '.' + prop + '()'));
      }
      return __pfMakeStub(label + '.' + String(prop));
    },
    construct() { return __pfMakeStub('new ' + label); },
    apply() { return __pfMakeStub(label + '()'); },
  });
}
console.warn(${JSON.stringify(`[TS Live] Shimmed "${spec}" (${safeExports.length ? safeExports.join(', ') : 'default'}) — no local package installed.`)});
export default __pfMakeStub(${JSON.stringify(spec)});
${exportLines}
`;
}

function injectTsLiveEntry(html, tsEntry) {
  // If HTML already explicitly loads a .ts/.tsx script, keep it as-is
  if (/<script[^>]+src=["'][^"']+\.tsx?["']/i.test(html)) {
    return html;
  }
  // Remove pre-built app scripts while preserving importmap & editor bridge
  const stripped = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (full, attrs) => {
    if (/data-local-editor-bridge/i.test(attrs)) return full;
    if (/type\s*=\s*["']importmap["']/i.test(attrs)) return full;
    return '';
  });
  const tag = `<script type="module" data-ts-live="true" src="/preview/${tsEntry}?t=${Date.now()}"></script>`;
  if (/<\/body>/i.test(stripped)) {
    return stripped.replace(/<\/body>/i, `${tag}\n</body>`);
  }
  return `${stripped}\n${tag}`;
}

function servePreview(req, res, pathname, options = {}) {
  const forceTs = Boolean(options.forceTs);
  const urlPrefix = options.prefix || '/preview/';
  // Auto-shim missing @pillowfort/* packages when running in TS Live Mode
  if (pathname.startsWith('/preview/__pf_shim__/')) {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
    const spec = decodeURIComponent(pathname.slice('/preview/__pf_shim__/'.length));
    const exportsParam = reqUrl.searchParams.get('exports') || '';
    const exportNames = exportsParam ? exportsParam.split(',').filter(Boolean) : [];
    res.writeHead(200, {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(generateShimModule(spec, exportNames));
    return;
  }

  if (!activeProjectPath) {
    res.writeHead(404);
    res.end('No project loaded');
    return;
  }
  const relRaw = decodeURIComponent(pathname.slice(urlPrefix.length));
  const entry = findEntryHtml(activeProjectPath) || 'index.html';
  let relPath = relRaw || entry;
  if (relPath.endsWith('/')) relPath += 'index.html';

  let fullPath = path.resolve(activeProjectPath, relPath);
  const rootWithSep = activeProjectPath.endsWith(path.sep) ? activeProjectPath : activeProjectPath + path.sep;
  if (fullPath !== activeProjectPath && !fullPath.startsWith(rootWithSep)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  // Fallback for built subfolder entries (e.g. dist/index.html requesting ./assets/...)
  if ((!fileExists(fullPath) || isDir(fullPath)) && entry.includes('/')) {
    const entryDir = path.dirname(entry);
    const altPath = path.resolve(activeProjectPath, entryDir, relPath);
    if (altPath.startsWith(rootWithSep) && fileExists(altPath) && !isDir(altPath)) {
      fullPath = altPath;
    }
  }

  // In TS Live Mode, also resolve extensionless imports (e.g. /preview/src/canvasBg -> src/canvasBg.ts)
  if (tsLiveMode && (!fileExists(fullPath) || isDir(fullPath))) {
    for (const tryExt of ['.ts', '.mts', '.tsx', '.js', '.mjs']) {
      const candidate = fullPath + tryExt;
      if (candidate.startsWith(rootWithSep) && fileExists(candidate) && !isDir(candidate)) {
        fullPath = candidate;
        break;
      }
    }
  }

  if (!fileExists(fullPath) || isDir(fullPath)) {
    res.writeHead(404);
    res.end(`Not found: ${relPath}`);
    return;
  }

  const ext = path.extname(fullPath).toLowerCase();
  const mime = MIME_TYPES[ext] || 'application/octet-stream';

  if ((tsLiveMode || forceTs) && (ext === '.ts' || ext === '.mts' || ext === '.tsx')) {
    if (!stripTsFn) {
      const msg = `Node.js ${process.version} does not support built-in TypeScript stripping.`;
      emitLog('error', msg, 'editor');
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(`console.error(${JSON.stringify(msg)});`);
      return;
    }
    try {
      const rawTs = fs.readFileSync(fullPath, 'utf8');
      const stripped = stripTsFn(rawTs, { mode: 'strip' });
      const js = rewriteTsImports(stripped, fullPath, path.resolve(activeProjectPath));
      res.writeHead(200, {
        'Content-Type': 'application/javascript; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(js);
      return;
    } catch (err) {
      const relErr = toPosix(path.relative(path.resolve(activeProjectPath), fullPath));
      const msg = `TS Live strip failed in ${relErr}: ${err.message}`;
      emitLog('error', msg, 'editor');
      res.writeHead(200, {
        'Content-Type': 'application/javascript; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(`console.error(${JSON.stringify(msg)});`);
      return;
    }
  }

  if (ext === '.html' || ext === '.htm') {
    let html = fs.readFileSync(fullPath, 'utf8');
    if (tsLiveMode) {
      const tsEntry = findTsEntry(activeProjectPath);
      if (tsEntry) {
        html = injectTsLiveEntry(html, tsEntry);
      }
    }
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

function serveTsRunPage(req, res, reqUrl) {
  if (!activeProjectPath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('No project loaded');
    return;
  }
  const relFile = (reqUrl.searchParams.get('file') || '').replace(/\\/g, '/').replace(/^\/+/, '');
  const mode = reqUrl.searchParams.get('mode') === 'host' ? 'host' : 'isolated';
  if (!relFile) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Missing ?file= parameter');
    return;
  }
  const absTarget = resolveSafeProjectPath(relFile);
  if (!fileExists(absTarget) || isDir(absTarget)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Script not found: ${relFile}`);
    return;
  }

  const entryHtml = findEntryHtml(activeProjectPath);
  let importMapTag = '';
  let hostHtml = '';
  if (entryHtml) {
    try {
      const rawEntry = fs.readFileSync(path.join(activeProjectPath, entryHtml), 'utf8');
      const imMatch = rawEntry.match(/<script[^>]*type\s*=\s*["']importmap["'][^>]*>[\s\S]*?<\/script>/i);
      if (imMatch) importMapTag = imMatch[0];
      if (mode === 'host') {
        hostHtml = rawEntry.replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, (full, attrs) => {
          if (/type\s*=\s*["']importmap["']/i.test(attrs)) return full;
          return '';
        });
      }
    } catch {
      // fallback to isolated stage
    }
  }

  const modUrl = `/tsrun-mod/${relFile.split('/').map(encodeURIComponent).join('/')}?t=${Date.now()}`;
  const runnerScript = String.raw`
<style data-tsrun-style="true">
  .tsr-hud {
    position: fixed; left: 8px; top: 8px; z-index: 99999;
    display: flex; flex-wrap: wrap; align-items: center; gap: 4px;
    padding: 4px 7px; border-radius: 3px;
    background: rgba(24,24,24,0.88); border: 1px solid #3c3c3c;
    color: #e5e5e5; font: 11px "Segoe UI", system-ui, sans-serif;
  }
  .tsr-hud button {
    height: 20px; padding: 0 7px; border-radius: 2px;
    background: #3e3e3e; color: #eaeaea; border: 1px solid #222;
    font: 11px "Segoe UI", system-ui, sans-serif; cursor: pointer;
  }
  .tsr-hud button:hover { background: #525252; }
  .tsr-hud button.active { background: #2c5d87; color: #fff; border-color: #3a79c2; }
  .tsr-cards {
    width: 100%; height: 100%; overflow: auto; box-sizing: border-box;
    padding: 44px 16px 16px; display: grid; gap: 10px;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    align-content: start; background: #161616; color: #dcdcdc;
    font: 12px "Segoe UI", system-ui, sans-serif;
  }
  .tsr-card {
    background: #242424; border: 1px solid #363636; border-radius: 3px;
    padding: 10px; display: flex; flex-direction: column; gap: 6px;
  }
  .tsr-swatch { height: 26px; border-radius: 2px; border: 1px solid #111; }
  .tsr-bar { height: 6px; background: #171717; border-radius: 2px; overflow: hidden; }
  .tsr-bar > div { height: 100%; background: #3a79c2; }
  .tsr-tex { width: 100%; height: 150px; object-fit: contain; background: #111; border: 1px solid #333; }
  .tsr-err {
    max-width: 680px; margin: 24px; padding: 14px 16px;
    background: #2d1818; border: 1px solid #7c2c2c; border-radius: 3px;
    color: #ffb4b4; font: 12px Consolas, monospace; white-space: pre-wrap;
  }
  .tsr-btn {
    height: 24px; padding: 0 10px; border-radius: 2px;
    background: #2c5d87; color: #fff; border: 1px solid #3a79c2;
    font: 11.5px "Segoe UI", system-ui, sans-serif; cursor: pointer;
  }
  .tsr-btn:hover { background: #366f9f; }
</style>
<script type="module" data-tsrun-boot="true">
  const filePath = ${JSON.stringify(relFile)};
  const modUrl = ${JSON.stringify(modUrl)};
  const runMode = ${JSON.stringify(mode)};
  const send = (payload) => {
    try { window.parent?.postMessage(payload, '*'); } catch {}
  };
  let loadedMod = null;

  function summarizeExports(mod) {
    const out = [];
    for (const key of Object.keys(mod)) {
      const val = mod[key];
      let kind = typeof val;
      let params = '';
      if (typeof val === 'function') {
        const src = Function.prototype.toString.call(val);
        kind = /^\s*class\b/.test(src) ? 'class' : 'function';
        const pm = src.match(/\(([^)]*)\)/);
        if (pm) params = pm[1].trim().slice(0, 60);
      } else if (val === null) {
        kind = 'null';
      } else if (Array.isArray(val)) {
        kind = 'array(' + val.length + ')';
      }
      out.push({ name: key, kind, params });
    }
    return out;
  }

  function safeStr(v) {
    if (v === undefined) return 'undefined';
    if (v === null) return 'null';
    if (typeof v === 'string') return v;
    if (typeof v === 'number' || typeof v === 'boolean') return String(v);
    try { return JSON.stringify(v, null, 2); } catch { return String(v); }
  }

  function addHud(label, buttons = []) {
    let hud = document.getElementById('__tsr_hud__');
    if (!hud) {
      hud = document.createElement('div');
      hud.id = '__tsr_hud__';
      hud.className = 'tsr-hud';
      document.body.appendChild(hud);
    }
    hud.innerHTML = '';
    const title = document.createElement('strong');
    title.textContent = label;
    title.style.marginRight = '6px';
    hud.appendChild(title);
    for (const b of buttons) {
      const el = document.createElement('button');
      el.type = 'button';
      el.textContent = b.label;
      if (b.active) el.className = 'active';
      el.addEventListener('click', () => {
        if (b.group) hud.querySelectorAll('button[data-grp="' + b.group + '"]').forEach((x) => x.classList.remove('active'));
        if (b.group) el.classList.add('active');
        b.onClick();
      });
      if (b.group) el.dataset.grp = b.group;
      hud.appendChild(el);
    }
    return hud;
  }

  // ---- Generic Smart Visual Showcase Runners ----
  function findThreeStyleFns(mod) {
    const stylizers = [];
    const matAppliers = [];
    const matFactories = [];
    const objFactories = [];
    const directObjs = [];
    const directMats = [];
    for (const [k, v] of Object.entries(mod)) {
      if (v && typeof v === 'object') {
        if (v.isObject3D) directObjs.push([k, v]);
        else if (v.isMaterial) directMats.push([k, v]);
        continue;
      }
      if (typeof v !== 'function' || /^\s*class\b/.test(Function.prototype.toString.call(v))) continue;
      if (/^stylize|stylize.*(?:mesh|proto|obj|model|group)/i.test(k)) stylizers.push([k, v]);
      else if (/^apply.*(?:shader|toon|cel|style|material)/i.test(k)) matAppliers.push([k, v]);
      else if (/^(?:create|make|get|build).*material/i.test(k)) matFactories.push([k, v]);
      else if (/^(?:create|make|build).*(?:mesh|model|proto|obj|group|car|tree|prop)/i.test(k) && v.length === 0) objFactories.push([k, v]);
    }
    return { stylizers, matAppliers, matFactories, objFactories, directObjs, directMats };
  }

  async function runThreeShowcase(mod) {
    const found = findThreeStyleFns(mod);
    const hasAny =
      found.stylizers.length ||
      found.matAppliers.length ||
      found.matFactories.length ||
      found.objFactories.length ||
      found.directObjs.length ||
      found.directMats.length;
    if (!hasAny) return false;

    let THREE;
    try {
      THREE = await import('three');
    } catch (e) {
      console.warn('Could not import "three" for 3D showcase:', e.message);
      return false;
    }

    const stage = document.getElementById('tsrun-stage') || document.body;
    stage.innerHTML = '';
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'width:100%;height:100%;display:block;';
    stage.appendChild(canvas);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#22324d');
    scene.fog = new THREE.Fog('#22324d', 10, 26);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 2.2, 5.2);
    camera.lookAt(0, 0.65, 0);

    scene.add(new THREE.HemisphereLight('#c4d8ff', '#5d6b8a', 0.9));
    const sun = new THREE.DirectionalLight('#fff1d6', 2.2);
    sun.position.set(5, 8, 5);
    sun.castShadow = true;
    scene.add(sun);
    scene.add(new THREE.GridHelper(16, 16, '#3a547a', '#2c3d59'));

    let label = filePath;
    let activePreset = 'vehicle';
    let outlineOn = true;

    const buildShowcaseGroup = () => {
      const old = scene.getObjectByName('__tsr_showcase__');
      if (old) scene.remove(old);
      const grp = new THREE.Group();
      grp.name = '__tsr_showcase__';

      // Direct exported Object3D or 0-arg Object3D factory
      if (found.directObjs.length) {
        const [k, obj] = found.directObjs[0];
        label = k;
        grp.add(obj.clone ? obj.clone(true) : obj);
        scene.add(grp);
        return grp;
      }
      if (found.objFactories.length) {
        try {
          const [k, fn] = found.objFactories[0];
          const res = fn();
          if (res && res.isObject3D) {
            label = k + '()';
            grp.add(res);
            scene.add(grp);
            return grp;
          }
        } catch (err) {
          console.warn('Object3D factory skipped:', err.message);
        }
      }

      // Direct exported Material or 0-arg Material factory
      let customMat = found.directMats[0]?.[1] || null;
      if (!customMat && found.matFactories.length) {
        try {
          const res = found.matFactories[0][1]();
          if (res && res.isMaterial) {
            customMat = res;
            label = found.matFactories[0][0] + '()';
          }
        } catch (err) {
          console.warn('Material factory skipped:', err.message);
        }
      } else if (customMat) {
        label = found.directMats[0][0];
      }

      // Default 3D showcase subject (box + cabin + wheels + sphere)
      const bodyMat = customMat || new THREE.MeshStandardMaterial({ color: '#e82b31', roughness: 0.5, metalness: 0.1 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.65, 2.3), bodyMat);
      body.position.set(0, 0.55, 0);
      body.castShadow = true;
      grp.add(body);

      const cabin = new THREE.Mesh(
        new THREE.BoxGeometry(1.22, 0.5, 1.15),
        customMat || new THREE.MeshStandardMaterial({ color: '#f5f5f5', roughness: 0.45 }),
      );
      cabin.position.set(0, 1.1, -0.15);
      cabin.castShadow = true;
      grp.add(cabin);

      const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 14);
      wheelGeo.rotateZ(Math.PI / 2);
      const wheelMat = customMat || new THREE.MeshStandardMaterial({ color: '#2b2d38', roughness: 0.85 });
      for (const [wx, wz] of [[-0.82, 0.72], [0.82, 0.72], [-0.82, -0.72], [0.82, -0.72]]) {
        const w = new THREE.Mesh(wheelGeo, wheelMat);
        w.position.set(wx, 0.32, wz);
        grp.add(w);
      }

      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 18, 14),
        customMat || new THREE.MeshStandardMaterial({ color: '#ffc82c', roughness: 0.4 }),
      );
      orb.position.set(1.65, 0.48, -0.4);
      grp.add(orb);

      if (found.stylizers.length) {
        const [k, fn] = found.stylizers[0];
        label = k + '()';
        try {
          fn(grp, activePreset, { outline: outlineOn });
        } catch {
          try { fn(grp); } catch (e2) { console.error('Stylizer error:', e2); }
        }
      } else if (found.matAppliers.length) {
        const [k, fn] = found.matAppliers[0];
        label = k + '()';
        grp.traverse((o) => {
          if (o.isMesh && o.material?.isMeshStandardMaterial) {
            try { fn(o.material, activePreset); } catch { try { fn(o.material); } catch {} }
          }
        });
      }

      scene.add(grp);
      return grp;
    };

    buildShowcaseGroup();
    let yaw = 0.55;
    let pitch = 0.22;
    let dragging = false;
    let lx = 0, ly = 0;

    canvas.addEventListener('mousedown', (e) => { dragging = true; lx = e.clientX; ly = e.clientY; });
    window.addEventListener('mouseup', () => { dragging = false; });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      yaw += (e.clientX - lx) * 0.012;
      pitch = Math.max(-0.2, Math.min(1.1, pitch + (e.clientY - ly) * 0.01));
      lx = e.clientX; ly = e.clientY;
    });

    const buttons = [];
    if (found.stylizers.length || found.matAppliers.length) {
      for (const p of ['vehicle', 'prop', 'ground', 'road', 'ice']) {
        buttons.push({
          label: p,
          group: 'preset',
          active: p === activePreset,
          onClick: () => { activePreset = p; buildShowcaseGroup(); },
        });
      }
      if (found.stylizers.length) {
        buttons.push({
          label: 'Outline: ON',
          active: true,
          onClick: () => {
            outlineOn = !outlineOn;
            buildShowcaseGroup();
            const btn = document.querySelector('#__tsr_hud__ button:last-child');
            if (btn) { btn.textContent = outlineOn ? 'Outline: ON' : 'Outline: OFF'; btn.classList.toggle('active', outlineOn); }
          },
        });
      }
    }
    addHud('3D Live: ' + label, buttons);

    const resize = () => {
      const w = Math.max(1, stage.clientWidth || window.innerWidth);
      const h = Math.max(1, stage.clientHeight || window.innerHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', resize);
    resize();

    const loop = () => {
      if (!dragging) yaw += 0.008;
      const dist = 5.4;
      camera.position.set(Math.sin(yaw) * Math.cos(pitch) * dist, 1.0 + Math.sin(pitch) * dist, Math.cos(yaw) * Math.cos(pitch) * dist);
      camera.lookAt(0.25, 0.7, 0);
      renderer.render(scene, camera);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    console.info('[TS Run] Live Three.js preview via ' + label + ' — drag to orbit.');
    return true;
  }

  function runGenericTextureShowcase(mod) {
    const collected = [];
    const pushIfCanvasOrTex = (key, val) => {
      if (!val) return;
      if (val instanceof HTMLCanvasElement) {
        collected.push({ key, canvas: val });
      } else if (val?.image instanceof HTMLCanvasElement) {
        collected.push({ key, canvas: val.image });
      } else if (typeof val === 'object' && !Array.isArray(val) && !val.isObject3D) {
        for (const [subK, subV] of Object.entries(val)) {
          if (subV instanceof HTMLCanvasElement) collected.push({ key: key + '.' + subK, canvas: subV });
          else if (subV?.image instanceof HTMLCanvasElement) collected.push({ key: key + '.' + subK, canvas: subV.image });
        }
      }
    };

    for (const [k, v] of Object.entries(mod)) {
      if (v instanceof HTMLCanvasElement || v?.image instanceof HTMLCanvasElement) {
        pushIfCanvasOrTex(k, v);
      } else if (typeof v === 'function' && v.length === 0 && /texture|tex|noise|gradient|sprite|atlas/i.test(k) && !/^\s*class\b/.test(Function.prototype.toString.call(v))) {
        try {
          pushIfCanvasOrTex(k + '()', v());
        } catch (err) {
          console.warn('Texture factory ' + k + '() skipped:', err.message);
        }
      }
    }
    if (collected.length === 0) return false;

    const stage = document.getElementById('tsrun-stage') || document.body;
    stage.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'tsr-cards';
    for (const item of collected.slice(0, 32)) {
      const card = document.createElement('div');
      card.className = 'tsr-card';
      const title = document.createElement('strong');
      title.textContent = item.key;
      const preview = document.createElement('img');
      preview.className = 'tsr-tex';
      preview.src = item.canvas.toDataURL();
      const meta = document.createElement('span');
      meta.style.cssText = 'font-size:10.5px;color:#9a9a9a;';
      meta.textContent = item.canvas.width + '×' + item.canvas.height + ' px';
      card.append(title, preview, meta);
      wrap.appendChild(card);
    }
    stage.appendChild(wrap);
    addHud('Textures: ' + filePath + ' (' + collected.length + ')');
    console.info('[TS Run] Rendered ' + collected.length + ' generated texture/canvas output(s).');
    return true;
  }

  function runCatalogShowcase(mod) {
    const arrEntry = Object.entries(mod).find(([, v]) => Array.isArray(v) && v.length > 0 && typeof v[0] === 'object');
    if (!arrEntry) return false;
    const [arrName, list] = arrEntry;
    const stage = document.getElementById('tsrun-stage') || document.body;
    stage.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'tsr-cards';
    for (const item of list.slice(0, 24)) {
      const card = document.createElement('div');
      card.className = 'tsr-card';
      const title = document.createElement('strong');
      title.textContent = item.name || item.title || item.id || 'Item';
      card.appendChild(title);
      if (item.accentColor) {
        const sw = document.createElement('div');
        sw.className = 'tsr-swatch';
        sw.style.background = item.secondaryColor
          ? 'linear-gradient(90deg,' + item.accentColor + ',' + item.secondaryColor + ')'
          : item.accentColor;
        card.appendChild(sw);
      }
      if (item.tagline) {
        const p = document.createElement('div');
        p.style.cssText = 'font-size:11px;color:#aaa;';
        p.textContent = item.tagline;
        card.appendChild(p);
      }
      if (item.stats && typeof item.stats === 'object') {
        for (const [k, v] of Object.entries(item.stats)) {
          const row = document.createElement('div');
          row.style.cssText = 'font-size:10.5px;color:#bbb;display:flex;justify-content:space-between;';
          row.innerHTML = '<span>' + k.toUpperCase() + '</span><span>' + v + '</span>';
          const bar = document.createElement('div');
          bar.className = 'tsr-bar';
          const fill = document.createElement('div');
          fill.style.width = Math.max(0, Math.min(100, Number(v) || 0)) + '%';
          if (item.accentColor) fill.style.background = item.accentColor;
          bar.appendChild(fill);
          card.append(row, bar);
        }
      }
      wrap.appendChild(card);
    }
    stage.appendChild(wrap);
    addHud('Data: ' + arrName + ' (' + list.length + ')');
    console.info('[TS Run] Displayed ' + list.length + ' item(s) from ' + arrName + '.');
    return true;
  }

  function runAudioShowcase(mod) {
    const clsEntry = Object.entries(mod).find(([k, v]) => typeof v === 'function' && /audio|sound/i.test(k) && /^\s*class\b/.test(Function.prototype.toString.call(v)));
    if (!clsEntry) return false;
    const [clsName, Cls] = clsEntry;
    const inst = new Cls();
    window.__tsrun_instance = inst;
    const methods = Object.getOwnPropertyNames(Cls.prototype).filter((m) => m !== 'constructor' && typeof inst[m] === 'function');
    const stage = document.getElementById('tsrun-stage') || document.body;
    stage.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'tsr-cards';
    for (const m of methods) {
      const card = document.createElement('div');
      card.className = 'tsr-card';
      const title = document.createElement('strong');
      title.textContent = m + '()';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tsr-btn';
      btn.textContent = '▶ Call';
      btn.addEventListener('click', async () => {
        try {
          const r = await inst[m]();
          console.info(clsName + '.' + m + '() →', r);
        } catch (err) {
          console.error(clsName + '.' + m + '() failed:', err);
        }
      });
      card.append(title, btn);
      wrap.appendChild(card);
    }
    stage.appendChild(wrap);
    addHud('Audio Tester: ' + clsName);
    console.info('[TS Run] Instantiated ' + clsName + ' with ' + methods.length + ' method(s).');
    return true;
  }

  function runUiClassShowcase(mod) {
    const clsEntry = Object.entries(mod).find(([k, v]) => typeof v === 'function' && /ui/i.test(k) && /^\s*class\b/.test(Function.prototype.toString.call(v)));
    if (!clsEntry) return false;
    if (runMode !== 'host') {
      const stage = document.getElementById('tsrun-stage') || document.body;
      stage.innerHTML = '<div class="tsr-err">This script (' + filePath + ') controls the game\'s real HTML DOM.\nSwitch the dropdown above to "With Game HTML" and click ▶ Run TS to see it live!</div>';
      return true;
    }
    const [clsName, Cls] = clsEntry;
    const noop = () => {};
    const callbacks = new Proxy({}, { get: () => noop });
    try {
      const inst = new Cls(callbacks);
      window.__tsrun_instance = inst;
      if (typeof inst.setScreen === 'function') {
        addHud('UI Live: ' + clsName, ['title', 'playing', 'pause', 'countdown', 'results'].map((scr) => ({
          label: scr,
          group: 'scr',
          active: scr === 'title',
          onClick: () => { inst.setScreen(scr); console.info(clsName + '.setScreen(' + JSON.stringify(scr) + ')'); },
        })));
      }
      console.info('[TS Run] Instantiated ' + clsName + ' against Game HTML.');
    } catch (err) {
      console.error('Could not instantiate ' + clsName + ':', err);
    }
    return true;
  }

  function showSummaryCard(exportsList) {
    const stage = document.getElementById('tsrun-stage');
    if (!stage) return;
    // Keep canvas if the script itself drew on it
    const c = document.getElementById('game-canvas');
    if (c && c.getContext) {
      // Leave canvas alone if user is running main/game entry
      if (/(?:main|game|index)\.(?:ts|js|mjs)$/i.test(filePath)) return;
    }
    stage.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'tsr-cards';
    if (exportsList.length === 0) {
      const card = document.createElement('div');
      card.className = 'tsr-card';
      card.innerHTML = '<strong>Executed ' + filePath + '</strong><div style="font-size:11px;color:#9a9a9a;">Top-level code ran with no exports. Check Script Output below for logs.</div>';
      wrap.appendChild(card);
    } else {
      for (const ex of exportsList) {
        const card = document.createElement('div');
        card.className = 'tsr-card';
        const title = document.createElement('strong');
        title.textContent = ex.name + (ex.params ? '(' + ex.params + ')' : '');
        const kind = document.createElement('span');
        kind.style.cssText = 'font-size:10.5px;color:#89c4f8;';
        kind.textContent = ex.kind;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tsr-btn';
        btn.textContent = ex.kind === 'function' || ex.kind === 'class' ? '▶ Run Export' : 'Inspect Value';
        btn.addEventListener('click', () => {
          window.postMessage({ type: 'tsrun:call', name: ex.name, args: [] }, '*');
        });
        card.append(title, kind, btn);
        wrap.appendChild(card);
      }
    }
    stage.appendChild(wrap);
    addHud('Module: ' + filePath);
  }

  window.addEventListener('message', async (ev) => {
    const d = ev.data;
    if (!d || d.type !== 'tsrun:call') return;
    if (!loadedMod) {
      send({ type: 'tsrun:callResult', name: d.name, ok: false, result: 'Module not loaded yet.' });
      return;
    }
    const target = loadedMod[d.name];
    if (target === undefined) {
      send({ type: 'tsrun:callResult', name: d.name, ok: false, result: 'Export not found: ' + d.name });
      return;
    }
    try {
      const args = Array.isArray(d.args) ? d.args : [];
      if (typeof target === 'function') {
        const src = Function.prototype.toString.call(target);
        const isClass = /^\s*class\b/.test(src);
        const res = isClass ? new target(...args) : await target(...args);
        window.__tsrun_last = res;
        send({ type: 'tsrun:callResult', name: d.name, ok: true, result: safeStr(res) });
      } else {
        window.__tsrun_last = target;
        send({ type: 'tsrun:callResult', name: d.name, ok: true, result: safeStr(target) });
      }
    } catch (err) {
      send({ type: 'tsrun:callResult', name: d.name, ok: false, result: String(err?.stack || err) });
    }
  });

  const t0 = performance.now();
  try {
    loadedMod = await import(modUrl);
    window.__tsrun_mod = loadedMod;
    const ms = (performance.now() - t0).toFixed(1);
    const exportsList = summarizeExports(loadedMod);
    send({ type: 'tsrun:loaded', file: filePath, ok: true, ms, exports: exportsList });

    // Auto-run generic visual showcase matching what this module provides
    const handled =
      (await runThreeShowcase(loadedMod)) ||
      runGenericTextureShowcase(loadedMod) ||
      runCatalogShowcase(loadedMod) ||
      runAudioShowcase(loadedMod) ||
      runUiClassShowcase(loadedMod);
    if (!handled) showSummaryCard(exportsList);
  } catch (err) {
    const errText = String(err?.stack || err);
    const stage = document.getElementById('tsrun-stage') || document.body;
    const box = document.createElement('div');
    box.className = 'tsr-err';
    box.textContent = 'Failed to run ' + filePath + ':\n\n' + errText;
    stage.innerHTML = '';
    stage.appendChild(box);
    send({ type: 'tsrun:loaded', file: filePath, ok: false, error: errText, exports: [] });
  }
</script>`;

  let finalHtml;
  if (mode === 'host' && hostHtml) {
    const baseHref = `/preview/${entryHtml && entryHtml.includes('/') ? entryHtml.slice(0, entryHtml.lastIndexOf('/') + 1) : ''}`;
    let html = hostHtml;
    if (/<head[^>]*>/i.test(html)) {
      html = html.replace(/<head[^>]*>/i, (m) => `${m}\n<base href="${baseHref}" />`);
    }
    finalHtml = /<\/body>/i.test(html)
      ? html.replace(/<\/body>/i, `${runnerScript}\n</body>`)
      : `${html}\n${runnerScript}`;
  } else {
    finalHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <base href="/preview/" />
  ${importMapTag}
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      background: #141414;
      color: #d4d4d4;
      font-family: "Segoe UI", system-ui, sans-serif;
      overflow: auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    #tsrun-stage {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    #game-canvas {
      max-width: 100%;
      max-height: 100%;
      background: #1b1b1b;
      border: 1px solid #2e2e2e;
    }
  </style>
</head>
<body>
  <div id="tsrun-stage">
    <canvas id="game-canvas" width="640" height="360"></canvas>
  </div>
  ${runnerScript}
</body>
</html>`;
  }

  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(injectPreviewBridge(finalHtml));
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
    ...(activeProjectPath ? [`if (Test-Path '${activeProjectPath.replace(/'/g, "''")}') { $dlg.SelectedPath = '${activeProjectPath.replace(/'/g, "''")}' }`] : []),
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

function buildChildEnv({ javaHome = null, androidSdk = null } = {}) {
  const env = { ...process.env };
  const pathKey = Object.keys(env).find((k) => k.toLowerCase() === 'path') || 'PATH';
  const existingPath = env[pathKey] || '';
  for (const k of Object.keys(env)) {
    if (k.toLowerCase() === 'path') delete env[k];
  }

  const extras = [];
  const nodeDir = path.dirname(process.execPath);
  if (nodeDir && isDir(nodeDir)) extras.push(nodeDir);
  if (javaHome) {
    env.JAVA_HOME = javaHome;
    extras.push(path.join(javaHome, 'bin'));
  }
  if (androidSdk) {
    env.ANDROID_HOME = androidSdk;
    env.ANDROID_SDK_ROOT = androidSdk;
    extras.push(path.join(androidSdk, 'platform-tools'));
  }

  env[pathKey] = [...extras, existingPath].filter(Boolean).join(path.delimiter);
  return env;
}

const APP_ICON_EXTS = ['.png', '.jpg', '.jpeg', '.webp'];
const ANDROID_ICON_DENSITIES = [
  { dir: 'mipmap-mdpi', size: 48 },
  { dir: 'mipmap-hdpi', size: 72 },
  { dir: 'mipmap-xhdpi', size: 96 },
  { dir: 'mipmap-xxhdpi', size: 144 },
  { dir: 'mipmap-xxxhdpi', size: 192 },
];

function findDirEntryIgnoreCase(parentDir, targetName) {
  let entries;
  try {
    entries = fs.readdirSync(parentDir, { withFileTypes: true });
  } catch {
    return null;
  }
  const lower = targetName.toLowerCase();
  const match = entries.find((e) => e.name.toLowerCase() === lower);
  return match ? { path: path.join(parentDir, match.name), isDir: match.isDirectory() } : null;
}

function findIconInDir(dirPath) {
  let entries;
  try {
    entries = fs.readdirSync(dirPath, { withFileTypes: true });
  } catch {
    return null;
  }
  for (const ext of APP_ICON_EXTS) {
    const match = entries.find(
      (e) => e.isFile() && e.name.toLowerCase() === `icon${ext}`,
    );
    if (match) return path.join(dirPath, match.name);
  }
  return null;
}

function findProjectAppIcon(projectPath) {
  if (!projectPath || !isDir(projectPath)) return null;
  const assetsEntry = findDirEntryIgnoreCase(projectPath, 'assets');
  if (!assetsEntry || !assetsEntry.isDir) return null;
  const assetsDir = assetsEntry.path;

  // 1) Preferred direct locations inside assets/
  const direct = findIconInDir(assetsDir);
  if (direct) return direct;

  for (const subName of ['icons', 'icon']) {
    const subEntry = findDirEntryIgnoreCase(assetsDir, subName);
    if (subEntry && subEntry.isDir) {
      const subHit = findIconInDir(subEntry.path);
      if (subHit) return subHit;
    }
  }

  // 2) Recursive scan inside assets/ for any image named icon.{png,jpg,jpeg,webp}
  const candidates = [];
  function walk(dir, depth) {
    if (depth > 5) return;
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      if (ent.name.startsWith('.')) continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        walk(full, depth + 1);
      } else if (ent.isFile()) {
        const parsed = path.parse(ent.name);
        const ext = parsed.ext.toLowerCase();
        const extIdx = APP_ICON_EXTS.indexOf(ext);
        if (parsed.name.toLowerCase() === 'icon' && extIdx !== -1) {
          candidates.push({ path: full, depth, extIdx });
        }
      }
    }
  }
  walk(assetsDir, 0);

  if (candidates.length === 0) return null;
  candidates.sort((a, b) => a.depth - b.depth || a.extIdx - b.extIdx || a.path.localeCompare(b.path));
  return candidates[0].path;
}

function removeAdaptiveIconXmls(resDir) {
  const anyDpiDir = path.join(resDir, 'mipmap-anydpi-v26');
  for (const xmlName of ['ic_launcher.xml', 'ic_launcher_round.xml']) {
    const xmlPath = path.join(anyDpiDir, xmlName);
    if (fileExists(xmlPath)) {
      try {
        fs.unlinkSync(xmlPath);
      } catch {
        // ignore if locked/missing
      }
    }
  }
}

function resizeAndroidIconsWindows(srcPath, resDir) {
  const psScript = [
    "$ErrorActionPreference = 'Stop'",
    'Add-Type -AssemblyName System.Drawing',
    '$src = $env:PF_ICON_SRC',
    '$resDir = $env:PF_RES_DIR',
    '$densities = @(',
    "  @{ dir = 'mipmap-mdpi'; size = 48 },",
    "  @{ dir = 'mipmap-hdpi'; size = 72 },",
    "  @{ dir = 'mipmap-xhdpi'; size = 96 },",
    "  @{ dir = 'mipmap-xxhdpi'; size = 144 },",
    "  @{ dir = 'mipmap-xxxhdpi'; size = 192 }",
    ')',
    '$img = [System.Drawing.Image]::FromFile($src)',
    'try {',
    '  foreach ($d in $densities) {',
    '    $outDir = Join-Path $resDir $d.dir',
    '    New-Item -ItemType Directory -Force -Path $outDir | Out-Null',
    '    $sz = [int]$d.size',
    '    $bmp = New-Object System.Drawing.Bitmap($sz, $sz, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)',
    '    try {',
    '      $g = [System.Drawing.Graphics]::FromImage($bmp)',
    '      try {',
    '        $g.Clear([System.Drawing.Color]::Transparent)',
    '        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic',
    '        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality',
    '        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality',
    '        $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality',
    '        $ratio = [Math]::Min($sz / [double]$img.Width, $sz / [double]$img.Height)',
    '        $drawW = [Math]::Max(1, [int][Math]::Round($img.Width * $ratio))',
    '        $drawH = [Math]::Max(1, [int][Math]::Round($img.Height * $ratio))',
    '        $drawX = [int][Math]::Floor(($sz - $drawW) / 2.0)',
    '        $drawY = [int][Math]::Floor(($sz - $drawH) / 2.0)',
    '        $g.DrawImage($img, $drawX, $drawY, $drawW, $drawH)',
    '      } finally {',
    '        $g.Dispose()',
    '      }',
    "      $bmp.Save((Join-Path $outDir 'ic_launcher.png'), [System.Drawing.Imaging.ImageFormat]::Png)",
    "      $bmp.Save((Join-Path $outDir 'ic_launcher_round.png'), [System.Drawing.Imaging.ImageFormat]::Png)",
    '    } finally {',
    '      $bmp.Dispose()',
    '    }',
    '  }',
    '} finally {',
    '  $img.Dispose()',
    '}',
  ].join('\n');

  return new Promise((resolve, reject) => {
    execFile(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-Command', psScript],
      {
        windowsHide: true,
        env: { ...process.env, PF_ICON_SRC: srcPath, PF_RES_DIR: resDir },
      },
      (err, _stdout, stderr) => {
        if (err) {
          reject(new Error((stderr || err.message || 'PowerShell resize failed').trim()));
        } else {
          resolve();
        }
      },
    );
  });
}

async function applyAndroidAppIcon(androidDir, iconPath) {
  const resDir = path.join(androidDir, 'app', 'src', 'main', 'res');
  if (!isDir(resDir)) {
    emitLog('warn', `Android res directory not found at ${resDir}; skipping custom app icon.`);
    return false;
  }

  const ext = path.extname(iconPath).toLowerCase();

  if (IS_WIN) {
    try {
      await resizeAndroidIconsWindows(iconPath, resDir);
      removeAdaptiveIconXmls(resDir);
      return true;
    } catch (err) {
      emitLog('warn', `Could not resize icon (${path.basename(iconPath)}): ${err.message}`);
    }
  }

  // Fallback: direct copy for PNG images when resizing is unavailable
  if (ext === '.png') {
    for (const d of ANDROID_ICON_DENSITIES) {
      const outDir = path.join(resDir, d.dir);
      fs.mkdirSync(outDir, { recursive: true });
      fs.copyFileSync(iconPath, path.join(outDir, 'ic_launcher.png'));
      fs.copyFileSync(iconPath, path.join(outDir, 'ic_launcher_round.png'));
    }
    removeAdaptiveIconXmls(resDir);
    emitLog('warn', 'Applied PNG app icon without resizing (consider using a square PNG).');
    return true;
  }

  emitLog('warn', `Cannot apply ${ext} icon without image conversion — using default Android icon. Use icon.png for best compatibility.`);
  return false;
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

  const nodeDir = path.dirname(process.execPath);
  const npmBin = await findExecutable(IS_WIN ? 'npm.cmd' : 'npm', [path.join(nodeDir, IS_WIN ? 'npm.cmd' : 'npm')]);
  const npxBin = await findExecutable(IS_WIN ? 'npx.cmd' : 'npx', [path.join(nodeDir, IS_WIN ? 'npx.cmd' : 'npx')]);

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

    const env = buildChildEnv({ javaHome, androidSdk });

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

    // Apply custom app icon from assets/ (icon.png / icon.jpg / icon.jpeg / icon.webp) if present
    const customIcon = findProjectAppIcon(projectPath);
    if (customIcon) {
      const relIcon = toPosix(path.relative(projectPath, customIcon));
      broadcastEvent('buildStatus', { running: true, phase: 'applying app icon' });
      emitLog('info', `Applying custom app icon: ${relIcon}`);
      const applied = await applyAndroidAppIcon(androidDir, customIcon);
      if (applied) {
        emitLog('success', `Custom app icon applied from ${relIcon}`);
      } else {
        emitLog('info', 'Continuing build with default Android icon.');
      }
    } else {
      emitLog('info', 'No custom icon found in assets/ (icon.png/jpg/webp) — building with default icon.');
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

const SKIP_SCENE_JSON_NAMES = new Set([
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  'jsconfig.json',
  'capacitor.config.json',
  'pillowfort.scene.json',
]);

function roundNum(n, places = 4) {
  const v = Number(n);
  if (!Number.isFinite(v)) return 0;
  const f = Math.pow(10, places);
  return Math.round(v * f) / f;
}

function readVec3Like(val, defaultVal = 0) {
  if (Array.isArray(val) && val.length >= 2) {
    return {
      vec: { x: roundNum(val[0]), y: roundNum(val[1]), z: roundNum(val[2] ?? defaultVal) },
      shape: val.length >= 3 ? 'arr3' : 'arr2',
    };
  }
  if (val && typeof val === 'object' && ('x' in val || 'y' in val)) {
    const hasZ = 'z' in val;
    return {
      vec: { x: roundNum(val.x ?? 0), y: roundNum(val.y ?? 0), z: roundNum(hasZ ? val.z : defaultVal) },
      shape: hasZ ? 'obj3' : 'obj2',
    };
  }
  return null;
}

function writeVec3Like(orig, vec, shape) {
  const x = roundNum(vec.x);
  const y = roundNum(vec.y);
  const z = roundNum(vec.z);
  if (shape === 'arr3') return [x, y, z];
  if (shape === 'arr2') return z !== 0 ? [x, y, z] : [x, y];
  if (shape === 'obj2') return z !== 0 ? { ...(orig || {}), x, y, z } : { ...(orig || {}), x, y };
  return { ...(orig || {}), x, y, z };
}

function extractElementFromObj(obj, filePath, jsonPointer, index) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return null;

  // Detect position
  let position = null;
  let posField = null;
  let posShape = 'obj3';
  let is2D = false;

  const posKeys = ['position', 'pos', 'translation', 'location'];
  for (const k of posKeys) {
    if (obj[k] !== undefined) {
      const parsed = readVec3Like(obj[k], 0);
      if (parsed) {
        position = parsed.vec;
        posField = k;
        posShape = parsed.shape;
        is2D = parsed.shape === 'obj2' || parsed.shape === 'arr2';
        break;
      }
    }
  }
  if (!position && obj.transform && typeof obj.transform === 'object') {
    for (const k of ['position', 'pos', 'translation']) {
      if (obj.transform[k] !== undefined) {
        const parsed = readVec3Like(obj.transform[k], 0);
        if (parsed) {
          position = parsed.vec;
          posField = `transform.${k}`;
          posShape = parsed.shape;
          is2D = parsed.shape === 'obj2' || parsed.shape === 'arr2';
          break;
        }
      }
    }
  }
  if (!position && typeof obj.x === 'number' && typeof obj.y === 'number') {
    const hasZ = typeof obj.z === 'number';
    position = { x: roundNum(obj.x), y: roundNum(obj.y), z: roundNum(hasZ ? obj.z : 0) };
    posField = '__flat__';
    posShape = hasZ ? 'flat3' : 'flat2';
    is2D = !hasZ;
  }

  if (!position) return null;

  // Detect rotation
  let rotation = { x: 0, y: 0, z: 0 };
  let rotField = null;
  let rotShape = 'obj3';
  const rotSource = obj.rotation !== undefined ? ['rotation', obj.rotation]
    : obj.rot !== undefined ? ['rot', obj.rot]
    : obj.transform?.rotation !== undefined ? ['transform.rotation', obj.transform.rotation]
    : null;
  if (rotSource) {
    const [rk, rv] = rotSource;
    if (typeof rv === 'number') {
      rotation = { x: 0, y: 0, z: roundNum(rv) };
      rotField = rk;
      rotShape = 'scalar';
    } else {
      const parsed = readVec3Like(rv, 0);
      if (parsed) {
        rotation = parsed.vec;
        rotField = rk;
        rotShape = parsed.shape;
      }
    }
  }

  // Detect scale
  let scale = { x: 1, y: 1, z: 1 };
  let scaleField = null;
  let scaleShape = 'obj3';
  const scaleSource = obj.scale !== undefined ? ['scale', obj.scale]
    : obj.transform?.scale !== undefined ? ['transform.scale', obj.transform.scale]
    : null;
  if (scaleSource) {
    const [sk, sv] = scaleSource;
    if (typeof sv === 'number') {
      scale = { x: roundNum(sv), y: roundNum(sv), z: roundNum(sv) };
      scaleField = sk;
      scaleShape = 'scalar';
    } else {
      const parsed = readVec3Like(sv, 1);
      if (parsed) {
        scale = parsed.vec;
        scaleField = sk;
        scaleShape = parsed.shape;
      }
    }
  }

  // Editable primitive properties
  const skipPropKeys = new Set(['position', 'pos', 'translation', 'location', 'rotation', 'rot', 'scale', 'transform', 'x', 'y', 'z']);
  const props = {};
  for (const [k, v] of Object.entries(obj)) {
    if (skipPropKeys.has(k)) continue;
    if (v === null || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
      props[k] = v;
    }
  }

  const name = String(obj.name || obj.id || obj.label || obj.type || `Element ${index}`);
  const type = String(obj.type || obj.kind || obj.category || (is2D ? '2D Object' : '3D Object'));

  return {
    id: `json:${filePath}:${jsonPointer.join('/')}`,
    sourceType: 'json-element',
    filePath,
    jsonPointer,
    name,
    type,
    is2D,
    visible: obj.visible !== false,
    position,
    rotation,
    scale,
    meta: { posField, posShape, rotField, rotShape, scaleField, scaleShape },
    properties: props,
  };
}

function eulerDegToQuat(rxDeg, ryDeg, rzDeg) {
  const rx = (Number(rxDeg) || 0) * Math.PI / 360;
  const ry = (Number(ryDeg) || 0) * Math.PI / 360;
  const rz = (Number(rzDeg) || 0) * Math.PI / 360;
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const cz = Math.cos(rz), sz = Math.sin(rz);
  return [
    sx * cy * cz + cx * sy * sz,
    cx * sy * cz - sx * cy * sz,
    cx * cy * sz + sx * sy * cz,
    cx * cy * cz - sx * sy * sz,
  ];
}

function readSceneManifest() {
  const manifestPath = path.join(path.resolve(activeProjectPath), 'pillowfort.scene.json');
  if (!fileExists(manifestPath)) return { version: 1, objects: {} };
  try {
    const parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    if (parsed && typeof parsed === 'object') {
      return { version: 1, objects: parsed.objects && typeof parsed.objects === 'object' ? parsed.objects : {} };
    }
  } catch {
    // ignore corrupt manifest
  }
  return { version: 1, objects: {} };
}

function discoverSceneData() {
  const root = path.resolve(activeProjectPath);
  const manifest = readSceneManifest();
  const jsonElements = [];
  const sceneFiles = [];

  function walkJson(dir, depth) {
    if (depth > 5 || jsonElements.length > 400) return;
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      if (shouldSkipBrowserEntry(ent.name, false)) continue;
      const abs = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        walkJson(abs, depth + 1);
      } else if (ent.isFile() && ent.name.toLowerCase().endsWith('.json')) {
        if (SKIP_SCENE_JSON_NAMES.has(ent.name.toLowerCase())) continue;
        let st;
        try { st = fs.statSync(abs); } catch { continue; }
        if (st.size > 2 * 1024 * 1024) continue;
        let data;
        try { data = JSON.parse(fs.readFileSync(abs, 'utf8')); } catch { continue; }
        const rel = toPosix(path.relative(root, abs));
        let foundInFile = 0;

        const scanNode = (val, ptr, nodeDepth) => {
          if (nodeDepth > 4 || jsonElements.length > 400) return;
          if (Array.isArray(val)) {
            for (let i = 0; i < val.length; i++) {
              const el = extractElementFromObj(val[i], rel, [...ptr, i], i);
              if (el) {
                jsonElements.push(el);
                foundInFile++;
              } else if (val[i] && typeof val[i] === 'object') {
                scanNode(val[i], [...ptr, i], nodeDepth + 1);
              }
            }
          } else if (val && typeof val === 'object') {
            for (const [k, v] of Object.entries(val)) {
              if (Array.isArray(v) || (v && typeof v === 'object' && !['position', 'pos', 'rotation', 'rot', 'scale', 'transform'].includes(k))) {
                const el = !Array.isArray(v) ? extractElementFromObj(v, rel, [...ptr, k], 0) : null;
                if (el) {
                  jsonElements.push(el);
                  foundInFile++;
                } else {
                  scanNode(v, [...ptr, k], nodeDepth + 1);
                }
              }
            }
          }
        };

        scanNode(data, [], 0);
        if (foundInFile > 0) {
          sceneFiles.push({ path: rel, count: foundInFile });
        }
      }
    }
  }

  walkJson(root, 0);
  return { manifest, sceneFiles, jsonElements };
}

function getNestedRef(rootObj, pathArr) {
  let cur = rootObj;
  for (const key of pathArr) {
    if (cur == null || typeof cur !== 'object') return undefined;
    cur = cur[key];
  }
  return cur;
}

function setNestedField(obj, dottedKey, value) {
  const parts = dottedKey.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = value;
}

function getNestedField(obj, dottedKey) {
  const parts = dottedKey.split('.');
  let cur = obj;
  for (const k of parts) {
    if (cur == null || typeof cur !== 'object') return undefined;
    cur = cur[k];
  }
  return cur;
}

function saveSceneElement(payload) {
  const { sourceType } = payload || {};

  if (sourceType === 'json-element') {
    const target = resolveSafeProjectPath(payload.filePath);
    if (!fileExists(target)) throw new Error(`File not found: ${payload.filePath}`);
    const data = JSON.parse(fs.readFileSync(target, 'utf8'));
    const elObj = getNestedRef(data, payload.jsonPointer || []);
    if (!elObj || typeof elObj !== 'object') throw new Error('Element pointer no longer exists in JSON file');

    const meta = payload.meta || {};
    if (payload.name !== undefined && 'name' in elObj) elObj.name = payload.name;
    if (payload.visible !== undefined && ('visible' in elObj || payload.visible === false)) {
      elObj.visible = Boolean(payload.visible);
    }

    if (payload.position) {
      if (meta.posField === '__flat__' || (!meta.posField && typeof elObj.x === 'number' && typeof elObj.y === 'number')) {
        elObj.x = roundNum(payload.position.x);
        elObj.y = roundNum(payload.position.y);
        if (meta.posShape === 'flat3' || 'z' in elObj || Number(payload.position.z) !== 0) {
          elObj.z = roundNum(payload.position.z);
        }
      } else {
        const pf = meta.posField || 'position';
        const orig = getNestedField(elObj, pf);
        setNestedField(elObj, pf, writeVec3Like(orig, payload.position, meta.posShape || 'obj3'));
      }
    }

    if (payload.rotation) {
      const rf = meta.rotField || 'rotation';
      const orig = getNestedField(elObj, rf);
      if (meta.rotShape === 'scalar') {
        setNestedField(elObj, rf, roundNum(payload.rotation.z));
      } else if (orig !== undefined || Number(payload.rotation.x) || Number(payload.rotation.y) || Number(payload.rotation.z)) {
        setNestedField(elObj, rf, writeVec3Like(orig, payload.rotation, meta.rotShape || 'obj3'));
      }
    }

    if (payload.scale) {
      const sf = meta.scaleField || 'scale';
      const orig = getNestedField(elObj, sf);
      if (meta.scaleShape === 'scalar') {
        setNestedField(elObj, sf, roundNum(payload.scale.x));
      } else if (orig !== undefined || Number(payload.scale.x) !== 1 || Number(payload.scale.y) !== 1 || Number(payload.scale.z) !== 1) {
        setNestedField(elObj, sf, writeVec3Like(orig, payload.scale, meta.scaleShape || 'obj3'));
      }
    }

    if (payload.properties && typeof payload.properties === 'object') {
      for (const [k, v] of Object.entries(payload.properties)) {
        elObj[k] = v;
      }
    }

    fs.writeFileSync(target, JSON.stringify(data, null, 2) + '\n', 'utf8');
    emitLog('success', `Saved element "${payload.name || ''}" → ${payload.filePath}`, 'editor');
    return { ok: true, savedTo: payload.filePath };
  }

  if (sourceType === 'gltf-node') {
    const target = resolveSafeProjectPath(payload.filePath);
    if (!fileExists(target)) throw new Error(`glTF file not found: ${payload.filePath}`);
    const gltf = JSON.parse(fs.readFileSync(target, 'utf8'));
    const node = gltf.nodes?.[payload.nodeIndex];
    if (!node) throw new Error(`Node index ${payload.nodeIndex} not found in ${payload.filePath}`);

    if (payload.name !== undefined) node.name = String(payload.name);
    if (payload.position) {
      node.translation = [roundNum(payload.position.x), roundNum(payload.position.y), roundNum(payload.position.z)];
    }
    if (payload.rotation) {
      node.rotation = eulerDegToQuat(payload.rotation.x, payload.rotation.y, payload.rotation.z).map((n) => roundNum(n, 5));
    }
    if (payload.scale) {
      node.scale = [roundNum(payload.scale.x), roundNum(payload.scale.y), roundNum(payload.scale.z)];
    }
    // Remove matrix if TRS was written directly
    if (node.matrix && (payload.position || payload.rotation || payload.scale)) {
      delete node.matrix;
    }
    fs.writeFileSync(target, JSON.stringify(gltf, null, 2) + '\n', 'utf8');
    emitLog('success', `Saved glTF node "${node.name || payload.nodeIndex}" → ${payload.filePath}`, 'editor');
    return { ok: true, savedTo: payload.filePath };
  }

  if (sourceType === 'scene-manifest') {
    const manifestPath = path.join(path.resolve(activeProjectPath), 'pillowfort.scene.json');
    const manifest = readSceneManifest();
    const key = String(payload.key || payload.filePath || '').trim();
    if (!key) throw new Error('Object key is required');
    manifest.objects[key] = {
      name: payload.name ?? key.split('/').pop(),
      visible: payload.visible !== false,
      position: {
        x: roundNum(payload.position?.x ?? 0),
        y: roundNum(payload.position?.y ?? 0),
        z: roundNum(payload.position?.z ?? 0),
      },
      rotation: {
        x: roundNum(payload.rotation?.x ?? 0),
        y: roundNum(payload.rotation?.y ?? 0),
        z: roundNum(payload.rotation?.z ?? 0),
      },
      scale: {
        x: roundNum(payload.scale?.x ?? 1),
        y: roundNum(payload.scale?.y ?? 1),
        z: roundNum(payload.scale?.z ?? 1),
      },
      ...(payload.properties && typeof payload.properties === 'object' ? { properties: payload.properties } : {}),
    };
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
    emitLog('success', `Saved transform for "${manifest.objects[key].name}" → pillowfort.scene.json`, 'editor');
    return { ok: true, savedTo: 'pillowfort.scene.json', entry: manifest.objects[key] };
  }

  throw new Error(`Unknown sourceType: ${sourceType}`);
}

function buildReferenceGraph() {
  const root = path.resolve(activeProjectPath);
  const allFiles = [];
  const fileSet = new Set();
  const fileByLower = new Map();
  const nodeMap = new Map();
  const edges = [];
  const edgeSeen = new Set();

  function walk(dir, depth) {
    if (depth > 8 || allFiles.length > 2000) return;
    let entries;
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const ent of entries) {
      if (shouldSkipBrowserEntry(ent.name, false)) continue;
      const abs = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        walk(abs, depth + 1);
      } else if (ent.isFile()) {
        const rel = toPosix(path.relative(root, abs));
        let size = 0;
        try { size = fs.statSync(abs).size; } catch {}
        const category = classifyFile(ent.name);
        allFiles.push({ path: rel, abs, name: ent.name, ext: path.extname(ent.name).toLowerCase(), category, size });
        fileSet.add(rel);
        fileByLower.set(rel.toLowerCase(), rel);
        nodeMap.set(rel, {
          id: rel,
          label: ent.name,
          category,
          size,
          external: false,
          missing: false,
          inCount: 0,
          outCount: 0,
          missingCount: 0,
        });
      }
    }
  }
  walk(root, 0);

  function addEdge(from, to, kind, { external = false, missing = false } = {}) {
    if (!from || !to || from === to) return;
    const key = `${from}=>${to}:${kind}`;
    if (edgeSeen.has(key)) return;
    edgeSeen.add(key);

    if (!nodeMap.has(to)) {
      nodeMap.set(to, {
        id: to,
        label: external ? to : path.basename(to),
        category: external ? 'external' : (missing ? 'missing' : classifyFile(to)),
        size: 0,
        external,
        missing,
        inCount: 0,
        outCount: 0,
        missingCount: 0,
      });
    }
    edges.push({ from, to, kind, external, missing });
    const srcNode = nodeMap.get(from);
    const dstNode = nodeMap.get(to);
    if (srcNode) {
      srcNode.outCount++;
      if (missing) srcNode.missingCount++;
    }
    if (dstNode) dstNode.inCount++;
  }

  function resolveLocalRef(fromRel, rawRef) {
    const cleaned = String(rawRef || '').trim().split(/[?#]/)[0];
    if (!cleaned || cleaned.startsWith('data:') || cleaned.startsWith('blob:') || cleaned.startsWith('mailto:') || cleaned.startsWith('#')) {
      return null;
    }
    if (/^https?:\/\//i.test(cleaned)) {
      return { id: cleaned, external: true, missing: false };
    }
    // Check if relative or root-relative local file
    let baseRel;
    if (cleaned.startsWith('/')) {
      baseRel = cleaned.replace(/^\/+/, '');
    } else if (cleaned.startsWith('./') || cleaned.startsWith('../')) {
      const fromDir = path.posix.dirname(fromRel);
      baseRel = path.posix.normalize(fromDir === '.' ? cleaned : `${fromDir}/${cleaned}`);
    } else {
      // Try relative to current file first, then project root
      const fromDir = path.posix.dirname(fromRel);
      const tryFromDir = fromDir === '.' ? cleaned : path.posix.normalize(`${fromDir}/${cleaned}`);
      const cands = [tryFromDir, path.posix.normalize(cleaned)];
      for (const c of cands) {
        const hit = tryResolveWithExts(c);
        if (hit) return { id: hit, external: false, missing: false };
      }
      // Bare package import (e.g. @pillowfort/web-kit/audio, three)
      if (/^@?[a-zA-Z0-9_-]+(\/[a-zA-Z0-9_.-]+)*$/.test(cleaned) && !cleaned.includes('.')) {
        return { id: cleaned, external: true, missing: false };
      }
      if (cleaned.startsWith('@')) {
        return { id: cleaned, external: true, missing: false };
      }
      return { id: tryFromDir, external: false, missing: true };
    }

    const hit = tryResolveWithExts(baseRel);
    if (hit) return { id: hit, external: false, missing: false };
    return { id: baseRel, external: false, missing: true };
  }

  function tryResolveWithExts(relNoExt) {
    const exts = ['', '.ts', '.tsx', '.mts', '.js', '.mjs', '.cjs', '.json', '.css', '.html', '/index.ts', '/index.js', '/index.html'];
    for (const ext of exts) {
      const cand = relNoExt + ext;
      if (fileSet.has(cand)) return cand;
      const lowerHit = fileByLower.get(cand.toLowerCase());
      if (lowerHit) return lowerHit;
    }
    return null;
  }

  const assetExtRe = /\.(png|jpe?g|webp|gif|svg|ico|glb|gltf|obj|fbx|wav|mp3|ogg|m4a|flac|ttf|otf|woff2?|css|json|html?|mp4|webm)$/i;

  for (const f of allFiles) {
    if (f.size > 2 * 1024 * 1024) continue;

    if (['.js', '.mjs', '.cjs', '.ts', '.tsx', '.jsx', '.mts'].includes(f.ext)) {
      let text = '';
      try { text = fs.readFileSync(f.abs, 'utf8'); } catch { continue; }
      // Strip comments lightly
      text = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
      const importRe = /\b(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?['"]([^'"]+)['"]|\brequire\s*\(\s*['"]([^'"]+)['"]\s*\)|\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g;
      let m;
      while ((m = importRe.exec(text)) !== null) {
        const ref = m[1] || m[2] || m[3];
        if (!ref) continue;
        const resolved = resolveLocalRef(f.path, ref);
        if (resolved) addEdge(f.path, resolved.id, resolved.external ? 'external' : 'import', resolved);
      }
      // String literals referencing project asset files
      const strRe = /['"]([^'"\r\n]{2,140})['"]/g;
      while ((m = strRe.exec(text)) !== null) {
        const val = m[1];
        if (!assetExtRe.test(val) || val.includes(' ') || val.startsWith('http')) continue;
        const resolved = resolveLocalRef(f.path, val);
        if (resolved && !resolved.missing && !resolved.external) {
          addEdge(f.path, resolved.id, 'asset', resolved);
        }
      }
    } else if (f.ext === '.html' || f.ext === '.htm') {
      let text = '';
      try { text = fs.readFileSync(f.abs, 'utf8'); } catch { continue; }
      const attrRe = /<(script|link|img|source|audio|video|iframe)\b[^>]*?\b(src|href)\s*=\s*["']([^"']+)["']/gi;
      let m;
      while ((m = attrRe.exec(text)) !== null) {
        const tag = m[1].toLowerCase();
        const ref = m[3];
        const kind = tag === 'script' ? 'script' : tag === 'link' ? 'style' : 'media';
        const resolved = resolveLocalRef(f.path, ref);
        if (resolved) addEdge(f.path, resolved.id, resolved.external ? 'external' : kind, resolved);
      }
      // importmap entries
      const mapRe = /<script[^>]*type=["']importmap["'][^>]*>([\s\S]*?)<\/script>/gi;
      while ((m = mapRe.exec(text)) !== null) {
        try {
          const parsed = JSON.parse(m[1]);
          for (const [, target] of Object.entries(parsed.imports || {})) {
            if (typeof target === 'string') {
              const resolved = resolveLocalRef(f.path, target);
              if (resolved) addEdge(f.path, resolved.id, resolved.external ? 'external' : 'import', resolved);
            }
          }
        } catch {}
      }
    } else if (f.ext === '.css' || f.ext === '.scss') {
      let text = '';
      try { text = fs.readFileSync(f.abs, 'utf8'); } catch { continue; }
      const urlRe = /url\(\s*["']?([^"')]+)["']?\s*\)|@import\s+["']([^"']+)["']/gi;
      let m;
      while ((m = urlRe.exec(text)) !== null) {
        const ref = m[1] || m[2];
        const resolved = resolveLocalRef(f.path, ref);
        if (resolved) addEdge(f.path, resolved.id, resolved.external ? 'external' : (m[2] ? 'style' : 'asset'), resolved);
      }
    } else if (f.ext === '.gltf') {
      try {
        const gltf = JSON.parse(fs.readFileSync(f.abs, 'utf8'));
        for (const buf of gltf.buffers || []) {
          if (buf.uri && !buf.uri.startsWith('data:')) {
            const resolved = resolveLocalRef(f.path, buf.uri);
            if (resolved) addEdge(f.path, resolved.id, 'asset', resolved);
          }
        }
        for (const img of gltf.images || []) {
          if (img.uri && !img.uri.startsWith('data:')) {
            const resolved = resolveLocalRef(f.path, img.uri);
            if (resolved) addEdge(f.path, resolved.id, 'asset', resolved);
          }
        }
      } catch {}
    } else if (f.ext === '.json') {
      let data;
      try { data = JSON.parse(fs.readFileSync(f.abs, 'utf8')); } catch { continue; }
      const walkJson = (val, depth) => {
        if (depth > 6) return;
        if (typeof val === 'string' && assetExtRe.test(val) && !val.includes(' ')) {
          const resolved = resolveLocalRef(f.path, val);
          if (resolved && !resolved.external) addEdge(f.path, resolved.id, 'json', resolved);
        } else if (Array.isArray(val)) {
          for (const it of val) walkJson(it, depth + 1);
        } else if (val && typeof val === 'object') {
          for (const v of Object.values(val)) walkJson(v, depth + 1);
        }
      };
      walkJson(data, 0);
    }
  }

  const nodes = Array.from(nodeMap.values()).sort((a, b) => {
    if (a.external !== b.external) return a.external ? 1 : -1;
    if (a.missing !== b.missing) return a.missing ? -1 : 1;
    return a.id.localeCompare(b.id, undefined, { sensitivity: 'base' });
  });

  const stats = {
    totalFiles: allFiles.length,
    totalNodes: nodes.length,
    totalEdges: edges.length,
    missingCount: edges.filter((e) => e.missing).length,
    externalCount: nodes.filter((n) => n.external).length,
    unusedCount: nodes.filter((n) => !n.external && !n.missing && n.inCount === 0 && n.category !== 'html').length,
  };

  return { nodes, edges, stats };
}

const STORAGE_SCAN_EXTS = new Set(['.ts', '.tsx', '.mts']);

function discoverProjectStorageKeys() {
  if (!activeProjectPath) return { keys: [] };
  const root = path.resolve(activeProjectPath);
  const found = new Map(); // key -> { key, source, refs: [] }
  let scannedFiles = 0;

  const addKey = (key, source, relPath, line) => {
    const clean = String(key || '').trim();
    if (!clean || clean.length > 160) return;
    if (/^(https?:|\/|\.\.?\/)/i.test(clean)) return;
    let entry = found.get(clean);
    if (!entry) {
      entry = { key: clean, source, refs: [] };
      found.set(clean, entry);
    } else if (entry.source === 'const' && source !== 'const') {
      entry.source = source;
    }
    if (entry.refs.length < 6 && !entry.refs.some((r) => r.file === relPath && r.line === line)) {
      entry.refs.push({ file: relPath, line });
    }
  };

  function walk(dir, depth) {
    if (depth > 8 || scannedFiles > 2500) return;
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      if (scannedFiles > 2500) return;
      if (shouldSkipBrowserEntry(ent.name, false)) continue;
      const abs = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        walk(abs, depth + 1);
      } else if (ent.isFile()) {
        const ext = path.extname(ent.name).toLowerCase();
        if (!STORAGE_SCAN_EXTS.has(ext)) continue;
        // Skip huge generated/minified bundles except keep normal code files
        let st;
        try {
          st = fs.statSync(abs);
          if (st.size > 1024 * 1024) continue;
        } catch {
          continue;
        }
        scannedFiles++;
        let src;
        try {
          src = fs.readFileSync(abs, 'utf8');
        } catch {
          continue;
        }
        const rel = toPosix(path.relative(root, abs));
        const lineOf = (offset) => src.slice(0, offset).split('\n').length;

        // Pass 1: collect string constants in this file so identifier lookups resolve cleanly
        const constMap = new Map();
        const constRe = /\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*(?::\s*string\s*)?=\s*(['"`])([^'"`\\]{1,120})\2/g;
        let m;
        while ((m = constRe.exec(src)) !== null) {
          const [, name, , val] = m;
          constMap.set(name, val);
          if (/(?:STORAGE|SAVE_KEY|CACHE_KEY|PREF_KEY|_STORAGE_KEY)/i.test(name)) {
            addKey(val, 'localStorage', rel, lineOf(m.index));
          }
        }

        // Pass 2: localStorage / sessionStorage direct calls
        const webStorageRe = /\b(localStorage|sessionStorage)\s*\.\s*(?:getItem|setItem|removeItem)\s*\(\s*(?:(['"`])([^'"`\\]{1,160})\2|([A-Za-z_$][\w$]*))/g;
        while ((m = webStorageRe.exec(src)) !== null) {
          const source = m[1];
          const lit = m[3];
          const ident = m[4];
          if (lit) addKey(lit, source, rel, lineOf(m.index));
          else if (ident && constMap.has(ident)) addKey(constMap.get(ident), source, rel, lineOf(m.index));
        }

        // Pass 3: Pillowfort platform helpers loadState / saveState / clearState / deleteState
        const pfRe = /\b(?:loadState|saveState|clearState|deleteState|readStorage|writeStorage)\s*\(\s*(?:(['"`])([^'"`\\]{1,160})\1|([A-Za-z_$][\w$]*))/g;
        while ((m = pfRe.exec(src)) !== null) {
          const lit = m[2];
          const ident = m[3];
          if (lit) addKey(lit, 'localStorage', rel, lineOf(m.index));
          else if (ident && constMap.has(ident)) addKey(constMap.get(ident), 'localStorage', rel, lineOf(m.index));
        }

        // Pass 4: config properties like muteStorageKey: 'my_game_muted'
        const propRe = /\b(?:[A-Za-z]*[Ss]torageKey|[A-Za-z]*[Ss]aveKey|persistKey|stateKey)\s*:\s*(['"`])([^'"`\\]{1,160})\1/g;
        while ((m = propRe.exec(src)) !== null) {
          addKey(m[2], 'localStorage', rel, lineOf(m.index));
        }
      }
    }
  }

  walk(root, 0);
  const keys = Array.from(found.values()).sort((a, b) => a.key.localeCompare(b.key));
  return { keys };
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

    if (req.method === 'GET' && pathname === '/api/code/functions') {
      const rel = reqUrl.searchParams.get('path') || '';
      if (!rel) return sendJson(res, 400, { error: 'path is required' });
      const target = resolveSafeProjectPath(rel);
      if (!fileExists(target) || isDir(target)) return sendJson(res, 404, { error: 'File not found' });
      if (!isEditableTextFile(path.basename(target))) {
        return sendJson(res, 415, { error: 'Not a readable code file' });
      }
      const source = fs.readFileSync(target, 'utf8');
      const functions = parseFunctionsFromCode(source);
      sendJson(res, 200, { path: rel, functions });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/scene/discover') {
      sendJson(res, 200, discoverSceneData());
      return;
    }

    if (req.method === 'POST' && pathname === '/api/scene/save-element') {
      const body = await readJsonBody(req);
      sendJson(res, 200, saveSceneElement(body));
      return;
    }

    if (req.method === 'GET' && pathname === '/api/references') {
      sendJson(res, 200, buildReferenceGraph());
      return;
    }

    if (req.method === 'GET' && pathname === '/api/storage/discover') {
      sendJson(res, 200, discoverProjectStorageKeys());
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
      const flat = reqUrl.searchParams.get('flat') === '1';
      sendJson(res, 200, listProjectFiles({ dir, category, q, showHidden, flat }));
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

    if (req.method === 'POST' && pathname === '/api/preview/ts-live') {
      const body = await readJsonBody(req);
      tsLiveMode = Boolean(body.enabled);
      const tsEntry = findTsEntry(activeProjectPath);
      if (tsLiveMode && !stripTsFn) {
        sendJson(res, 500, { ok: false, error: `Node ${process.version} lacks stripTypeScriptTypes` });
        return;
      }
      if (tsLiveMode) {
        emitLog('info', tsEntry ? `TS Live Mode ON — entry: ${tsEntry}` : 'TS Live Mode ON — no src/main.ts entry found (will still transpile requested .ts files)', 'editor');
      } else {
        emitLog('info', 'TS Live Mode OFF — playing normal index.html', 'editor');
      }
      sendJson(res, 200, { ok: true, enabled: tsLiveMode, tsEntry, supported: Boolean(stripTsFn) });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/info') {
      sendJson(res, 200, {
        defaultProjectPath: activeProjectPath || null,
        isBuilding,
        lastArtifactPath,
        platform: process.platform,
        tsLiveMode,
        tsEntry: activeProjectPath ? findTsEntry(activeProjectPath) : null,
      });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/toolchain') {
      const projectPath = reqUrl.searchParams.get('projectPath') || activeProjectPath || DEFAULT_PROJECT_PATH;
      const toolchain = await detectToolchain(projectPath);
      sendJson(res, 200, toolchain);
      return;
    }

    if (req.method === 'POST' && pathname === '/api/browse') {
      const result = customBrowseFolder
        ? await customBrowseFolder(activeProjectPath)
        : await browseFolderNative();
      sendJson(res, 200, result);
      return;
    }

    if (req.method === 'POST' && pathname === '/api/project/build') {
      if (isBuilding) return sendJson(res, 409, { error: 'Another build is already running' });
      const info = inspectProject(activeProjectPath);
      if (!info.hasBuildScript) {
        return sendJson(res, 400, { error: 'No "build" script found in package.json' });
      }
      const nodeDir = path.dirname(process.execPath);
      const npmBin = await findExecutable(IS_WIN ? 'npm.cmd' : 'npm', [path.join(nodeDir, IS_WIN ? 'npm.cmd' : 'npm')]);
      if (!npmBin) {
        return sendJson(res, 500, { error: 'npm not found in PATH' });
      }
      isBuilding = true;
      activeBuildCancelled = false;
      broadcastEvent('buildStatus', { running: true, phase: 'web build' });
      try {
        emitLog('info', 'Running npm run build before Play...', 'editor');
        await runCommandStep('Web Build', npmBin, ['run', 'build'], activeProjectPath, buildChildEnv());
        const refreshed = inspectProject(activeProjectPath);
        emitLog('success', `Web build complete! Entry: ${refreshed.entryHtml || 'index.html'}`, 'editor');
        sendJson(res, 200, { ok: true, entryHtml: refreshed.entryHtml, project: refreshed });
      } catch (err) {
        emitLog('error', `Web build failed: ${err.message}`, 'editor');
        sendJson(res, 500, { error: err.message });
      } finally {
        isBuilding = false;
        activeBuildProcess = null;
        activeBuildCancelled = false;
        broadcastEvent('buildStatus', { running: false, phase: 'idle' });
      }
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

    if (pathname === '/api/log' && req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      });
      res.end();
      return;
    }

    if (pathname === '/api/log' && req.method === 'POST') {
      let raw = '';
      let tooLarge = false;
      req.on('data', (chunk) => {
        raw += chunk;
        if (raw.length > 64 * 1024) {
          tooLarge = true;
          req.destroy();
        }
      });
      req.on('end', () => {
        const cors = {
          'Content-Type': 'application/json; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'no-store',
        };
        if (tooLarge) {
          res.writeHead(413, cors);
          res.end(JSON.stringify({ error: 'Log payload too large (max 64 KB)' }));
          return;
        }
        let body;
        try {
          body = raw.trim() ? JSON.parse(raw) : {};
        } catch {
          res.writeHead(400, cors);
          res.end(JSON.stringify({ error: 'Invalid JSON body' }));
          return;
        }
        const validLevels = new Set(['log', 'info', 'warn', 'error', 'success']);
        const validSources = new Set(['game', 'editor', 'build']);
        const level = validLevels.has(body.level) ? body.level : 'log';
        const source = validSources.has(body.source) ? body.source : 'game';
        const tag = body.tag ? `[${String(body.tag).slice(0, 32)}] ` : '';
        const stack = body.stack ? `\n${String(body.stack).slice(0, 4000)}` : '';
        const message = `${tag}${String(body.message ?? '')}${stack}`.slice(0, 16000);
        emitLog(level, message, source);
        res.writeHead(200, cors);
        res.end(JSON.stringify({ ok: true }));
      });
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

    if (req.method === 'GET' && pathname === '/preview-ts-run') {
      serveTsRunPage(req, res, reqUrl);
      return;
    }

    if (req.method === 'GET' && pathname.startsWith('/tsrun-mod/')) {
      servePreview(req, res, pathname, { forceTs: true, prefix: '/tsrun-mod/' });
      return;
    }

    if (req.method === 'GET' && (pathname === '/preview' || pathname.startsWith('/preview/'))) {
      servePreview(req, res, pathname);
      return;
    }

    sendJson(res, 404, { error: `Unknown route: ${pathname}` });
  } catch (err) {
    const status = String(err.message || '').startsWith('Access denied') ? 403 : 500;
    sendJson(res, status, { error: err.message || 'Internal server error' });
  }
});

export function startServer(port = initialPort, options = {}) {
  if (typeof options.browseFolder === 'function') {
    customBrowseFolder = options.browseFolder;
  }
  if (options.projectPath && fs.existsSync(options.projectPath) && fs.statSync(options.projectPath).isDirectory()) {
    activeProjectPath = path.resolve(options.projectPath);
  }
  const shouldOpen = options.openBrowser ?? process.argv.includes('--open');
  const bindHost = (options.lan ?? process.argv.includes('--lan')) ? '0.0.0.0' : '127.0.0.1';

  return new Promise((resolve, reject) => {
    const attempt = (tryPort) => {
      const onError = (err) => {
        if (err.code === 'EADDRINUSE' && tryPort < 4210) {
          attempt(tryPort + 1);
        } else {
          if (!options.silent) console.error('Failed to start Local Game Editor:', err);
          reject(err);
        }
      };
      server.once('error', onError);
      server.listen(tryPort, bindHost, () => {
        server.removeListener('error', onError);
        const url = `http://127.0.0.1:${tryPort}`;
        if (!options.silent) {
          console.log('');
          console.log('==============================================');
          console.log('  Pillowfort Editor (Play + Android Build)');
          console.log(`  URL:     ${url}`);
          if (bindHost === '0.0.0.0') {
            console.log(`  LAN:     Enabled (listening on all interfaces, port ${tryPort})`);
          }
          console.log(`  Project: ${activeProjectPath || '(none — open a project folder in the editor)'}`);
          console.log('==============================================');
          console.log('Press Ctrl+C to stop.');
        }
        if (shouldOpen && IS_WIN) {
          spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).unref();
        }
        resolve({ server, port: tryPort, url });
      });
    };
    attempt(port);
  });
}

const initialPort = Number(process.env.PORT) || 4173;
const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);
if (isDirectRun) {
  startServer(initialPort).catch(() => process.exit(1));
}
