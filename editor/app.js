import { SceneViewer } from '/editor/scene-viewer.js';

const els = {
  shell: document.getElementById('editor-shell'),
  editorShell: document.getElementById('editor-shell'),
  layoutSelect: document.getElementById('layout-select'),
  splitterV: document.getElementById('splitter-v'),
  splitterH: document.getElementById('splitter-h'),

  projectPath: document.getElementById('project-path'),
  btnBrowse: document.getElementById('btn-browse'),
  btnWelcomeBrowse: document.getElementById('btn-welcome-browse'),
  btnLoad: document.getElementById('btn-load'),
  btnPlay: document.getElementById('btn-play'),
  btnIdlePlay: document.getElementById('btn-idle-play'),
  btnReload: document.getElementById('btn-reload'),
  btnStop: document.getElementById('btn-stop'),
  btnBuildTop: document.getElementById('btn-build-top'),
  btnBuildAndroid: document.getElementById('btn-build-android'),
  btnCancelBuild: document.getElementById('btn-cancel-build'),
  btnOpenOutput: document.getElementById('btn-open-output'),
  btnAdbInstall: document.getElementById('btn-adb-install'),
  btnOpenTab: document.getElementById('btn-open-tab'),
  btnTsLive: document.getElementById('btn-ts-live'),
  btnOpenProject: document.getElementById('btn-open-project'),
  btnRecheckTools: document.getElementById('btn-recheck-tools'),
  btnClearLogs: document.getElementById('btn-clear-logs'),
  btnEval: document.getElementById('btn-eval'),
  logicRefresh: document.getElementById('btn-logic-refresh'),
  logicFileSelect: document.getElementById('logic-file-select'),
  logicEditFile: document.getElementById('btn-logic-edit-file'),
  logicFnSelect: document.getElementById('logic-fn-select'),
  logicFnParams: document.getElementById('logic-fn-params'),
  logicFnArgs: document.getElementById('logic-fn-args'),
  btnRunFn: document.getElementById('btn-run-fn'),
  logicFnOutput: document.getElementById('logic-fn-output'),
  rtFps: document.getElementById('rt-fps'),
  rtUptime: document.getElementById('rt-uptime'),
  playerStatusGrid: document.getElementById('player-status-grid'),
  gameStateSection: document.getElementById('game-state-section'),
  gameStateGrid: document.getElementById('game-state-grid'),

  frameShell: document.getElementById('frame-shell'),
  iframe: document.getElementById('preview-frame'),
  idleState: document.getElementById('idle-state'),
  idleSub: document.getElementById('idle-sub'),
  stageName: document.getElementById('stage-project-name'),
  stageEntry: document.getElementById('stage-entry-badge'),

  sceneCanvas: document.getElementById('scene-canvas'),
  sceneAssetSelect: document.getElementById('scene-asset-select'),
  sceneGizmo: document.getElementById('scene-gizmo'),
  sceneHud: document.getElementById('scene-hud'),
  sceneStatus: document.getElementById('scene-status'),
  sceneShading: document.getElementById('scene-shading'),
  sceneGrid: document.getElementById('btn-scene-grid'),
  sceneAxes: document.getElementById('btn-scene-axes'),
  sceneFrame: document.getElementById('btn-scene-frame'),
  sceneReset: document.getElementById('btn-scene-reset'),
  btnSceneUndo: document.getElementById('btn-scene-undo'),
  btnSceneRedo: document.getElementById('btn-scene-redo'),
  sceneSpeed: document.getElementById('scene-speed'),
  sceneSpeedVal: document.getElementById('scene-speed-val'),
  hierList: document.getElementById('hierarchy-list'),
  hierCount: document.getElementById('hier-count'),
  btnLoadAllModels: document.getElementById('btn-load-all-models'),
  btnClearScene: document.getElementById('btn-clear-scene'),

  codeTabLabel: document.getElementById('code-tab-label'),
  codeDirtyDot: document.getElementById('code-dirty-dot'),
  codeFilePath: document.getElementById('code-file-path'),
  codeTextarea: document.getElementById('code-textarea'),
  codeGutter: document.getElementById('code-gutter'),
  codeEmpty: document.getElementById('code-empty'),
  btnCodeSave: document.getElementById('btn-code-save'),
  btnCodeSavePlay: document.getElementById('btn-code-save-play'),
  btnCodeRevert: document.getElementById('btn-code-revert'),
  btnCodeOutline: document.getElementById('btn-code-outline'),
  btnCodeFind: document.getElementById('btn-code-find'),
  btnCodeProps: document.getElementById('btn-code-props'),
  codeFindBar: document.getElementById('code-find-bar'),
  codeFindInput: document.getElementById('code-find-input'),
  codeFindCount: document.getElementById('code-find-count'),
  codeReplaceInput: document.getElementById('code-replace-input'),
  btnFindCase: document.getElementById('btn-find-case'),
  btnFindPrev: document.getElementById('btn-find-prev'),
  btnFindNext: document.getElementById('btn-find-next'),
  btnFindClose: document.getElementById('btn-find-close'),
  btnReplaceOne: document.getElementById('btn-replace-one'),
  btnReplaceAll: document.getElementById('btn-replace-all'),
  codeOutline: document.getElementById('code-outline'),
  codeOutlineSearch: document.getElementById('code-outline-search'),
  codeOutlineList: document.getElementById('code-outline-list'),
  codeFnCount: document.getElementById('code-fn-count'),
  codeFnOverlay: document.getElementById('code-fn-overlay'),
  codeHighlight: document.getElementById('code-highlight'),

  uiLayout: document.getElementById('ui-layout'),
  uiSidebar: document.getElementById('ui-sidebar'),
  uiFilesPane: document.getElementById('ui-files-pane'),
  uiHierPane: document.getElementById('ui-hier-pane'),
  uiFilesHeader: document.getElementById('ui-files-header'),
  uiHierHeader: document.getElementById('ui-hier-header'),
  uiSidebarSplitV: document.getElementById('ui-sidebar-split-v'),
  uiSidebarSplitH: document.getElementById('ui-sidebar-split-h'),
  uiStageViewport: document.getElementById('ui-stage-viewport'),
  uiSplitHandle: document.getElementById('ui-split-handle'),
  uiSourcePane: document.getElementById('ui-source-pane'),
  uiSourceInfo: document.getElementById('ui-source-info'),
  uiSourceStatus: document.getElementById('ui-source-status'),
  uiSourceGutter: document.getElementById('ui-source-gutter'),
  uiSourceHighlight: document.getElementById('ui-source-highlight'),
  uiHtmlEditor: document.getElementById('ui-html-editor'),
  btnUiFormat: document.getElementById('btn-ui-format'),
  btnUiApplyHtml: document.getElementById('btn-ui-apply-html'),
  btnUiShowHead: document.getElementById('btn-ui-show-head'),
  btnUiShowAll: document.getElementById('btn-ui-show-all'),
  btnUiShowHidden: document.getElementById('btn-ui-show-hidden'),
  uiHierSearch: document.getElementById('ui-hier-search'),
  uiAddTagSelect: document.getElementById('ui-add-tag-select'),
  btnUiAddTag: document.getElementById('btn-ui-add-tag'),
  uiOverlaySelect: document.getElementById('ui-overlay-select'),
  uiFilesCount: document.getElementById('ui-files-count'),
  uiFilesList: document.getElementById('ui-files-list'),
  uiHierCount: document.getElementById('ui-hier-count'),
  uiHierList: document.getElementById('ui-hier-list'),
  uiFrameShell: document.getElementById('ui-frame-shell'),
  uiPreviewFrame: document.getElementById('ui-preview-frame'),
  uiEmptyOverlay: document.getElementById('ui-empty-overlay'),
  uiSelectedBadge: document.getElementById('ui-selected-badge'),
  uiScale: document.getElementById('ui-scale'),
  uiScaleVal: document.getElementById('ui-scale-val'),
  btnUiHighlight: document.getElementById('btn-ui-highlight'),
  btnUiUndo: document.getElementById('btn-ui-undo'),
  btnUiRedo: document.getElementById('btn-ui-redo'),
  btnUiReload: document.getElementById('btn-ui-reload'),
  btnUiSave: document.getElementById('btn-ui-save'),
  btnUiAddDiv: document.getElementById('btn-ui-add-div'),
  btnUiAddText: document.getElementById('btn-ui-add-text'),
  btnUiAddBtn: document.getElementById('btn-ui-add-btn'),
  btnUiAddImg: document.getElementById('btn-ui-add-img'),

  refsFileSelect: document.getElementById('refs-file-select'),
  refsSearch: document.getElementById('refs-search'),
  refsStatsBadge: document.getElementById('refs-stats-badge'),
  refsNodesCount: document.getElementById('refs-nodes-count'),
  refsFilesList: document.getElementById('refs-files-list'),
  refsGraphWrap: document.getElementById('refs-graph-wrap'),
  refsSvg: document.getElementById('refs-svg'),
  refsListWrap: document.getElementById('refs-list-wrap'),
  btnRefsGraph: document.getElementById('btn-refs-mode-graph'),
  btnRefsList: document.getElementById('btn-refs-mode-list'),
  btnRefsScan: document.getElementById('btn-refs-scan'),

  tsrunFileSelect: document.getElementById('tsrun-file-select'),
  tsrunModeSelect: document.getElementById('tsrun-mode-select'),
  btnTsrunRun: document.getElementById('btn-tsrun-run'),
  btnTsrunReload: document.getElementById('btn-tsrun-reload'),
  btnTsrunStop: document.getElementById('btn-tsrun-stop'),
  tsrunStatus: document.getElementById('tsrun-status'),
  btnTsrunOpenCode: document.getElementById('btn-tsrun-open-code'),
  btnTsrunRefresh: document.getElementById('btn-tsrun-refresh'),
  tsrunFilesCount: document.getElementById('tsrun-files-count'),
  tsrunSearch: document.getElementById('tsrun-search'),
  tsrunFilesList: document.getElementById('tsrun-files-list'),
  tsrunExportsCount: document.getElementById('tsrun-exports-count'),
  tsrunExportArgs: document.getElementById('tsrun-export-args'),
  tsrunExportsList: document.getElementById('tsrun-exports-list'),
  tsrunFrame: document.getElementById('tsrun-frame'),
  tsrunEmpty: document.getElementById('tsrun-empty'),
  tsrunLogBody: document.getElementById('tsrun-log-body'),
  btnTsrunClearLog: document.getElementById('btn-tsrun-clear-log'),


  inspectorContent: document.getElementById('inspector-content'),

  storageCountBadge: document.getElementById('storage-count-badge'),
  storageSearch: document.getElementById('storage-search'),
  btnStorageReload: document.getElementById('btn-storage-reload'),
  btnStorageAdd: document.getElementById('btn-storage-add'),
  btnStorageClearAll: document.getElementById('btn-storage-clear-all'),
  storageShowEditor: document.getElementById('storage-show-editor'),
  storageList: document.getElementById('storage-list'),

  fmBreadcrumbs: document.getElementById('fm-breadcrumbs'),
  fmSearch: document.getElementById('fm-search'),
  fmShowHidden: document.getElementById('fm-show-hidden'),
  fmModeGrid: document.getElementById('fm-mode-grid'),
  fmModeList: document.getElementById('fm-mode-list'),
  fmNewFile: document.getElementById('fm-new-file'),
  fmRefresh: document.getElementById('fm-refresh'),
  fmCategories: document.getElementById('fm-categories'),
  fmContent: document.getElementById('fm-content'),

  appName: document.getElementById('app-name'),
  appId: document.getElementById('app-id'),
  appIconStatus: document.getElementById('app-icon-status'),
  buildMode: document.getElementById('build-mode'),
  optNpmBuild: document.getElementById('opt-npm-build'),
  sdkOverride: document.getElementById('sdk-override'),
  javaOverride: document.getElementById('java-override'),
  cdnWarning: document.getElementById('cdn-warning'),
  toolchainList: document.getElementById('toolchain-list'),

  consoleBody: document.getElementById('console-body'),
  consoleCountAll: document.getElementById('console-count-all'),
  consoleCountErr: document.getElementById('console-count-err'),
  profilerFpsBadge: document.getElementById('profiler-fps-badge'),
  btnProfRecord: document.getElementById('btn-prof-record'),
  btnProfReset: document.getElementById('btn-prof-reset'),
  btnProfSnapshot: document.getElementById('btn-prof-snapshot'),
  profShowFrame: document.getElementById('prof-show-frame'),
  profShowScript: document.getElementById('prof-show-script'),
  profShowDraws: document.getElementById('prof-show-draws'),
  profShowHeap: document.getElementById('prof-show-heap'),
  profBackendBadge: document.getElementById('prof-backend-badge'),
  profStatusText: document.getElementById('prof-status-text'),
  profChartWrap: document.getElementById('profiler-chart-wrap'),
  profCanvas: document.getElementById('profiler-canvas'),
  profEmpty: document.getElementById('profiler-empty'),
  profTooltip: document.getElementById('profiler-tooltip'),
  profFps: document.getElementById('prof-fps'),
  profFpsSub: document.getElementById('prof-fps-sub'),
  profFrameMs: document.getElementById('prof-frame-ms'),
  profFrameSub: document.getElementById('prof-frame-sub'),
  profScriptMs: document.getElementById('prof-script-ms'),
  profScriptSub: document.getElementById('prof-script-sub'),
  profHeap: document.getElementById('prof-heap'),
  profHeapSub: document.getElementById('prof-heap-sub'),
  profDraws: document.getElementById('prof-draws'),
  profDrawsSub: document.getElementById('prof-draws-sub'),
  profTris: document.getElementById('prof-tris'),
  prof2dSub: document.getElementById('prof-2d-sub'),
  profDrops: document.getElementById('prof-drops'),
  profLongSub: document.getElementById('prof-long-sub'),
  profDom: document.getElementById('prof-dom'),
  profResSub: document.getElementById('prof-res-sub'),
  profHint: document.getElementById('prof-hint'),
  buildSpinner: document.getElementById('build-spinner'),
  buildPhase: document.getElementById('build-phase'),
  handleBadge: document.getElementById('handle-badge'),
  evalInput: document.getElementById('eval-input'),
  evalOutput: document.getElementById('eval-output'),

  modalBackdrop: document.getElementById('modal-backdrop'),
  modalTitle: document.getElementById('modal-title'),
  modalBody: document.getElementById('modal-body'),
  modalCancel: document.getElementById('modal-cancel'),
  modalOk: document.getElementById('modal-ok'),
};

// State
let currentProject = null;
let isPlaying = false;
let lastArtifactPath = null;
let logFilter = 'all';
let activeView = 'scene';
let tsLiveEnabled = false;
let sceneManifest = { version: 1, objects: {} };
let sceneFiles = [];
let sceneJsonElements = [];
let sceneLiveObjects = [];
let selectedHierId = null;
const sceneUndoStack = [];
const sceneRedoStack = [];
let sceneSnapTimer = null;
const logs = [];

// File manager state
let fmDir = '';
let fmCategory = 'all';
let fmQuery = '';
let fmViewMode = 'grid';
let fmShowHidden = false;
let fmSelectedItem = null;
let fmTreeData = null;
let fmItems = [];
let fmSearchTimer = null;

// Code editor state
let openCodePath = null;
let openCodeOriginal = '';
let codeDirty = false;

// Initialize 3D Scene Viewer
const sceneViewer = new SceneViewer(
  els.sceneCanvas,
  els.sceneGizmo,
  els.sceneHud,
  ({ modelCount, triangles, selected }) => {
    if (modelCount === 0) {
      els.sceneStatus.textContent = 'Empty scene (no 3D models loaded)';
    } else if (selected && modelCount === 1) {
      els.sceneStatus.textContent = `${selected.name} · ${triangles.toLocaleString()} tris`;
    } else {
      els.sceneStatus.textContent = `${modelCount} model(s) loaded · ${triangles.toLocaleString()} tris`;
    }
  },
);
sceneViewer.setActive(true);

// Helpers
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatShortDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function getCategoryGlyph(cat, ext) {
  if (cat === 'folder') return '📁';
  if (cat === 'code') return ext === '.ts' || ext === '.tsx' ? 'TS' : 'JS';
  if (cat === 'model') return '◇';
  if (cat === 'texture') return '▣';
  if (cat === 'audio') return '♪';
  if (cat === 'font') return 'Aa';
  if (cat === 'html') return '<>';
  if (cat === 'style') return '#';
  if (cat === 'data') return '{}';
  return '·';
}

function showModal({ title, bodyHtml, okText = 'OK', danger = false, focusSelector = null }) {
  return new Promise((resolve) => {
    els.modalTitle.textContent = title;
    els.modalBody.innerHTML = bodyHtml;
    els.modalOk.textContent = okText;
    els.modalOk.className = danger ? 'danger' : 'primary';
    els.modalBackdrop.classList.add('open');

    const focusEl = focusSelector ? els.modalBody.querySelector(focusSelector) : els.modalBody.querySelector('input');
    if (focusEl) setTimeout(() => { focusEl.focus(); focusEl.select?.(); }, 10);

    const cleanup = (val) => {
      els.modalBackdrop.classList.remove('open');
      els.modalOk.removeEventListener('click', onOk);
      els.modalCancel.removeEventListener('click', onCancel);
      els.modalBackdrop.removeEventListener('keydown', onKey);
      resolve(val);
    };
    const onOk = () => cleanup(true);
    const onCancel = () => cleanup(false);
    const onKey = (e) => {
      if (e.key === 'Enter') onOk();
      if (e.key === 'Escape') onCancel();
    };
    els.modalOk.addEventListener('click', onOk);
    els.modalCancel.addEventListener('click', onCancel);
    els.modalBackdrop.addEventListener('keydown', onKey);
  });
}

// ============================================================
// Editor Layout Presets
// ============================================================
const LAYOUT_STORAGE_KEY = 'pf_editor_layout';
const LAYOUT_PRESETS = {
  default: { sidebarW: 320, bottomH: 250, label: 'Default' },
  'tall-right': { sidebarW: 330, bottomH: 230, label: 'Tall Right' },
  compact: { sidebarW: 270, bottomH: 190, label: 'Compact' },
  wide: { sidebarW: 255, bottomH: 165, label: 'Wide' },
  'left-dock': { sidebarW: 320, bottomH: 230, label: 'Left Dock' },
};
let activeEditorLayout = 'default';

function applyEditorLayout(layoutId, { persist = true, log = true } = {}) {
  const key = LAYOUT_PRESETS[layoutId] ? layoutId : 'default';
  const preset = LAYOUT_PRESETS[key];
  activeEditorLayout = key;
  if (els.editorShell) {
    els.editorShell.classList.remove('layout-default', 'layout-tall-right', 'layout-compact', 'layout-wide', 'layout-left-dock');
    els.editorShell.classList.add(`layout-${key}`);
  }
  document.documentElement.style.setProperty('--sidebar-w', `${preset.sidebarW}px`);
  document.documentElement.style.setProperty('--bottom-h', `${preset.bottomH}px`);
  if (els.layoutSelect && els.layoutSelect.value !== key) {
    els.layoutSelect.value = key;
  }
  if (persist) {
    try { localStorage.setItem(LAYOUT_STORAGE_KEY, key); } catch {}
  }
  setTimeout(() => {
    sceneViewer?.resize?.();
    if (typeof updateUiHighlightOverlay === 'function') updateUiHighlightOverlay();
  }, 0);
  if (log && typeof addLog === 'function') {
    addLog('editor', 'info', `Layout switched to: ${preset.label}`);
  }
}

if (els.layoutSelect) {
  els.layoutSelect.addEventListener('change', () => {
    applyEditorLayout(els.layoutSelect.value);
  });
}

// ============================================================
// Splitters (Drag to resize Inspector & Bottom Dock)
// ============================================================
let draggingSplit = null;
els.splitterV.addEventListener('mousedown', (e) => {
  e.preventDefault();
  draggingSplit = 'v';
  els.splitterV.classList.add('dragging');
});
els.splitterH.addEventListener('mousedown', (e) => {
  e.preventDefault();
  draggingSplit = 'h';
  els.splitterH.classList.add('dragging');
});
window.addEventListener('mousemove', (e) => {
  if (!draggingSplit) return;
  if (draggingSplit === 'v') {
    const rawW = activeEditorLayout === 'left-dock' ? e.clientX : window.innerWidth - e.clientX;
    const w = Math.max(220, Math.min(580, rawW));
    document.documentElement.style.setProperty('--sidebar-w', `${w}px`);
    sceneViewer.resize();
  } else if (draggingSplit === 'h') {
    const h = Math.max(120, Math.min(window.innerHeight - 180, window.innerHeight - e.clientY));
    document.documentElement.style.setProperty('--bottom-h', `${h}px`);
    sceneViewer.resize();
  }
});
window.addEventListener('mouseup', () => {
  if (draggingSplit) {
    els.splitterV.classList.remove('dragging');
    els.splitterH.classList.remove('dragging');
    draggingSplit = null;
    sceneViewer.resize();
  }
});
window.addEventListener('resize', () => sceneViewer.resize());

// ============================================================
// Console Logging
// ============================================================
function updateConsoleCounts() {
  els.consoleCountAll.textContent = logs.length;
  const errCount = logs.filter((l) => l.level === 'error').length;
  if (errCount > 0) {
    els.consoleCountErr.style.display = 'inline-block';
    els.consoleCountErr.textContent = errCount;
  } else {
    els.consoleCountErr.style.display = 'none';
  }
}

function addLog(source, level, message, time) {
  const entry = {
    source,
    level,
    message: String(message),
    time: time || new Date().toLocaleTimeString(),
  };
  logs.push(entry);
  if (logs.length > 1000) logs.shift();
  updateConsoleCounts();
  if (matchesFilter(entry)) appendLogElement(entry);
}

function matchesFilter(entry) {
  if (logFilter === 'all') return true;
  if (logFilter === 'error') return entry.level === 'error' || entry.level === 'warn';
  return entry.source === logFilter;
}

function appendLogElement(entry) {
  const row = document.createElement('div');
  row.className = 'log-line';
  const t = document.createElement('span');
  t.className = 'log-time';
  t.textContent = entry.time;
  const s = document.createElement('span');
  s.className = `log-src ${entry.source}`;
  s.textContent = entry.source;
  const m = document.createElement('span');
  m.className = `log-msg ${entry.level}`;
  m.textContent = entry.message;
  row.append(t, s, m);
  els.consoleBody.appendChild(row);
  els.consoleBody.scrollTop = els.consoleBody.scrollHeight;
}

function rerenderLogs() {
  els.consoleBody.innerHTML = '';
  for (const entry of logs) {
    if (matchesFilter(entry)) appendLogElement(entry);
  }
}

// Log every meaningful button click in the editor under source 'editor'
document.addEventListener('click', (e) => {
  const btn = e.target?.closest?.('button');
  if (!btn || btn.disabled) return;
  if (btn.id === 'btn-clear-logs' || btn.classList.contains('filter-btn')) return;
  const label = (btn.innerText || btn.title || btn.id || 'button').replace(/\s+/g, ' ').trim();
  if (label) addLog('editor', 'info', `[Click] ${label}`);
}, true);

// ============================================================
// Tab Switching
// ============================================================
function switchView(name) {
  activeView = name;
  document.querySelectorAll('[data-view]').forEach((b) => b.classList.toggle('active', b.dataset.view === name));
  document.querySelectorAll('.view-pane').forEach((p) => p.classList.toggle('active', p.id === `view-${name}`));
  sceneViewer.setActive(name === 'scene');
}

function populateSceneAssetSelect(models = [], jsonFiles = []) {
  const sel = els.sceneAssetSelect;
  const prev = sel.value;
  sel.innerHTML = '';

  const supportedModels = (models || []).filter((m) => m.ext === '.glb' || m.ext === '.gltf' || m.ext === '.obj');
  if (supportedModels.length > 0) {
    const allOpt = document.createElement('option');
    allOpt.value = 'all-models';
    allOpt.textContent = `All 3D Models (${supportedModels.length})`;
    sel.appendChild(allOpt);
  }

  for (const m of supportedModels) {
    const opt = document.createElement('option');
    opt.value = `model:${m.path}`;
    opt.textContent = `◇ ${m.name}`;
    opt.title = m.path;
    sel.appendChild(opt);
  }

  for (const f of jsonFiles || []) {
    const opt = document.createElement('option');
    opt.value = `json:${f.path}`;
    opt.textContent = `◆ ${f.path} (${f.count})`;
    opt.title = f.path;
    sel.appendChild(opt);
  }

  if (sel.options.length === 0) {
    const emptyOpt = document.createElement('option');
    emptyOpt.value = '';
    emptyOpt.textContent = '— No scene assets —';
    sel.appendChild(emptyOpt);
    sel.disabled = true;
    return;
  }

  sel.disabled = false;
  if (prev && Array.from(sel.options).some((o) => o.value === prev)) {
    sel.value = prev;
  } else {
    sel.value = sel.options[0].value;
  }
}

els.sceneAssetSelect.addEventListener('change', async () => {
  const val = els.sceneAssetSelect.value;
  if (!val) return;
  const models = fmTreeData?.models || [];
  if (val === 'all-models') {
    const count = await sceneViewer.loadAllModels(models, sceneManifest);
    renderHierarchy(models);
    addLog('editor', 'info', `Scene View loaded ${count} 3D model(s).`);
  } else if (val.startsWith('model:')) {
    const relPath = val.slice('model:'.length);
    await loadModelIntoScene(relPath, null, { solo: true });
    renderHierarchy(models);
  } else if (val.startsWith('json:')) {
    const filePath = val.slice('json:'.length);
    const first = sceneJsonElements.find((e) => e.filePath === filePath);
    if (first) {
      selectedHierId = first.id;
      renderHierarchy(models);
      renderElementInspector(first);
      addLog('editor', 'info', `Selected scene data file: ${filePath} (${sceneJsonElements.filter((e) => e.filePath === filePath).length} element(s))`);
    }
  }
});

function switchTab(name) {
  document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.tab-pane').forEach((p) => p.classList.toggle('active', p.id === `tab-${name}`));
  if (name === 'storage' && typeof renderStoragePanel === 'function') renderStoragePanel();
}

function switchBottom(name) {
  document.querySelectorAll('[data-bottom]').forEach((b) => b.classList.toggle('active', b.dataset.bottom === name));
  document.querySelectorAll('.bottom-pane').forEach((p) => p.classList.toggle('active', p.id === `bottom-${name}`));
  if (name === 'profiler' && typeof drawProfilerChart === 'function') {
    requestAnimationFrame(() => drawProfilerChart());
  }
}

document.querySelectorAll('[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});
document.querySelectorAll('[data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});
document.querySelectorAll('[data-bottom]').forEach((btn) => {
  btn.addEventListener('click', () => switchBottom(btn.dataset.bottom));
});
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    logFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
    rerenderLogs();
  });
});
document.querySelectorAll('.aspect-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.aspect;
    document.querySelectorAll('.aspect-btn').forEach((b) => b.classList.toggle('active', b === btn));
    els.frameShell.classList.remove('landscape', 'fill');
    if (mode === 'landscape') els.frameShell.classList.add('landscape');
    if (mode === 'fill') els.frameShell.classList.add('fill');
  });
});

// ============================================================
// Scene View Controls
// ============================================================
els.sceneShading.addEventListener('change', () => {
  sceneViewer.shadingMode = els.sceneShading.value;
  sceneViewer.renderOnce();
});
els.sceneGrid.addEventListener('click', () => {
  sceneViewer.showGrid = !sceneViewer.showGrid;
  els.sceneGrid.classList.toggle('active', sceneViewer.showGrid);
  sceneViewer.renderOnce();
});
els.sceneAxes.addEventListener('click', () => {
  sceneViewer.showAxes = !sceneViewer.showAxes;
  els.sceneAxes.classList.toggle('active', sceneViewer.showAxes);
  sceneViewer.renderOnce();
});
els.sceneFrame.addEventListener('click', () => sceneViewer.frameAll());
els.sceneReset.addEventListener('click', () => sceneViewer.resetCamera());
els.sceneSpeed.addEventListener('input', () => {
  const val = parseFloat(els.sceneSpeed.value);
  sceneViewer.moveSpeed = val;
  els.sceneSpeedVal.textContent = val.toFixed(1);
});

els.btnLoadAllModels.addEventListener('click', async () => {
  const models = fmTreeData?.models || [];
  if (!models.length) return addLog('editor', 'warn', 'No 3D models found in project.');
  try {
    switchView('scene');
    const count = await sceneViewer.loadAllModels(models, sceneManifest);
    if (Array.from(els.sceneAssetSelect.options).some((o) => o.value === 'all-models')) {
      els.sceneAssetSelect.value = 'all-models';
    }
    renderHierarchy(models);
    addLog('editor', 'info', `Loaded ${count} 3D model(s) into Scene View.`);
  } catch (err) {
    addLog('editor', 'error', err.message);
  }
});

els.btnClearScene.addEventListener('click', () => {
  sceneViewer.clearModels();
  selectedHierId = null;
  document.querySelectorAll('.hier-item').forEach((el) => el.classList.remove('active'));
});

async function discoverSceneData() {
  try {
    const res = await fetch('/api/scene/discover');
    if (!res.ok) return;
    const data = await res.json();
    sceneManifest = data.manifest || { version: 1, objects: {} };
    sceneFiles = data.sceneFiles || [];
    sceneJsonElements = data.jsonElements || [];
    const manifestCount = Object.keys(sceneManifest.objects || {}).length;
    addLog('editor', 'info', `Scene scan complete: ${sceneJsonElements.length} JSON element(s), ${manifestCount} saved manifest object(s).`);
  } catch (err) {
    addLog('editor', 'warn', `Scene discover failed: ${err.message}`);
  }
}

function makeVec3FieldGroup(label, vec, onChange) {
  const row = document.createElement('div');
  row.className = 'u-vec3-row';
  const lbl = document.createElement('div');
  lbl.className = 'u-vec3-label';
  lbl.textContent = label;
  const fields = document.createElement('div');
  fields.className = 'u-vec3-fields';

  const axes = [
    ['x', 'X', 'ax-x'],
    ['y', 'Y', 'ax-y'],
    ['z', 'Z', 'ax-z'],
  ];

  const inputs = {};
  for (const [axis, text, cls] of axes) {
    const wrap = document.createElement('div');
    wrap.className = 'u-axis-field';
    const tag = document.createElement('span');
    tag.className = `u-axis-tag ${cls}`;
    tag.textContent = text;
    tag.title = `Drag left/right to scrub ${label} ${text}`;

    const inp = document.createElement('input');
    inp.type = 'number';
    inp.step = label === 'Rotation' ? '1' : '0.1';
    inp.value = Number(vec[axis] ?? 0);
    inputs[axis] = inp;

    const emit = () => {
      vec[axis] = parseFloat(inp.value) || 0;
      onChange(vec);
    };
    inp.addEventListener('input', emit);

    // Unity-style horizontal drag scrubbing on X / Y / Z badge
    tag.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const startX = e.clientX;
      const startVal = parseFloat(inp.value) || 0;
      const baseStep = label === 'Rotation' ? 0.5 : 0.05;
      const onMove = (me) => {
        const mult = me.shiftKey ? 5 : me.altKey ? 0.2 : 1;
        const next = +(startVal + (me.clientX - startX) * baseStep * mult).toFixed(3);
        inp.value = next;
        vec[axis] = next;
        onChange(vec);
      };
      const onUp = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });

    wrap.append(tag, inp);
    fields.appendChild(wrap);
  }

  row.append(lbl, fields);
  return row;
}

function cloneSceneState(obj) {
  return {
    name: obj.name,
    visible: obj.visible !== false,
    position: { x: +(obj.position?.x ?? 0), y: +(obj.position?.y ?? 0), z: +(obj.position?.z ?? 0) },
    rotation: { x: +(obj.rotation?.x ?? 0), y: +(obj.rotation?.y ?? 0), z: +(obj.rotation?.z ?? 0) },
    scale: { x: +(obj.scale?.x ?? 1), y: +(obj.scale?.y ?? 1), z: +(obj.scale?.z ?? 1) },
    properties: { ...(obj.properties || {}) },
  };
}

function updateSceneUndoButtons() {
  if (!els.btnSceneUndo || !els.btnSceneRedo) return;
  els.btnSceneUndo.disabled = sceneUndoStack.length === 0;
  els.btnSceneRedo.disabled = sceneRedoStack.length === 0;
  els.btnSceneUndo.title = sceneUndoStack.length ? `Undo (${sceneUndoStack.length}) — Ctrl+Z` : 'Undo scene edit (Ctrl+Z)';
  els.btnSceneRedo.title = sceneRedoStack.length ? `Redo (${sceneRedoStack.length}) — Ctrl+Y` : 'Redo scene edit (Ctrl+Y)';
}

function applySceneHistorySnapshot(rec, state) {
  const el = rec.elRef;
  el.name = state.name;
  el.visible = state.visible;
  el.position = { ...state.position };
  el.rotation = { ...state.rotation };
  el.scale = { ...state.scale };
  el.properties = { ...state.properties };

  if (el.sourceType === 'scene-manifest') {
    sceneViewer.setMeshTransform(el.filePath, state);
  } else if (el.sourceType === 'live-object') {
    els.iframe.contentWindow?.postMessage({
      type: 'editor:setSceneObject',
      id: el.liveId,
      name: state.name,
      visible: state.visible,
      position: state.position,
      rotation: state.rotation,
      scale: state.scale,
    }, '*');
  }
  selectedHierId = el.id;
  renderHierarchy(fmTreeData?.models || []);
  renderElementInspector(el);
}

function undoScene() {
  const rec = sceneUndoStack.pop();
  if (!rec) return;
  sceneRedoStack.push(rec);
  updateSceneUndoButtons();
  applySceneHistorySnapshot(rec, rec.before);
  addLog('editor', 'info', `Scene Undo: ${rec.elRef.name}`);
}

function redoScene() {
  const rec = sceneRedoStack.pop();
  if (!rec) return;
  sceneUndoStack.push(rec);
  updateSceneUndoButtons();
  applySceneHistorySnapshot(rec, rec.after);
  addLog('editor', 'info', `Scene Redo: ${rec.elRef.name}`);
}

els.btnSceneUndo.addEventListener('click', undoScene);
els.btnSceneRedo.addEventListener('click', redoScene);

function renderElementInspector(el) {
  switchTab('inspector');
  const draft = cloneSceneState(el);
  let lastCommitted = cloneSceneState(el);
  const originalSnap = JSON.stringify(draft);

  const scheduleSceneHistory = () => {
    clearTimeout(sceneSnapTimer);
    const beforeRef = lastCommitted;
    sceneSnapTimer = setTimeout(() => {
      const afterState = cloneSceneState(draft);
      if (JSON.stringify(beforeRef) === JSON.stringify(afterState)) return;
      sceneUndoStack.push({ elRef: el, before: beforeRef, after: afterState });
      if (sceneUndoStack.length > 60) sceneUndoStack.shift();
      sceneRedoStack.length = 0;
      lastCommitted = afterState;
      updateSceneUndoButtons();
    }, 220);
  };

  const saveTargetLabel =
    el.sourceType === 'json-element' ? el.filePath
      : el.sourceType === 'gltf-node' ? `${el.filePath} (node #${el.nodeIndex})`
      : el.sourceType === 'live-object' ? 'Live Scene (memory)'
      : 'pillowfort.scene.json';

  const container = document.createElement('div');
  container.style.display = 'flex';
  container.style.flexDirection = 'column';
  container.style.gap = '6px';

  // Header Section
  const headSec = document.createElement('div');
  headSec.className = 'u-section';
  headSec.innerHTML = `
    <div class="u-section-head">
      <span>${escapeHtml(el.type || 'Element')} Inspector</span>
      <span class="badge ${el.is2D ? 'warn' : 'info'}">${el.is2D ? '2D→Vec3' : 'Vector3'}</span>
    </div>
    <div class="u-section-body">
      <div class="row">
        <input type="checkbox" id="ei-visible" ${draft.visible ? 'checked' : ''} title="Visible" />
        <input type="text" id="ei-name" value="${escapeHtml(draft.name)}" style="flex:1;" />
      </div>
      <div class="mono-small">Saves to: <strong style="color:var(--u-accent-text);">${escapeHtml(saveTargetLabel)}</strong></div>
    </div>`;
  container.appendChild(headSec);

  // Transform Section (Unity-style Vector3 Position / Rotation / Scale)
  const trSec = document.createElement('div');
  trSec.className = 'u-section';
  const trHead = document.createElement('div');
  trHead.className = 'u-section-head';
  trHead.innerHTML = `<span>Transform</span><span class="mono-small">Drag X/Y/Z</span>`;
  const trBody = document.createElement('div');
  trBody.className = 'u-section-body';

  const saveBtn = document.createElement('button');
  saveBtn.className = 'primary';
  saveBtn.type = 'button';
  saveBtn.textContent = el.sourceType === 'live-object' ? 'Apply Live' : 'Save to Asset File';

  const markDirty = () => {
    const dirty = JSON.stringify(draft) !== originalSnap;
    saveBtn.textContent = el.sourceType === 'live-object'
      ? 'Apply Live'
      : dirty ? 'Save Changes *' : 'Save to Asset File';
  };

  const pushLiveUpdate = () => {
    if (el.sourceType === 'scene-manifest') {
      sceneViewer.setMeshTransform(el.filePath, {
        name: draft.name,
        visible: draft.visible,
        position: draft.position,
        rotation: draft.rotation,
        scale: draft.scale,
      });
    } else if (el.sourceType === 'live-object') {
      els.iframe.contentWindow?.postMessage({
        type: 'editor:setSceneObject',
        id: el.liveId,
        name: draft.name,
        visible: draft.visible,
        position: draft.position,
        rotation: draft.rotation,
        scale: draft.scale,
      }, '*');
    }
    markDirty();
    scheduleSceneHistory();
  };

  trBody.appendChild(makeVec3FieldGroup('Position', draft.position, pushLiveUpdate));
  trBody.appendChild(makeVec3FieldGroup('Rotation', draft.rotation, pushLiveUpdate));
  trBody.appendChild(makeVec3FieldGroup('Scale', draft.scale, pushLiveUpdate));
  trSec.append(trHead, trBody);
  container.appendChild(trSec);

  // Wire header fields
  const visEl = headSec.querySelector('#ei-visible');
  const nameEl = headSec.querySelector('#ei-name');
  visEl.addEventListener('change', () => { draft.visible = visEl.checked; pushLiveUpdate(); });
  nameEl.addEventListener('input', () => { draft.name = nameEl.value; pushLiveUpdate(); });

  // Custom editable properties section
  const propKeys = Object.keys(draft.properties);
  if (propKeys.length > 0) {
    const prSec = document.createElement('div');
    prSec.className = 'u-section';
    prSec.innerHTML = `<div class="u-section-head"><span>Data Properties (${propKeys.length})</span></div>`;
    const prBody = document.createElement('div');
    prBody.className = 'u-section-body';

    for (const k of propKeys) {
      const v = draft.properties[k];
      const prow = document.createElement('div');
      prow.className = 'u-prop-row';
      const pk = document.createElement('span');
      pk.className = 'u-prop-key';
      pk.title = k;
      pk.textContent = k;

      let ctrl;
      if (typeof v === 'boolean') {
        ctrl = document.createElement('input');
        ctrl.type = 'checkbox';
        ctrl.checked = v;
        ctrl.addEventListener('change', () => { draft.properties[k] = ctrl.checked; markDirty(); scheduleSceneHistory(); });
      } else if (typeof v === 'number') {
        ctrl = document.createElement('input');
        ctrl.type = 'number';
        ctrl.step = 'any';
        ctrl.value = v;
        ctrl.addEventListener('input', () => { draft.properties[k] = parseFloat(ctrl.value) || 0; markDirty(); scheduleSceneHistory(); });
      } else {
        ctrl = document.createElement('input');
        ctrl.type = 'text';
        ctrl.value = v === null ? '' : String(v);
        ctrl.addEventListener('input', () => { draft.properties[k] = ctrl.value; markDirty(); scheduleSceneHistory(); });
      }
      prow.append(pk, ctrl);
      prBody.appendChild(prow);
    }
    prSec.appendChild(prBody);
    container.appendChild(prSec);
  }

  // Action buttons
  const actSec = document.createElement('div');
  actSec.className = 'u-section';
  const actBody = document.createElement('div');
  actBody.className = 'u-section-body';

  const resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.textContent = 'Reset Changes';
  resetBtn.addEventListener('click', () => {
    const orig = JSON.parse(originalSnap);
    el.position = orig.position;
    el.rotation = orig.rotation;
    el.scale = orig.scale;
    el.visible = orig.visible;
    el.name = orig.name;
    el.properties = orig.properties;
    if (el.sourceType === 'scene-manifest') {
      sceneViewer.setMeshTransform(el.filePath, orig);
    }
    renderElementInspector(el);
  });

  saveBtn.addEventListener('click', async () => {
    if (el.sourceType === 'live-object') {
      pushLiveUpdate();
      addLog('editor', 'success', `Updated live object "${draft.name}" in scene.`);
      return;
    }
    try {
      saveBtn.disabled = true;
      const body = {
        sourceType: el.sourceType,
        filePath: el.filePath,
        key: el.key || el.filePath,
        jsonPointer: el.jsonPointer,
        meta: el.meta,
        nodeIndex: el.nodeIndex,
        name: draft.name,
        visible: draft.visible,
        position: draft.position,
        rotation: draft.rotation,
        scale: draft.scale,
        properties: draft.properties,
      };
      const res = await fetch('/api/scene/save-element', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Save failed');

      // Update local in-memory state so UI matches disk
      el.name = draft.name;
      el.visible = draft.visible;
      el.position = { ...draft.position };
      el.rotation = { ...draft.rotation };
      el.scale = { ...draft.scale };
      el.properties = { ...draft.properties };

      if (el.sourceType === 'scene-manifest') {
        sceneManifest.objects[el.filePath] = out.entry;
      }
      renderHierarchy(fmTreeData?.models || []);
      renderElementInspector(el);
      addLog('editor', 'success', `Saved "${el.name}" → ${out.savedTo}`);
    } catch (err) {
      addLog('editor', 'error', err.message);
    } finally {
      saveBtn.disabled = false;
    }
  });

  const btnRow = document.createElement('div');
  btnRow.className = 'btn-grid';
  btnRow.append(saveBtn, resetBtn);
  actBody.appendChild(btnRow);

  if (el.sourceType === 'scene-manifest') {
    const extraRow = document.createElement('div');
    extraRow.className = 'btn-grid';
    const focusBtn = document.createElement('button');
    focusBtn.type = 'button';
    focusBtn.textContent = 'Focus in Scene';
    focusBtn.addEventListener('click', () => {
      switchView('scene');
      sceneViewer.focusModelByPath(el.filePath);
    });
    const soloBtn = document.createElement('button');
    soloBtn.type = 'button';
    soloBtn.textContent = 'View Solo';
    soloBtn.addEventListener('click', () => loadModelIntoScene(el.filePath, null, { solo: true }));
    extraRow.append(focusBtn, soloBtn);
    actBody.appendChild(extraRow);
  }

  actSec.appendChild(actBody);
  container.appendChild(actSec);

  els.inspectorContent.innerHTML = '';
  els.inspectorContent.appendChild(container);
}

function renderHierarchy(models) {
  const modelList = models || [];
  const totalCount = sceneJsonElements.length + modelList.length + sceneLiveObjects.length;
  els.hierCount.textContent = totalCount;

  if (totalCount === 0) {
    els.hierList.innerHTML = `<div class="fm-empty" style="padding:12px 8px; font-size:11px;">No scene elements or 3D models detected.<br/><br/>Supports <code>.glb</code>, <code>.gltf</code>, <code>.obj</code>, scene <code>.json</code>, or live <code>window.game.scene</code>.</div>`;
    return;
  }

  els.hierList.innerHTML = '';

  const addGroupLabel = (text) => {
    const lbl = document.createElement('div');
    lbl.className = 'hier-group-label';
    lbl.textContent = text;
    els.hierList.appendChild(lbl);
  };

  // 1) JSON Scene / Level Elements
  if (sceneJsonElements.length > 0) {
    addGroupLabel(`Scene Data (${sceneJsonElements.length})`);
    for (const el of sceneJsonElements) {
      const row = document.createElement('div');
      row.className = `hier-item${selectedHierId === el.id ? ' active' : ''}${el.visible === false ? ' hier-hidden' : ''}`;
      row.title = `${el.filePath} › ${el.jsonPointer.join('.')}`;
      row.innerHTML = `<span class="hier-icon" style="color:#f0c265;">${el.is2D ? '□' : '◆'}</span><span style="overflow:hidden;text-overflow:ellipsis;">${escapeHtml(el.name)}</span><span class="hier-sub">${el.is2D ? '2D' : '3D'}</span>`;
      row.addEventListener('click', () => {
        selectedHierId = el.id;
        renderHierarchy(modelList);
        renderElementInspector(el);
      });
      els.hierList.appendChild(row);
    }
  }

  // 2) Live Scene Objects (from window.game.scene / window.scene)
  if (sceneLiveObjects.length > 0) {
    addGroupLabel(`Live Scene (${sceneLiveObjects.length})`);
    for (const lo of sceneLiveObjects) {
      const id = `live:${lo.id}`;
      const row = document.createElement('div');
      row.className = `hier-item${selectedHierId === id ? ' active' : ''}${lo.visible === false ? ' hier-hidden' : ''}`;
      row.style.paddingLeft = `${8 + Math.min(4, lo.depth || 0) * 10}px`;
      row.innerHTML = `<span class="hier-icon" style="color:#89c4f8;">●</span><span style="overflow:hidden;text-overflow:ellipsis;">${escapeHtml(lo.name)}</span><span class="hier-sub">${escapeHtml(lo.type.slice(0, 6))}</span>`;
      row.addEventListener('click', () => {
        selectedHierId = id;
        renderHierarchy(modelList);
        renderElementInspector({
          id,
          sourceType: 'live-object',
          liveId: lo.id,
          name: lo.name,
          type: lo.type,
          is2D: false,
          visible: lo.visible,
          position: lo.position,
          rotation: lo.rotation,
          scale: lo.scale,
          properties: {},
        });
      });
      els.hierList.appendChild(row);
    }
  }

  // 3) 3D Models + internal child nodes
  if (modelList.length > 0) {
    addGroupLabel(`3D Assets (${modelList.length})`);
    for (const m of modelList) {
      const loadedMesh = sceneViewer.meshes.find((x) => x.path === m.path);
      const savedEntry = sceneManifest?.objects?.[m.path];
      const displayName = loadedMesh?.name || savedEntry?.name || m.name;
      const hid = `model:${m.path}`;

      const row = document.createElement('div');
      row.className = `hier-item${selectedHierId === hid ? ' active' : ''}${loadedMesh?.visible === false ? ' hier-hidden' : ''}`;
      row.dataset.path = m.path;
      row.title = m.path;
      row.innerHTML = `<span class="hier-icon" style="color:#7de2a3;">◇</span><span style="overflow:hidden;text-overflow:ellipsis;">${escapeHtml(displayName)}</span><span class="hier-sub">${m.ext.replace('.', '').toUpperCase()}</span>`;
      row.addEventListener('click', async () => {
        selectedHierId = hid;
        await loadModelIntoScene(m.path, row);
        renderHierarchy(modelList);
      });
      els.hierList.appendChild(row);

      // Show internal GLB/glTF node hierarchy element by element
      if (loadedMesh?.nodes && loadedMesh.nodes.length > 0) {
        for (const nd of loadedMesh.nodes.slice(0, 40)) {
          const nid = `node:${m.path}:${nd.index}`;
          const nrow = document.createElement('div');
          nrow.className = `hier-item hier-child${selectedHierId === nid ? ' active' : ''}`;
          nrow.title = `${m.path} · node #${nd.index}`;
          nrow.innerHTML = `<span class="hier-icon" style="color:#a9d8b9;">${nd.hasMesh ? '▫' : '·'}</span><span style="overflow:hidden;text-overflow:ellipsis;">${escapeHtml(nd.name)}</span>`;
          nrow.addEventListener('click', () => {
            selectedHierId = nid;
            sceneViewer.focusModelByPath(m.path);
            renderHierarchy(modelList);
            renderElementInspector({
              id: nid,
              sourceType: m.ext === '.gltf' ? 'gltf-node' : 'scene-manifest',
              filePath: m.path,
              key: m.path,
              nodeIndex: nd.index,
              name: nd.name,
              type: m.ext === '.gltf' ? 'glTF Node' : 'GLB Node',
              is2D: false,
              visible: true,
              position: nd.position,
              rotation: nd.rotation,
              scale: nd.scale,
              properties: { nodeIndex: nd.index, hasMesh: nd.hasMesh },
            });
          });
          els.hierList.appendChild(nrow);
        }
      }
    }
  }
}

async function loadModelIntoScene(relPath, rowEl = null, { solo = false } = {}) {
  switchView('scene');
  try {
    let meshInfo = !solo ? sceneViewer.focusModelByPath(relPath) : null;
    if (!meshInfo) {
      meshInfo = await sceneViewer.loadModel(relPath, { append: !solo && sceneViewer.meshes.length > 0, focus: true });
      addLog('editor', 'info', `Scene View loaded ${meshInfo.name} (${meshInfo.tris.toLocaleString()} tris)`);
    }
    selectedHierId = `model:${relPath}`;
    if (rowEl) rowEl.classList.add('active');
    renderElementInspector({
      id: selectedHierId,
      sourceType: 'scene-manifest',
      filePath: relPath,
      key: relPath,
      name: meshInfo.name,
      type: '3D Model',
      is2D: false,
      visible: meshInfo.visible !== false,
      position: meshInfo.transform?.position || { x: 0, y: 0, z: 0 },
      rotation: meshInfo.transform?.rotation || { x: 0, y: 0, z: 0 },
      scale: meshInfo.transform?.scale || { x: 1, y: 1, z: 1 },
      properties: { triangles: meshInfo.tris, parts: meshInfo.parts.length },
    });
  } catch (err) {
    addLog('editor', 'error', err.message);
  }
}

// ============================================================
// Reference Viewer (Dependencies Graph + List)
// ============================================================
let refsData = { nodes: [], edges: [], stats: {} };
let refsSelectedId = null;
let refsFilter = 'all'; // 'all' | 'missing' | 'external' | 'unused'
let refsSearchQuery = '';
let refsViewMode = 'graph'; // 'graph' | 'list'

const REF_CAT_COLORS = {
  code: '#3b82f6',
  html: '#e06c52',
  style: '#6ea8f0',
  model: '#4cc37a',
  texture: '#d97dc0',
  audio: '#e09648',
  font: '#a87de8',
  data: '#94a3b8',
  external: '#d8a23d',
  missing: '#e05252',
  other: '#737373',
};

async function loadReferences() {
  if (!currentProject) return;
  try {
    const res = await fetch('/api/references');
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to scan references');
    refsData = data;
    const st = data.stats || {};
    els.refsStatsBadge.textContent = `${st.totalEdges || 0} edges${st.missingCount ? ` · ${st.missingCount} missing` : ''}`;
    els.refsStatsBadge.className = st.missingCount ? 'badge bad' : 'badge info';

    populateRefsSelect();
    if (!refsSelectedId || !data.nodes.some((n) => n.id === refsSelectedId)) {
      refsSelectedId = data.nodes.find((n) => n.id === currentProject.entryHtml)?.id
        || data.nodes.find((n) => !n.external && n.outCount > 0)?.id
        || data.nodes[0]?.id
        || null;
    }
    renderRefsSidebar();
    renderRefsMain();
    addLog(
      'editor',
      st.missingCount ? 'warn' : 'info',
      `References scanned: ${st.totalNodes || 0} node(s), ${st.totalEdges || 0} edge(s), ${st.missingCount || 0} missing, ${st.externalCount || 0} external, ${st.unusedCount || 0} unused.`,
    );
  } catch (err) {
    addLog('editor', 'error', `Reference scan failed: ${err.message}`);
  }
}

function populateRefsSelect() {
  els.refsFileSelect.innerHTML = '';
  const nodes = refsData.nodes || [];
  if (nodes.length === 0) {
    els.refsFileSelect.innerHTML = '<option value="">— No nodes —</option>';
    return;
  }
  for (const n of nodes) {
    const opt = document.createElement('option');
    opt.value = n.id;
    opt.textContent = n.external ? `↗ ${n.id}` : (n.missing ? `✗ ${n.id}` : n.id);
    els.refsFileSelect.appendChild(opt);
  }
  if (refsSelectedId) els.refsFileSelect.value = refsSelectedId;
}

function getFilteredRefNodes() {
  const q = refsSearchQuery.toLowerCase();
  return (refsData.nodes || []).filter((n) => {
    if (refsFilter === 'missing' && !n.missing && !n.missingCount) return false;
    if (refsFilter === 'external' && !n.external) return false;
    if (refsFilter === 'unused' && (n.external || n.missing || n.inCount > 0 || n.category === 'html')) return false;
    if (q && !n.id.toLowerCase().includes(q)) return false;
    return true;
  });
}

function renderRefsSidebar() {
  const list = getFilteredRefNodes();
  els.refsNodesCount.textContent = list.length;
  els.refsFilesList.innerHTML = '';
  if (list.length === 0) {
    els.refsFilesList.innerHTML = '<div class="fm-empty" style="padding:10px 8px; font-size:11px;">No matching nodes.</div>';
    return;
  }

  for (const n of list) {
    const row = document.createElement('div');
    row.className = `hier-item${refsSelectedId === n.id ? ' active' : ''}`;
    row.title = n.id;
    const col = REF_CAT_COLORS[n.category] || '#888';
    const warn = n.missing || n.missingCount > 0 ? '<span class="refs-missing-dot" title="Has missing reference">!</span>' : '';
    row.innerHTML = `<span class="hier-icon" style="color:${col};">●</span><span style="overflow:hidden;text-overflow:ellipsis;">${escapeHtml(n.label)}</span>${warn}<span class="hier-sub">${n.inCount}·${n.outCount}</span>`;
    row.addEventListener('click', () => focusRefNode(n.id, true));
    row.addEventListener('dblclick', () => openRefNodeAsset(n.id));
    els.refsFilesList.appendChild(row);
  }
}

function focusRefNode(id, showInspector = false) {
  refsSelectedId = id;
  if (Array.from(els.refsFileSelect.options).some((o) => o.value === id)) {
    els.refsFileSelect.value = id;
  }
  renderRefsSidebar();
  renderRefsMain();
  if (showInspector) renderRefInspector(id);
}

function openRefNodeAsset(id) {
  const node = refsData.nodes.find((n) => n.id === id);
  if (!node || node.external || node.missing) return;
  if (node.category === 'model') {
    loadModelIntoScene(node.id);
  } else if (node.category === 'html') {
    switchView('ui');
    openUiHtmlFile(node.id);
  } else if (['code', 'style', 'data'].includes(node.category)) {
    openCodeFile(node.id);
  } else if (node.category === 'texture') {
    openImageModal({ path: node.id, name: node.label, size: node.size });
  } else {
    switchTab('inspector');
    renderInspectorForItem({ path: node.id, name: node.label, category: node.category, size: node.size, isDir: false });
  }
}

function renderRefInspector(id) {
  const node = refsData.nodes.find((n) => n.id === id);
  if (!node) return;
  switchTab('inspector');

  const incoming = refsData.edges.filter((e) => e.to === id);
  const outgoing = refsData.edges.filter((e) => e.from === id);

  const container = document.createElement('div');
  container.style.display = 'flex';
  container.style.flexDirection = 'column';
  container.style.gap = '6px';

  const head = document.createElement('div');
  head.className = 'u-section';
  const statusBadge = node.missing ? '<span class="badge bad">Missing</span>'
    : node.external ? '<span class="badge warn">External</span>'
    : '<span class="badge ok">Project File</span>';
  head.innerHTML = `
    <div class="u-section-head"><span>Reference Node</span>${statusBadge}</div>
    <div class="u-section-body">
      <div class="insp-file-name">${escapeHtml(node.label)}</div>
      <div class="insp-file-path">${escapeHtml(node.id)}</div>
      <div class="kv-grid">
        <div class="kv"><div class="kv-k">Used By</div><div class="kv-v">${incoming.length}</div></div>
        <div class="kv"><div class="kv-k">Depends On</div><div class="kv-v">${outgoing.length}</div></div>
        <div class="kv"><div class="kv-k">Type</div><div class="kv-v">${escapeHtml(node.category)}</div></div>
        <div class="kv"><div class="kv-k">Size</div><div class="kv-v">${node.external || node.missing ? '—' : formatBytes(node.size || 0)}</div></div>
      </div>
      ${!node.external && !node.missing ? '<button id="ref-open-asset" class="primary" type="button">Open File / Asset</button>' : ''}
    </div>`;
  head.querySelector('#ref-open-asset')?.addEventListener('click', () => openRefNodeAsset(node.id));
  container.appendChild(head);

  const makeEdgeSec = (title, list, pickKey) => {
    const sec = document.createElement('div');
    sec.className = 'u-section';
    sec.innerHTML = `<div class="u-section-head"><span>${title} (${list.length})</span></div>`;
    const body = document.createElement('div');
    body.className = 'u-section-body';
    if (list.length === 0) {
      body.innerHTML = '<div class="mono-small">None</div>';
    } else {
      for (const edge of list) {
        const targetId = edge[pickKey];
        const row = document.createElement('div');
        row.className = 'tool-row';
        row.style.cursor = 'pointer';
        const bCls = edge.missing ? 'bad' : edge.external ? 'warn' : 'info';
        row.innerHTML = `<span class="mono-small" style="color:var(--u-text-bright); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escapeHtml(targetId)}">${escapeHtml(targetId)}</span><span class="badge ${bCls}">${escapeHtml(edge.missing ? 'missing' : edge.kind)}</span>`;
        row.addEventListener('click', () => focusRefNode(targetId, true));
        body.appendChild(row);
      }
    }
    sec.appendChild(body);
    return sec;
  };

  container.appendChild(makeEdgeSec('Depends On (Outgoing)', outgoing, 'to'));
  container.appendChild(makeEdgeSec('Used By (Incoming)', incoming, 'from'));

  els.inspectorContent.innerHTML = '';
  els.inspectorContent.appendChild(container);
}

function renderRefsMain() {
  if (refsViewMode === 'list') {
    els.refsGraphWrap.style.display = 'none';
    els.refsListWrap.style.display = 'block';
    renderRefsListView();
  } else {
    els.refsGraphWrap.style.display = 'block';
    els.refsListWrap.style.display = 'none';
    renderRefsGraphView();
  }
}

function renderRefsListView() {
  const q = refsSearchQuery.toLowerCase();
  const edges = (refsData.edges || []).filter((e) => {
    if (refsFilter === 'missing' && !e.missing) return false;
    if (refsFilter === 'external' && !e.external) return false;
    if (q && !e.from.toLowerCase().includes(q) && !e.to.toLowerCase().includes(q)) return false;
    return true;
  });

  if (edges.length === 0) {
    els.refsListWrap.innerHTML = '<div class="fm-empty">No references match the current filter.</div>';
    return;
  }

  els.refsListWrap.innerHTML = '<div class="refs-table-row refs-table-head"><span>From</span><span>Kind</span><span>To</span><span>Status</span></div>';
  for (const e of edges) {
    const row = document.createElement('div');
    row.className = 'refs-table-row';
    const cls = e.missing ? 'bad' : e.external ? 'warn' : 'ok';
    const stText = e.missing ? 'Missing' : e.external ? 'External' : 'OK';
    row.innerHTML = `
      <span class="refs-cell-path" title="${escapeHtml(e.from)}">${escapeHtml(e.from)}</span>
      <span><span class="badge info">${escapeHtml(e.kind)}</span></span>
      <span class="refs-cell-path" title="${escapeHtml(e.to)}">${escapeHtml(e.to)}</span>
      <span><span class="badge ${cls}">${stText}</span></span>
    `;
    row.addEventListener('click', () => focusRefNode(e.from, true));
    row.addEventListener('dblclick', () => openRefNodeAsset(e.to));
    els.refsListWrap.appendChild(row);
  }
}

function renderRefsGraphView() {
  const svg = els.refsSvg;
  const ns = 'http://www.w3.org/2000/svg';
  svg.innerHTML = '';

  const centerNode = refsData.nodes.find((n) => n.id === refsSelectedId);
  if (!centerNode) {
    const t = document.createElementNS(ns, 'text');
    t.setAttribute('x', '50%');
    t.setAttribute('y', '50%');
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('fill', '#888');
    t.setAttribute('font-size', '12');
    t.textContent = 'Select a project file on the left to visualize its references & dependencies.';
    svg.appendChild(t);
    return;
  }

  const incoming = refsData.edges.filter((e) => e.to === centerNode.id);
  const outgoing = refsData.edges.filter((e) => e.from === centerNode.id);

  const nodeW = 190;
  const nodeH = 42;
  const rowGap = 14;
  const maxSide = Math.max(incoming.length, outgoing.length, 1);
  const viewH = Math.max(400, maxSide * (nodeH + rowGap) + 90);
  const viewW = Math.max(760, els.refsGraphWrap.clientWidth || 760);

  svg.setAttribute('width', String(viewW));
  svg.setAttribute('height', String(viewH));
  svg.setAttribute('viewBox', `0 0 ${viewW} ${viewH}`);

  const cx = Math.round(viewW / 2 - nodeW / 2);
  const cy = Math.round(viewH / 2 - nodeH / 2);
  const leftX = Math.max(24, cx - nodeW - 95);
  const rightX = Math.min(viewW - nodeW - 24, cx + nodeW + 95);

  const drawTitle = (x, text) => {
    const lbl = document.createElementNS(ns, 'text');
    lbl.setAttribute('x', String(x + nodeW / 2));
    lbl.setAttribute('y', '22');
    lbl.setAttribute('text-anchor', 'middle');
    lbl.setAttribute('fill', '#9a9a9a');
    lbl.setAttribute('font-size', '10');
    lbl.setAttribute('font-weight', '700');
    lbl.textContent = text;
    svg.appendChild(lbl);
  };
  drawTitle(leftX, `USED BY (${incoming.length})`);
  drawTitle(cx, 'SELECTED');
  drawTitle(rightX, `DEPENDS ON (${outgoing.length})`);

  const drawCurve = (x1, y1, x2, y2, color, dashed = false, label = '') => {
    const dx = Math.max(40, Math.abs(x2 - x1) * 0.45);
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`);
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', color);
    p.setAttribute('stroke-width', '1.8');
    if (dashed) p.setAttribute('stroke-dasharray', '5,4');
    svg.appendChild(p);
    if (label) {
      const t = document.createElementNS(ns, 'text');
      t.setAttribute('x', String((x1 + x2) / 2));
      t.setAttribute('y', String((y1 + y2) / 2 - 4));
      t.setAttribute('text-anchor', 'middle');
      t.setAttribute('fill', color);
      t.setAttribute('font-size', '9.5');
      t.textContent = label;
      svg.appendChild(t);
    }
  };

  const drawNode = (node, x, y, isCenter = false) => {
    const g = document.createElementNS(ns, 'g');
    const col = REF_CAT_COLORS[node.category] || '#888';

    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', String(x));
    rect.setAttribute('y', String(y));
    rect.setAttribute('width', String(nodeW));
    rect.setAttribute('height', String(nodeH));
    rect.setAttribute('rx', '3');
    rect.setAttribute('fill', isCenter ? '#2c5d87' : '#313131');
    rect.setAttribute('stroke', isCenter ? '#7cc0ff' : (node.missing ? '#e05252' : '#4a4a4a'));
    rect.setAttribute('stroke-width', isCenter ? '2' : '1');
    rect.setAttribute('class', 'ref-node-rect');
    g.appendChild(rect);

    const bar = document.createElementNS(ns, 'rect');
    bar.setAttribute('x', String(x));
    bar.setAttribute('y', String(y));
    bar.setAttribute('width', '5');
    bar.setAttribute('height', String(nodeH));
    bar.setAttribute('rx', '1');
    bar.setAttribute('fill', col);
    bar.setAttribute('pointer-events', 'none');
    g.appendChild(bar);

    const title = document.createElementNS(ns, 'text');
    title.setAttribute('x', String(x + 12));
    title.setAttribute('y', String(y + 18));
    title.setAttribute('fill', '#f0f0f0');
    title.setAttribute('font-size', '11');
    title.setAttribute('font-weight', '600');
    title.setAttribute('pointer-events', 'none');
    const maxChars = 24;
    title.textContent = node.label.length > maxChars ? `${node.label.slice(0, maxChars - 1)}…` : node.label;
    g.appendChild(title);

    const sub = document.createElementNS(ns, 'text');
    sub.setAttribute('x', String(x + 12));
    sub.setAttribute('y', String(y + 32));
    sub.setAttribute('fill', isCenter ? 'rgba(255,255,255,0.8)' : '#9a9a9a');
    sub.setAttribute('font-size', '9.5');
    sub.setAttribute('pointer-events', 'none');
    const subTxt = node.missing ? 'missing' : (node.external ? 'external' : node.category);
    sub.textContent = `${subTxt} · ${node.inCount} in / ${node.outCount} out`;
    g.appendChild(sub);

    const tooltip = document.createElementNS(ns, 'title');
    tooltip.textContent = node.id;
    g.appendChild(tooltip);

    g.addEventListener('click', () => focusRefNode(node.id, true));
    g.addEventListener('dblclick', () => openRefNodeAsset(node.id));
    svg.appendChild(g);
  };

  // Layout incoming (left)
  const totalLeftH = incoming.length * nodeH + Math.max(0, incoming.length - 1) * rowGap;
  let ly = Math.max(38, Math.round((viewH - totalLeftH) / 2));
  for (const edge of incoming) {
    const src = refsData.nodes.find((n) => n.id === edge.from);
    if (!src) continue;
    drawCurve(leftX + nodeW, ly + nodeH / 2, cx, cy + nodeH / 2, '#6ea8f0', false, edge.kind);
    drawNode(src, leftX, ly);
    ly += nodeH + rowGap;
  }

  // Layout outgoing (right)
  const totalRightH = outgoing.length * nodeH + Math.max(0, outgoing.length - 1) * rowGap;
  let ry = Math.max(38, Math.round((viewH - totalRightH) / 2));
  for (const edge of outgoing) {
    const dst = refsData.nodes.find((n) => n.id === edge.to);
    if (!dst) continue;
    const eCol = edge.missing ? '#e05252' : edge.external ? '#d8a23d' : '#5bb85d';
    drawCurve(cx + nodeW, cy + nodeH / 2, rightX, ry + nodeH / 2, eCol, edge.missing || edge.external, edge.kind);
    drawNode(dst, rightX, ry);
    ry += nodeH + rowGap;
  }

  drawNode(centerNode, cx, cy, true);
}

els.refsFileSelect.addEventListener('change', () => {
  if (els.refsFileSelect.value) focusRefNode(els.refsFileSelect.value, true);
});
els.refsSearch.addEventListener('input', () => {
  refsSearchQuery = els.refsSearch.value.trim();
  renderRefsSidebar();
  if (refsViewMode === 'list') renderRefsListView();
});
document.querySelectorAll('.refs-filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    refsFilter = btn.dataset.refsFilter;
    document.querySelectorAll('.refs-filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderRefsSidebar();
    if (refsViewMode === 'list') renderRefsListView();
  });
});
els.btnRefsGraph.addEventListener('click', () => {
  refsViewMode = 'graph';
  els.btnRefsGraph.classList.add('active');
  els.btnRefsList.classList.remove('active');
  renderRefsMain();
});
els.btnRefsList.addEventListener('click', () => {
  refsViewMode = 'list';
  els.btnRefsList.classList.add('active');
  els.btnRefsGraph.classList.remove('active');
  renderRefsMain();
});
els.btnRefsScan.addEventListener('click', loadReferences);

// ============================================================
// TS Run (Single TypeScript / JS Isolated Runner)
// ============================================================
let tsrunFilesAll = [];
let tsrunSelectedPath = '';
let tsrunFilter = '';
let tsrunExports = [];
let tsrunRunning = false;

function appendTsRunLog(level, message) {
  if (!els.tsrunLogBody) return;
  const placeholder = els.tsrunLogBody.querySelector('.mono-small');
  if (placeholder && placeholder.textContent.startsWith('Ready.')) placeholder.remove();
  const row = document.createElement('div');
  row.className = 'log-line';
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  row.innerHTML = `<span class="log-time">${time}</span><span class="log-msg ${escapeHtml(level)}">${escapeHtml(message)}</span>`;
  els.tsrunLogBody.appendChild(row);
  els.tsrunLogBody.scrollTop = els.tsrunLogBody.scrollHeight;
}

function setTsRunStatus(text, badgeKind = 'info') {
  if (!els.tsrunStatus) return;
  els.tsrunStatus.textContent = text;
  els.tsrunStatus.className = `badge ${badgeKind}`;
}

function autoSelectTsRunMode(relPath) {
  if (!els.tsrunModeSelect) return;
  const needsHostDom = /(?:^|\/)(?:main|ui|game)\.(?:ts|tsx|js|mjs)$/i.test(relPath || '');
  els.tsrunModeSelect.value = needsHostDom ? 'host' : 'isolated';
}

function renderTsRunFiles() {
  if (!els.tsrunFilesList || !els.tsrunFileSelect) return;
  const q = tsrunFilter.trim().toLowerCase();
  const filtered = tsrunFilesAll.filter((f) => !q || f.path.toLowerCase().includes(q) || f.name.toLowerCase().includes(q));

  els.tsrunFilesCount.textContent = q ? `${filtered.length}/${tsrunFilesAll.length}` : String(tsrunFilesAll.length);
  els.tsrunFileSelect.innerHTML = '';
  els.tsrunFilesList.innerHTML = '';

  if (tsrunFilesAll.length === 0) {
    els.tsrunFileSelect.innerHTML = '<option value="">— No scripts —</option>';
    els.tsrunFilesList.innerHTML = '<div class="fm-empty" style="padding:10px 8px; font-size:11px;">No .ts / .js files found.</div>';
    els.btnTsrunOpenCode.disabled = true;
    return;
  }

  for (const f of tsrunFilesAll) {
    const opt = document.createElement('option');
    opt.value = f.path;
    opt.textContent = f.path;
    els.tsrunFileSelect.appendChild(opt);
  }
  if (!tsrunSelectedPath || !tsrunFilesAll.some((f) => f.path === tsrunSelectedPath)) {
    const preferred = tsrunFilesAll.find((f) => /main\.tsx?$/i.test(f.path))
      || tsrunFilesAll.find((f) => /\.tsx?$/i.test(f.ext))
      || tsrunFilesAll[0];
    tsrunSelectedPath = preferred.path;
    autoSelectTsRunMode(tsrunSelectedPath);
  }
  els.tsrunFileSelect.value = tsrunSelectedPath;
  els.btnTsrunOpenCode.disabled = !tsrunSelectedPath;

  if (filtered.length === 0) {
    els.tsrunFilesList.innerHTML = '<div class="fm-empty" style="padding:10px 8px; font-size:11px;">No matching scripts.</div>';
    return;
  }

  for (const f of filtered) {
    const row = document.createElement('div');
    row.className = `hier-item${f.path === tsrunSelectedPath ? ' active' : ''}`;
    row.title = f.path;
    const isTs = /\.tsx?$|\.mts$/i.test(f.ext);
    const glyphColor = isTs ? '#569cd6' : '#f0c265';
    const glyph = isTs ? 'TS' : 'JS';
    row.innerHTML = `<span class="hier-icon" style="color:${glyphColor}; font-weight:700; font-size:9.5px;">${glyph}</span><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(f.name)}</span><span class="hier-sub">${escapeHtml(f.path.includes('/') ? f.path.slice(0, f.path.lastIndexOf('/')) : '')}</span>`;
    row.addEventListener('click', () => {
      tsrunSelectedPath = f.path;
      els.tsrunFileSelect.value = f.path;
      autoSelectTsRunMode(f.path);
      els.btnTsrunOpenCode.disabled = false;
      renderTsRunFiles();
    });
    row.addEventListener('dblclick', () => {
      tsrunSelectedPath = f.path;
      els.tsrunFileSelect.value = f.path;
      autoSelectTsRunMode(f.path);
      runSelectedTsFile();
    });
    els.tsrunFilesList.appendChild(row);
  }
}

function renderTsRunExports() {
  if (!els.tsrunExportsList || !els.tsrunExportsCount) return;
  els.tsrunExportsCount.textContent = String(tsrunExports.length);
  els.tsrunExportsList.innerHTML = '';
  if (tsrunExports.length === 0) {
    els.tsrunExportsList.innerHTML = '<div class="fm-empty" style="padding:10px 8px; font-size:11px;">No exports detected (script runs top-level code directly).</div>';
    return;
  }
  for (const ex of tsrunExports) {
    const row = document.createElement('div');
    row.className = 'tsrun-export-row';
    const badgeColor = ex.kind === 'function' ? '#7cc0ff' : (ex.kind === 'class' ? '#f5c667' : '#a9e3ab');
    const lbl = ex.params ? `${ex.name}(${ex.params})` : ex.name;
    row.innerHTML = `<span style="color:${badgeColor}; font-family:var(--font-mono); font-size:9.5px; flex-shrink:0;">${escapeHtml(ex.kind === 'function' ? 'fn' : ex.kind === 'class' ? 'cls' : 'val')}</span><span class="tsrun-export-meta" title="${escapeHtml(lbl)}">${escapeHtml(lbl)}</span>`;
    const runBtn = document.createElement('button');
    runBtn.type = 'button';
    runBtn.className = 'tsrun-export-run';
    runBtn.textContent = ex.kind === 'function' || ex.kind === 'class' ? 'Run' : 'Log';
    runBtn.addEventListener('click', () => {
      let args = [];
      const rawArgs = (els.tsrunExportArgs?.value || '').trim();
      if (rawArgs) {
        try {
          const parsed = JSON.parse(`[${rawArgs}]`);
          if (Array.isArray(parsed)) args = parsed;
        } catch (err) {
          appendTsRunLog('error', `Invalid arguments JSON: ${err.message}`);
          return;
        }
      }
      els.tsrunFrame?.contentWindow?.postMessage({ type: 'tsrun:call', name: ex.name, args }, '*');
      appendTsRunLog('info', `→ Calling ${ex.name}(${rawArgs})`);
    });
    row.appendChild(runBtn);
    els.tsrunExportsList.appendChild(row);
  }
}

async function loadTsRunFiles() {
  if (!currentProject) return;
  try {
    const res = await fetch('/api/files?flat=1&category=code');
    const data = await res.json();
    const runnableExts = new Set(['.ts', '.tsx', '.mts', '.js', '.mjs', '.cjs', '.jsx']);
    tsrunFilesAll = (data.items || []).filter((f) => runnableExts.has((f.ext || '').toLowerCase()));
    renderTsRunFiles();
  } catch (err) {
    addLog('editor', 'warn', `TS Run scan failed: ${err.message}`);
  }
}

function runSelectedTsFile() {
  const file = els.tsrunFileSelect?.value || tsrunSelectedPath;
  if (!currentProject || !file) {
    addLog('editor', 'warn', 'Select a .ts or .js file first.');
    return;
  }
  const mode = els.tsrunModeSelect?.value === 'host' ? 'host' : 'isolated';
  tsrunSelectedPath = file;
  tsrunExports = [];
  tsrunRunning = true;
  renderTsRunExports();
  els.tsrunEmpty?.classList.add('hidden');
  els.btnTsrunReload.disabled = false;
  els.btnTsrunStop.disabled = false;
  els.btnTsrunOpenCode.disabled = false;
  setTsRunStatus('Loading…', 'warn');
  appendTsRunLog('info', `=== Running ${file} (${mode === 'host' ? 'With Game HTML' : 'Isolated Stage'}) ===`);
  els.tsrunFrame.src = `/preview-ts-run?file=${encodeURIComponent(file)}&mode=${mode}&t=${Date.now()}`;
  addLog('editor', 'info', `TS Run started: ${file} (${mode})`);
}

function stopTsRun() {
  tsrunRunning = false;
  tsrunExports = [];
  if (els.tsrunFrame) els.tsrunFrame.src = 'about:blank';
  els.tsrunEmpty?.classList.remove('hidden');
  els.btnTsrunReload.disabled = true;
  els.btnTsrunStop.disabled = true;
  setTsRunStatus('Stopped', 'info');
  renderTsRunExports();
  appendTsRunLog('warn', '■ Stopped script.');
}

els.tsrunFileSelect?.addEventListener('change', () => {
  tsrunSelectedPath = els.tsrunFileSelect.value;
  autoSelectTsRunMode(tsrunSelectedPath);
  els.btnTsrunOpenCode.disabled = !tsrunSelectedPath;
  renderTsRunFiles();
});
els.tsrunSearch?.addEventListener('input', () => {
  tsrunFilter = els.tsrunSearch.value;
  renderTsRunFiles();
});
els.btnTsrunRun?.addEventListener('click', runSelectedTsFile);
els.btnTsrunReload?.addEventListener('click', runSelectedTsFile);
els.btnTsrunStop?.addEventListener('click', stopTsRun);
els.btnTsrunRefresh?.addEventListener('click', loadTsRunFiles);
els.btnTsrunOpenCode?.addEventListener('click', () => {
  if (tsrunSelectedPath) openCodeFile(tsrunSelectedPath);
});
els.btnTsrunClearLog?.addEventListener('click', () => {
  if (els.tsrunLogBody) els.tsrunLogBody.innerHTML = '';
});

window.addEventListener('message', (ev) => {
  if (!els.tsrunFrame || ev.source !== els.tsrunFrame.contentWindow) return;
  const d = ev.data;
  if (!d) return;
  if (d.type === 'tsrun:loaded') {
    if (d.ok) {
      tsrunExports = d.exports || [];
      renderTsRunExports();
      setTsRunStatus(`Running (${d.ms}ms)`, 'ok');
      appendTsRunLog('success', `✓ Loaded ${d.file} in ${d.ms}ms — ${tsrunExports.length} export(s).`);
    } else {
      tsrunExports = [];
      renderTsRunExports();
      setTsRunStatus('Error', 'bad');
      appendTsRunLog('error', `✗ ${d.error || 'Failed to execute script.'}`);
    }
  } else if (d.type === 'tsrun:callResult') {
    appendTsRunLog(d.ok ? 'success' : 'error', `${d.name} ⇒ ${d.result}`);
  } else if (d.type === 'editor:console' || d.type === 'editor:log') {
    appendTsRunLog(d.level || 'log', String(d.message ?? ''));
  }
});

// ============================================================
// UI Visual Editor (HTML / CSS)
// ============================================================
let uiFilesAll = []; // [{ path, name, category }]
let uiProjectImages = []; // [{ path, name }]
let uiActiveHtmlPath = null;
let uiHasDoctype = true;
let uiSourceDoc = null;
let uiElementsList = []; // [{ idx, el, depth, label, section, isVisual }]
let uiSelectedIdx = null;
let uiHoverIdx = null;
let uiHighlightEnabled = true;
let uiDirty = false;
let uiViewMode = 'split'; // 'design' | 'split' | 'html'
let uiShowHead = true;
let uiForceShowHidden = false;
let uiDetectedOverlays = []; // [{ idx, label, isCssHidden, origDisplay }]
let uiActiveOverlayIdx = null;
const uiLayerStates = new Map(); // idx -> 'hidden' | 'ghost' (preview-only; never written to HTML)
let uiHierFilter = '';
let uiSourceSyncTimer = null;
let uiSourceHasPendingEdit = false;
let uiSuppressSourceSync = false;
const uiUndoStack = [];
const uiRedoStack = [];
let uiLastSnapshot = null;
let uiSnapTimer = null;
let uiRestoringHistory = false;

const UI_NON_VISUAL_TAGS = new Set(['HTML', 'HEAD', 'SCRIPT', 'STYLE', 'LINK', 'META', 'TITLE', 'BASE', 'NOSCRIPT', 'TEMPLATE']);
const UI_HEAD_INSERT_TAGS = new Set(['style', 'script', 'link', 'meta', 'title', 'base']);
const UI_VOID_TAGS = new Set(['AREA', 'BASE', 'BR', 'COL', 'EMBED', 'HR', 'IMG', 'INPUT', 'LINK', 'META', 'PARAM', 'SOURCE', 'TRACK', 'WBR']);
const UI_COMMON_TAGS = [
  'div', 'span', 'p', 'section', 'header', 'footer', 'main', 'nav', 'article', 'aside',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'button', 'a', 'img', 'canvas', 'svg', 'path',
  'input', 'textarea', 'select', 'option', 'label', 'form', 'ul', 'ol', 'li', 'table',
  'style', 'script', 'link', 'meta', 'title',
];
const UI_ENUM_STYLES = {
  position: ['', 'static', 'relative', 'absolute', 'fixed', 'sticky'],
  display: ['', 'block', 'inline-block', 'flex', 'inline-flex', 'grid', 'none'],
  'text-align': ['', 'left', 'center', 'right', 'justify'],
  'font-weight': ['', '400', '500', '600', '700', '800', 'bold'],
  'object-fit': ['', 'contain', 'cover', 'fill', 'none', 'scale-down'],
};
const UI_STYLE_FIELDS = [
  ['position', 'position', 'select', ''],
  ['display', 'display', 'select', ''],
  ['left', 'left', 'text', 'e.g. 20px'],
  ['top', 'top', 'text', 'e.g. 20px'],
  ['width', 'width', 'text', 'e.g. 180px / 100%'],
  ['height', 'height', 'text', 'e.g. 60px / auto'],
  ['color', 'color', 'color', 'e.g. #ffffff'],
  ['background-color', 'backgroundColor', 'color', 'e.g. #2563eb'],
  ['background', 'background', 'color', 'color or gradient'],
  ['background-image', 'backgroundImage', 'bgimage', 'url(...)'],
  ['border-color', 'borderColor', 'color', 'e.g. #4a4a4a'],
  ['object-fit', 'objectFit', 'select', ''],
  ['font-size', 'fontSize', 'text', 'e.g. 18px'],
  ['font-weight', 'fontWeight', 'select', ''],
  ['text-align', 'textAlign', 'select', ''],
  ['padding', 'padding', 'text', 'e.g. 12px 24px'],
  ['margin', 'margin', 'text', 'e.g. 0 auto'],
  ['border-radius', 'borderRadius', 'text', 'e.g. 8px'],
  ['opacity', 'opacity', 'text', '0..1'],
  ['z-index', 'zIndex', 'text', 'e.g. 10'],
];

const _colorProbeCtx = document.createElement('canvas').getContext('2d');
function colorToHex(raw, fallback = '#3a79c2') {
  const s = String(raw || '').trim();
  if (!s || !_colorProbeCtx) return fallback;
  if (/^#[0-9a-f]{6}$/i.test(s)) return s.toLowerCase();
  if (/^#[0-9a-f]{3}$/i.test(s)) {
    return `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`.toLowerCase();
  }
  const mRgb = s.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (mRgb) {
    const toH = (v) => Math.max(0, Math.min(255, Math.round(Number(v)))).toString(16).padStart(2, '0');
    return `#${toH(mRgb[1])}${toH(mRgb[2])}${toH(mRgb[3])}`;
  }
  try {
    _colorProbeCtx.fillStyle = '#010203';
    _colorProbeCtx.fillStyle = s;
    const out = _colorProbeCtx.fillStyle;
    if (/^#[0-9a-f]{6}$/i.test(out)) return out.toLowerCase();
  } catch {
    // ignore invalid color string
  }
  return fallback;
}

function serializeUiHtml() {
  if (!uiSourceDoc) return '';
  return (uiHasDoctype ? '<!doctype html>\n' : '') + uiSourceDoc.documentElement.outerHTML;
}

function setUiSourceStatus(message = '', kind = '') {
  if (!els.uiSourceStatus) return;
  if (!message) {
    els.uiSourceStatus.style.display = 'none';
    els.uiSourceStatus.textContent = '';
    els.uiSourceStatus.className = 'ui-source-status';
    return;
  }
  els.uiSourceStatus.style.display = 'block';
  els.uiSourceStatus.textContent = message;
  els.uiSourceStatus.className = `ui-source-status${kind ? ` ${kind}` : ''}`;
}

function formatHtmlSource(rawHtml) {
  const src = String(rawHtml || '').replace(/\r\n/g, '\n').trim();
  if (!src) return '';
  // Protect raw text blocks (<script>, <style>, <pre>, <textarea>) and comments
  const tokens = [];
  const rawBlockRe = /(<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<pre\b[^>]*>[\s\S]*?<\/pre>|<textarea\b[^>]*>[\s\S]*?<\/textarea>|<!doctype[^>]*>|<\/?[a-zA-Z][\w:-]*(?:\s[^<>]*?)?\/?>)/gi;
  let last = 0;
  let m;
  while ((m = rawBlockRe.exec(src)) !== null) {
    if (m.index > last) {
      const txt = src.slice(last, m.index).trim();
      if (txt) tokens.push({ type: 'text', value: txt });
    }
    tokens.push({ type: 'tag', value: m[0] });
    last = rawBlockRe.lastIndex;
  }
  if (last < src.length) {
    const txt = src.slice(last).trim();
    if (txt) tokens.push({ type: 'text', value: txt });
  }

  const lines = [];
  let indent = 0;
  const pad = () => '  '.repeat(Math.max(0, indent));
  const voidRe = /^<(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)\b/i;

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (tok.type === 'text') {
      lines.push(`${pad()}${tok.value}`);
      continue;
    }
    const v = tok.value;
    if (/^<!doctype/i.test(v) || /^<!--/.test(v)) {
      lines.push(`${pad()}${v}`);
    } else if (/^<\/[a-zA-Z]/.test(v)) {
      indent = Math.max(0, indent - 1);
      lines.push(`${pad()}${v}`);
    } else if (/^<(script|style|pre|textarea)\b/i.test(v)) {
      lines.push(`${pad()}${v}`);
    } else if (/\/>$/.test(v) || voidRe.test(v)) {
      lines.push(`${pad()}${v}`);
    } else {
      // Keep tiny single-text elements like <title>Hi</title> or <button>Go</button> on one line
      const next = tokens[i + 1];
      const close = tokens[i + 2];
      const openName = (v.match(/^<([a-zA-Z][\w:-]*)/) || [])[1]?.toLowerCase();
      if (
        openName &&
        next?.type === 'text' &&
        !next.value.includes('\n') &&
        next.value.length <= 64 &&
        close?.type === 'tag' &&
        close.value.toLowerCase() === `</${openName}>`
      ) {
        lines.push(`${pad()}${v}${next.value}${close.value}`);
        i += 2;
      } else {
        lines.push(`${pad()}${v}`);
        indent++;
      }
    }
  }
  return lines.join('\n');
}

function renderUiSourceDecorations() {
  if (!els.uiHtmlEditor || !els.uiSourceHighlight || !els.uiSourceGutter) return;
  const text = els.uiHtmlEditor.value;
  const lineCount = text.split('\n').length;
  if (text.length <= 250_000) {
    els.uiSourceHighlight.innerHTML = highlightCodeHtml(text, uiActiveHtmlPath || 'index.html');
    els.uiHtmlEditor.style.color = 'transparent';
    els.uiHtmlEditor.style.webkitTextFillColor = 'transparent';
  } else {
    els.uiSourceHighlight.textContent = '';
    els.uiHtmlEditor.style.color = '#dcdcdc';
    els.uiHtmlEditor.style.webkitTextFillColor = '#dcdcdc';
  }
  const gutterParts = [];
  for (let i = 1; i <= lineCount; i++) {
    gutterParts.push(`<div class="code-gutter-ln">${i}</div>`);
  }
  els.uiSourceGutter.innerHTML = gutterParts.join('');
  if (els.uiSourceInfo) {
    els.uiSourceInfo.textContent = `${lineCount} lines · ${uiElementsList.length} tags`;
  }
  syncUiSourceScroll();
}

function syncUiSourceScroll() {
  if (!els.uiHtmlEditor) return;
  const top = els.uiHtmlEditor.scrollTop;
  const left = els.uiHtmlEditor.scrollLeft;
  if (els.uiSourceHighlight) {
    els.uiSourceHighlight.style.transform = `translate(${-left}px, ${-top}px)`;
  }
  if (els.uiSourceGutter) {
    els.uiSourceGutter.scrollTop = top;
  }
}

function syncUiSourceEditorFromDoc(force = false) {
  if (!els.uiHtmlEditor || !uiSourceDoc) return;
  if (uiSuppressSourceSync && !force) return;
  if (!force && document.activeElement === els.uiHtmlEditor && uiSourceHasPendingEdit) return;
  const html = serializeUiHtml();
  if (els.uiHtmlEditor.value !== html) {
    const prevTop = els.uiHtmlEditor.scrollTop;
    const prevLeft = els.uiHtmlEditor.scrollLeft;
    els.uiHtmlEditor.value = html;
    els.uiHtmlEditor.scrollTop = prevTop;
    els.uiHtmlEditor.scrollLeft = prevLeft;
  }
  uiSourceHasPendingEdit = false;
  renderUiSourceDecorations();
}

function jumpUiSourceToElement(el) {
  if (!el || !els.uiHtmlEditor || !els.uiHtmlEditor.value) return;
  const text = els.uiHtmlEditor.value;
  const tag = el.tagName.toLowerCase();
  const candidates = [];
  if (el.id) {
    candidates.push(new RegExp(`<${tag}[^>]*\\bid\\s*=\\s*["']${el.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i'));
  }
  const srcAttr = el.getAttribute?.('src');
  if (srcAttr) {
    candidates.push(new RegExp(`<${tag}[^>]*\\bsrc\\s*=\\s*["']${srcAttr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i'));
  }
  const hrefAttr = el.getAttribute?.('href');
  if (hrefAttr) {
    candidates.push(new RegExp(`<${tag}[^>]*\\bhref\\s*=\\s*["']${hrefAttr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i'));
  }
  const cls = el.getAttribute?.('class')?.trim();
  if (cls) {
    const firstCls = cls.split(/\s+/)[0];
    candidates.push(new RegExp(`<${tag}[^>]*\\bclass\\s*=\\s*["'][^"']*\\b${firstCls.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'));
  }
  if (el.tagName === 'TITLE' || el.tagName === 'HEAD' || el.tagName === 'BODY') {
    candidates.push(new RegExp(`<${tag}\\b`, 'i'));
  }
  let matchIdx = -1;
  for (const re of candidates) {
    const m = re.exec(text);
    if (m) {
      matchIdx = m.index;
      break;
    }
  }
  if (matchIdx < 0) return;
  const lineIdx = text.slice(0, matchIdx).split('\n').length - 1;
  const targetScrollTop = Math.max(0, lineIdx * 18 - els.uiHtmlEditor.clientHeight * 0.3);
  els.uiHtmlEditor.scrollTop = targetScrollTop;
  syncUiSourceScroll();
}

function applyUiRawHtml({ silent = false } = {}) {
  if (!uiActiveHtmlPath || !els.uiHtmlEditor) return false;
  const raw = els.uiHtmlEditor.value;
  try {
    const hasDoctype = /^\s*<!doctype\s+html/i.test(raw);
    const parsed = new DOMParser().parseFromString(raw, 'text/html');
    if (!parsed || !parsed.documentElement) {
      throw new Error('Could not parse HTML document.');
    }
    const prevSelectedLabel = uiSelectedIdx !== null ? uiElementsList.find((x) => x.idx === uiSelectedIdx)?.label : null;
    uiHasDoctype = hasDoctype;
    uiSourceDoc = parsed;
    uiElementsList = buildUiElementsList(uiSourceDoc);
    uiSourceHasPendingEdit = false;

    let nextIdx = null;
    if (prevSelectedLabel) {
      const same = uiElementsList.find((x) => x.label === prevSelectedLabel);
      if (same) nextIdx = same.idx;
    }
    uiSelectedIdx = nextIdx;
    renderUiHierarchy();
    uiSuppressSourceSync = true;
    try {
      els.uiPreviewFrame.srcdoc = buildPreviewSrcdoc(uiSourceDoc, uiActiveHtmlPath);
      setUiDirty(true);
    } finally {
      uiSuppressSourceSync = false;
    }
    if (els.uiSourceInfo) {
      const lineCount = raw.split('\n').length;
      els.uiSourceInfo.textContent = `${lineCount} lines · ${uiElementsList.length} tags`;
    }
    if (nextIdx !== null) {
      const selItem = uiElementsList.find((x) => x.idx === nextIdx);
      if (selItem) {
        els.uiSelectedBadge.style.display = 'inline-block';
        els.uiSelectedBadge.textContent = selItem.label;
      }
    } else {
      els.uiSelectedBadge.style.display = 'none';
    }
    setUiSourceStatus(silent ? '' : 'HTML applied to Preview & Hierarchy.', silent ? '' : 'ok');
    if (!silent) {
      setTimeout(() => setUiSourceStatus(''), 1800);
      addLog('editor', 'info', `Applied raw HTML to ${uiActiveHtmlPath} (${uiElementsList.length} tag(s))`);
    }
    return true;
  } catch (err) {
    setUiSourceStatus(`HTML error: ${err.message}`, 'error');
    addLog('editor', 'error', `HTML apply failed: ${err.message}`);
    return false;
  }
}

function setUiViewMode(mode) {
  uiViewMode = mode === 'design' || mode === 'html' ? mode : 'split';
  if (els.uiLayout) {
    els.uiLayout.classList.remove('mode-design', 'mode-split', 'mode-html');
    els.uiLayout.classList.add(`mode-${uiViewMode}`);
  }
  document.querySelectorAll('.ui-mode-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.uiMode === uiViewMode);
  });
  if (uiViewMode !== 'design') {
    syncUiSourceEditorFromDoc(false);
  }
  if (uiViewMode !== 'html') {
    setTimeout(updateUiHighlightOverlay, 50);
  }
}

function updateUiUndoButtons() {
  if (!els.btnUiUndo || !els.btnUiRedo) return;
  els.btnUiUndo.disabled = uiUndoStack.length === 0;
  els.btnUiRedo.disabled = uiRedoStack.length === 0;
  els.btnUiUndo.title = uiUndoStack.length ? `Undo (${uiUndoStack.length}) — Ctrl+Z` : 'Undo UI edit (Ctrl+Z)';
  els.btnUiRedo.title = uiRedoStack.length ? `Redo (${uiRedoStack.length}) — Ctrl+Y` : 'Redo UI edit (Ctrl+Y)';
}

function resetUiHistory() {
  clearTimeout(uiSnapTimer);
  uiUndoStack.length = 0;
  uiRedoStack.length = 0;
  uiLastSnapshot = uiSourceDoc ? { html: serializeUiHtml(), selectedIdx: uiSelectedIdx } : null;
  updateUiUndoButtons();
}

function commitUiSnapshot() {
  if (uiRestoringHistory || !uiSourceDoc) return;
  const html = serializeUiHtml();
  if (uiLastSnapshot && uiLastSnapshot.html === html) return;
  if (uiLastSnapshot) {
    uiUndoStack.push(uiLastSnapshot);
    if (uiUndoStack.length > 60) uiUndoStack.shift();
    uiRedoStack.length = 0;
  }
  uiLastSnapshot = { html, selectedIdx: uiSelectedIdx };
  updateUiUndoButtons();
}

function scheduleUiSnapshot() {
  if (uiRestoringHistory || !uiSourceDoc) return;
  clearTimeout(uiSnapTimer);
  uiSnapTimer = setTimeout(commitUiSnapshot, 220);
}

function applyUiSnapshot(snap) {
  if (!snap || !uiActiveHtmlPath) return;
  uiRestoringHistory = true;
  clearTimeout(uiSnapTimer);
  try {
    uiSourceDoc = new DOMParser().parseFromString(snap.html, 'text/html');
    uiElementsList = buildUiElementsList(uiSourceDoc);
    uiLastSnapshot = { html: snap.html, selectedIdx: snap.selectedIdx };
    const nextIdx = snap.selectedIdx !== null && snap.selectedIdx < uiElementsList.length ? snap.selectedIdx : null;
    uiSelectedIdx = nextIdx;
    renderUiHierarchy();
    syncUiSourceEditorFromDoc(true);
    els.uiPreviewFrame.srcdoc = buildPreviewSrcdoc(uiSourceDoc, uiActiveHtmlPath);
    if (nextIdx !== null && uiElementsList[nextIdx]) {
      renderUiElementInspector(uiElementsList[nextIdx]);
    }
    setUiDirty(true);
  } finally {
    uiRestoringHistory = false;
  }
}

function undoUi() {
  if (uiSnapTimer) {
    clearTimeout(uiSnapTimer);
    commitUiSnapshot();
  }
  const prev = uiUndoStack.pop();
  if (!prev) return;
  if (uiLastSnapshot) uiRedoStack.push(uiLastSnapshot);
  applyUiSnapshot(prev);
  updateUiUndoButtons();
  addLog('editor', 'info', 'UI Undo');
}

function redoUi() {
  const next = uiRedoStack.pop();
  if (!next) return;
  if (uiLastSnapshot) uiUndoStack.push(uiLastSnapshot);
  applyUiSnapshot(next);
  updateUiUndoButtons();
  addLog('editor', 'info', 'UI Redo');
}

function setUiDirty(dirty) {
  uiDirty = dirty;
  els.btnUiSave.disabled = !uiActiveHtmlPath || (!dirty && !uiSourceHasPendingEdit);
  els.btnUiSave.textContent = dirty || uiSourceHasPendingEdit ? 'Save HTML *' : 'Save HTML';
  if (dirty && !uiRestoringHistory) {
    scheduleUiSnapshot();
    if (!uiSuppressSourceSync) syncUiSourceEditorFromDoc(false);
  }
}

function getUiElementLabel(el) {
  const tag = el.tagName.toLowerCase();
  const id = el.id ? `#${el.id}` : '';
  const cls = el.classList && el.classList.length ? `.${Array.from(el.classList).slice(0, 2).join('.')}` : '';
  return `${tag}${id}${cls}`;
}

async function loadUiFiles() {
  if (!currentProject) return;
  try {
    const [htmlRes, cssRes, imgRes] = await Promise.all([
      fetch('/api/files?flat=1&category=html'),
      fetch('/api/files?flat=1&category=style'),
      fetch('/api/files?flat=1&category=texture'),
    ]);
    const htmlData = await htmlRes.json();
    const cssData = await cssRes.json();
    const imgData = await imgRes.json();
    uiProjectImages = imgData.items || [];
    uiFilesAll = [
      ...(htmlData.items || []),
      ...(cssData.items || []),
    ];

    els.uiFilesCount.textContent = uiFilesAll.length;
    els.uiFilesList.innerHTML = '';

    if (uiFilesAll.length === 0) {
      els.uiFilesList.innerHTML = '<div class="fm-empty" style="padding:10px 8px; font-size:11px;">No HTML/CSS files found.</div>';
      return;
    }

    for (const f of uiFilesAll) {
      const row = document.createElement('div');
      row.className = `hier-item${uiActiveHtmlPath === f.path ? ' active' : ''}`;
      row.dataset.uipath = f.path;
      row.title = f.path;
      const color = f.category === 'html' ? '#f2886b' : '#9ec0f8';
      const icon = f.category === 'html' ? '<>' : '#';
      row.innerHTML = `<span class="hier-icon" style="color:${color}; font-weight:700;">${icon}</span><span style="overflow:hidden;text-overflow:ellipsis;">${escapeHtml(f.name)}</span><span class="hier-sub">${f.category.toUpperCase()}</span>`;
      row.addEventListener('click', () => selectUiFile(f.path));
      els.uiFilesList.appendChild(row);
    }

    // Auto-open entry HTML (or first HTML) if none open yet
    const stillExists = uiActiveHtmlPath && uiFilesAll.some((x) => x.path === uiActiveHtmlPath);
    if (!stillExists) {
      const firstHtml = uiFilesAll.find((x) => x.path === currentProject.entryHtml) || uiFilesAll.find((x) => x.category === 'html');
      if (firstHtml) {
        await openUiHtmlFile(firstHtml.path);
      }
    }
  } catch (err) {
    addLog('editor', 'warn', `UI files scan failed: ${err.message}`);
  }
}

function selectUiFile(relPath) {
  const f = uiFilesAll.find((x) => x.path === relPath);
  if (!f) return;
  if (f.category === 'style') {
    addLog('editor', 'info', `Opening stylesheet in Code tab: ${relPath}`);
    openCodeFile(relPath);
    return;
  }
  openUiHtmlFile(relPath);
}

function buildUiElementsList(doc) {
  const list = [];
  let idx = 0;
  function walk(node, depth, section) {
    if (!node || node.nodeType !== 1) return;
    const isVisual = section === 'body' && !UI_NON_VISUAL_TAGS.has(node.tagName);
    list.push({
      idx,
      el: node,
      depth,
      section,
      isVisual,
      label: getUiElementLabel(node),
    });
    idx++;
    for (const child of node.children || []) {
      walk(child, depth + 1, section);
    }
  }
  if (doc.head) walk(doc.head, 0, 'head');
  if (doc.body) walk(doc.body, 0, 'body');
  return list;
}

function getUiElementSnippet(el) {
  const tag = el.tagName;
  if (tag === 'META') {
    return el.getAttribute('charset')
      ? `charset=${el.getAttribute('charset')}`
      : (el.getAttribute('name') || el.getAttribute('property') || el.getAttribute('http-equiv') || '');
  }
  if (tag === 'LINK') {
    const rel = el.getAttribute('rel') || '';
    const href = el.getAttribute('href') || '';
    return href ? `${rel} ${href.split('/').pop()}` : rel;
  }
  if (tag === 'SCRIPT') {
    const src = el.getAttribute('src');
    return src ? src.split('/').pop() : 'inline';
  }
  if (tag === 'STYLE') {
    return `${(el.textContent || '').trim().length}c`;
  }
  if (tag === 'IMG') {
    return (el.getAttribute('src') || '').split('/').pop() || '';
  }
  if (el.children.length === 0) {
    const txt = (el.textContent || '').trim().replace(/\s+/g, ' ');
    return txt ? txt.slice(0, 22) : '';
  }
  return '';
}

function buildPreviewSrcdoc(sourceDoc, htmlPath) {
  const clone = sourceDoc.documentElement.cloneNode(true);

  // Map source body elements -> exact uiElementsList idx BEFORE removing <script> tags,
  // walking sourceDoc.body and cloneBody in lockstep so indices can NEVER drift.
  const idxMap = new Map();
  for (const item of uiElementsList) {
    if (item.section === 'body') idxMap.set(item.el, item.idx);
  }
  function tagCloneLockstep(srcNode, cloneNode) {
    if (!srcNode || !cloneNode || srcNode.nodeType !== 1 || cloneNode.nodeType !== 1) return;
    const mappedIdx = idxMap.get(srcNode);
    if (mappedIdx !== undefined && !UI_NON_VISUAL_TAGS.has(srcNode.tagName)) {
      cloneNode.setAttribute('data-ui-idx', String(mappedIdx));
    }
    const srcChildren = srcNode.children || [];
    const cloneChildren = cloneNode.children || [];
    const len = Math.min(srcChildren.length, cloneChildren.length);
    for (let i = 0; i < len; i++) {
      tagCloneLockstep(srcChildren[i], cloneChildren[i]);
    }
  }
  const cloneBody = clone.querySelector('body');
  if (sourceDoc.body && cloneBody) tagCloneLockstep(sourceDoc.body, cloneBody);

  // Inject <base> so relative CSS & image paths load cleanly from /preview/
  const slashIdx = htmlPath.lastIndexOf('/');
  const baseHref = `/preview/${slashIdx >= 0 ? htmlPath.slice(0, slashIdx + 1) : ''}`;
  let head = clone.querySelector('head');
  if (!head) {
    head = sourceDoc.createElement('head');
    clone.insertBefore(head, clone.firstChild);
  }
  const baseEl = sourceDoc.createElement('base');
  baseEl.setAttribute('href', baseHref);
  head.insertBefore(baseEl, head.firstChild);

  // Remove <script> tags in preview clone (sandbox already blocks execution)
  clone.querySelectorAll('script').forEach((s) => s.remove());

  return '<!doctype html>\n' + clone.outerHTML;
}

function updateUiShowAllButton() {
  if (!els.btnUiShowAll) return;
  const count = uiLayerStates.size;
  if (count > 0) {
    els.btnUiShowAll.style.display = 'inline-flex';
    els.btnUiShowAll.textContent = `Show All (${count})`;
  } else {
    els.btnUiShowAll.style.display = 'none';
  }
}

const UI_OVERLAY_NAME_RE = /\b(overlay|modal|screen|popup|dialog|pause|results|gameover|game-over|title|menu|countdown|hud|toast|vignette|hints?|item-btn|new-best)\b/i;

function detectUiOverlays() {
  const fdoc = els.uiPreviewFrame?.contentDocument;
  const fwin = els.uiPreviewFrame?.contentWindow;
  uiDetectedOverlays = [];
  if (!fdoc || !fwin || !els.uiOverlaySelect) return;

  // Measure real CSS state WITHOUT our preview override style applied
  const prevStyle = fdoc.getElementById('__pf-ui-layer-vis__');
  if (prevStyle) prevStyle.disabled = true;

  const detectedSet = new Set();
  for (const item of uiElementsList) {
    if (!item.isVisual || item.el.tagName === 'BODY') continue;
    const pEl = fdoc.querySelector(`[data-ui-idx="${item.idx}"]`);
    if (!pEl) continue;
    const cs = fwin.getComputedStyle(pEl);
    const isCssHidden =
      cs.display === 'none' ||
      cs.visibility === 'hidden' ||
      parseFloat(cs.opacity) <= 0.01 ||
      item.el.hasAttribute('hidden');

    const ident = `${item.el.id || ''} ${item.el.getAttribute('class') || ''}`;
    const isSemanticOverlay = UI_OVERLAY_NAME_RE.test(ident);
    if (!isCssHidden && !isSemanticOverlay) continue;

    // Avoid listing trivial children whose parent is already an overlay unless the child itself is hidden with an id
    const hasOverlayParent = Array.from(detectedSet).some((pIdx) => {
      const pItem = uiElementsList[pIdx];
      return pItem && pItem.el.contains(item.el);
    });
    if (hasOverlayParent && !(isCssHidden && item.el.id)) continue;

    detectedSet.add(item.idx);
    uiDetectedOverlays.push({
      idx: item.idx,
      label: item.label,
      isCssHidden,
      origDisplay: cs.display,
      el: item.el,
    });
  }

  if (prevStyle) prevStyle.disabled = false;

  // Keep active overlay valid after HTML edits if possible
  if (uiActiveOverlayIdx !== null && !uiDetectedOverlays.some((o) => o.idx === uiActiveOverlayIdx)) {
    uiActiveOverlayIdx = null;
  }

  const sel = els.uiOverlaySelect;
  sel.innerHTML = '<option value="">Overlay: Default</option>';
  if (uiDetectedOverlays.length > 0) {
    const grp = document.createElement('optgroup');
    grp.label = `Detected Overlays (${uiDetectedOverlays.length})`;
    for (const ov of uiDetectedOverlays) {
      const opt = document.createElement('option');
      opt.value = String(ov.idx);
      opt.textContent = `${ov.isCssHidden ? '⊘ ' : '● '}${ov.label}`;
      opt.title = ov.isCssHidden ? 'Hidden by CSS/HTML — select to preview & edit' : 'Visible overlay/screen';
      grp.appendChild(opt);
    }
    sel.appendChild(grp);
  }
  sel.value = uiActiveOverlayIdx !== null ? String(uiActiveOverlayIdx) : '';
}

function applyUiLayerVisibilityStyles() {
  const fdoc = els.uiPreviewFrame?.contentDocument;
  if (!fdoc) return;
  let styleEl = fdoc.getElementById('__pf-ui-layer-vis__');
  const rules = [];
  if (uiForceShowHidden) {
    rules.push('[hidden] { display: revert !important; visibility: visible !important; }');
  }

  // Active Overlay Isolation (#1 Overlays Switcher Dropdown — 100% preview-only)
  if (uiActiveOverlayIdx !== null) {
    const activeOv = uiDetectedOverlays.find((o) => o.idx === uiActiveOverlayIdx);
    const activeEl = activeOv?.el || uiElementsList.find((x) => x.idx === uiActiveOverlayIdx)?.el || null;
    if (activeEl) {
      // Hide sibling/other detected overlays that are not ancestors or descendants of active overlay
      for (const ov of uiDetectedOverlays) {
        if (ov.idx === uiActiveOverlayIdx) continue;
        if (ov.el.contains(activeEl) || activeEl.contains(ov.el)) continue;
        rules.push(`[data-ui-idx="${ov.idx}"] { opacity: 0 !important; visibility: hidden !important; pointer-events: none !important; }`);
      }
      // Force-show the chosen overlay and any hidden ancestors up to <body>
      let cur = activeEl;
      while (cur && cur.tagName !== 'BODY') {
        const curItem = uiElementsList.find((x) => x.el === cur);
        if (curItem) {
          const ovInfo = uiDetectedOverlays.find((o) => o.idx === curItem.idx);
          const needsDisplay = ovInfo?.origDisplay === 'none' || cur.hasAttribute('hidden');
          const dispRule = needsDisplay ? ' display: flex !important;' : '';
          rules.push(`[data-ui-idx="${curItem.idx}"] {${dispRule} opacity: 1 !important; visibility: visible !important; pointer-events: auto !important; }`);
        }
        cur = cur.parentElement;
      }
    }
  }

  for (const [idx, mode] of uiLayerStates.entries()) {
    if (mode === 'hidden') {
      rules.push(`[data-ui-idx="${idx}"] { display: none !important; }`);
    } else if (mode === 'ghost') {
      rules.push(`[data-ui-idx="${idx}"] { opacity: 0.14 !important; pointer-events: none !important; }`);
    }
  }
  if (rules.length === 0) {
    styleEl?.remove();
    return;
  }
  if (!styleEl) {
    styleEl = fdoc.createElement('style');
    styleEl.id = '__pf-ui-layer-vis__';
    (fdoc.head || fdoc.documentElement).appendChild(styleEl);
  }
  styleEl.textContent = rules.join('\n');
}

function cycleUiLayerState(idx, solo = false) {
  const item = uiElementsList.find((x) => x.idx === idx);
  if (!item || item.section !== 'body' || item.el.tagName === 'BODY') return;
  if (solo) {
    // Alt+Click: hide sibling elements so only this layer stays visible
    const parent = item.el.parentElement;
    if (parent) {
      for (const sib of uiElementsList) {
        if (sib.el.parentElement === parent && sib.el !== item.el && sib.isVisual) {
          uiLayerStates.set(sib.idx, 'hidden');
        }
      }
      uiLayerStates.delete(idx);
      addLog('editor', 'info', `Soloed UI layer: ${item.label} (preview only)`);
    }
  } else {
    const cur = uiLayerStates.get(idx);
    if (!cur) uiLayerStates.set(idx, 'hidden');
    else if (cur === 'hidden') uiLayerStates.set(idx, 'ghost');
    else uiLayerStates.delete(idx);
  }
  updateUiShowAllButton();
  applyUiLayerVisibilityStyles();
  renderUiHierarchy();
  updateUiHighlightOverlay();
}

function renderUiHierarchy() {
  const q = uiHierFilter.trim().toLowerCase();
  const visible = uiElementsList.filter((item) => {
    if (item.section === 'head' && !uiShowHead) return false;
    if (!q) return true;
    if (item.label.toLowerCase().includes(q)) return true;
    if (getUiElementSnippet(item.el).toLowerCase().includes(q)) return true;
    for (const a of item.el.attributes || []) {
      if (a.name.toLowerCase().includes(q) || a.value.toLowerCase().includes(q)) return true;
    }
    return false;
  });

  els.uiHierCount.textContent = q ? `${visible.length}/${uiElementsList.length}` : String(visible.length);
  els.uiHierList.innerHTML = '';
  if (visible.length === 0) {
    els.uiHierList.innerHTML = `<div class="fm-empty" style="padding:10px 8px; font-size:11px;">${q ? 'No matching HTML commands.' : 'No HTML elements found.'}</div>`;
    return;
  }

  const headItems = visible.filter((x) => x.section === 'head');
  const bodyItems = visible.filter((x) => x.section === 'body');

  const appendSection = (label, items, isHead) => {
    if (items.length === 0) return;
    const hdr = document.createElement('div');
    hdr.className = `ui-hier-section-label${isHead ? ' is-head' : ''}`;
    hdr.innerHTML = `<span>${escapeHtml(label)}</span><span>${items.length}</span>`;
    els.uiHierList.appendChild(hdr);

    for (const item of items) {
      const row = document.createElement('div');
      const isHidden = item.el.hasAttribute('hidden');
      const isNonVisual = !item.isVisual && item.el.tagName !== 'BODY';
      const layerMode = uiLayerStates.get(item.idx) || '';
      row.className = `hier-item${uiSelectedIdx === item.idx ? ' active' : ''}${isHidden ? ' hier-hidden' : ''}${layerMode ? ` layer-${layerMode}` : ''}`;
      row.dataset.uiidx = String(item.idx);
      row.style.paddingLeft = `${8 + Math.min(8, item.depth) * 10}px`;
      const tag = item.el.tagName.toLowerCase();
      let glyphHtml = '';
      if (item.el.tagName === 'IMG') glyphHtml = '<span class="hier-icon" style="color:#e89cd2;">▣</span>';
      else if (item.el.tagName === 'SCRIPT') glyphHtml = '<span class="hier-icon" style="color:#f0c265;">JS</span>';
      else if (item.el.tagName === 'STYLE') glyphHtml = '<span class="hier-icon" style="color:#9ec0f8;">#</span>';
      else if (item.el.tagName === 'LINK') glyphHtml = '<span class="hier-icon" style="color:#7de2a3;">↗</span>';
      else if (item.el.tagName === 'META') glyphHtml = '<span class="hier-icon" style="color:#c4a1f8;">•</span>';
      else if (item.el.tagName === 'TITLE') glyphHtml = '<span class="hier-icon" style="color:#f5c667;">T</span>';
      else if (item.el.tagName === 'SVG' || item.el.tagName === 'PATH') glyphHtml = '<span class="hier-icon" style="color:#6ee0d6;">◈</span>';
      else if (item.el.tagName === 'CANVAS') glyphHtml = '<span class="hier-icon" style="color:#7cc0ff;">◫</span>';

      const idHtml = item.el.id ? `<span class="ui-tag-id">#${escapeHtml(item.el.id)}</span>` : '';
      const clsHtml = item.el.classList?.length ? ` <span class="ui-tag-cls">.${escapeHtml(Array.from(item.el.classList).slice(0, 2).join('.'))}</span>` : '';
      const tagSpan = `<span class="${isNonVisual ? 'ui-tag-nonvisual' : ''}">${escapeHtml(tag)}</span>`;
      const snippet = getUiElementSnippet(item.el);
      const snippetHtml = isHidden
        ? '<span class="hier-sub">hidden</span>'
        : (snippet ? `<span class="ui-tag-snippet" title="${escapeHtml(snippet)}">${escapeHtml(snippet)}</span>` : '');
      row.innerHTML = `${glyphHtml}<span class="ui-hier-label-text" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${tagSpan}${idHtml}${clsHtml}</span>${snippetHtml}`;
      if (item.isVisual && item.el.tagName !== 'BODY') {
        const eyeBtn = document.createElement('button');
        eyeBtn.type = 'button';
        eyeBtn.className = `ui-eye-btn${layerMode ? ` is-${layerMode}` : ''}`;
        eyeBtn.textContent = layerMode === 'hidden' ? '⊘' : (layerMode === 'ghost' ? '◌' : '◉');
        eyeBtn.title = layerMode === 'hidden'
          ? 'Hidden in preview (click for Ghost click-through, Alt+Click to Solo)'
          : (layerMode === 'ghost'
            ? 'Ghost / click-through in preview (click to Show, Alt+Click to Solo)'
            : 'Click: Hide in preview · Again: Ghost click-through · Alt+Click: Solo');
        eyeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          cycleUiLayerState(item.idx, e.altKey);
        });
        row.appendChild(eyeBtn);
      }
      row.title = `<${tag}${item.el.id ? ` id="${item.el.id}"` : ''}> (${item.section})`;
      row.addEventListener('click', () => selectUiElement(item.idx));
      els.uiHierList.appendChild(row);
    }
  };

  appendSection('<head> metadata & assets', headItems, true);
  appendSection('<body> elements', bodyItems, false);
}

function updateUiHighlightOverlay() {
  const frameDoc = els.uiPreviewFrame.contentDocument;
  if (!frameDoc || !frameDoc.body) return;

  let box = frameDoc.getElementById('__pf-ui-highlight__');
  if (!uiHighlightEnabled || uiSelectedIdx === null) {
    if (box) box.style.display = 'none';
    return;
  }

  const target = frameDoc.querySelector(`[data-ui-idx="${uiSelectedIdx}"]`);
  if (!target) {
    if (box) box.style.display = 'none';
    return;
  }

  if (!box) {
    box = frameDoc.createElement('div');
    box.id = '__pf-ui-highlight__';
    box.style.cssText = 'position:fixed;pointer-events:none;z-index:2147483647;border:2px solid #3a79c2;background:rgba(58,121,194,0.14);box-sizing:border-box;transition:all 0.06s ease;';
    const tagLbl = frameDoc.createElement('div');
    tagLbl.id = '__pf-ui-highlight-lbl__';
    tagLbl.style.cssText = 'position:absolute;left:-2px;top:-18px;background:#2c5d87;color:#fff;font:600 10px Segoe UI,sans-serif;padding:1px 5px;white-space:nowrap;border-radius:2px 2px 0 0;';
    box.appendChild(tagLbl);
    frameDoc.body.appendChild(box);
  }

  const r = target.getBoundingClientRect();
  box.style.display = 'block';
  box.style.left = `${Math.max(0, r.left)}px`;
  box.style.top = `${Math.max(0, r.top)}px`;
  box.style.width = `${Math.max(2, r.width)}px`;
  box.style.height = `${Math.max(2, r.height)}px`;
  const lbl = frameDoc.getElementById('__pf-ui-highlight-lbl__');
  if (lbl) {
    const item = uiElementsList.find((x) => x.idx === uiSelectedIdx);
    const topPos = r.top < 20 ? `${r.height + 2}px` : '-18px';
    lbl.style.top = topPos;
    lbl.textContent = `${item?.label || target.tagName.toLowerCase()}  (${Math.round(r.width)}×${Math.round(r.height)})`;
  }
}

function selectUiElement(idx) {
  const item = uiElementsList.find((x) => x.idx === idx);
  if (!item) return;
  uiSelectedIdx = idx;

  // Highlight in Hierarchy & scroll row into view
  els.uiHierList.querySelectorAll('.hier-item').forEach((row) => {
    const match = Number(row.dataset.uiidx) === idx;
    row.classList.toggle('active', match);
    if (match) row.scrollIntoView({ block: 'nearest' });
  });

  els.uiSelectedBadge.style.display = 'inline-block';
  els.uiSelectedBadge.textContent = item.label;

  // Scroll & highlight inside preview iframe (if visual body element)
  const frameDoc = els.uiPreviewFrame.contentDocument;
  const previewEl = item.isVisual ? frameDoc?.querySelector(`[data-ui-idx="${idx}"]`) : null;
  if (previewEl) {
    try { previewEl.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch {}
  }
  updateUiHighlightOverlay();

  // Also jump raw HTML source editor to this tag when visible
  if (uiViewMode !== 'design') {
    jumpUiSourceToElement(item.el);
  }

  // Open Inspector for this HTML element
  renderUiElementInspector(item);
}

function updateUiHoverOverlay() {
  const frameDoc = els.uiPreviewFrame.contentDocument;
  if (!frameDoc || !frameDoc.body) return;
  let box = frameDoc.getElementById('__pf-ui-hover__');
  if (!uiHighlightEnabled || uiHoverIdx === null || uiHoverIdx === uiSelectedIdx) {
    if (box) box.style.display = 'none';
    return;
  }
  const target = frameDoc.querySelector(`[data-ui-idx="${uiHoverIdx}"]`);
  if (!target) {
    if (box) box.style.display = 'none';
    return;
  }
  if (!box) {
    box = frameDoc.createElement('div');
    box.id = '__pf-ui-hover__';
    box.style.cssText = 'position:fixed;pointer-events:none;z-index:2147483646;border:1px dashed #60a5fa;background:rgba(96,165,250,0.08);box-sizing:border-box;';
    frameDoc.body.appendChild(box);
  }
  const r = target.getBoundingClientRect();
  box.style.display = 'block';
  box.style.left = `${Math.max(0, r.left)}px`;
  box.style.top = `${Math.max(0, r.top)}px`;
  box.style.width = `${Math.max(2, r.width)}px`;
  box.style.height = `${Math.max(2, r.height)}px`;
}

function relativeAssetSrcFromHtml(assetPath) {
  if (!uiActiveHtmlPath) return assetPath;
  const htmlDir = uiActiveHtmlPath.includes('/') ? uiActiveHtmlPath.slice(0, uiActiveHtmlPath.lastIndexOf('/')) : '';
  if (!htmlDir) return assetPath;
  const fromParts = htmlDir.split('/').filter(Boolean);
  const toParts = assetPath.split('/').filter(Boolean);
  while (fromParts.length && toParts.length && fromParts[0] === toParts[0]) {
    fromParts.shift();
    toParts.shift();
  }
  return [...fromParts.map(() => '..'), ...toParts].join('/');
}

function resolveImgPreviewUrl(rawSrc) {
  const s = String(rawSrc || '').trim();
  if (!s) return '';
  if (/^(https?:|data:|blob:|\/)/i.test(s)) return s;
  const htmlDir = uiActiveHtmlPath && uiActiveHtmlPath.includes('/')
    ? uiActiveHtmlPath.slice(0, uiActiveHtmlPath.lastIndexOf('/') + 1)
    : '';
  return `/preview/${htmlDir}${s.replace(/^\.\//, '')}`;
}

function rebuildUiPreviewAndSelect(selectIdx = null) {
  if (!uiSourceDoc || !uiActiveHtmlPath) return;
  uiElementsList = buildUiElementsList(uiSourceDoc);
  uiSelectedIdx = selectIdx !== null && selectIdx < uiElementsList.length ? selectIdx : null;
  renderUiHierarchy();
  syncUiSourceEditorFromDoc(true);
  els.uiPreviewFrame.srcdoc = buildPreviewSrcdoc(uiSourceDoc, uiActiveHtmlPath);
}

function addUiElement(kind) {
  if (!uiSourceDoc || !uiSourceDoc.body) {
    addLog('editor', 'warn', 'Open an HTML file in UI tab first.');
    return;
  }
  const normalized = String(kind || 'div').toLowerCase();
  const isHeadTag = UI_HEAD_INSERT_TAGS.has(normalized);
  const selItem = uiElementsList.find((x) => x.idx === uiSelectedIdx);

  let parent;
  if (isHeadTag) {
    if (!uiSourceDoc.head) {
      const h = uiSourceDoc.createElement('head');
      uiSourceDoc.documentElement.insertBefore(h, uiSourceDoc.body);
    }
    parent = uiSourceDoc.head;
  } else {
    const canContain = selItem && selItem.section === 'body' && !UI_VOID_TAGS.has(selItem.el.tagName) && !['CANVAS', 'VIDEO', 'AUDIO', 'SVG', 'SCRIPT', 'STYLE'].includes(selItem.el.tagName);
    parent = canContain ? selItem.el : uiSourceDoc.body;
  }

  let newEl;
  if (normalized === 'img') {
    newEl = uiSourceDoc.createElement('img');
    const firstImg = uiProjectImages[0];
    if (firstImg) {
      newEl.setAttribute('src', relativeAssetSrcFromHtml(firstImg.path));
      newEl.setAttribute('alt', firstImg.name);
    } else {
      newEl.setAttribute('alt', 'image');
    }
    newEl.setAttribute('style', 'position:absolute; left:24px; top:24px; width:120px; height:auto; object-fit:contain;');
  } else if (normalized === 'button') {
    newEl = uiSourceDoc.createElement('button');
    newEl.textContent = 'Button';
    newEl.setAttribute('style', 'position:absolute; left:24px; top:24px; padding:10px 18px; background:#2563eb; color:#ffffff; border:none; border-radius:6px;');
  } else if (normalized === 'text' || normalized === 'p') {
    newEl = uiSourceDoc.createElement('p');
    newEl.textContent = 'New Text';
    newEl.setAttribute('style', 'position:absolute; left:24px; top:24px; color:#ffffff; font-size:18px; margin:0;');
  } else if (normalized === 'div') {
    newEl = uiSourceDoc.createElement('div');
    newEl.setAttribute('style', 'position:absolute; left:24px; top:24px; width:140px; height:90px; background:rgba(58,121,194,0.35);');
  } else if (normalized === 'style') {
    newEl = uiSourceDoc.createElement('style');
    newEl.textContent = '\n  /* Custom CSS */\n';
  } else if (normalized === 'script') {
    newEl = uiSourceDoc.createElement('script');
    newEl.textContent = '\n  // Custom script\n';
  } else if (normalized === 'link') {
    newEl = uiSourceDoc.createElement('link');
    newEl.setAttribute('rel', 'stylesheet');
    newEl.setAttribute('href', './style.css');
  } else if (normalized === 'meta') {
    newEl = uiSourceDoc.createElement('meta');
    newEl.setAttribute('name', 'description');
    newEl.setAttribute('content', '');
  } else if (normalized === 'a') {
    newEl = uiSourceDoc.createElement('a');
    newEl.setAttribute('href', '#');
    newEl.textContent = 'Link';
  } else if (normalized === 'input') {
    newEl = uiSourceDoc.createElement('input');
    newEl.setAttribute('type', 'text');
    newEl.setAttribute('placeholder', 'Enter value...');
  } else if (/^h[1-6]$/.test(normalized)) {
    newEl = uiSourceDoc.createElement(normalized);
    newEl.textContent = `Heading ${normalized.slice(1)}`;
  } else if (normalized === 'label' || normalized === 'span' || normalized === 'li') {
    newEl = uiSourceDoc.createElement(normalized);
    newEl.textContent = normalized;
  } else {
    newEl = uiSourceDoc.createElement(normalized);
  }

  parent.appendChild(newEl);
  uiElementsList = buildUiElementsList(uiSourceDoc);
  const createdItem = uiElementsList.find((x) => x.el === newEl);
  setUiDirty(true);
  rebuildUiPreviewAndSelect(createdItem ? createdItem.idx : null);
  addLog('editor', 'info', `Added <${newEl.tagName.toLowerCase()}> to ${isHeadTag ? '<head>' : '<body>'}.`);
}

function getPreviewElByIdx(idx) {
  return els.uiPreviewFrame.contentDocument?.querySelector(`[data-ui-idx="${idx}"]`) || null;
}

function parseHtmlFragmentForContext(htmlStr, parentEl) {
  const doc = uiSourceDoc;
  if (!doc) return [];
  const parentTag = parentEl?.tagName || 'DIV';
  if (parentTag === 'HEAD') {
    const tmpDoc = new DOMParser().parseFromString(`<!doctype html><html><head>${htmlStr}</head><body></body></html>`, 'text/html');
    return Array.from(tmpDoc.head.childNodes).map((n) => doc.importNode(n, true));
  }
  const tpl = doc.createElement('template');
  tpl.innerHTML = htmlStr;
  return Array.from(tpl.content.childNodes);
}

function renderUiElementInspector(item) {
  switchTab('inspector');
  const el = item.el;
  const tag = el.tagName.toLowerCase();
  const isProtected = el === uiSourceDoc.body || el === uiSourceDoc.head || el === uiSourceDoc.documentElement;
  const isRawCodeTag = el.tagName === 'STYLE' || el.tagName === 'SCRIPT';
  const isVoid = UI_VOID_TAGS.has(el.tagName);
  const isLeafText = !isVoid && el.children.length === 0 && !['CANVAS', 'VIDEO', 'AUDIO', 'SVG'].includes(el.tagName);

  const container = document.createElement('div');
  container.style.display = 'flex';
  container.style.flexDirection = 'column';
  container.style.gap = '6px';

  // Ensure shared datalist of HTML tags for Tag Name editor
  const tagListHtml = UI_COMMON_TAGS.map((t) => `<option value="${t}"></option>`).join('');

  // Header & Core Identity / Content
  const headSec = document.createElement('div');
  headSec.className = 'u-section';
  headSec.innerHTML = `
    <div class="u-section-head">
      <span>&lt;${escapeHtml(tag)}&gt; ${item.section === 'head' ? 'Head Command' : 'UI Element'}</span>
      <span class="badge ${item.section === 'head' ? 'warn' : 'info'}">${item.section.toUpperCase()}</span>
    </div>
    <div class="u-section-body">
      <div class="mono-small">File: <strong style="color:var(--u-accent-text);">${escapeHtml(uiActiveHtmlPath)}</strong></div>
      ${!isProtected ? `
      <div class="u-prop-row">
        <span class="u-prop-key">tag</span>
        <div class="ui-attr-row-wrap">
          <input type="text" id="ui-inp-tag" list="ui-tag-datalist" value="${escapeHtml(tag)}" style="font-family:var(--font-mono);" />
          <datalist id="ui-tag-datalist">${tagListHtml}</datalist>
          <button type="button" id="ui-apply-tag-btn" style="height:22px; padding:0 6px; font-size:10.5px;">Set</button>
        </div>
      </div>` : ''}
      <div class="u-prop-row"><span class="u-prop-key">id</span><input type="text" id="ui-inp-id" value="${escapeHtml(el.id || '')}" /></div>
      <div class="u-prop-row"><span class="u-prop-key">class</span><input type="text" id="ui-inp-class" value="${escapeHtml(el.getAttribute('class') || '')}" /></div>
      ${item.section === 'body' ? `<label class="checkbox-row"><input type="checkbox" id="ui-inp-hidden" ${el.hasAttribute('hidden') ? 'checked' : ''} /><span>hidden</span></label>` : ''}
      ${isRawCodeTag
        ? `<div class="field"><label>${el.tagName === 'STYLE' ? 'CSS Rules (<style>)' : 'Script Content (<script>)'}</label><textarea id="ui-inp-text" class="ui-cmd-textarea" rows="6" spellcheck="false">${escapeHtml(el.textContent || '')}</textarea></div>`
        : (isLeafText ? `<div class="field"><label>Text Content</label><textarea id="ui-inp-text" rows="2">${escapeHtml(el.textContent || '')}</textarea></div>` : '')}
    </div>`;
  container.appendChild(headSec);

  const syncAfterEdit = ({ refreshPreview = false } = {}) => {
    setUiDirty(true);
    item.label = getUiElementLabel(el);
    els.uiSelectedBadge.textContent = item.label;
    renderUiHierarchy();
    if (refreshPreview) {
      els.uiPreviewFrame.srcdoc = buildPreviewSrcdoc(uiSourceDoc, uiActiveHtmlPath);
    } else {
      setTimeout(updateUiHighlightOverlay, 0);
    }
  };

  const tagInp = headSec.querySelector('#ui-inp-tag');
  const applyTagBtn = headSec.querySelector('#ui-apply-tag-btn');
  if (tagInp && applyTagBtn) {
    const convertTag = () => {
      const nextTag = tagInp.value.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
      if (!nextTag || nextTag === tag || !el.parentNode) return;
      const replacement = uiSourceDoc.createElement(nextTag);
      for (const a of Array.from(el.attributes)) {
        replacement.setAttribute(a.name, a.value);
      }
      while (el.firstChild) replacement.appendChild(el.firstChild);
      el.parentNode.replaceChild(replacement, el);
      uiElementsList = buildUiElementsList(uiSourceDoc);
      const nextItem = uiElementsList.find((x) => x.el === replacement);
      setUiDirty(true);
      rebuildUiPreviewAndSelect(nextItem ? nextItem.idx : null);
      if (nextItem) renderUiElementInspector(nextItem);
      addLog('editor', 'info', `Changed tag <${tag}> → <${nextTag}>`);
    };
    applyTagBtn.addEventListener('click', convertTag);
    tagInp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); convertTag(); }
    });
  }

  headSec.querySelector('#ui-inp-id').addEventListener('input', (e) => {
    const val = e.target.value.trim();
    const pEl = getPreviewElByIdx(item.idx);
    if (val) { el.setAttribute('id', val); pEl?.setAttribute('id', val); }
    else { el.removeAttribute('id'); pEl?.removeAttribute('id'); }
    syncAfterEdit();
  });
  headSec.querySelector('#ui-inp-class').addEventListener('input', (e) => {
    const val = e.target.value;
    const pEl = getPreviewElByIdx(item.idx);
    if (val.trim()) { el.setAttribute('class', val); pEl?.setAttribute('class', val); }
    else { el.removeAttribute('class'); pEl?.removeAttribute('class'); }
    syncAfterEdit();
  });
  const hiddenChk = headSec.querySelector('#ui-inp-hidden');
  if (hiddenChk) {
    hiddenChk.addEventListener('change', (e) => {
      const pEl = getPreviewElByIdx(item.idx);
      if (e.target.checked) { el.setAttribute('hidden', ''); pEl?.setAttribute('hidden', ''); }
      else { el.removeAttribute('hidden'); pEl?.removeAttribute('hidden'); }
      syncAfterEdit();
    });
  }
  const textInp = headSec.querySelector('#ui-inp-text');
  if (textInp) {
    textInp.addEventListener('input', (e) => {
      el.textContent = e.target.value;
      const pEl = getPreviewElByIdx(item.idx);
      if (pEl) pEl.textContent = e.target.value;
      syncAfterEdit({ refreshPreview: el.tagName === 'STYLE' });
    });
  }

  // Dedicated Image Section for <img> elements
  if (el.tagName === 'IMG') {
    const imgSec = document.createElement('div');
    imgSec.className = 'u-section';
    const curSrc = el.getAttribute('src') || '';
    const imgOptions = ['<option value="">— Pick project image —</option>']
      .concat(uiProjectImages.map((im) => {
        const rel = relativeAssetSrcFromHtml(im.path);
        const selAttr = rel === curSrc || im.path === curSrc ? ' selected' : '';
        return `<option value="${escapeHtml(rel)}"${selAttr}>${escapeHtml(im.path)}</option>`;
      }))
      .join('');
    imgSec.innerHTML = `
      <div class="u-section-head">
        <span>Image Source</span>
        <span class="mono-small" id="ui-img-dims"></span>
      </div>
      <div class="u-section-body">
        <div class="insp-preview-box checker" style="min-height:80px; max-height:170px;">
          <img id="ui-img-thumb" src="${escapeHtml(resolveImgPreviewUrl(curSrc))}" alt="${escapeHtml(el.getAttribute('alt') || '')}" />
        </div>
        <div class="field">
          <label>Pick from Project Images (${uiProjectImages.length})</label>
          <select id="ui-img-picker">${imgOptions}</select>
        </div>
        <div class="u-prop-row"><span class="u-prop-key">src</span><input type="text" id="ui-img-src" value="${escapeHtml(curSrc)}" /></div>
        <div class="u-prop-row"><span class="u-prop-key">alt</span><input type="text" id="ui-img-alt" value="${escapeHtml(el.getAttribute('alt') || '')}" /></div>
      </div>`;
    const thumb = imgSec.querySelector('#ui-img-thumb');
    const dims = imgSec.querySelector('#ui-img-dims');
    const srcInp = imgSec.querySelector('#ui-img-src');
    const picker = imgSec.querySelector('#ui-img-picker');
    const altInp = imgSec.querySelector('#ui-img-alt');

    thumb.addEventListener('load', () => {
      if (dims) dims.textContent = `${thumb.naturalWidth}×${thumb.naturalHeight}`;
    });
    const setImgSrc = (nextSrc) => {
      const s = nextSrc.trim();
      const pEl = getPreviewElByIdx(item.idx);
      if (s) {
        el.setAttribute('src', s);
        pEl?.setAttribute('src', s);
      } else {
        el.removeAttribute('src');
        pEl?.removeAttribute('src');
      }
      thumb.src = resolveImgPreviewUrl(s);
      setUiDirty(true);
      setTimeout(updateUiHighlightOverlay, 50);
    };
    picker.addEventListener('change', () => {
      if (!picker.value) return;
      srcInp.value = picker.value;
      setImgSrc(picker.value);
    });
    srcInp.addEventListener('input', () => setImgSrc(srcInp.value));
    altInp.addEventListener('input', () => {
      el.setAttribute('alt', altInp.value);
      getPreviewElByIdx(item.idx)?.setAttribute('alt', altInp.value);
      setUiDirty(true);
    });
    container.appendChild(imgSec);
  }

  // Inline Style Section (visual body elements only)
  if (item.isVisual) {
    const styleSec = document.createElement('div');
    styleSec.className = 'u-section';
    styleSec.innerHTML = '<div class="u-section-head"><span>Inline Style (CSS)</span></div>';
    const styleBody = document.createElement('div');
    styleBody.className = 'u-section-body';

    const previewElForStyles = getPreviewElByIdx(item.idx);
    const previewWin = els.uiPreviewFrame.contentWindow;
    const computed = previewElForStyles && previewWin ? previewWin.getComputedStyle(previewElForStyles) : null;

    for (const [cssProp, , fieldType, ph] of UI_STYLE_FIELDS) {
      const row = document.createElement('div');
      row.className = 'u-prop-row';
      const lbl = document.createElement('span');
      lbl.className = 'u-prop-key';
      lbl.textContent = cssProp;

      const inlineVal = el.style.getPropertyValue(cssProp) || '';
      const applyStyleVal = (nextVal) => {
        const val = nextVal.trim();
        const pEl = getPreviewElByIdx(item.idx);
        if (val) {
          el.style.setProperty(cssProp, val);
          pEl?.style.setProperty(cssProp, val);
        } else {
          el.style.removeProperty(cssProp);
          pEl?.style.removeProperty(cssProp);
        }
        if (!el.getAttribute('style')?.trim()) el.removeAttribute('style');
        setUiDirty(true);
        setTimeout(updateUiHighlightOverlay, 0);
      };

      if (fieldType === 'color') {
        const wrap = document.createElement('div');
        wrap.className = 'u-color-wrap';

        const picker = document.createElement('input');
        picker.type = 'color';
        picker.title = `Pick ${cssProp}`;

        const inp = document.createElement('input');
        inp.type = 'text';
        inp.placeholder = ph;
        inp.value = inlineVal;

        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'u-color-clear';
        clearBtn.textContent = '×';
        clearBtn.title = `Clear inline ${cssProp}`;

        const computedProp = cssProp === 'background' ? 'background-color' : cssProp;
        const seedColor = inlineVal || computed?.getPropertyValue(computedProp) || '';
        const initialHex = colorToHex(seedColor, cssProp === 'color' ? '#ffffff' : '#3a79c2');
        picker.value = initialHex;

        const paintField = (colorStr) => {
          if (colorStr) {
            const hex = colorToHex(colorStr, '');
            if (hex) {
              picker.value = hex;
              inp.style.boxShadow = `inset 4px 0 0 ${hex}`;
              inp.style.borderColor = hex;
            }
          } else {
            inp.style.boxShadow = '';
            inp.style.borderColor = '';
          }
        };
        paintField(inlineVal);

        picker.addEventListener('input', () => {
          inp.value = picker.value;
          paintField(picker.value);
          applyStyleVal(picker.value);
        });
        inp.addEventListener('input', () => {
          paintField(inp.value.trim());
          applyStyleVal(inp.value);
        });
        clearBtn.addEventListener('click', () => {
          inp.value = '';
          paintField('');
          applyStyleVal('');
        });

        wrap.append(picker, inp, clearBtn);
        row.append(lbl, wrap);
      } else if (fieldType === 'select') {
        const sel = document.createElement('select');
        for (const optVal of UI_ENUM_STYLES[cssProp] || ['']) {
          const opt = document.createElement('option');
          opt.value = optVal;
          opt.textContent = optVal || '(default)';
          if (optVal === inlineVal) opt.selected = true;
          sel.appendChild(opt);
        }
        sel.addEventListener('change', () => applyStyleVal(sel.value));
        row.append(lbl, sel);
      } else if (fieldType === 'bgimage') {
        const wrap = document.createElement('div');
        wrap.style.display = 'flex';
        wrap.style.flexDirection = 'column';
        wrap.style.gap = '3px';
        const sel = document.createElement('select');
        sel.innerHTML = '<option value="">(pick image…)</option>' + uiProjectImages.map((im) => {
          const rel = relativeAssetSrcFromHtml(im.path);
          return `<option value="${escapeHtml(rel)}">${escapeHtml(im.path)}</option>`;
        }).join('');
        const inpRow = document.createElement('div');
        inpRow.className = 'u-color-wrap';
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.placeholder = ph;
        inp.value = inlineVal;
        const clr = document.createElement('button');
        clr.type = 'button';
        clr.className = 'u-color-clear';
        clr.textContent = '×';
        clr.title = 'Clear background-image';
        sel.addEventListener('change', () => {
          if (!sel.value) return;
          const cssVal = `url("${sel.value}")`;
          inp.value = cssVal;
          applyStyleVal(cssVal);
        });
        inp.addEventListener('input', () => applyStyleVal(inp.value));
        clr.addEventListener('click', () => {
          inp.value = '';
          sel.value = '';
          applyStyleVal('');
        });
        inpRow.append(inp, clr);
        wrap.append(sel, inpRow);
        row.append(lbl, wrap);
      } else {
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.placeholder = ph;
        inp.value = inlineVal;
        inp.addEventListener('input', () => applyStyleVal(inp.value));
        row.append(lbl, inp);
      }
      styleBody.appendChild(row);
    }
    styleSec.appendChild(styleBody);
    container.appendChild(styleSec);
  }

  // Other HTML attributes (with delete button per attribute)
  const skipAttrs = new Set(['id', 'class', 'hidden', 'style', 'data-ui-idx']);
  const otherAttrs = Array.from(el.attributes).filter((a) => !skipAttrs.has(a.name));
  const attrSec = document.createElement('div');
  attrSec.className = 'u-section';
  attrSec.innerHTML = `<div class="u-section-head"><span>Attributes (${otherAttrs.length})</span></div>`;
  const attrBody = document.createElement('div');
  attrBody.className = 'u-section-body';
  for (const attr of otherAttrs) {
    const row = document.createElement('div');
    row.className = 'u-prop-row';
    const lbl = document.createElement('span');
    lbl.className = 'u-prop-key';
    lbl.title = attr.name;
    lbl.textContent = attr.name;
    const wrap = document.createElement('div');
    wrap.className = 'ui-attr-row-wrap';
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.value = attr.value;
    inp.addEventListener('input', () => {
      el.setAttribute(attr.name, inp.value);
      getPreviewElByIdx(item.idx)?.setAttribute(attr.name, inp.value);
      syncAfterEdit({ refreshPreview: el.tagName === 'LINK' });
    });
    const delAttrBtn = document.createElement('button');
    delAttrBtn.type = 'button';
    delAttrBtn.className = 'ui-attr-del';
    delAttrBtn.textContent = '×';
    delAttrBtn.title = `Remove attribute "${attr.name}"`;
    delAttrBtn.addEventListener('click', () => {
      el.removeAttribute(attr.name);
      getPreviewElByIdx(item.idx)?.removeAttribute(attr.name);
      syncAfterEdit({ refreshPreview: el.tagName === 'LINK' });
      renderUiElementInspector(item);
    });
    wrap.append(inp, delAttrBtn);
    row.append(lbl, wrap);
    attrBody.appendChild(row);
  }
  const addAttrRow = document.createElement('div');
  addAttrRow.className = 'row';
  addAttrRow.innerHTML = '<input type="text" id="ui-new-attr-name" placeholder="attr name" /><input type="text" id="ui-new-attr-val" placeholder="value" /><button type="button" id="ui-add-attr-btn">+</button>';
  addAttrRow.querySelector('#ui-add-attr-btn').addEventListener('click', () => {
    const k = addAttrRow.querySelector('#ui-new-attr-name').value.trim();
    const v = addAttrRow.querySelector('#ui-new-attr-val').value;
    if (!k) return;
    el.setAttribute(k, v);
    getPreviewElByIdx(item.idx)?.setAttribute(k, v);
    syncAfterEdit({ refreshPreview: el.tagName === 'LINK' });
    renderUiElementInspector(item);
  });
  attrBody.appendChild(addAttrRow);
  attrSec.appendChild(attrBody);
  container.appendChild(attrSec);

  // Full HTML Command Editor (outerHTML & innerHTML)
  const cmdSec = document.createElement('div');
  cmdSec.className = 'u-section';
  cmdSec.innerHTML = `
    <div class="u-section-head">
      <span>HTML Command (Raw)</span>
      <span class="mono-small">&lt;${escapeHtml(tag)}&gt;</span>
    </div>
    <div class="u-section-body">
      <div class="field">
        <label>outerHTML</label>
        <textarea id="ui-inp-outerhtml" class="ui-cmd-textarea" rows="5" spellcheck="false">${escapeHtml(el.outerHTML)}</textarea>
        <div class="btn-grid">
          <button type="button" id="ui-apply-outer-btn" class="primary" style="height:22px;">Apply outerHTML</button>
          <button type="button" id="ui-copy-outer-btn" style="height:22px;">Copy HTML</button>
        </div>
      </div>
      ${!isVoid ? `
      <div class="field">
        <label>innerHTML</label>
        <textarea id="ui-inp-innerhtml" class="ui-cmd-textarea" rows="4" spellcheck="false">${escapeHtml(el.innerHTML)}</textarea>
        <button type="button" id="ui-apply-inner-btn" style="height:22px;">Apply innerHTML</button>
      </div>` : ''}
    </div>`;

  cmdSec.querySelector('#ui-apply-outer-btn').addEventListener('click', () => {
    const rawOuter = cmdSec.querySelector('#ui-inp-outerhtml').value.trim();
    if (!rawOuter || !el.parentNode) return;
    if (isProtected) {
      addLog('editor', 'warn', 'Edit <html>, <head>, or <body> outerHTML in the HTML Source pane.');
      return;
    }
    const nodes = parseHtmlFragmentForContext(rawOuter, el.parentElement);
    if (nodes.length === 0) {
      addLog('editor', 'warn', 'No valid HTML node found in outerHTML.');
      return;
    }
    const firstEl = nodes.find((n) => n.nodeType === 1) || null;
    el.replaceWith(...nodes);
    uiElementsList = buildUiElementsList(uiSourceDoc);
    const nextItem = firstEl ? uiElementsList.find((x) => x.el === firstEl) : null;
    setUiDirty(true);
    rebuildUiPreviewAndSelect(nextItem ? nextItem.idx : null);
    if (nextItem) renderUiElementInspector(nextItem);
    else renderInspectorForItem(null);
    addLog('editor', 'info', `Applied outerHTML command for <${tag}>`);
  });

  cmdSec.querySelector('#ui-copy-outer-btn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(el.outerHTML);
      addLog('editor', 'info', `Copied <${tag}> HTML command to clipboard.`);
    } catch {
      addLog('editor', 'warn', 'Could not access clipboard.');
    }
  });

  const applyInnerBtn = cmdSec.querySelector('#ui-apply-inner-btn');
  if (applyInnerBtn) {
    applyInnerBtn.addEventListener('click', () => {
      const rawInner = cmdSec.querySelector('#ui-inp-innerhtml').value;
      el.innerHTML = rawInner;
      uiElementsList = buildUiElementsList(uiSourceDoc);
      const nextItem = uiElementsList.find((x) => x.el === el);
      setUiDirty(true);
      rebuildUiPreviewAndSelect(nextItem ? nextItem.idx : null);
      if (nextItem) renderUiElementInspector(nextItem);
      addLog('editor', 'info', `Applied innerHTML for <${tag}>`);
    });
  }
  container.appendChild(cmdSec);

  // Structure & Actions (Move Up/Down, Wrap, Unwrap, Duplicate, Delete, Save)
  const actSec = document.createElement('div');
  actSec.className = 'u-section';
  const actBody = document.createElement('div');
  actBody.className = 'u-section-body';

  if (!isProtected) {
    const moveRow = document.createElement('div');
    moveRow.className = 'ui-dom-actions';

    const upBtn = document.createElement('button');
    upBtn.type = 'button';
    upBtn.textContent = '↑ Up';
    upBtn.title = 'Move element before previous sibling';
    upBtn.disabled = !el.previousElementSibling;
    upBtn.addEventListener('click', () => {
      const prev = el.previousElementSibling;
      if (!prev || !el.parentNode) return;
      el.parentNode.insertBefore(el, prev);
      uiElementsList = buildUiElementsList(uiSourceDoc);
      const nextItem = uiElementsList.find((x) => x.el === el);
      setUiDirty(true);
      rebuildUiPreviewAndSelect(nextItem ? nextItem.idx : null);
      if (nextItem) renderUiElementInspector(nextItem);
    });

    const dnBtn = document.createElement('button');
    dnBtn.type = 'button';
    dnBtn.textContent = '↓ Down';
    dnBtn.title = 'Move element after next sibling';
    dnBtn.disabled = !el.nextElementSibling;
    dnBtn.addEventListener('click', () => {
      const next = el.nextElementSibling;
      if (!next || !el.parentNode) return;
      el.parentNode.insertBefore(next, el);
      uiElementsList = buildUiElementsList(uiSourceDoc);
      const nextItem = uiElementsList.find((x) => x.el === el);
      setUiDirty(true);
      rebuildUiPreviewAndSelect(nextItem ? nextItem.idx : null);
      if (nextItem) renderUiElementInspector(nextItem);
    });

    const wrapBtn = document.createElement('button');
    wrapBtn.type = 'button';
    wrapBtn.textContent = 'Wrap';
    wrapBtn.title = 'Wrap element inside a new <div>';
    wrapBtn.disabled = item.section !== 'body';
    wrapBtn.addEventListener('click', () => {
      if (!el.parentNode) return;
      const wrapper = uiSourceDoc.createElement('div');
      el.parentNode.insertBefore(wrapper, el);
      wrapper.appendChild(el);
      uiElementsList = buildUiElementsList(uiSourceDoc);
      const nextItem = uiElementsList.find((x) => x.el === wrapper);
      setUiDirty(true);
      rebuildUiPreviewAndSelect(nextItem ? nextItem.idx : null);
      if (nextItem) renderUiElementInspector(nextItem);
      addLog('editor', 'info', `Wrapped <${tag}> in <div>`);
    });

    const unwrapBtn = document.createElement('button');
    unwrapBtn.type = 'button';
    unwrapBtn.textContent = 'Unwrap';
    unwrapBtn.title = 'Remove this container tag, keeping its children';
    unwrapBtn.disabled = isVoid || el.children.length === 0;
    unwrapBtn.addEventListener('click', () => {
      const parent = el.parentNode;
      if (!parent) return;
      const firstChild = el.firstElementChild;
      while (el.firstChild) parent.insertBefore(el.firstChild, el);
      el.remove();
      uiElementsList = buildUiElementsList(uiSourceDoc);
      const nextItem = firstChild ? uiElementsList.find((x) => x.el === firstChild) : null;
      setUiDirty(true);
      rebuildUiPreviewAndSelect(nextItem ? nextItem.idx : null);
      if (nextItem) renderUiElementInspector(nextItem);
      else renderInspectorForItem(null);
      addLog('editor', 'info', `Unwrapped <${tag}>`);
    });

    moveRow.append(upBtn, dnBtn, wrapBtn, unwrapBtn);
    actBody.appendChild(moveRow);

    const elemRow = document.createElement('div');
    elemRow.className = 'btn-grid';
    const dupBtn = document.createElement('button');
    dupBtn.type = 'button';
    dupBtn.textContent = 'Duplicate';
    dupBtn.addEventListener('click', () => {
      const clone = el.cloneNode(true);
      if (clone.id) clone.id = `${clone.id}-copy`;
      el.parentNode?.insertBefore(clone, el.nextSibling);
      uiElementsList = buildUiElementsList(uiSourceDoc);
      const added = uiElementsList.find((x) => x.el === clone);
      setUiDirty(true);
      rebuildUiPreviewAndSelect(added ? added.idx : null);
      addLog('editor', 'info', `Duplicated <${tag}>`);
    });
    const delBtn = document.createElement('button');
    delBtn.className = 'danger';
    delBtn.type = 'button';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => {
      el.remove();
      uiSelectedIdx = null;
      els.uiSelectedBadge.style.display = 'none';
      setUiDirty(true);
      rebuildUiPreviewAndSelect(null);
      renderInspectorForItem(null);
      addLog('editor', 'warn', `Deleted <${tag}> from UI`);
    });
    elemRow.append(dupBtn, delBtn);
    actBody.appendChild(elemRow);
  }

  const btnRow = document.createElement('div');
  btnRow.className = 'btn-grid';
  const saveBtn = document.createElement('button');
  saveBtn.className = 'primary';
  saveBtn.type = 'button';
  saveBtn.textContent = 'Save HTML File';
  saveBtn.addEventListener('click', saveUiHtmlFile);
  const rawBtn = document.createElement('button');
  rawBtn.type = 'button';
  rawBtn.textContent = 'Open Raw Code';
  rawBtn.addEventListener('click', () => openCodeFile(uiActiveHtmlPath));
  btnRow.append(saveBtn, rawBtn);
  actBody.appendChild(btnRow);
  actSec.appendChild(actBody);
  container.appendChild(actSec);

  els.inspectorContent.innerHTML = '';
  els.inspectorContent.appendChild(container);
}

async function openUiHtmlFile(relPath) {
  try {
    const res = await fetch(`/api/file/read?path=${encodeURIComponent(relPath)}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Could not read HTML file');

    uiActiveHtmlPath = data.path;
    uiHasDoctype = /^\s*<!doctype\s+html/i.test(data.content);
    uiSourceDoc = new DOMParser().parseFromString(data.content, 'text/html');
    uiElementsList = buildUiElementsList(uiSourceDoc);
    uiSelectedIdx = null;
    uiActiveOverlayIdx = null;
    uiDetectedOverlays = [];
    uiLayerStates.clear();
    updateUiShowAllButton();
    uiSourceHasPendingEdit = false;
    setUiSourceStatus('');
    setUiDirty(false);
    resetUiHistory();

    els.uiFilesList.querySelectorAll('.hier-item').forEach((r) => {
      r.classList.toggle('active', r.dataset.uipath === data.path);
    });
    els.uiSelectedBadge.style.display = 'none';
    els.uiEmptyOverlay.classList.add('hidden');

    renderUiHierarchy();
    // Preserve exact original formatting when opening the file in raw HTML source editor
    if (els.uiHtmlEditor) {
      els.uiHtmlEditor.value = data.content;
      renderUiSourceDecorations();
    }

    els.uiPreviewFrame.onload = () => {
      const fdoc = els.uiPreviewFrame.contentDocument;
      if (fdoc) {
        detectUiOverlays();
        applyUiLayerVisibilityStyles();
        const isClickableUi = (n) => {
          if (!n?.hasAttribute?.('data-ui-idx')) return false;
          const idx = Number(n.getAttribute('data-ui-idx'));
          const mode = uiLayerStates.get(idx);
          return mode !== 'hidden' && mode !== 'ghost';
        };
        const findUiTargetAtPoint = (ev) => {
          if (typeof fdoc.elementsFromPoint === 'function') {
            const stack = fdoc.elementsFromPoint(ev.clientX, ev.clientY);
            // Prefer clickable visual elements (img/button/input/svg) over generic wrappers
            const preferred = stack.find((n) => isClickableUi(n) && ['IMG', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'A'].includes(n.tagName));
            if (preferred) return preferred;
            const any = stack.find((n) => isClickableUi(n));
            if (any) return any;
          }
          const fallback = ev.target?.closest?.('[data-ui-idx]') || null;
          return isClickableUi(fallback) ? fallback : null;
        };
        fdoc.addEventListener('mousemove', (e) => {
          const hit = findUiTargetAtPoint(e);
          const nextIdx = hit ? Number(hit.getAttribute('data-ui-idx')) : null;
          if (nextIdx !== uiHoverIdx) {
            uiHoverIdx = nextIdx;
            updateUiHoverOverlay();
          }
        }, true);
        fdoc.addEventListener('mouseleave', () => {
          uiHoverIdx = null;
          updateUiHoverOverlay();
        });
        fdoc.addEventListener('click', (e) => {
          const hit = findUiTargetAtPoint(e);
          if (hit) {
            e.preventDefault();
            e.stopPropagation();
            selectUiElement(Number(hit.getAttribute('data-ui-idx')));
          }
        }, true);
        fdoc.addEventListener('scroll', () => {
          updateUiHighlightOverlay();
          updateUiHoverOverlay();
        }, true);
        els.uiPreviewFrame.contentWindow?.addEventListener('resize', updateUiHighlightOverlay);
      }
      if (uiSelectedIdx !== null) {
        selectUiElement(uiSelectedIdx);
      }
    };
    els.uiPreviewFrame.srcdoc = buildPreviewSrcdoc(uiSourceDoc, data.path);
    addLog('editor', 'info', `UI View opened ${data.path} (${uiElementsList.length} element(s))`);
  } catch (err) {
    addLog('editor', 'error', `UI View load failed: ${err.message}`);
  }
}

async function saveUiHtmlFile() {
  if (!uiActiveHtmlPath || !uiSourceDoc) return;
  if (uiSourceHasPendingEdit) {
    if (!applyUiRawHtml({ silent: true })) return;
  }
  try {
    const htmlOut = (uiHasDoctype ? '<!doctype html>\n' : '') + uiSourceDoc.documentElement.outerHTML;
    const res = await fetch('/api/file/write', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: uiActiveHtmlPath, content: htmlOut }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save HTML');
    setUiDirty(false);
    addLog('editor', 'success', `Saved UI HTML → ${uiActiveHtmlPath} (${formatBytes(data.size)})`);
  } catch (err) {
    addLog('editor', 'error', `UI HTML save failed: ${err.message}`);
  }
}

els.uiOverlaySelect?.addEventListener('change', () => {
  const val = els.uiOverlaySelect.value;
  uiActiveOverlayIdx = val === '' ? null : Number(val);
  applyUiLayerVisibilityStyles();
  if (uiActiveOverlayIdx !== null) {
    selectUiElement(uiActiveOverlayIdx);
    const ov = uiDetectedOverlays.find((o) => o.idx === uiActiveOverlayIdx);
    addLog('editor', 'info', `Previewing overlay: ${ov?.label || uiActiveOverlayIdx} (preview only)`);
  } else {
    updateUiHighlightOverlay();
    addLog('editor', 'info', 'Overlay preview reset to Default.');
  }
});
els.btnUiSave.addEventListener('click', saveUiHtmlFile);
els.btnUiUndo.addEventListener('click', undoUi);
els.btnUiRedo.addEventListener('click', redoUi);

// Global Undo / Redo shortcuts for UI and Scene tabs
window.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  const mod = e.ctrlKey || e.metaKey;
  if (!mod) return;
  const k = e.key.toLowerCase();
  if (activeView === 'ui') {
    if (k === 'z' && !e.shiftKey) { e.preventDefault(); undoUi(); }
    else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); redoUi(); }
  } else if (activeView === 'scene') {
    if (k === 'z' && !e.shiftKey) { e.preventDefault(); undoScene(); }
    else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); redoScene(); }
  }
});
els.btnUiReload.addEventListener('click', async () => {
  await loadUiFiles();
  if (uiActiveHtmlPath) await openUiHtmlFile(uiActiveHtmlPath);
});
els.btnUiHighlight.addEventListener('click', () => {
  uiHighlightEnabled = !uiHighlightEnabled;
  els.btnUiHighlight.classList.toggle('active', uiHighlightEnabled);
  updateUiHighlightOverlay();
});

function applyUiScale(pct) {
  const clamped = Math.max(25, Math.min(200, Number(pct) || 100));
  els.uiScale.value = clamped;
  els.uiScaleVal.textContent = `${clamped}%`;
  els.uiFrameShell.style.transform = clamped === 100 ? '' : `scale(${clamped / 100})`;
}
els.uiScale.addEventListener('input', () => applyUiScale(els.uiScale.value));
els.uiScaleVal.addEventListener('dblclick', () => applyUiScale(100));

els.btnUiAddDiv.addEventListener('click', () => addUiElement('div'));
els.btnUiAddText.addEventListener('click', () => addUiElement('text'));
els.btnUiAddBtn.addEventListener('click', () => addUiElement('button'));
els.btnUiAddImg.addEventListener('click', () => addUiElement('img'));
els.btnUiAddTag?.addEventListener('click', () => {
  const tag = els.uiAddTagSelect?.value || 'section';
  addUiElement(tag);
});

els.btnUiShowHead?.addEventListener('click', () => {
  uiShowHead = !uiShowHead;
  els.btnUiShowHead.classList.toggle('active', uiShowHead);
  renderUiHierarchy();
});

els.btnUiShowAll?.addEventListener('click', () => {
  uiLayerStates.clear();
  updateUiShowAllButton();
  applyUiLayerVisibilityStyles();
  renderUiHierarchy();
  updateUiHighlightOverlay();
  addLog('editor', 'info', 'Restored all UI layers in preview.');
});

els.btnUiShowHidden?.addEventListener('click', () => {
  uiForceShowHidden = !uiForceShowHidden;
  els.btnUiShowHidden.classList.toggle('active', uiForceShowHidden);
  applyUiLayerVisibilityStyles();
  updateUiHighlightOverlay();
  addLog('editor', 'info', uiForceShowHidden ? 'Showing HTML [hidden] elements in preview only.' : 'Respecting HTML [hidden] attribute in preview.');
});

els.uiHierSearch?.addEventListener('input', () => {
  uiHierFilter = els.uiHierSearch.value;
  renderUiHierarchy();
});

document.querySelectorAll('.ui-mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => setUiViewMode(btn.dataset.uiMode));
});

els.btnUiApplyHtml?.addEventListener('click', () => applyUiRawHtml({ silent: false }));
els.btnUiFormat?.addEventListener('click', () => {
  if (!els.uiHtmlEditor || !els.uiHtmlEditor.value.trim()) return;
  els.uiHtmlEditor.value = formatHtmlSource(els.uiHtmlEditor.value);
  uiSourceHasPendingEdit = true;
  renderUiSourceDecorations();
  applyUiRawHtml({ silent: false });
});

if (els.uiHtmlEditor) {
  els.uiHtmlEditor.addEventListener('input', () => {
    uiSourceHasPendingEdit = true;
    setUiDirty(true);
    renderUiSourceDecorations();
    clearTimeout(uiSourceSyncTimer);
    uiSourceSyncTimer = setTimeout(() => {
      applyUiRawHtml({ silent: true });
    }, 350);
  });
  els.uiHtmlEditor.addEventListener('scroll', syncUiSourceScroll);
  els.uiHtmlEditor.addEventListener('keydown', (e) => {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key === 'Enter') {
      e.preventDefault();
      clearTimeout(uiSourceSyncTimer);
      applyUiRawHtml({ silent: false });
    } else if (mod && e.key.toLowerCase() === 's') {
      e.preventDefault();
      clearTimeout(uiSourceSyncTimer);
      saveUiHtmlFile();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const start = els.uiHtmlEditor.selectionStart;
      const end = els.uiHtmlEditor.selectionEnd;
      const v = els.uiHtmlEditor.value;
      els.uiHtmlEditor.value = `${v.slice(0, start)}  ${v.slice(end)}`;
      els.uiHtmlEditor.selectionStart = els.uiHtmlEditor.selectionEnd = start + 2;
      uiSourceHasPendingEdit = true;
      renderUiSourceDecorations();
      clearTimeout(uiSourceSyncTimer);
      uiSourceSyncTimer = setTimeout(() => applyUiRawHtml({ silent: true }), 350);
    }
  });
}

// Draggable splitter between Design Preview and HTML Source pane
if (els.uiSplitHandle && els.uiStageViewport && els.uiSourcePane && els.uiLayout) {
  let dragging = false;
  let startX = 0;
  let startLeftW = 0;
  let totalW = 0;
  els.uiSplitHandle.addEventListener('mousedown', (e) => {
    if (uiViewMode !== 'split') return;
    dragging = true;
    startX = e.clientX;
    startLeftW = els.uiStageViewport.getBoundingClientRect().width;
    totalW = startLeftW + els.uiSourcePane.getBoundingClientRect().width;
    els.uiSplitHandle.classList.add('dragging');
    document.body.style.cursor = 'col-resize';
    e.preventDefault();
  });
  window.addEventListener('mousemove', (e) => {
    if (!dragging || totalW <= 0) return;
    const dx = e.clientX - startX;
    const nextLeft = Math.max(180, Math.min(totalW - 220, startLeftW + dx));
    const pct = (nextLeft / totalW) * 100;
    els.uiStageViewport.style.flex = `0 0 ${pct.toFixed(2)}%`;
    els.uiSourcePane.style.flex = `1 1 ${(100 - pct).toFixed(2)}%`;
    updateUiHighlightOverlay();
  });
  window.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging = false;
    els.uiSplitHandle.classList.remove('dragging');
    document.body.style.cursor = '';
  });
}

// Resizable & collapsible UI panel left dock (width + Files/Hierarchy height)
const UI_SIDEBAR_W_KEY = 'pf_ui_sidebar_w';
const UI_FILES_PCT_KEY = 'pf_ui_files_pct';

function applyUiSidebarSize({ width, filesPct, persist = true } = {}) {
  if (typeof width === 'number' && Number.isFinite(width)) {
    const w = Math.max(150, Math.min(520, Math.round(width)));
    document.documentElement.style.setProperty('--ui-sidebar-w', `${w}px`);
    if (persist) try { localStorage.setItem(UI_SIDEBAR_W_KEY, String(w)); } catch {}
  }
  if (typeof filesPct === 'number' && Number.isFinite(filesPct)) {
    const p = Math.max(10, Math.min(82, filesPct));
    document.documentElement.style.setProperty('--ui-files-pct', `${p.toFixed(1)}%`);
    if (persist) try { localStorage.setItem(UI_FILES_PCT_KEY, p.toFixed(1)); } catch {}
  }
}

try {
  const savedW = parseFloat(localStorage.getItem(UI_SIDEBAR_W_KEY));
  const savedP = parseFloat(localStorage.getItem(UI_FILES_PCT_KEY));
  applyUiSidebarSize({
    width: Number.isFinite(savedW) ? savedW : undefined,
    filesPct: Number.isFinite(savedP) ? savedP : undefined,
    persist: false,
  });
} catch {}

if (els.uiSidebarSplitV && els.uiSidebar) {
  let dragV = false;
  let startX = 0;
  let startW = 0;
  els.uiSidebarSplitV.addEventListener('mousedown', (e) => {
    dragV = true;
    startX = e.clientX;
    startW = els.uiSidebar.getBoundingClientRect().width;
    els.uiSidebarSplitV.classList.add('dragging');
    document.body.style.cursor = 'col-resize';
    e.preventDefault();
  });
  els.uiSidebarSplitV.addEventListener('dblclick', () => {
    applyUiSidebarSize({ width: 232 });
    updateUiHighlightOverlay();
  });
  window.addEventListener('mousemove', (e) => {
    if (!dragV) return;
    applyUiSidebarSize({ width: startW + (e.clientX - startX) });
    updateUiHighlightOverlay();
  });
  window.addEventListener('mouseup', () => {
    if (!dragV) return;
    dragV = false;
    els.uiSidebarSplitV.classList.remove('dragging');
    document.body.style.cursor = '';
  });
}

if (els.uiSidebarSplitH && els.uiSidebar && els.uiFilesPane) {
  let dragH = false;
  let startY = 0;
  let startH = 0;
  let totalH = 0;
  els.uiSidebarSplitH.addEventListener('mousedown', (e) => {
    if (els.uiFilesPane.classList.contains('is-collapsed') || els.uiHierPane?.classList.contains('is-collapsed')) return;
    dragH = true;
    startY = e.clientY;
    startH = els.uiFilesPane.getBoundingClientRect().height;
    totalH = els.uiSidebar.getBoundingClientRect().height;
    els.uiSidebarSplitH.classList.add('dragging');
    document.body.style.cursor = 'row-resize';
    e.preventDefault();
  });
  els.uiSidebarSplitH.addEventListener('dblclick', () => {
    applyUiSidebarSize({ filesPct: 30 });
  });
  window.addEventListener('mousemove', (e) => {
    if (!dragH || totalH <= 0) return;
    const nextH = startH + (e.clientY - startY);
    applyUiSidebarSize({ filesPct: (nextH / totalH) * 100 });
  });
  window.addEventListener('mouseup', () => {
    if (!dragH) return;
    dragH = false;
    els.uiSidebarSplitH.classList.remove('dragging');
    document.body.style.cursor = '';
  });
}

const bindUiPaneToggle = (headerEl, paneEl) => {
  headerEl?.addEventListener('click', (e) => {
    if (e.target.closest('button, input, select, a')) return;
    paneEl?.classList.toggle('is-collapsed');
  });
};
bindUiPaneToggle(els.uiFilesHeader, els.uiFilesPane);
bindUiPaneToggle(els.uiHierHeader, els.uiHierPane);

// Arrow-key nudging for selected UI element
window.addEventListener('keydown', (e) => {
  if (activeView !== 'ui' || uiSelectedIdx === null) return;
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const item = uiElementsList.find((x) => x.idx === uiSelectedIdx);
  if (!item) return;
  e.preventDefault();
  const step = e.shiftKey ? 10 : 1;
  const el = item.el;
  const pEl = getPreviewElByIdx(item.idx);
  if (!el.style.position && pEl) {
    const cs = els.uiPreviewFrame.contentWindow?.getComputedStyle(pEl);
    if (cs?.position === 'static') {
      el.style.position = 'relative';
      pEl.style.position = 'relative';
    }
  }
  const prop = e.key === 'ArrowLeft' || e.key === 'ArrowRight' ? 'left' : 'top';
  const cur = parseFloat(el.style.getPropertyValue(prop) || '0') || 0;
  const delta = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? step : -step;
  const nextVal = `${Math.round(cur + delta)}px`;
  el.style.setProperty(prop, nextVal);
  pEl?.style.setProperty(prop, nextVal);
  setUiDirty(true);
  updateUiHighlightOverlay();
  renderUiElementInspector(item);
});
document.querySelectorAll('.ui-aspect-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.uiAspect;
    document.querySelectorAll('.ui-aspect-btn').forEach((b) => b.classList.toggle('active', b === btn));
    els.uiFrameShell.classList.remove('landscape', 'fill');
    if (mode === 'landscape') els.uiFrameShell.classList.add('landscape');
    if (mode === 'fill') els.uiFrameShell.classList.add('fill');
    setTimeout(updateUiHighlightOverlay, 50);
  });
});

// ============================================================
// Code Editor (Find & Replace + Visual Function Separators)
// ============================================================
const CODE_LINE_H = 18;
const CODE_PAD_TOP = 8;
let codeOutlineItems = []; // [{ name, kind, params, line, endLine, startOffset }]
let codeOutlineFilter = '';
let codeActiveFnLine = null;
let codeFindCase = false;
let codeFindMatches = []; // [{ start, end, line }]
let codeFindIdx = -1;

function parseCodeOutline(source, filePath) {
  const lines = String(source || '').split(/\r?\n/);
  const ext = (filePath || '').toLowerCase().slice((filePath || '').lastIndexOf('.'));
  const items = [];
  const skip = new Set([
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'catch', 'finally',
    'return', 'throw', 'with', 'super', 'typeof', 'delete', 'void', 'await',
    'yield', 'new', 'function', 'class', 'import', 'export', 'get', 'set',
  ]);

  // Precompute line char offsets for instant jump-to-line
  const offsets = [];
  let acc = 0;
  for (let i = 0; i < lines.length; i++) {
    offsets.push(acc);
    acc += lines[i].length + 1;
  }

  if (ext === '.css' || ext === '.scss') {
    for (let i = 0; i < lines.length; i++) {
      const t = lines[i].trim();
      const m = t.match(/^([@.#a-zA-Z0-9_:*\[\]=,"' >+~-]+)\s*\{$/);
      if (m && !t.startsWith('/*')) {
        items.push({ name: m[1].trim().slice(0, 32), kind: 'css', params: '', line: i + 1, startOffset: offsets[i] });
      }
    }
  } else {
    let inBlockComment = false;
    for (let i = 0; i < lines.length; i++) {
      let line = lines[i];
      if (inBlockComment) {
        const end = line.indexOf('*/');
        if (end === -1) continue;
        line = line.slice(end + 2);
        inBlockComment = false;
      }
      line = line.replace(/\/\*.*?\*\//g, '');
      const bc = line.indexOf('/*');
      if (bc !== -1) {
        line = line.slice(0, bc);
        inBlockComment = true;
      }
      line = line.replace(/\/\/.*$/, '');
      const t = line.trim();
      if (!t) continue;

      let m;
      if ((m = t.match(/^(?:export\s+)?(?:default\s+)?class\s+([A-Za-z_$][\w$]*)/))) {
        items.push({ name: m[1], kind: 'class', params: '', line: i + 1, startOffset: offsets[i] });
      } else if ((m = t.match(/^(?:export\s+)?(?:default\s+)?(?:async\s+)?function\*?\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)/))) {
        items.push({ name: m[1], kind: 'function', params: m[2].trim(), line: i + 1, startOffset: offsets[i] });
      } else if ((m = t.match(/^(?:export\s+)?(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?(?:function\*?\s*)?\(([^)]*)\)\s*(?:=>|\{)/))) {
        items.push({ name: m[1], kind: 'arrow', params: m[2].trim(), line: i + 1, startOffset: offsets[i] });
      } else if ((m = t.match(/^(?:public\s+|private\s+|protected\s+|static\s+|async\s+)*([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*(?::\s*[\w<>\[\]|&, ]+)?\s*\{/))) {
        if (!skip.has(m[1])) {
          items.push({ name: m[1], kind: 'method', params: m[2].trim(), line: i + 1, startOffset: offsets[i] });
        }
      }
    }
  }

  for (let i = 0; i < items.length; i++) {
    items[i].endLine = i + 1 < items.length ? items[i + 1].line - 1 : lines.length;
  }
  return items;
}

function getCursorLine() {
  const pos = els.codeTextarea.selectionStart || 0;
  return els.codeTextarea.value.slice(0, pos).split('\n').length;
}

function highlightCodeHtml(source, filePath) {
  const text = String(source || '');
  const ext = (filePath || '').toLowerCase().slice((filePath || '').lastIndexOf('.'));

  if (ext === '.html' || ext === '.htm') {
    const re = /(<!--[\s\S]*?-->)|(<\/?[a-zA-Z][\w-]*)|(\s+[a-zA-Z_:][\w:.-]*)(=)?|("[^"]*"|'[^']*')/g;
    let out = '';
    let last = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) out += escapeHtml(text.slice(last, m.index));
      if (m[1]) out += `<span class="tok-comment">${escapeHtml(m[1])}</span>`;
      else if (m[2]) out += `<span class="tok-tag">${escapeHtml(m[2])}</span>`;
      else if (m[3]) out += `<span class="tok-attr">${escapeHtml(m[3])}</span>${m[4] || ''}`;
      else if (m[5]) out += `<span class="tok-string">${escapeHtml(m[5])}</span>`;
      last = re.lastIndex;
    }
    return out + escapeHtml(text.slice(last)) + '\n';
  }

  if (ext === '.css' || ext === '.scss') {
    const re = /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|((?:^|[\n{;])\s*)([a-zA-Z-]+(?=\s*:))|(#[0-9a-fA-F]{3,8}\b)|(\b\d+(?:\.\d+)?(?:px|em|rem|%|vh|vw|s|ms|deg)?\b)/g;
    let out = '';
    let last = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) out += escapeHtml(text.slice(last, m.index));
      if (m[1]) out += `<span class="tok-comment">${escapeHtml(m[1])}</span>`;
      else if (m[2]) out += `<span class="tok-string">${escapeHtml(m[2])}</span>`;
      else if (m[4]) out += `${escapeHtml(m[3] || '')}<span class="tok-prop">${escapeHtml(m[4])}</span>`;
      else if (m[5]) out += `<span class="tok-string" style="border-bottom:2px solid ${escapeHtml(m[5])};">${escapeHtml(m[5])}</span>`;
      else if (m[6]) out += `<span class="tok-number">${escapeHtml(m[6])}</span>`;
      last = re.lastIndex;
    }
    return out + escapeHtml(text.slice(last)) + '\n';
  }

  // JS / TS / JSON / generic code highlighter
  const re = /(\/\*[\s\S]*?\*\/|\/\/.*$)|(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b(?:import|export|from|default|as|const|let|var|function|return|class|extends|implements|new|this|super|if|else|for|while|do|switch|case|break|continue|try|catch|finally|throw|async|await|yield|typeof|instanceof|in|of|void|delete|null|undefined|true|false|public|private|protected|readonly|static|interface|type|enum|declare)\b)|(\b(?:number|string|boolean|any|unknown|never|object|Promise|Array|Record|Map|Set|HTMLElement|HTMLButtonElement|HTMLCanvasElement|SVGElement|Event|KeyboardEvent)\b)|(\b0x[0-9a-fA-F]+\b|\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_$][\w$]*(?=\s*\())/gm;
  let out = '';
  let last = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out += escapeHtml(text.slice(last, m.index));
    if (m[1]) out += `<span class="tok-comment">${escapeHtml(m[1])}</span>`;
    else if (m[2]) {
      const inner = m[2].slice(1, -1);
      const isHex = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(inner);
      out += isHex
        ? `<span class="tok-string" style="border-bottom:2px solid ${escapeHtml(inner)};">${escapeHtml(m[2])}</span>`
        : `<span class="tok-string">${escapeHtml(m[2])}</span>`;
    } else if (m[3]) out += `<span class="tok-keyword">${escapeHtml(m[3])}</span>`;
    else if (m[4]) out += `<span class="tok-type">${escapeHtml(m[4])}</span>`;
    else if (m[5]) out += `<span class="tok-number">${escapeHtml(m[5])}</span>`;
    else if (m[6]) out += `<span class="tok-fn">${escapeHtml(m[6])}</span>`;
    last = re.lastIndex;
  }
  return out + escapeHtml(text.slice(last)) + '\n';
}

function syncCodeOverlaysScroll() {
  const st = els.codeTextarea.scrollTop;
  const sl = els.codeTextarea.scrollLeft;
  els.codeGutter.scrollTop = st;
  els.codeFnOverlay.style.transform = `translateY(${-st}px)`;
  if (els.codeHighlight) {
    els.codeHighlight.style.transform = `translate(${-sl}px, ${-st}px)`;
  }
}

function renderCodeOutline() {
  const q = codeOutlineFilter.toLowerCase();
  const filtered = codeOutlineItems.filter((it) => !q || it.name.toLowerCase().includes(q));
  els.codeFnCount.textContent = codeOutlineItems.length;
  els.codeOutlineList.innerHTML = '';

  if (codeOutlineItems.length === 0) {
    els.codeOutlineList.innerHTML = '<div class="fm-empty" style="padding:10px 8px; font-size:11px;">No functions detected in this file.</div>';
    return;
  }
  if (filtered.length === 0) {
    els.codeOutlineList.innerHTML = '<div class="fm-empty" style="padding:10px 8px; font-size:11px;">No matching functions.</div>';
    return;
  }

  const badgeText = { class: 'C', function: 'fn', arrow: '=>', method: 'm', css: '#' };
  for (const it of filtered) {
    const row = document.createElement('div');
    row.className = `hier-item${codeActiveFnLine === it.line ? ' active' : ''}`;
    row.title = `${it.name}(${it.params}) — Line ${it.line}..${it.endLine}`;
    const span = Math.max(1, it.endLine - it.line + 1);
    row.innerHTML = `<span class="fn-kind-pill fn-kind-${it.kind}">${badgeText[it.kind] || 'fn'}</span><span style="overflow:hidden;text-overflow:ellipsis;">${escapeHtml(it.name)}</span><span class="hier-sub">L${it.line} (${span})</span>`;
    row.addEventListener('click', () => jumpToCodeLine(it.line, it.startOffset));
    els.codeOutlineList.appendChild(row);
  }
}

function jumpToCodeLine(lineNum, charOffset = null) {
  const ta = els.codeTextarea;
  let start = charOffset;
  if (start === null) {
    const lines = ta.value.split('\n');
    start = 0;
    for (let i = 0; i < Math.min(lineNum - 1, lines.length); i++) start += lines[i].length + 1;
  }
  const lineEnd = ta.value.indexOf('\n', start);
  ta.focus();
  ta.setSelectionRange(start, lineEnd === -1 ? ta.value.length : lineEnd);
  const targetScroll = Math.max(0, (lineNum - 3) * CODE_LINE_H);
  ta.scrollTop = targetScroll;
  syncCodeOverlaysScroll();
  updateActiveOutlineFromCursor();
}

function updateActiveOutlineFromCursor() {
  if (!codeOutlineItems.length) {
    codeActiveFnLine = null;
    return;
  }
  const curLine = getCursorLine();
  let active = null;
  for (const it of codeOutlineItems) {
    if (it.line <= curLine) active = it;
    else break;
  }
  const nextLine = active ? active.line : null;
  if (nextLine !== codeActiveFnLine) {
    codeActiveFnLine = nextLine;
    renderCodeOutline();
  }
}

function updateCodeGutter() {
  const text = els.codeTextarea.value;
  const lines = text.split('\n').length;
  codeOutlineItems = parseCodeOutline(text, openCodePath);

  const fnByLine = new Map();
  for (const it of codeOutlineItems) fnByLine.set(it.line, it);

  // Build line-number gutter with colored function-start indicators
  const fragGutter = document.createDocumentFragment();
  for (let i = 1; i <= lines; i++) {
    const d = document.createElement('div');
    const fn = fnByLine.get(i);
    d.className = fn ? `code-gutter-ln fn-start kind-${fn.kind}` : 'code-gutter-ln';
    d.textContent = String(i);
    fragGutter.appendChild(d);
  }
  els.codeGutter.innerHTML = '';
  els.codeGutter.appendChild(fragGutter);

  // Build visual horizontal function separator overlay
  const fragOverlay = document.createDocumentFragment();
  const labelMap = { class: 'class', function: 'fn', arrow: '=>', method: 'method', css: 'rule' };
  for (const it of codeOutlineItems) {
    const sep = document.createElement('div');
    sep.className = `code-fn-sep kind-${it.kind}`;
    sep.style.top = `${CODE_PAD_TOP + (it.line - 1) * CODE_LINE_H}px`;
    const tag = document.createElement('span');
    tag.className = 'code-fn-sep-tag';
    tag.textContent = `${labelMap[it.kind] || 'fn'} ${it.name}`;
    sep.appendChild(tag);
    fragOverlay.appendChild(sep);
  }

  // Highlight lines containing Find matches
  if (codeFindMatches.length > 0) {
    const matchLines = new Set(codeFindMatches.map((m) => m.line));
    for (const ln of matchLines) {
      const band = document.createElement('div');
      band.className = 'code-find-match-band';
      band.style.top = `${CODE_PAD_TOP + (ln - 1) * CODE_LINE_H}px`;
      fragOverlay.appendChild(band);
    }
  }

  els.codeFnOverlay.innerHTML = '';
  els.codeFnOverlay.style.height = `${CODE_PAD_TOP * 2 + lines * CODE_LINE_H}px`;
  els.codeFnOverlay.appendChild(fragOverlay);

  // Simple syntax highlighting overlay (fallback to plain text for huge >250KB files)
  if (els.codeHighlight) {
    if (text.length > 250000) {
      els.codeHighlight.innerHTML = '';
      els.codeTextarea.classList.add('plain-mode');
    } else {
      els.codeTextarea.classList.remove('plain-mode');
      els.codeHighlight.innerHTML = highlightCodeHtml(text, openCodePath);
    }
  }

  syncCodeOverlaysScroll();
  renderCodeOutline();
  updateActiveOutlineFromCursor();
}

// ---- Find & Replace ----
function computeFindMatches({ jumpToCurrent = false } = {}) {
  const query = els.codeFindInput.value;
  codeFindMatches = [];
  if (!query || els.codeTextarea.disabled) {
    codeFindIdx = -1;
    els.codeFindCount.textContent = '0 / 0';
    updateCodeGutter();
    return;
  }

  const hay = codeFindCase ? els.codeTextarea.value : els.codeTextarea.value.toLowerCase();
  const needle = codeFindCase ? query : query.toLowerCase();
  let pos = 0;
  let line = 1;
  let lastLineScan = 0;

  while (true) {
    const found = hay.indexOf(needle, pos);
    if (found === -1) break;
    // Count newlines since last match
    for (let i = lastLineScan; i < found; i++) {
      if (hay.charCodeAt(i) === 10) line++;
    }
    lastLineScan = found;
    codeFindMatches.push({ start: found, end: found + query.length, line });
    pos = found + Math.max(1, query.length);
    if (codeFindMatches.length > 2000) break;
  }

  if (codeFindMatches.length === 0) {
    codeFindIdx = -1;
    els.codeFindCount.textContent = '0 / 0';
  } else {
    if (codeFindIdx < 0 || codeFindIdx >= codeFindMatches.length) codeFindIdx = 0;
    els.codeFindCount.textContent = `${codeFindIdx + 1} / ${codeFindMatches.length}`;
    if (jumpToCurrent) selectFindMatch(codeFindIdx);
  }
  updateCodeGutter();
}

function selectFindMatch(idx) {
  if (!codeFindMatches.length) return;
  codeFindIdx = (idx + codeFindMatches.length) % codeFindMatches.length;
  const m = codeFindMatches[codeFindIdx];
  els.codeFindCount.textContent = `${codeFindIdx + 1} / ${codeFindMatches.length}`;
  els.codeTextarea.focus();
  els.codeTextarea.setSelectionRange(m.start, m.end);
  els.codeTextarea.scrollTop = Math.max(0, (m.line - 4) * CODE_LINE_H);
  syncCodeOverlaysScroll();
  updateActiveOutlineFromCursor();
}

function openCodeFindBar(focusReplace = false) {
  els.codeFindBar.style.display = 'block';
  els.btnCodeFind.classList.add('active');
  const ta = els.codeTextarea;
  if (!ta.disabled && ta.selectionEnd > ta.selectionStart) {
    const sel = ta.value.slice(ta.selectionStart, ta.selectionEnd);
    if (!sel.includes('\n')) els.codeFindInput.value = sel;
  }
  computeFindMatches({ jumpToCurrent: false });
  if (focusReplace) els.codeReplaceInput.focus();
  else {
    els.codeFindInput.focus();
    els.codeFindInput.select();
  }
}

function closeCodeFindBar() {
  els.codeFindBar.style.display = 'none';
  els.btnCodeFind.classList.remove('active');
  codeFindMatches = [];
  codeFindIdx = -1;
  updateCodeGutter();
  els.codeTextarea.focus();
}

function replaceCurrentMatch() {
  if (!codeFindMatches.length || codeFindIdx < 0) return;
  const m = codeFindMatches[codeFindIdx];
  const rep = els.codeReplaceInput.value;
  const val = els.codeTextarea.value;
  els.codeTextarea.value = val.slice(0, m.start) + rep + val.slice(m.end);
  setCodeDirty(els.codeTextarea.value !== openCodeOriginal);
  computeFindMatches({ jumpToCurrent: true });
}

function replaceAllMatches() {
  const query = els.codeFindInput.value;
  if (!query || els.codeTextarea.disabled) return;
  const rep = els.codeReplaceInput.value;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(escaped, codeFindCase ? 'g' : 'gi');
  const matches = els.codeTextarea.value.match(re);
  if (!matches || matches.length === 0) {
    addLog('editor', 'info', `Replace All: 0 matches for "${query}"`);
    return;
  }
  els.codeTextarea.value = els.codeTextarea.value.replace(re, () => rep);
  setCodeDirty(els.codeTextarea.value !== openCodeOriginal);
  addLog('editor', 'success', `Replace All: replaced ${matches.length} occurrence(s) of "${query}"`);
  computeFindMatches({ jumpToCurrent: false });
}

function setCodeDirty(dirty) {
  codeDirty = dirty;
  els.codeDirtyDot.style.display = dirty ? 'inline' : 'none';
  els.btnCodeSave.disabled = !openCodePath || !dirty;
  els.btnCodeSavePlay.disabled = !openCodePath || !isPlaying && !currentProject?.entryHtml;
  els.btnCodeRevert.disabled = !openCodePath || !dirty;
}

async function openCodeFile(relPath) {
  try {
    const res = await fetch(`/api/file/read?path=${encodeURIComponent(relPath)}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Could not read file');

    openCodePath = data.path;
    openCodeOriginal = data.content;
    els.codeTextarea.value = data.content;
    els.codeTextarea.disabled = false;
    els.codeEmpty.classList.add('hidden');
    els.codeFilePath.textContent = data.path;
    els.codeTabLabel.textContent = data.name;
    els.btnCodeSavePlay.disabled = false;
    setCodeDirty(false);
    updateCodeGutter();
    switchView('code');
    if (/\.(ts|tsx|mts|js|mjs|cjs|jsx)$/i.test(data.path)) {
      renderScriptInspectorForFile(data.path, data.content);
    }
    addLog('editor', 'info', `Opened file: ${data.path} (${formatBytes(data.size)}, ${data.content.split('\n').length} lines)`);
  } catch (err) {
    addLog('editor', 'error', err.message);
  }
}

async function saveCodeFile({ reloadGame = false } = {}) {
  if (!openCodePath) return;
  try {
    const content = els.codeTextarea.value;
    const res = await fetch('/api/file/write', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: openCodePath, content }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Save failed');

    openCodeOriginal = content;
    setCodeDirty(false);
    addLog('editor', 'success', `Saved code file: ${openCodePath} (${formatBytes(data.size)})`);
    if (reloadGame) {
      switchView('game');
      startPreview();
    }
  } catch (err) {
    addLog('editor', 'error', err.message);
  }
}

els.codeTextarea.addEventListener('input', () => {
  if (els.codeFindBar.style.display !== 'none' && els.codeFindInput.value) {
    computeFindMatches({ jumpToCurrent: false });
  } else {
    updateCodeGutter();
  }
  setCodeDirty(els.codeTextarea.value !== openCodeOriginal);
});
els.codeTextarea.addEventListener('scroll', syncCodeOverlaysScroll);
els.codeTextarea.addEventListener('click', updateActiveOutlineFromCursor);
els.codeTextarea.addEventListener('keyup', updateActiveOutlineFromCursor);
els.codeTextarea.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault();
    saveCodeFile();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
    e.preventDefault();
    openCodeFindBar(false);
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'h') {
    e.preventDefault();
    openCodeFindBar(true);
  } else if (e.key === 'Tab') {
    e.preventDefault();
    const start = els.codeTextarea.selectionStart;
    const end = els.codeTextarea.selectionEnd;
    const val = els.codeTextarea.value;
    els.codeTextarea.value = val.slice(0, start) + '  ' + val.slice(end);
    els.codeTextarea.selectionStart = els.codeTextarea.selectionEnd = start + 2;
    updateCodeGutter();
    setCodeDirty(els.codeTextarea.value !== openCodeOriginal);
  }
});

els.btnCodeOutline.addEventListener('click', () => {
  const hidden = els.codeOutline.classList.toggle('hidden');
  els.btnCodeOutline.classList.toggle('active', !hidden);
});
els.codeOutlineSearch.addEventListener('input', () => {
  codeOutlineFilter = els.codeOutlineSearch.value.trim();
  renderCodeOutline();
});
els.btnCodeFind.addEventListener('click', () => {
  if (els.codeFindBar.style.display === 'none') openCodeFindBar(false);
  else closeCodeFindBar();
});
els.btnCodeProps.addEventListener('click', () => {
  if (!openCodePath) {
    addLog('editor', 'warn', 'Open a TypeScript or JavaScript file first.');
    return;
  }
  switchTab('inspector');
  renderScriptInspectorForFile(openCodePath, els.codeTextarea.value);
});
els.btnFindClose.addEventListener('click', closeCodeFindBar);
els.btnFindCase.addEventListener('click', () => {
  codeFindCase = !codeFindCase;
  els.btnFindCase.classList.toggle('active', codeFindCase);
  computeFindMatches({ jumpToCurrent: true });
});
els.codeFindInput.addEventListener('input', () => computeFindMatches({ jumpToCurrent: false }));
els.codeFindInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    selectFindMatch(codeFindIdx + (e.shiftKey ? -1 : 1));
  } else if (e.key === 'Escape') {
    closeCodeFindBar();
  }
});
els.codeReplaceInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    replaceCurrentMatch();
  } else if (e.key === 'Escape') {
    closeCodeFindBar();
  }
});
els.btnFindPrev.addEventListener('click', () => selectFindMatch(codeFindIdx - 1));
els.btnFindNext.addEventListener('click', () => selectFindMatch(codeFindIdx + 1));
els.btnReplaceOne.addEventListener('click', replaceCurrentMatch);
els.btnReplaceAll.addEventListener('click', replaceAllMatches);
els.btnCodeSave.addEventListener('click', () => saveCodeFile());
els.btnCodeSavePlay.addEventListener('click', () => saveCodeFile({ reloadGame: true }));
els.btnCodeRevert.addEventListener('click', () => {
  els.codeTextarea.value = openCodeOriginal;
  updateCodeGutter();
  setCodeDirty(false);
  addLog('editor', 'info', `Reverted unsaved changes: ${openCodePath || ''}`);
});

function buildRawAssetUrl(item) {
  const stamp = encodeURIComponent(item.mtime || item.size || Date.now());
  return `/api/file/raw?path=${encodeURIComponent(item.path)}&v=${stamp}`;
}

function openImageModal(item) {
  addLog('editor', 'info', `Opened image preview: ${item.path}`);
  const rawUrl = buildRawAssetUrl(item);
  showModal({
    title: item.name,
    bodyHtml: `
      <div class="checker-bg" style="display:flex;align-items:center;justify-content:center;padding:8px;max-height:60vh;overflow:auto;border:1px solid #222;">
        <img id="modal-img-preview" src="${rawUrl}" alt="${escapeHtml(item.name)}" style="max-width:100%;max-height:55vh;object-fit:contain;display:block;" />
      </div>
      <div class="mono-small" id="modal-img-dims">${escapeHtml(item.path)} · ${formatBytes(item.size || 0)}</div>`,
    okText: 'Close',
  });
  const imgEl = els.modalBody.querySelector('#modal-img-preview');
  const dimsEl = els.modalBody.querySelector('#modal-img-dims');
  if (imgEl && dimsEl) {
    imgEl.onload = () => {
      dimsEl.textContent = `${item.path} · ${imgEl.naturalWidth} × ${imgEl.naturalHeight} px · ${formatBytes(item.size || 0)}`;
    };
  }
}

// ============================================================
// TypeScript / JS Script Properties Inspector
// ============================================================
function isColorStringLiteral(str) {
  const s = String(str || '').trim();
  return /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s)
    || /^rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+/i.test(s)
    || /^hsla?\(\s*[\d.]+/i.test(s);
}

function parseScriptProperties(source) {
  const text = String(source || '');
  const lines = text.split(/\r?\n/);
  const props = [];
  let charOffset = 0;
  let inBlockComment = false;
  let inTypeBlock = false;
  let typeBraceDepth = 0;

  const classifyLiteral = (rawVal) => {
    const trimmed = rawVal.trim();
    if (/^0x[0-9a-f]{6}$/i.test(trimmed)) {
      return { type: 'color', format: 'hex0x', value: `#${trimmed.slice(2).toLowerCase()}`, raw: trimmed };
    }
    if (/^-?\d+(?:\.\d+)?$/.test(trimmed)) {
      return { type: 'number', format: 'number', value: Number(trimmed), raw: trimmed };
    }
    if (trimmed === 'true' || trimmed === 'false') {
      return { type: 'boolean', format: 'boolean', value: trimmed === 'true', raw: trimmed };
    }
    const qm = trimmed.match(/^(['"])((?:\\.|(?!\1).)*)\1$/);
    if (qm) {
      const inner = qm[2];
      if (isColorStringLiteral(inner)) {
        return { type: 'color', format: 'string', quote: qm[1], value: inner, raw: trimmed };
      }
      return { type: 'string', format: 'string', quote: qm[1], value: inner, raw: trimmed };
    }
    return null;
  };

  for (let i = 0; i < lines.length; i++) {
    const origLine = lines[i];
    const lineStart = charOffset;
    charOffset += origLine.length + 1;

    // Track block comments conservatively
    if (inBlockComment) {
      if (origLine.includes('*/')) inBlockComment = false;
      continue;
    }
    if (/^\s*\/\*/.test(origLine) && !origLine.includes('*/')) {
      inBlockComment = true;
      continue;
    }
    if (/^\s*\/\//.test(origLine)) continue;

    // Skip interface / type blocks
    if (inTypeBlock) {
      typeBraceDepth += (origLine.match(/\{/g) || []).length;
      typeBraceDepth -= (origLine.match(/\}/g) || []).length;
      if (typeBraceDepth <= 0) inTypeBlock = false;
      continue;
    }
    if (/^\s*(?:export\s+)?(?:interface|type)\s+[A-Za-z_$][\w$]*/.test(origLine)) {
      if (origLine.includes('{')) {
        typeBraceDepth = (origLine.match(/\{/g) || []).length - (origLine.match(/\}/g) || []).length;
        if (typeBraceDepth > 0) inTypeBlock = true;
      }
      continue;
    }

    // Strip trailing // comment only when safe (outside quotes)
    const noTrail = origLine.replace(/\s\/\/.*$/, '');

    // Pattern 1: variable / class field declaration with literal value
    // e.g. export const SPEED = 12; | private readonly color: string = '#ff5500';
    let m = noTrail.match(/^(\s*(?:export\s+)?(?:declare\s+)?(?:public\s+|private\s+|protected\s+|readonly\s+|static\s+|const\s+|let\s+|var\s+)*)([A-Za-z_$][\w$]*)(\s*:\s*[^=]+)?\s*=\s*(['"](?:\\.|[^'"\\])*['"]|0x[0-9a-f]{6}|-?\d+(?:\.\d+)?|true|false)\s*;?\s*$/i);
    if (m) {
      const lit = classifyLiteral(m[4]);
      if (lit) {
        const valIdx = origLine.indexOf(m[4], m[1].length + m[2].length + (m[3] ? m[3].length : 0));
        if (valIdx >= 0) {
          props.push({
            name: m[2],
            line: i + 1,
            start: lineStart + valIdx,
            end: lineStart + valIdx + m[4].length,
            ...lit,
          });
        }
      }
      continue;
    }

    // Pattern 2: object literal key: literal value
    // e.g. sky: '#38bdf8', | gravity: 9.8, | primary: 0x2563eb,
    m = noTrail.match(/^(\s*)(['"]?[A-Za-z_$][\w$-]*['"]?)\s*:\s*(['"](?:\\.|[^'"\\])*['"]|0x[0-9a-f]{6}|-?\d+(?:\.\d+)?|true|false)\s*,?\s*$/i);
    if (m) {
      const key = m[2].replace(/^['"]|['"]$/g, '');
      if (['http', 'https', 'case', 'default', 'return'].includes(key)) continue;
      const lit = classifyLiteral(m[3]);
      if (lit) {
        const colonIdx = origLine.indexOf(':', m[1].length + m[2].length);
        const valIdx = origLine.indexOf(m[3], colonIdx + 1);
        if (valIdx >= 0) {
          props.push({
            name: key,
            line: i + 1,
            start: lineStart + valIdx,
            end: lineStart + valIdx + m[3].length,
            ...lit,
          });
        }
      }
    }
  }
  return props;
}

function serializeScriptPropValue(prop, newVal) {
  if (prop.format === 'hex0x') {
    const clean = String(newVal || '#000000').replace(/^#/, '').slice(0, 6).padEnd(6, '0');
    return `0x${clean}`;
  }
  if (prop.type === 'number') {
    const n = Number(newVal);
    return Number.isFinite(n) ? String(n) : '0';
  }
  if (prop.type === 'boolean') {
    return newVal ? 'true' : 'false';
  }
  const q = prop.quote || "'";
  const escaped = String(newVal ?? '').replace(new RegExp(`\\\\|${q}`, 'g'), (ch) => `\\${ch}`);
  return `${q}${escaped}${q}`;
}

function applyScriptPropertyEdits(source, props, pendingValues) {
  // Replace spans from back to front so offsets never shift
  const changes = props
    .map((p, idx) => ({ p, rawNext: serializeScriptPropValue(p, pendingValues[idx]) }))
    .filter(({ p, rawNext }) => rawNext !== p.raw)
    .sort((a, b) => b.p.start - a.p.start);

  let out = source;
  for (const { p, rawNext } of changes) {
    out = out.slice(0, p.start) + rawNext + out.slice(p.end);
  }
  return { out, count: changes.length };
}

function buildScriptPropsSection(relPath, source) {
  const props = parseScriptProperties(source);
  const sec = document.createElement('div');
  sec.className = 'u-section';

  const head = document.createElement('div');
  head.className = 'u-section-head';
  head.innerHTML = `<span>Script Properties (${props.length})</span><span class="mono-small">${escapeHtml(relPath.split('/').pop())}</span>`;
  sec.appendChild(head);

  const body = document.createElement('div');
  body.className = 'u-section-body';

  if (props.length === 0) {
    body.innerHTML = '<div class="mono-small">No editable literal properties (numbers, strings, booleans, or colors) detected in this script.</div>';
    sec.appendChild(body);
    return sec;
  }

  const pending = props.map((p) => p.value);

  const saveBtn = document.createElement('button');
  saveBtn.className = 'primary';
  saveBtn.type = 'button';
  saveBtn.disabled = true;
  saveBtn.textContent = 'Save Properties';

  const markChanged = () => {
    const { count } = applyScriptPropertyEdits(source, props, pending);
    saveBtn.disabled = count === 0;
    saveBtn.textContent = count > 0 ? `Save Properties (${count}) *` : 'Save Properties';
  };

  let searchInp = null;
  if (props.length > 6) {
    searchInp = document.createElement('input');
    searchInp.type = 'search';
    searchInp.placeholder = 'Filter properties…';
    body.appendChild(searchInp);
  }

  const rowsWrap = document.createElement('div');
  rowsWrap.style.display = 'flex';
  rowsWrap.style.flexDirection = 'column';
  rowsWrap.style.gap = '5px';

  const rowRefs = [];
  props.forEach((p, idx) => {
    const row = document.createElement('div');
    row.className = 'u-prop-row';
    row.style.gridTemplateColumns = '106px 1fr';

    const keyWrap = document.createElement('div');
    keyWrap.style.display = 'flex';
    keyWrap.style.alignItems = 'center';
    keyWrap.style.gap = '4px';
    keyWrap.style.minWidth = '0';

    const lnTag = document.createElement('span');
    lnTag.className = 'mono-small';
    lnTag.style.cursor = 'pointer';
    lnTag.style.color = '#7cc0ff';
    lnTag.style.fontSize = '9.5px';
    lnTag.title = `Jump to line ${p.line}`;
    lnTag.textContent = `L${p.line}`;
    lnTag.addEventListener('click', async () => {
      if (openCodePath !== relPath) await openCodeFile(relPath);
      else switchView('code');
      jumpToCodeLine(p.line);
    });

    const lbl = document.createElement('span');
    lbl.className = 'u-prop-key';
    lbl.title = `${p.name} (line ${p.line})`;
    lbl.textContent = p.name;
    keyWrap.append(lnTag, lbl);

    if (p.type === 'color') {
      const wrap = document.createElement('div');
      wrap.className = 'u-color-wrap';
      const picker = document.createElement('input');
      picker.type = 'color';
      picker.value = colorToHex(p.value, '#3a79c2');
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.value = p.format === 'hex0x' ? p.raw : p.value;

      const paint = (cStr) => {
        const hex = colorToHex(cStr, '');
        if (hex) {
          picker.value = hex;
          inp.style.boxShadow = `inset 4px 0 0 ${hex}`;
          inp.style.borderColor = hex;
        }
      };
      paint(p.value);

      picker.addEventListener('input', () => {
        if (p.format === 'hex0x') {
          pending[idx] = picker.value;
          inp.value = `0x${picker.value.slice(1)}`;
        } else {
          pending[idx] = picker.value;
          inp.value = picker.value;
        }
        paint(picker.value);
        markChanged();
      });
      inp.addEventListener('input', () => {
        const raw = inp.value.trim();
        if (p.format === 'hex0x' && /^0x[0-9a-f]{6}$/i.test(raw)) {
          pending[idx] = `#${raw.slice(2)}`;
          paint(pending[idx]);
        } else {
          pending[idx] = raw;
          paint(raw);
        }
        markChanged();
      });
      wrap.append(picker, inp);
      row.append(keyWrap, wrap);
    } else if (p.type === 'boolean') {
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = Boolean(p.value);
      chk.addEventListener('change', () => {
        pending[idx] = chk.checked;
        markChanged();
      });
      row.append(keyWrap, chk);
    } else if (p.type === 'number') {
      const inp = document.createElement('input');
      inp.type = 'number';
      inp.step = 'any';
      inp.value = p.value;
      inp.addEventListener('input', () => {
        pending[idx] = inp.value === '' ? 0 : Number(inp.value);
        markChanged();
      });
      row.append(keyWrap, inp);
    } else {
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.value = p.value;
      inp.addEventListener('input', () => {
        pending[idx] = inp.value;
        markChanged();
      });
      row.append(keyWrap, inp);
    }

    rowsWrap.appendChild(row);
    rowRefs.push({ row, name: p.name.toLowerCase() });
  });

  if (searchInp) {
    searchInp.addEventListener('input', () => {
      const q = searchInp.value.trim().toLowerCase();
      for (const r of rowRefs) r.row.style.display = !q || r.name.includes(q) ? '' : 'none';
    });
  }

  saveBtn.addEventListener('click', async () => {
    const { out, count } = applyScriptPropertyEdits(source, props, pending);
    if (count === 0) return;
    try {
      saveBtn.disabled = true;
      const res = await fetch('/api/file/write', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: relPath, content: out }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save properties');

      if (openCodePath === relPath) {
        openCodeOriginal = out;
        els.codeTextarea.value = out;
        setCodeDirty(false);
        updateCodeGutter();
      }
      addLog('editor', 'success', `Updated ${count} propert${count === 1 ? 'y' : 'ies'} in ${relPath}`);
      renderScriptInspectorForFile(relPath, out);
    } catch (err) {
      addLog('editor', 'error', `Save properties failed: ${err.message}`);
      saveBtn.disabled = false;
    }
  });

  body.append(rowsWrap, saveBtn);
  sec.appendChild(body);
  return sec;
}

function renderScriptInspectorForFile(relPath, source) {
  switchTab('inspector');
  const existing = els.inspectorContent.querySelector('#script-props-mount');
  const card = buildScriptPropsSection(relPath, source);
  if (existing) {
    existing.innerHTML = '';
    existing.appendChild(card);
    return;
  }
  const wrap = document.createElement('div');
  wrap.style.display = 'flex';
  wrap.style.flexDirection = 'column';
  wrap.style.gap = '6px';
  wrap.innerHTML = `
    <div class="u-section">
      <div class="u-section-head"><span>TypeScript / JS Script</span><span class="badge info">CODE</span></div>
      <div class="u-section-body">
        <div class="insp-file-name">${escapeHtml(relPath.split('/').pop())}</div>
        <div class="insp-file-path">${escapeHtml(relPath)}</div>
      </div>
    </div>`;
  const mount = document.createElement('div');
  mount.id = 'script-props-mount';
  mount.appendChild(card);
  wrap.appendChild(mount);
  els.inspectorContent.innerHTML = '';
  els.inspectorContent.appendChild(wrap);
}

// ============================================================
// Inspector
// ============================================================
function renderInspectorForItem(item, meshInfo = null) {
  if (!item) {
    els.inspectorContent.innerHTML = `
      <div class="u-section">
        <div class="u-section-head"><span>Selection</span></div>
        <div class="u-section-body">
          <div class="mono-small">Select a file or asset in the Project browser below to inspect it.</div>
        </div>
      </div>`;
    return;
  }

  const glyph = getCategoryGlyph(item.category, item.ext);
  let previewHtml = '';
  let actionsHtml = '';

  if (item.category === 'texture') {
    const rawUrl = buildRawAssetUrl(item);
    previewHtml = `
      <div class="u-section">
        <div class="u-section-head">
          <span>Texture Preview</span>
          <span class="mono-small" id="insp-img-dims"></span>
        </div>
        <div class="u-section-body">
          <div class="insp-preview-box checker"><img id="insp-img-el" src="${rawUrl}" alt="${escapeHtml(item.name)}" /></div>
        </div>
      </div>`;
  } else if (item.category === 'audio') {
    const rawUrl = buildRawAssetUrl(item);
    previewHtml = `
      <div class="u-section">
        <div class="u-section-head"><span>Audio Preview</span></div>
        <div class="u-section-body">
          <div class="insp-preview-box"><audio controls src="${rawUrl}"></audio></div>
        </div>
      </div>`;
  } else if (item.category === 'font') {
    const rawUrl = buildRawAssetUrl(item);
    const fontFamilyId = `pf-preview-font-${Date.now()}`;
    previewHtml = `
      <div class="u-section">
        <div class="u-section-head"><span>Font Preview</span></div>
        <div class="u-section-body">
          <style>@font-face { font-family: "${fontFamilyId}"; src: url("${rawUrl}"); }</style>
          <div class="insp-preview-box" style="flex-direction:column; gap:6px; align-items:flex-start; font-family:'${fontFamilyId}', sans-serif; color:#e5e5e5; padding:10px;">
            <div style="font-size:24px; line-height:1.15;">Aa Bb Cc 123</div>
            <div style="font-size:13px; opacity:0.85;">The quick brown fox jumps over the lazy dog.</div>
          </div>
        </div>
      </div>`;
  } else if (item.category === 'model') {
    const meshMeta = meshInfo
      ? `<div class="kv-grid">
           <div class="kv"><div class="kv-k">Triangles</div><div class="kv-v">${meshInfo.tris.toLocaleString()}</div></div>
           <div class="kv"><div class="kv-k">Parts</div><div class="kv-v">${meshInfo.parts.length}</div></div>
         </div>`
      : '';
    previewHtml = `
      <div class="u-section">
        <div class="u-section-head"><span>3D Model</span></div>
        <div class="u-section-body">
          ${meshMeta}
          <div class="btn-grid">
            <button id="insp-open-scene" class="primary" type="button">Focus in Scene</button>
            <button id="insp-solo-scene" type="button">View Solo</button>
          </div>
        </div>
      </div>`;
  }

  if (item.editable) {
    actionsHtml += `<button id="insp-edit-code" class="primary" type="button">Edit Code</button>`;
  }
  if (item.isDir) {
    actionsHtml += `<button id="insp-open-dir" class="primary" type="button">Open Folder</button>`;
  }

  const fullPathAbs = currentProject ? `${currentProject.path}\\${item.path.replace(/\//g, '\\')}` : item.path;

  els.inspectorContent.innerHTML = `
    <div class="u-section">
      <div class="u-section-head"><span>${item.isDir ? 'Folder' : 'Asset'} Inspector</span></div>
      <div class="u-section-body">
        <div class="insp-file-header">
          <div class="insp-file-icon">${escapeHtml(glyph)}</div>
          <div style="min-width:0;">
            <div class="insp-file-name">${escapeHtml(item.name)}</div>
            <div class="insp-file-path">${escapeHtml(item.path)}</div>
          </div>
        </div>
        <div class="kv-grid">
          <div class="kv"><div class="kv-k">Type</div><div class="kv-v">${escapeHtml(item.category)}</div></div>
          <div class="kv"><div class="kv-k">Size</div><div class="kv-v">${item.isDir ? 'Folder' : formatBytes(item.size || 0)}</div></div>
          <div class="kv" style="grid-column:span 2;"><div class="kv-k">Modified</div><div class="kv-v">${formatShortDate(item.mtime)}</div></div>
        </div>
        <div class="btn-grid">
          ${actionsHtml}
          <button id="insp-reveal" type="button">Reveal in OS</button>
          <button id="insp-rename" type="button">Rename</button>
          <button id="insp-delete" class="danger" type="button">Delete</button>
        </div>
      </div>
    </div>
    ${previewHtml}
  `;

  els.inspectorContent.querySelector('#insp-edit-code')?.addEventListener('click', () => openCodeFile(item.path));
  els.inspectorContent.querySelector('#insp-open-dir')?.addEventListener('click', () => {
    fmCategory = 'all';
    fmQuery = '';
    els.fmSearch.value = '';
    loadFileList(item.path);
  });
  els.inspectorContent.querySelector('#insp-open-scene')?.addEventListener('click', () => loadModelIntoScene(item.path));
  els.inspectorContent.querySelector('#insp-solo-scene')?.addEventListener('click', () => loadModelIntoScene(item.path, null, { solo: true }));
  const inspImg = els.inspectorContent.querySelector('#insp-img-el');
  if (inspImg) {
    const dimsEl = els.inspectorContent.querySelector('#insp-img-dims');
    inspImg.addEventListener('load', () => {
      if (dimsEl) dimsEl.textContent = `${inspImg.naturalWidth}×${inspImg.naturalHeight}`;
    });
    inspImg.addEventListener('click', () => openImageModal(item));
  }
  els.inspectorContent.querySelector('#insp-reveal')?.addEventListener('click', () => {
    fetch('/api/open-folder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: fullPathAbs }),
    });
  });
  els.inspectorContent.querySelector('#insp-rename')?.addEventListener('click', () => promptRenameItem(item));
  els.inspectorContent.querySelector('#insp-delete')?.addEventListener('click', () => promptDeleteItem(item));

  // If a TypeScript / JS script is selected, also load its editable properties & colors right inside Inspector
  if (item.category === 'code' && /\.(ts|tsx|mts|js|mjs|cjs|jsx)$/i.test(item.path)) {
    const mount = document.createElement('div');
    mount.id = 'script-props-mount';
    mount.style.marginTop = '6px';
    mount.innerHTML = '<div class="u-section"><div class="u-section-body"><div class="mono-small">Scanning script properties…</div></div></div>';
    els.inspectorContent.appendChild(mount);

    fetch(`/api/file/read?path=${encodeURIComponent(item.path)}`)
      .then((r) => r.json())
      .then((d) => {
        if (!d || d.error || fmSelectedItem?.path !== item.path) return;
        mount.innerHTML = '';
        mount.appendChild(buildScriptPropsSection(d.path, d.content));
      })
      .catch(() => {
        mount.innerHTML = '';
      });
  }
}

// ============================================================
// File Manager (Project Browser)
// ============================================================
const FM_CATEGORY_LABELS = {
  all: 'All Files',
  code: 'Game Logic / Code',
  model: '3D Models',
  texture: 'Images / Textures',
  audio: 'Audio',
  font: 'Font',
  html: 'HTML',
  style: 'CSS',
  data: 'Data / JSON',
  other: 'Other',
};

async function refreshFileManager() {
  if (!currentProject) return;
  await loadFileTree();
  await loadFileList();
}

async function loadFileTree() {
  try {
    const res = await fetch(`/api/files/tree?showHidden=${fmShowHidden ? '1' : '0'}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to load tree');
    fmTreeData = data;
    renderFileCategories(data.counts);
    renderHierarchy(data.models);
    addLog('editor', 'info', `Project indexed: ${data.counts.all || 0} file(s), ${data.models?.length || 0} 3D model(s), ${data.counts.texture || 0} image(s).`);
  } catch (err) {
    addLog('editor', 'error', err.message);
  }
}

function renderFileCategories(counts) {
  const defs = [
    ['all', FM_CATEGORY_LABELS.all, counts.all || 0],
    ['code', FM_CATEGORY_LABELS.code, counts.code || 0],
    ['model', FM_CATEGORY_LABELS.model, counts.model || 0],
    ['texture', FM_CATEGORY_LABELS.texture, counts.texture || 0],
    ['audio', FM_CATEGORY_LABELS.audio, counts.audio || 0],
    ['font', FM_CATEGORY_LABELS.font, counts.font || 0],
    ['html', FM_CATEGORY_LABELS.html, counts.html || 0],
    ['style', FM_CATEGORY_LABELS.style, counts.style || 0],
    ['data', FM_CATEGORY_LABELS.data, counts.data || 0],
  ];
  if (counts.other > 0) {
    defs.push(['other', FM_CATEGORY_LABELS.other, counts.other]);
  }
  els.fmCategories.innerHTML = '';
  for (const [id, label, count] of defs) {
    const row = document.createElement('div');
    row.className = `fm-cat-item${fmCategory === id ? ' active' : ''}`;
    row.innerHTML = `<span>${escapeHtml(label)}</span><span class="fm-count">${count}</span>`;
    row.addEventListener('click', () => {
      fmCategory = id;
      addLog('editor', 'info', `[Category] Selected "${label}" (${count} file${count === 1 ? '' : 's'})`);
      renderFileCategories(counts);
      loadFileList();
    });
    els.fmCategories.appendChild(row);
  }
}

function renderBreadcrumbs() {
  const label = FM_CATEGORY_LABELS[fmCategory] || fmCategory;
  els.fmBreadcrumbs.innerHTML = `
    <span class="fm-crumb current" style="cursor:default;">${escapeHtml(label)}</span>
    <span class="fm-sep">·</span>
    <span style="color:var(--u-text-muted); font-size:10.5px;">${fmItems.length} file${fmItems.length === 1 ? '' : 's'}</span>
  `;
}

async function loadFileList() {
  fmDir = '';
  const params = new URLSearchParams({
    dir: '',
    flat: '1',
    category: fmCategory,
    q: fmQuery,
    showHidden: fmShowHidden ? '1' : '0',
  });
  try {
    const res = await fetch(`/api/files?${params.toString()}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to list files');
    fmItems = data.items || [];
    renderBreadcrumbs();
    renderFileItems();
  } catch (err) {
    addLog('editor', 'error', err.message);
  }
}

function selectFileItem(item) {
  fmSelectedItem = item;
  document.querySelectorAll('.fm-tile, .fm-list-row[data-path]').forEach((el) => {
    el.classList.toggle('selected', el.dataset.path === item.path);
  });
  switchTab('inspector');
  renderInspectorForItem(item);
}

function activateFileItem(item) {
  if (item.isDir) {
    fmCategory = 'all';
    fmQuery = '';
    els.fmSearch.value = '';
    loadFileList();
  } else if (item.category === 'model') {
    loadModelIntoScene(item.path);
  } else if (item.category === 'texture') {
    openImageModal(item);
  } else if (item.editable) {
    openCodeFile(item.path);
  } else {
    switchTab('inspector');
    renderInspectorForItem(item);
  }
}

function makeThumbImg(item) {
  const img = document.createElement('img');
  img.loading = 'eager';
  img.decoding = 'async';
  img.src = buildRawAssetUrl(item);
  img.alt = item.name;
  img.onerror = () => {
    img.replaceWith(document.createTextNode('▣'));
    addLog('editor', 'warn', `Failed to load image preview: ${item.path}`);
  };
  return img;
}

function renderFileItems() {
  if (fmItems.length === 0) {
    els.fmContent.innerHTML = `<div class="fm-empty">No files found in this view.</div>`;
    return;
  }

  if (fmViewMode === 'grid') {
    const grid = document.createElement('div');
    grid.className = 'fm-grid';
    for (const item of fmItems) {
      const tile = document.createElement('div');
      tile.className = `fm-tile${fmSelectedItem?.path === item.path ? ' selected' : ''}`;
      tile.dataset.path = item.path;
      tile.title = `${item.path}${item.isDir ? '' : ` (${formatBytes(item.size)})`}`;

      const icon = document.createElement('div');
      icon.className = `fm-tile-icon cat-${item.category}`;
      if (item.category === 'texture') {
        icon.appendChild(makeThumbImg(item));
      } else {
        icon.textContent = getCategoryGlyph(item.category, item.ext);
        icon.style.fontWeight = '700';
        icon.style.fontSize = item.category === 'folder' || item.category === 'audio' ? '20px' : '13px';
      }

      const name = document.createElement('div');
      name.className = 'fm-tile-name';
      name.textContent = item.name;

      tile.append(icon, name);
      tile.addEventListener('click', () => selectFileItem(item));
      tile.addEventListener('dblclick', () => activateFileItem(item));
      grid.appendChild(tile);
    }
    els.fmContent.innerHTML = '';
    els.fmContent.appendChild(grid);
  } else {
    const list = document.createElement('div');
    list.className = 'fm-list';
    list.innerHTML = `<div class="fm-list-row fm-list-head"><span></span><span>Name</span><span>Type</span><span style="text-align:right;">Size</span><span style="text-align:right;">Modified</span></div>`;
    for (const item of fmItems) {
      const row = document.createElement('div');
      row.className = `fm-list-row${fmSelectedItem?.path === item.path ? ' selected' : ''}`;
      row.dataset.path = item.path;
      row.title = item.path;

      const iconCell = document.createElement('span');
      if (item.category === 'texture') {
        iconCell.className = 'fm-list-thumb';
        iconCell.appendChild(makeThumbImg(item));
      } else {
        iconCell.style.textAlign = 'center';
        iconCell.textContent = getCategoryGlyph(item.category, item.ext);
      }

      const nameCell = document.createElement('span');
      nameCell.className = 'fm-list-name';
      nameCell.textContent = item.path;
      const typeCell = document.createElement('span');
      typeCell.style.fontSize = '10.5px';
      typeCell.style.opacity = '0.8';
      typeCell.textContent = item.category;
      const sizeCell = document.createElement('span');
      sizeCell.className = 'fm-list-meta';
      sizeCell.textContent = item.isDir ? '—' : formatBytes(item.size);
      const dateCell = document.createElement('span');
      dateCell.className = 'fm-list-meta';
      dateCell.textContent = formatShortDate(item.mtime);

      row.append(iconCell, nameCell, typeCell, sizeCell, dateCell);
      row.addEventListener('click', () => selectFileItem(item));
      row.addEventListener('dblclick', () => activateFileItem(item));
      list.appendChild(row);
    }
    els.fmContent.innerHTML = '';
    els.fmContent.appendChild(list);
  }
}

async function promptCreate(kind) {
  if (!currentProject) return;
  const ok = await showModal({
    title: 'Create New File',
    bodyHtml: `
      <div class="field">
        <label>File path (e.g. <code>script.js</code> or <code>src/player.js</code>)</label>
        <input type="text" id="modal-name-input" placeholder="script.js" />
      </div>`,
    okText: 'Create',
  });
  if (!ok) return;
  const raw = els.modalBody.querySelector('#modal-name-input')?.value.trim().replace(/\\/g, '/').replace(/^\/+/, '');
  if (!raw) return;
  const parts = raw.split('/').filter(Boolean);
  const name = parts.pop();
  const parentDir = parts.join('/');
  if (!name) return;
  try {
    const res = await fetch('/api/file/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ parentDir, name, kind }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Create failed');
    await refreshFileManager();
    if (kind === 'file') openCodeFile(data.path);
  } catch (err) {
    addLog('editor', 'error', err.message);
  }
}

async function promptRenameItem(item) {
  const ok = await showModal({
    title: `Rename ${item.name}`,
    bodyHtml: `
      <div class="field">
        <label>New name</label>
        <input type="text" id="modal-name-input" value="${escapeHtml(item.name)}" />
      </div>`,
    okText: 'Rename',
  });
  if (!ok) return;
  const newName = els.modalBody.querySelector('#modal-name-input')?.value.trim();
  if (!newName || newName === item.name) return;
  try {
    const res = await fetch('/api/file/rename', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: item.path, newName }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Rename failed');
    if (openCodePath === item.path) {
      openCodePath = data.path;
      els.codeFilePath.textContent = data.path;
      els.codeTabLabel.textContent = newName;
    }
    fmSelectedItem = null;
    renderInspectorForItem(null);
    await refreshFileManager();
  } catch (err) {
    addLog('editor', 'error', err.message);
  }
}

async function promptDeleteItem(item) {
  const ok = await showModal({
    title: 'Confirm Delete',
    bodyHtml: `<div style="font-size:12px;">Permanently delete <strong>${escapeHtml(item.name)}</strong>${item.isDir ? ' and everything inside it' : ''}?</div>`,
    okText: 'Delete',
    danger: true,
  });
  if (!ok) return;
  try {
    const res = await fetch('/api/file/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: item.path }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Delete failed');
    if (openCodePath === item.path) {
      openCodePath = null;
      els.codeTextarea.value = '';
      els.codeTextarea.disabled = true;
      els.codeEmpty.classList.remove('hidden');
      els.codeFilePath.textContent = 'No file open';
      els.codeTabLabel.textContent = 'Code';
      setCodeDirty(false);
    }
    fmSelectedItem = null;
    renderInspectorForItem(null);
    await refreshFileManager();
  } catch (err) {
    addLog('editor', 'error', err.message);
  }
}

els.fmSearch.addEventListener('input', () => {
  clearTimeout(fmSearchTimer);
  fmSearchTimer = setTimeout(() => {
    fmQuery = els.fmSearch.value.trim();
    loadFileList();
  }, 140);
});
els.fmShowHidden.addEventListener('change', () => {
  fmShowHidden = els.fmShowHidden.checked;
  refreshFileManager();
});
els.fmModeGrid.addEventListener('click', () => {
  fmViewMode = 'grid';
  els.fmModeGrid.classList.add('active');
  els.fmModeList.classList.remove('active');
  renderFileItems();
});
els.fmModeList.addEventListener('click', () => {
  fmViewMode = 'list';
  els.fmModeList.classList.add('active');
  els.fmModeGrid.classList.remove('active');
  renderFileItems();
});
els.fmNewFile.addEventListener('click', () => promptCreate('file'));
els.fmRefresh.addEventListener('click', refreshFileManager);

// ============================================================
// Project Loading & Android Build
// ============================================================
async function loadProject(pathToLoad) {
  const target = (pathToLoad ?? els.projectPath.value).trim();
  if (!target) {
    addLog('editor', 'warn', 'Please paste a project folder path first.');
    return;
  }
  try {
    const res = await fetch('/api/project/load', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectPath: target }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to load project');

    currentProject = data;
    els.projectPath.value = data.path;
    els.editorShell?.classList.remove('no-project');
    els.btnPlay.disabled = false;
    els.btnOpenProject.disabled = false;
    els.btnBuildTop.disabled = false;
    setTimeout(() => sceneViewer?.resize?.(), 0);
    els.stageName.textContent = data.name;
    els.stageEntry.style.display = 'inline-block';
    els.stageEntry.className = data.entryHtml ? 'badge ok' : 'badge bad';
    els.stageEntry.textContent = data.entryHtml || 'No index.html';

    els.appName.value = data.name;
    els.appId.value = data.defaultAppId;
    els.optNpmBuild.checked = Boolean(data.hasBuildScript);
    if (els.appIconStatus) {
      if (data.appIcon) {
        els.appIconStatus.className = 'badge ok';
        els.appIconStatus.textContent = data.appIcon;
        els.appIconStatus.title = `Custom icon will be used: ${data.appIcon}`;
      } else {
        els.appIconStatus.className = 'badge info';
        els.appIconStatus.textContent = 'Default icon';
        els.appIconStatus.title = 'Add assets/icon.png (or .jpg/.webp) to use a custom APK icon';
      }
    }

    document.getElementById('pj-files').textContent = data.stats.files;
    document.getElementById('pj-size').textContent = formatBytes(data.stats.totalBytes);
    document.getElementById('pj-models').textContent = data.stats.models;
    document.getElementById('pj-audio').textContent = data.stats.audio;
    document.getElementById('pj-scripts').textContent = data.stats.scripts;
    document.getElementById('pj-entry').textContent = data.entryHtml || 'Missing';

    const flags = document.getElementById('pj-flags');
    flags.innerHTML = '';
    [
      ['src/', data.hasSrc],
      ['dist/', data.hasDist],
      ['assets/', data.hasAssets],
      ['package.json', data.hasPackageJson],
      ['Capacitor', data.hasCapacitorConfig],
      ['android/', data.hasAndroidDir],
    ].forEach(([label, ok]) => {
      const b = document.createElement('span');
      b.className = `badge ${ok ? 'ok' : 'info'}`;
      b.textContent = `${ok ? '✓' : '·'} ${label}`;
      flags.appendChild(b);
    });

    const artifactsSection = document.getElementById('artifacts-section');
    const artifactsList = document.getElementById('artifacts-list');
    if (data.artifacts && data.artifacts.length > 0) {
      artifactsSection.style.display = 'block';
      lastArtifactPath = data.artifacts[0].path;
      els.btnOpenOutput.disabled = false;
      els.btnAdbInstall.disabled = false;
      artifactsList.innerHTML = data.artifacts.map((a) =>
        `<div class="mono-small" style="margin-bottom:4px;"><strong style="color:#86df88;">${escapeHtml(a.name)}</strong> (${formatBytes(a.size)})<br/>${escapeHtml(a.path)}</div>`,
      ).join('');
    } else {
      artifactsSection.style.display = 'none';
    }

    const cdnSection = document.getElementById('cdn-section');
    const cdnList = document.getElementById('cdn-list');
    if (data.cdnUrls && data.cdnUrls.length > 0) {
      cdnSection.style.display = 'block';
      cdnList.innerHTML = data.cdnUrls.map((u) => `• ${escapeHtml(u)}`).join('<br/>');
      els.cdnWarning.style.display = 'block';
      els.cdnWarning.textContent =
        `Heads up: ${data.entryHtml} loads ${data.cdnUrls.length} external URL(s) from CDN. Android APK will need internet unless bundled locally.`;
    } else {
      cdnSection.style.display = 'none';
      els.cdnWarning.style.display = 'none';
    }

    els.idleSub.innerHTML = data.entryHtml
      ? `Loaded <strong>${escapeHtml(data.name)}</strong> (${data.stats.files} files). Click <strong>Play</strong> to test live.`
      : `No <code>index.html</code> found in this folder.`;

    // Reset browser & scene selection for new project
    fmDir = '';
    fmCategory = 'all';
    fmQuery = '';
    els.fmSearch.value = '';
    fmSelectedItem = null;
    renderInspectorForItem(null);
    sceneViewer.clearModels();

    addLog('editor', 'info', `Loaded project: ${data.path}`);
    if (isPlaying) startPreview();
    selectedHierId = null;
    sceneUndoStack.length = 0;
    sceneRedoStack.length = 0;
    updateSceneUndoButtons();
    sceneLiveObjects = [];
    uiActiveHtmlPath = null;
    uiSourceDoc = null;
    uiElementsList = [];
    uiSelectedIdx = null;
    setUiDirty(false);
    resetUiHistory();
    await discoverSceneData();
    await Promise.all([checkToolchain(), refreshFileManager(), loadLogicCodeFiles(), loadUiFiles(), loadReferences(), loadTsRunFiles(), loadProjectStorage()]);

    // Always show 3D Scene View and populate the scene asset combobox
    const models = fmTreeData?.models || [];
    populateSceneAssetSelect(models, sceneFiles);
    const supportedModels = models.filter((m) => m.ext === '.glb' || m.ext === '.gltf' || m.ext === '.obj');
    if (supportedModels.length > 0) {
      els.sceneStatus.textContent = `Loading ${supportedModels.length} 3D model(s)…`;
      const loadedCount = await sceneViewer.loadAllModels(supportedModels, sceneManifest);
      renderHierarchy(models);
      addLog('editor', 'info', `Scene View auto-loaded ${loadedCount} / ${supportedModels.length} project 3D model(s).`);
    } else if (sceneJsonElements.length > 0) {
      els.sceneStatus.textContent = `${sceneJsonElements.length} scene data element(s) available in Hierarchy.`;
      addLog('editor', 'info', `No 3D model files — loaded ${sceneJsonElements.length} scene JSON element(s).`);
    } else {
      els.sceneStatus.textContent = 'Empty scene (no .glb / .gltf / .obj / scene JSON in project)';
    }
  } catch (err) {
    addLog('editor', 'error', err.message);
  }
}

async function checkToolchain() {
  const q = currentProject ? `?projectPath=${encodeURIComponent(currentProject.path)}` : '';
  try {
    const res = await fetch(`/api/toolchain${q}`);
    const t = await res.json();
    const rows = [
      ['Node.js', t.node.ok, t.node.version || 'Missing', t.node.path],
      ['npm', t.npm.ok, t.npm.version || 'Missing', t.npm.path],
      ['JDK (Java)', t.java.ok, t.java.ok ? 'Found' : 'Missing', t.java.javaHome || t.java.path],
      ['Android SDK', t.androidSdk.ok, t.androidSdk.ok ? `${t.androidSdk.platforms.length} platform(s)` : 'Missing', t.androidSdk.path],
      ['ADB', t.adb.ok, t.adb.ok ? 'Found' : 'Missing', t.adb.path],
      ['Capacitor', t.capacitor.ok, t.capacitor.ok ? 'Ready' : 'Auto-install', t.capacitor.buildDir],
    ];
    els.toolchainList.innerHTML = rows.map(([name, ok, status, detail]) => {
      const cls = ok ? 'ok' : name === 'Capacitor' || name === 'ADB' ? 'warn' : 'bad';
      return `<div class="tool-row" title="${escapeHtml(detail || '')}"><span>${name}</span><span class="badge ${cls}">${status}</span></div>`;
    }).join('');

    if (t.androidSdk.path && !els.sdkOverride.value) els.sdkOverride.placeholder = t.androidSdk.path;
    if (t.java.javaHome && !els.javaOverride.value) els.javaOverride.placeholder = t.java.javaHome;
    const missing = rows.filter((r) => !r[1]).map((r) => r[0]);
    addLog('editor', missing.length ? 'warn' : 'success', missing.length ? `Toolchain checked — missing: ${missing.join(', ')}` : 'Toolchain checked — all tools ready.');
  } catch (err) {
    els.toolchainList.innerHTML = `<div class="mono-small" style="color:#f28b8b;">Failed: ${escapeHtml(err.message)}</div>`;
    addLog('editor', 'error', `Toolchain check failed: ${err.message}`);
  }
}

function startPreview() {
  if (!currentProject || !currentProject.entryHtml) {
    addLog('editor', 'warn', 'Load a folder with index.html before pressing Play.');
    return;
  }
  isPlaying = true;
  switchView('game');
  const entry = currentProject.entryHtml;
  els.iframe.src = `/preview/${entry}?t=${Date.now()}`;
  els.iframe.classList.add('running');
  els.idleState.classList.add('hidden');
  els.btnPlay.classList.add('playing');
  els.btnReload.disabled = false;
  els.btnStop.disabled = false;
  els.handleBadge.className = 'badge info';
  els.handleBadge.textContent = 'Running';
  if (typeof resetProfilerData === 'function') resetProfilerData({ tellFrame: false });
  if (typeof updateProfilerRecordingUi === 'function') updateProfilerRecordingUi();
  addLog('editor', 'info', `Playing /preview/${entry}`);
}

function stopPreview() {
  isPlaying = false;
  els.iframe.src = 'about:blank';
  els.iframe.classList.remove('running');
  els.idleState.classList.remove('hidden');
  els.btnPlay.classList.remove('playing');
  els.btnReload.disabled = true;
  els.btnStop.disabled = true;
  els.handleBadge.className = 'badge warn';
  els.handleBadge.textContent = 'Stopped';
  if (els.profilerFpsBadge) els.profilerFpsBadge.textContent = '—';
  if (els.profBackendBadge) { els.profBackendBadge.className = 'badge info'; els.profBackendBadge.textContent = 'Idle'; }
  if (els.profStatusText) els.profStatusText.textContent = 'Press Play to profile';
  addLog('editor', 'info', 'Preview stopped.');
}

function sendGameCmd(action, args = []) {
  if (!isPlaying) {
    addLog('editor', 'warn', 'Press Play first to send game logic commands.');
    return;
  }
  els.iframe.contentWindow?.postMessage({ type: 'editor:cmd', action, args }, '*');
}

function setBuildingUi(running, phase = 'idle') {
  els.btnBuildAndroid.disabled = running;
  els.btnBuildTop.disabled = running;
  els.btnCancelBuild.disabled = !running;
  els.buildSpinner.classList.toggle('active', running);
  els.buildPhase.textContent = running ? `Building: ${phase}` : 'Idle';
}

async function triggerAndroidBuild() {
  if (!currentProject) {
    addLog('editor', 'warn', 'Load a project folder first.');
    return;
  }
  switchTab('android');
  switchBottom('console');
  logFilter = 'build';
  document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'build'));
  rerenderLogs();

  try {
    const res = await fetch('/api/build/android', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        projectPath: currentProject.path,
        appName: els.appName.value.trim() || currentProject.name,
        appId: els.appId.value.trim() || currentProject.defaultAppId,
        mode: els.buildMode.value,
        runNpmBuild: els.optNpmBuild.checked,
        androidSdkPath: els.sdkOverride.value.trim() || undefined,
        javaHomePath: els.javaOverride.value.trim() || undefined,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Could not start build');
    setBuildingUi(true, 'starting');
  } catch (err) {
    addLog('build', 'error', err.message);
  }
}

// Wire top toolbar & actions
els.btnBrowse.addEventListener('click', async () => {
  els.btnBrowse.disabled = true;
  try {
    const res = await fetch('/api/browse', { method: 'POST' });
    const data = await res.json();
    if (data.path) {
      els.projectPath.value = data.path;
      await loadProject(data.path);
    } else if (data.error) {
      addLog('editor', 'warn', data.error);
    }
  } finally {
    els.btnBrowse.disabled = false;
  }
});

els.btnLoad.addEventListener('click', () => loadProject());
els.projectPath.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') loadProject();
});
els.btnPlay.addEventListener('click', () => startPreview());
els.btnIdlePlay.addEventListener('click', () => startPreview());
els.btnReload.addEventListener('click', () => startPreview());
els.btnStop.addEventListener('click', stopPreview);
els.btnBuildTop.addEventListener('click', triggerAndroidBuild);
els.btnBuildAndroid.addEventListener('click', triggerAndroidBuild);
els.btnCancelBuild.addEventListener('click', async () => {
  await fetch('/api/build/cancel', { method: 'POST' });
});
els.btnOpenOutput.addEventListener('click', async () => {
  if (!lastArtifactPath) return;
  await fetch('/api/open-folder', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path: lastArtifactPath }),
  });
});
els.btnOpenProject.addEventListener('click', async () => {
  if (!currentProject) return;
  await fetch('/api/open-folder', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path: currentProject.path }),
  });
});
els.btnTsLive.addEventListener('click', async () => {
  const next = !tsLiveEnabled;
  try {
    const res = await fetch('/api/preview/ts-live', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled: next }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to toggle TS Live');
    tsLiveEnabled = Boolean(data.enabled);
    els.btnTsLive.classList.toggle('active', tsLiveEnabled);
    els.btnTsLive.textContent = tsLiveEnabled ? '⚡ TS Live: ON' : '⚡ TS Live';
    if (currentProject?.entryHtml) {
      startPreview();
    }
  } catch (err) {
    addLog('editor', 'error', err.message);
  }
});

els.btnOpenTab.addEventListener('click', () => {
  if (!currentProject?.entryHtml) return;
  window.open(`/preview/${currentProject.entryHtml}`, '_blank');
});
els.btnAdbInstall.addEventListener('click', async () => {
  try {
    const res = await fetch('/api/adb/install', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ apkPath: lastArtifactPath, appId: els.appId.value.trim() }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'ADB install failed');
  } catch (err) {
    addLog('build', 'error', err.message);
  }
});
els.btnRecheckTools.addEventListener('click', checkToolchain);
els.btnClearLogs.addEventListener('click', () => {
  logs.length = 0;
  els.consoleBody.innerHTML = '';
  updateConsoleCounts();
});
let logicFunctionsCache = [];

async function loadLogicCodeFiles() {
  if (!currentProject) return;
  try {
    const res = await fetch('/api/files?flat=1&category=code');
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to load code files');
    const prev = els.logicFileSelect.value;
    els.logicFileSelect.innerHTML = '<option value="">— Select code file —</option>';
    for (const item of data.items || []) {
      const opt = document.createElement('option');
      opt.value = item.path;
      opt.textContent = item.path;
      els.logicFileSelect.appendChild(opt);
    }
    if (prev && Array.from(els.logicFileSelect.options).some((o) => o.value === prev)) {
      els.logicFileSelect.value = prev;
    } else if (data.items?.length > 0) {
      els.logicFileSelect.value = data.items[0].path;
    }
    addLog('editor', 'info', `Logic files refreshed: ${data.items?.length || 0} code file(s) available.`);
    await loadFunctionsForSelectedFile();
  } catch (err) {
    addLog('editor', 'warn', `Logic file list: ${err.message}`);
  }
}

async function loadFunctionsForSelectedFile() {
  const relPath = els.logicFileSelect.value;
  els.logicEditFile.disabled = !relPath;
  logicFunctionsCache = [];
  els.logicFnSelect.innerHTML = '<option value="">— Select function —</option>';
  els.logicFnSelect.disabled = true;
  els.logicFnArgs.disabled = true;
  els.btnRunFn.disabled = true;
  els.logicFnParams.textContent = '(optional)';

  if (!relPath) return;
  try {
    const res = await fetch(`/api/code/functions?path=${encodeURIComponent(relPath)}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to parse functions');
    logicFunctionsCache = data.functions || [];
    if (logicFunctionsCache.length === 0) {
      els.logicFnSelect.innerHTML = '<option value="">(No functions detected)</option>';
      return;
    }
    for (const fn of logicFunctionsCache) {
      const opt = document.createElement('option');
      opt.value = fn.name;
      opt.textContent = `${fn.name}(${fn.params.join(', ')})  · L${fn.line}`;
      els.logicFnSelect.appendChild(opt);
    }
    els.logicFnSelect.disabled = false;
    els.logicFnSelect.value = logicFunctionsCache[0].name;
    addLog('editor', 'info', `Scanned ${relPath}: found ${logicFunctionsCache.length} function(s).`);
    updateSelectedFnUi();
  } catch (err) {
    addLog('editor', 'warn', `Function scan failed: ${err.message}`);
  }
}

function updateSelectedFnUi() {
  const name = els.logicFnSelect.value;
  const fn = logicFunctionsCache.find((f) => f.name === name);
  if (!fn) {
    els.logicFnArgs.disabled = true;
    els.btnRunFn.disabled = true;
    els.logicFnParams.textContent = '(optional)';
    return;
  }
  els.logicFnArgs.disabled = false;
  els.btnRunFn.disabled = false;
  els.logicFnParams.textContent = fn.params.length ? `(${fn.params.join(', ')})` : '(no params)';
  els.logicFnArgs.placeholder = fn.params.length ? fn.params.join(', ') : 'No arguments needed';
}

function parseFnArgsInput(raw) {
  const text = String(raw || '').trim();
  if (!text) return [];
  if (text.startsWith('[')) {
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed)) throw new Error('JSON arguments must be an array');
    return parsed;
  }
  // Parse comma-separated JS/JSON literals safely
  return JSON.parse(`[${text}]`);
}

function getActiveRuntimeFrame() {
  if (isPlaying && els.iframe.classList.contains('running')) return els.iframe;
  return null;
}

function formatRuntimeValue(val) {
  if (val === null || val === undefined) return '—';
  if (typeof val === 'number') return Number.isInteger(val) ? String(val) : val.toFixed(2);
  if (typeof val === 'boolean') return val ? 'true' : 'false';
  return String(val);
}

function renderDynamicKvGrid(gridEl, obj) {
  gridEl.innerHTML = '';
  const entries = Object.entries(obj || {}).filter(([, v]) => v !== null && typeof v !== 'object');
  if (entries.length === 0) return false;
  for (const [k, v] of entries.slice(0, 20)) {
    const card = document.createElement('div');
    card.className = 'kv';
    card.title = `${k}: ${v}`;
    const kk = document.createElement('div');
    kk.className = 'kv-k';
    kk.textContent = k;
    const kv = document.createElement('div');
    kv.className = 'kv-v';
    kv.textContent = formatRuntimeValue(v);
    card.append(kk, kv);
    gridEl.appendChild(card);
  }
  return true;
}

els.logicRefresh.addEventListener('click', loadLogicCodeFiles);
els.logicFileSelect.addEventListener('change', loadFunctionsForSelectedFile);
els.logicFnSelect.addEventListener('change', updateSelectedFnUi);
els.logicEditFile.addEventListener('click', () => {
  if (els.logicFileSelect.value) openCodeFile(els.logicFileSelect.value);
});
els.btnRunFn.addEventListener('click', () => {
  const frame = getActiveRuntimeFrame();
  if (!frame) {
    els.logicFnOutput.textContent = 'Press Play or open Live Scene first to run a function.';
    els.logicFnOutput.style.color = '#f0c265';
    return;
  }
  const fnName = els.logicFnSelect.value;
  if (!fnName) return;
  let args = [];
  try {
    args = parseFnArgsInput(els.logicFnArgs.value);
  } catch (err) {
    els.logicFnOutput.textContent = `Invalid arguments: ${err.message}`;
    els.logicFnOutput.style.color = '#f28b8b';
    return;
  }
  els.logicFnOutput.textContent = `Running ${fnName}…`;
  els.logicFnOutput.style.color = 'var(--u-text-muted)';
  frame.contentWindow?.postMessage({
    type: 'editor:runFn',
    name: fnName,
    args,
    filePath: els.logicFileSelect.value,
  }, '*');
});

els.btnEval.addEventListener('click', () => {
  const code = els.evalInput.value.trim();
  const frame = getActiveRuntimeFrame();
  if (!frame) {
    els.evalOutput.textContent = 'Press Play or open Live Scene first.';
    els.evalOutput.style.color = '#f0c265';
    return;
  }
  if (code) frame.contentWindow?.postMessage({ type: 'editor:cmd', action: 'eval', args: [code], code }, '*');
});
els.evalInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') els.btnEval.click();
});

// Listen to messages from game preview iframe
window.addEventListener('message', (e) => {
  const d = e.data;
  if (!d || typeof d !== 'object') return;
  if (d.type === 'editor:bridgeReady') {
    addLog('editor', 'success', `Preview bridge connected: ${d.url || ''}`);
    if (typeof profRecording === 'boolean') {
      e.source?.postMessage?.({ type: 'editor:profilerConfig', enabled: profRecording }, '*');
    }
  } else if (d.type === 'editor:console' || d.type === 'editor:log') {
    addLog('game', d.level || 'log', d.message);
  } else if (d.type === 'editor:profiler') {
    if (typeof handleProfilerMessage === 'function') handleProfilerMessage(d);
  } else if (d.type === 'editor:sceneData') {
    sceneLiveObjects = Array.isArray(d.objects) ? d.objects : [];
    renderHierarchy(fmTreeData?.models || []);
  } else if (d.type === 'editor:evalResult') {
    els.evalOutput.textContent = d.result;
    els.evalOutput.style.color = d.ok ? '#86df88' : '#f28b8b';
  } else if (d.type === 'editor:fnResult') {
    els.logicFnOutput.textContent = d.ok ? `${d.where || d.name} → ${d.result}` : `Error: ${d.result}`;
    els.logicFnOutput.style.color = d.ok ? '#86df88' : '#f28b8b';
    addLog('game', d.ok ? 'info' : 'error', `Run ${d.name}: ${d.result}`);
  } else if (d.type === 'editor:state') {
    els.rtFps.textContent = d.fps != null ? `${d.fps}` : '—';
    els.rtUptime.textContent = d.uptime != null ? `${d.uptime}s` : '—';

    if (d.hasGameHandle) {
      els.handleBadge.className = 'badge ok';
      els.handleBadge.textContent = d.source || 'Connected';
    } else if (isPlaying) {
      els.handleBadge.className = 'badge info';
      els.handleBadge.textContent = 'Running';
    }

    const hasPlayer = d.player && renderDynamicKvGrid(els.playerStatusGrid, d.player);
    if (!hasPlayer) {
      els.playerStatusGrid.innerHTML = `<div class="mono-small" style="grid-column:span 2;">No <code>player</code> object exposed yet. Expose <code>window.player</code> or <code>window.game.state.player</code> to inspect live stats.</div>`;
    }

    const stateObj = d.state || null;
    if (stateObj && renderDynamicKvGrid(els.gameStateGrid, stateObj)) {
      els.gameStateSection.style.display = 'block';
    } else {
      els.gameStateSection.style.display = 'none';
    }
  }
});

// Poll live scene objects when Game iframe is running
setInterval(() => {
  if (isPlaying && activeView === 'game') {
    els.iframe.contentWindow?.postMessage({ type: 'editor:getScene' }, '*');
  }
}, 1500);

// SSE build stream
const evt = new EventSource('/api/build/events');
evt.addEventListener('log', (e) => {
  const entry = JSON.parse(e.data);
  addLog(entry.source || 'build', entry.level || 'info', entry.message, entry.time);
});
evt.addEventListener('buildStatus', (e) => {
  const st = JSON.parse(e.data);
  setBuildingUi(Boolean(st.running), st.phase || 'working');
});
evt.addEventListener('buildDone', async (e) => {
  const d = JSON.parse(e.data);
  if (d.ok && d.artifactPath) {
    lastArtifactPath = d.artifactPath;
    els.btnOpenOutput.disabled = false;
    els.btnAdbInstall.disabled = d.mode === 'sync';
    if (currentProject) await loadProject(currentProject.path);
  }
});

// ============================================================
// Runtime Profiler Panel (Bottom Dock, next to Console)
// ============================================================
const PROF_MAX_SAMPLES = 240;
let profRecording = true;
let profSamples = []; // [{ i, dt, scriptMs, rafCalls, drawCalls, tris, progSw, texBinds, c2dOps, heapMB }]
let profLastMeta = null;
let profHoverIdx = -1;
let profSelectedIdx = -1;
let profStartHeapMB = null;

function setMetricClass(el, level) {
  if (!el) return;
  el.classList.remove('profiler-val-ok', 'profiler-val-warn', 'profiler-val-bad');
  if (level) el.classList.add(`profiler-val-${level}`);
}

function updateProfilerRecordingUi() {
  if (!els.btnProfRecord) return;
  els.btnProfRecord.classList.toggle('recording', profRecording);
  els.btnProfRecord.textContent = profRecording ? '● Recording' : '❚❚ Paused';
  if (els.profStatusText) {
    els.profStatusText.textContent = !isPlaying
      ? 'Press Play to profile'
      : profRecording ? `Live (${profSamples.length} frames)` : 'Paused (click chart to inspect)';
  }
}

function resetProfilerData({ tellFrame = true } = {}) {
  profSamples = [];
  profLastMeta = null;
  profHoverIdx = -1;
  profSelectedIdx = -1;
  profStartHeapMB = null;
  if (els.profilerFpsBadge) els.profilerFpsBadge.textContent = '—';
  if (els.profEmpty) els.profEmpty.classList.toggle('hidden', isPlaying && profSamples.length > 0);
  if (els.profTooltip) els.profTooltip.classList.remove('visible');
  if (els.profFps) { els.profFps.textContent = '—'; setMetricClass(els.profFps, null); }
  if (els.profFpsSub) els.profFpsSub.textContent = 'Target: 60 FPS';
  if (els.profFrameMs) { els.profFrameMs.textContent = '—'; setMetricClass(els.profFrameMs, null); }
  if (els.profFrameSub) els.profFrameSub.textContent = 'min — / max —';
  if (els.profScriptMs) { els.profScriptMs.textContent = '—'; setMetricClass(els.profScriptMs, null); }
  if (els.profScriptSub) els.profScriptSub.textContent = '0% of 16.6ms';
  if (els.profHeap) { els.profHeap.textContent = '—'; setMetricClass(els.profHeap, null); }
  if (els.profHeapSub) els.profHeapSub.textContent = 'Peak: —';
  if (els.profDraws) { els.profDraws.textContent = '—'; setMetricClass(els.profDraws, null); }
  if (els.profDrawsSub) els.profDrawsSub.textContent = 'Prog/Tex: —';
  if (els.profTris) els.profTris.textContent = '—';
  if (els.prof2dSub) els.prof2dSub.textContent = 'Canvas2D: 0 ops';
  if (els.profDrops) { els.profDrops.textContent = '0 / 0'; setMetricClass(els.profDrops, null); }
  if (els.profLongSub) els.profLongSub.textContent = 'Long tasks: 0';
  if (els.profDom) els.profDom.textContent = '—';
  if (els.profResSub) els.profResSub.textContent = 'Net: —';
  if (els.profHint) { els.profHint.className = 'profiler-hint idle'; els.profHint.textContent = isPlaying ? 'Collecting runtime samples…' : 'Waiting for game preview…'; }
  if (tellFrame && isPlaying) {
    els.iframe.contentWindow?.postMessage({ type: 'editor:profilerReset' }, '*');
  }
  drawProfilerChart();
}

function handleProfilerMessage(data) {
  if (!profRecording || !data) return;
  profLastMeta = data;

  if (Array.isArray(data.frames) && data.frames.length > 0) {
    for (const f of data.frames) {
      profSamples.push(f);
    }
    if (profSamples.length > PROF_MAX_SAMPLES) {
      profSamples.splice(0, profSamples.length - PROF_MAX_SAMPLES);
    }
  }

  if (data.heapUsedMB != null && profStartHeapMB === null) {
    profStartHeapMB = data.heapUsedMB;
  }

  if (els.profEmpty) {
    els.profEmpty.classList.toggle('hidden', profSamples.length > 0);
  }
  if (els.profilerFpsBadge) {
    els.profilerFpsBadge.textContent = data.fps != null ? `${data.fps}` : '—';
    els.profilerFpsBadge.style.background =
      data.fps >= 50 ? '#274d2b' : data.fps >= 30 ? '#5c491f' : '#6e2828';
    els.profilerFpsBadge.style.color =
      data.fps >= 50 ? '#a8f0ae' : data.fps >= 30 ? '#f5d27b' : '#ffb8b8';
  }
  if (els.profBackendBadge) {
    const label = data.threeInfo ? 'Three.js' : (data.backend || 'rAF');
    els.profBackendBadge.className = 'badge ok';
    els.profBackendBadge.textContent = label;
  }

  renderProfilerStats(data);
  updateProfilerRecordingUi();
  if (document.getElementById('bottom-profiler')?.classList.contains('active')) {
    drawProfilerChart();
  }
}

function renderProfilerStats(d) {
  if (!d) return;
  const recent = profSamples.slice(-60);
  const avgDt = recent.length ? recent.reduce((s, f) => s + (f.dt || 0), 0) / recent.length : 0;
  const avgScript = recent.length ? recent.reduce((s, f) => s + (f.scriptMs || 0), 0) / recent.length : 0;
  const avgDraws = recent.length ? Math.round(recent.reduce((s, f) => s + (f.drawCalls || 0), 0) / recent.length) : 0;
  const avgTris = recent.length ? Math.round(recent.reduce((s, f) => s + (f.tris || 0), 0) / recent.length) : 0;
  const avg2d = recent.length ? Math.round(recent.reduce((s, f) => s + (f.c2dOps || 0), 0) / recent.length) : 0;
  const last = profSamples[profSamples.length - 1] || {};
  const sortedDt = recent.map((f) => f.dt || 0).sort((a, b) => a - b);
  const p95 = sortedDt.length ? sortedDt[Math.floor(sortedDt.length * 0.95)] : 0;

  if (els.profFps) {
    els.profFps.textContent = `${d.fps ?? 0}`;
    setMetricClass(els.profFps, d.fps >= 50 ? 'ok' : d.fps >= 30 ? 'warn' : 'bad');
  }
  if (els.profFpsSub) {
    els.profFpsSub.textContent = `Uptime: ${d.uptime ?? 0}s · rAF: ${last.rafCalls ?? 0}`;
  }
  if (els.profFrameMs) {
    els.profFrameMs.textContent = avgDt ? `${avgDt.toFixed(1)} ms` : '—';
    setMetricClass(els.profFrameMs, avgDt <= 18.5 ? 'ok' : avgDt <= 34 ? 'warn' : 'bad');
  }
  if (els.profFrameSub) {
    els.profFrameSub.textContent = `p95 ${p95.toFixed(1)} · max ${d.maxMs ?? 0}ms`;
  }
  if (els.profScriptMs) {
    els.profScriptMs.textContent = `${avgScript.toFixed(2)} ms`;
    setMetricClass(els.profScriptMs, avgScript <= 8 ? 'ok' : avgScript <= 14 ? 'warn' : 'bad');
  }
  if (els.profScriptSub) {
    const pct = Math.min(999, Math.round((avgScript / 16.67) * 100));
    els.profScriptSub.textContent = `${pct}% of 16.6ms budget`;
  }
  if (els.profHeap) {
    if (d.heapUsedMB != null) {
      els.profHeap.textContent = `${d.heapUsedMB.toFixed(1)} MB`;
      const ratio = d.heapLimitMB ? d.heapUsedMB / d.heapLimitMB : 0;
      setMetricClass(els.profHeap, ratio > 0.7 ? 'bad' : ratio > 0.45 ? 'warn' : 'ok');
    } else {
      els.profHeap.textContent = 'N/A';
      setMetricClass(els.profHeap, null);
    }
  }
  if (els.profHeapSub) {
    els.profHeapSub.textContent = d.heapPeakMB != null
      ? `Peak ${d.heapPeakMB.toFixed(1)} / ${d.heapTotalMB != null ? d.heapTotalMB.toFixed(0) : '—'} MB`
      : 'Chromium heap unavailable';
  }
  if (els.profDraws) {
    const calls = d.threeInfo?.calls ?? avgDraws;
    els.profDraws.textContent = `${calls}`;
    setMetricClass(els.profDraws, calls <= 80 ? 'ok' : calls <= 220 ? 'warn' : 'bad');
  }
  if (els.profDrawsSub) {
    els.profDrawsSub.textContent = d.threeInfo
      ? `Geo ${d.threeInfo.geometries ?? '—'} · Tex ${d.threeInfo.textures ?? '—'} · Prg ${d.threeInfo.programs ?? '—'}`
      : `Prog ${last.progSw ?? 0} · Tex ${last.texBinds ?? 0}`;
  }
  if (els.profTris) {
    const tris = d.threeInfo?.triangles ?? avgTris;
    els.profTris.textContent = tris >= 1000 ? `${(tris / 1000).toFixed(1)}k` : `${tris}`;
  }
  if (els.prof2dSub) {
    els.prof2dSub.textContent = `Canvas2D: ${avg2d} ops/f`;
  }
  if (els.profDrops) {
    els.profDrops.textContent = `${d.drops33 ?? 0} / ${d.drops50 ?? 0}`;
    setMetricClass(els.profDrops, (d.drops50 || 0) > 10 ? 'bad' : (d.drops33 || 0) > 15 ? 'warn' : 'ok');
  }
  if (els.profLongSub) {
    els.profLongSub.textContent = `Long tasks: ${d.longTasks ?? 0} (${d.longTaskMs ?? 0}ms)`;
  }
  if (els.profDom) {
    els.profDom.textContent = `${d.domNodes ?? 0} nodes`;
  }
  if (els.profResSub) {
    const mb = d.netBytes ? formatBytes(d.netBytes) : '0 B';
    els.profResSub.textContent = `T:${(d.intervals || 0) + (d.timeouts || 0)} · ${d.netCount ?? 0} res (${mb})`;
  }

  // Automatic bottleneck hint
  if (els.profHint) {
    const heapDelta = d.heapUsedMB != null && profStartHeapMB != null ? d.heapUsedMB - profStartHeapMB : 0;
    const calls = d.threeInfo?.calls ?? avgDraws;
    if (d.fps > 0 && d.fps < 30) {
      els.profHint.className = 'profiler-hint bad';
      els.profHint.textContent = avgScript > 14
        ? `Bottleneck: Heavy JS in rAF (${avgScript.toFixed(1)}ms/f). Optimize update loop or physics.`
        : calls > 200
          ? `Bottleneck: High GPU draw calls (${calls}/f). Merge meshes or use InstancedMesh.`
          : `Low FPS (${d.fps}). Check frame spikes & long tasks (${d.longTasks ?? 0}).`;
    } else if (avgScript > 11) {
      els.profHint.className = 'profiler-hint warn';
      els.profHint.textContent = `JS script time is high (${avgScript.toFixed(1)}ms/f — ${Math.round((avgScript / 16.67) * 100)}% of 60Hz budget).`;
    } else if (calls > 200) {
      els.profHint.className = 'profiler-hint warn';
      els.profHint.textContent = `High draw call count (${calls}/f). Consider batching/instancing static props.`;
    } else if (heapDelta > 25) {
      els.profHint.className = 'profiler-hint warn';
      els.profHint.textContent = `JS Heap grew +${heapDelta.toFixed(1)} MB since start — check for leaks (geometries/textures/listeners).`;
    } else if ((d.longTasks || 0) > 0 && d.lastLongTaskMs > 80) {
      els.profHint.className = 'profiler-hint warn';
      els.profHint.textContent = `Detected ${d.longTasks} long task(s) (latest ${d.lastLongTaskMs}ms main-thread stall).`;
    } else {
      els.profHint.className = 'profiler-hint';
      els.profHint.textContent = `Healthy — running within frame budget (${avgDt.toFixed(1)}ms avg, ${calls} draws/f).`;
    }
  }
}

function drawProfilerChart() {
  const canvas = els.profCanvas;
  const wrap = els.profChartWrap;
  if (!canvas || !wrap) return;

  const w = Math.max(100, wrap.clientWidth);
  const h = Math.max(60, wrap.clientHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Background
  ctx.fillStyle = '#181818';
  ctx.fillRect(0, 0, w, h);

  const padL = 36;
  const padR = 8;
  const padT = 10;
  const padB = 18;
  const cw = Math.max(10, w - padL - padR);
  const ch = Math.max(10, h - padT - padB);

  const maxDtData = profSamples.reduce((m, s) => Math.max(m, s.dt || 0, s.scriptMs || 0), 36);
  const yMaxMs = Math.max(36, Math.min(140, Math.ceil(maxDtData / 10) * 10));

  const yForMs = (ms) => padT + ch - Math.min(1, Math.max(0, ms / yMaxMs)) * ch;

  // Grid & budget reference lines (16.6ms / 33.3ms / 50ms)
  ctx.font = '9.5px Consolas, monospace';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'right';
  const refs = [
    { ms: 16.67, label: '16ms', color: 'rgba(83,198,108,0.45)' },
    { ms: 33.33, label: '33ms', color: 'rgba(240,184,79,0.42)' },
    { ms: 50, label: '50ms', color: 'rgba(240,123,123,0.42)' },
  ];
  for (const r of refs) {
    if (r.ms > yMaxMs) continue;
    const y = Math.round(yForMs(r.ms)) + 0.5;
    ctx.save();
    ctx.strokeStyle = r.color;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(padL + cw, y);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = r.color;
    ctx.fillText(r.label, padL - 4, y);
  }

  // Axis frame
  ctx.strokeStyle = '#2e2e2e';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padL + 0.5, padT);
  ctx.lineTo(padL + 0.5, padT + ch);
  ctx.lineTo(padL + cw, padT + ch + 0.5);
  ctx.stroke();

  if (profSamples.length === 0) return;

  const stepX = cw / Math.max(1, PROF_MAX_SAMPLES - 1);
  const startIdx = Math.max(0, PROF_MAX_SAMPLES - profSamples.length);

  // 1) Frame time bars (color-coded by budget)
  if (els.profShowFrame?.checked !== false) {
    const barW = Math.max(1.2, stepX - 0.3);
    for (let i = 0; i < profSamples.length; i++) {
      const f = profSamples[i];
      const x = padL + (startIdx + i) * stepX;
      const y = yForMs(f.dt || 0);
      const bh = Math.max(1, padT + ch - y);
      ctx.fillStyle = f.dt > 50 ? 'rgba(240,105,105,0.68)'
        : f.dt > 33.4 ? 'rgba(240,184,79,0.58)'
        : 'rgba(83,198,108,0.44)';
      ctx.fillRect(x, y, barW, bh);
    }
  }

  // 2) JS Script time line (rAF callback duration)
  if (els.profShowScript?.checked !== false) {
    ctx.strokeStyle = '#4f9df5';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i < profSamples.length; i++) {
      const f = profSamples[i];
      const x = padL + (startIdx + i) * stepX;
      const y = yForMs(f.scriptMs || 0);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // 3) Draw Calls trend line (auto-scaled to chart height)
  if (els.profShowDraws?.checked !== false) {
    const maxDraws = profSamples.reduce((m, s) => Math.max(m, s.drawCalls || 0), 10);
    if (maxDraws > 0) {
      ctx.strokeStyle = '#f0b84f';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      for (let i = 0; i < profSamples.length; i++) {
        const f = profSamples[i];
        const x = padL + (startIdx + i) * stepX;
        const y = padT + ch - ((f.drawCalls || 0) / (maxDraws * 1.15)) * ch;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  // 4) JS Heap MB trend line (auto-scaled)
  if (els.profShowHeap?.checked) {
    const heapVals = profSamples.map((s) => s.heapMB).filter((v) => v != null);
    if (heapVals.length > 1) {
      const minH = Math.min(...heapVals) * 0.9;
      const maxH = Math.max(...heapVals, minH + 4) * 1.05;
      ctx.strokeStyle = '#c184f5';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < profSamples.length; i++) {
        const hv = profSamples[i].heapMB;
        if (hv == null) continue;
        const x = padL + (startIdx + i) * stepX;
        const y = padT + ch - ((hv - minH) / (maxH - minH)) * ch;
        if (!started) { ctx.moveTo(x, y); started = true; }
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  // Hover / Selected marker line
  const activeIdx = profHoverIdx >= 0 ? profHoverIdx : profSelectedIdx;
  if (activeIdx >= 0 && activeIdx < profSamples.length) {
    const mx = padL + (startIdx + activeIdx) * stepX;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(mx + 0.5, padT);
    ctx.lineTo(mx + 0.5, padT + ch);
    ctx.stroke();
  }

  // Bottom time label
  ctx.fillStyle = '#777';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'bottom';
  ctx.fillText(`-${profSamples.length}f`, padL, h - 2);
  ctx.textAlign = 'right';
  ctx.fillText(`0f  (scale: 0–${yMaxMs}ms)`, padL + cw, h - 2);
}

function updateProfilerTooltip(sampleIdx) {
  const tip = els.profTooltip;
  if (!tip) return;
  if (sampleIdx < 0 || sampleIdx >= profSamples.length) {
    tip.classList.remove('visible');
    return;
  }
  const f = profSamples[sampleIdx];
  const fps = f.dt > 0 ? Math.round(1000 / f.dt) : 0;
  tip.textContent =
    `Frame #${f.i}\n` +
    `Frame: ${f.dt.toFixed(2)} ms (${fps} FPS)\n` +
    `JS rAF: ${f.scriptMs.toFixed(2)} ms (${f.rafCalls} cb)\n` +
    `Draws: ${f.drawCalls}  Tris: ${f.tris}\n` +
    `Canvas2D: ${f.c2dOps} ops` +
    (f.heapMB != null ? `\nHeap: ${f.heapMB.toFixed(2)} MB` : '');
  tip.classList.add('visible');
}

function profSampleIndexFromMouse(e) {
  if (!els.profCanvas || profSamples.length === 0) return -1;
  const rect = els.profCanvas.getBoundingClientRect();
  const padL = 36;
  const padR = 8;
  const cw = Math.max(10, rect.width - padL - padR);
  const relX = e.clientX - rect.left - padL;
  if (relX < 0 || relX > cw) return -1;
  const stepX = cw / Math.max(1, PROF_MAX_SAMPLES - 1);
  const startIdx = Math.max(0, PROF_MAX_SAMPLES - profSamples.length);
  const rawIdx = Math.round(relX / stepX) - startIdx;
  if (rawIdx < 0 || rawIdx >= profSamples.length) return -1;
  return rawIdx;
}

els.btnProfRecord?.addEventListener('click', () => {
  profRecording = !profRecording;
  updateProfilerRecordingUi();
  if (isPlaying) {
    els.iframe.contentWindow?.postMessage({ type: 'editor:profilerConfig', enabled: profRecording }, '*');
  }
});
els.btnProfReset?.addEventListener('click', () => resetProfilerData({ tellFrame: true }));
els.btnProfSnapshot?.addEventListener('click', async () => {
  const payload = {
    project: currentProject?.name || null,
    timestamp: new Date().toISOString(),
    summary: profLastMeta,
    recentFrames: profSamples.slice(-60),
  };
  const text = JSON.stringify(payload, null, 2);
  try {
    await navigator.clipboard.writeText(text);
    addLog('editor', 'success', `Profiler snapshot copied (${profSamples.length} frames in buffer).`);
  } catch {
    addLog('editor', 'warn', 'Could not write to clipboard — snapshot logged to console.');
    console.log(text);
  }
});
[els.profShowFrame, els.profShowScript, els.profShowDraws, els.profShowHeap].forEach((cb) => {
  cb?.addEventListener('change', () => drawProfilerChart());
});
els.profCanvas?.addEventListener('mousemove', (e) => {
  profHoverIdx = profSampleIndexFromMouse(e);
  updateProfilerTooltip(profHoverIdx >= 0 ? profHoverIdx : profSelectedIdx);
  drawProfilerChart();
});
els.profCanvas?.addEventListener('mouseleave', () => {
  profHoverIdx = -1;
  updateProfilerTooltip(profSelectedIdx);
  drawProfilerChart();
});
els.profCanvas?.addEventListener('click', (e) => {
  const idx = profSampleIndexFromMouse(e);
  if (idx < 0) return;
  profSelectedIdx = idx;
  if (profRecording) {
    profRecording = false;
    updateProfilerRecordingUi();
    if (isPlaying) els.iframe.contentWindow?.postMessage({ type: 'editor:profilerConfig', enabled: false }, '*');
  }
  updateProfilerTooltip(profSelectedIdx);
  drawProfilerChart();
});
els.profCanvas?.addEventListener('dblclick', () => {
  profSelectedIdx = -1;
  profRecording = true;
  updateProfilerRecordingUi();
  if (isPlaying) els.iframe.contentWindow?.postMessage({ type: 'editor:profilerConfig', enabled: true }, '*');
  updateProfilerTooltip(-1);
  drawProfilerChart();
});
window.addEventListener('resize', () => {
  if (document.getElementById('bottom-profiler')?.classList.contains('active')) {
    drawProfilerChart();
  }
});
if (typeof ResizeObserver === 'function' && els.profChartWrap) {
  new ResizeObserver(() => {
    if (document.getElementById('bottom-profiler')?.classList.contains('active')) {
      drawProfilerChart();
    }
  }).observe(els.profChartWrap);
}

// ============================================================
// Storage Panel (LocalStorage / SessionStorage Save Data)
// ============================================================
let discoveredStorageKeys = []; // [{ key, source, refs: [{ file, line }] }]
let storageSearchQuery = '';
let storageShowEditorKeys = false;

function getWebStorageObj(source) {
  return source === 'sessionStorage' ? window.sessionStorage : window.localStorage;
}

function isEditorInternalKey(key) {
  return /^pf_/i.test(key);
}

function isValidJsonString(str) {
  if (typeof str !== 'string') return false;
  const t = str.trim();
  if (!t || (!t.startsWith('{') && !t.startsWith('[') && t !== 'true' && t !== 'false' && t !== 'null')) return false;
  try {
    JSON.parse(t);
    return true;
  } catch {
    return false;
  }
}

function collectCombinedStorageEntries() {
  const map = new Map();

  // Only show keys discovered in TypeScript files (plus any live value currently stored for them)
  for (const d of discoveredStorageKeys) {
    if (!storageShowEditorKeys && isEditorInternalKey(d.key)) continue;
    const store = getWebStorageObj(d.source);
    let val = null;
    try { val = store.getItem(d.key); } catch {}
    map.set(`${d.source}:${d.key}`, {
      key: d.key,
      source: d.source === 'sessionStorage' ? 'sessionStorage' : 'localStorage',
      value: val,
      exists: val !== null,
      fromCode: true,
      refs: d.refs || [],
    });
  }

  // Only include extra live localStorage/sessionStorage keys when "Show editor keys" is enabled
  if (storageShowEditorKeys) {
    try {
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i);
        if (!k) continue;
        const id = `localStorage:${k}`;
        if (!map.has(id)) {
          map.set(id, {
            key: k,
            source: 'localStorage',
            value: window.localStorage.getItem(k),
            exists: true,
            fromCode: false,
            refs: [],
          });
        }
      }
    } catch {}
  }

  const list = Array.from(map.values());
  list.sort((a, b) => {
    if (a.fromCode !== b.fromCode) return a.fromCode ? -1 : 1;
    if (a.exists !== b.exists) return a.exists ? -1 : 1;
    return a.key.localeCompare(b.key);
  });
  return list;
}

function renderStoragePanel() {
  if (!els.storageList || !els.storageCountBadge) return;
  const all = collectCombinedStorageEntries();
  const q = storageSearchQuery.trim().toLowerCase();
  const filtered = all.filter((e) => {
    if (!q) return true;
    return e.key.toLowerCase().includes(q) || String(e.value ?? '').toLowerCase().includes(q);
  });

  els.storageCountBadge.textContent = q ? `${filtered.length}/${all.length}` : String(all.length);
  els.storageList.innerHTML = '';

  if (filtered.length === 0) {
    els.storageList.innerHTML = `<div class="fm-empty" style="padding:14px 8px; font-size:11px;">${q ? 'No matching storage keys.' : 'No save-data keys found yet. Click <strong>+ Add Key</strong> or play the game to populate <code>localStorage</code>.'}</div>`;
    return;
  }

  for (const entry of filtered) {
    const card = document.createElement('div');
    card.className = 'storage-card';

    const head = document.createElement('div');
    head.className = 'storage-card-head';

    const titleLbl = document.createElement('span');
    titleLbl.className = 'storage-key-name';
    titleLbl.textContent = 'Save Field';

    const badges = document.createElement('div');
    badges.className = 'storage-badges';
    if (entry.source === 'sessionStorage') {
      badges.innerHTML += '<span class="badge warn" style="font-size:9px;">SES</span>';
    }
    if (entry.exists && isValidJsonString(entry.value)) {
      badges.innerHTML += '<span class="badge info" style="font-size:9px;">JSON</span>';
    }
    badges.innerHTML += entry.exists
      ? '<span class="badge ok" style="font-size:9px;">SAVED</span>'
      : '<span class="badge info" style="font-size:9px; opacity:0.65;">EMPTY</span>';

    head.append(titleLbl, badges);
    card.appendChild(head);

    if (entry.refs.length > 0) {
      const refEl = document.createElement('div');
      refEl.className = 'storage-ref-line';
      const first = entry.refs[0];
      refEl.textContent = `TS: ${first.file}:${first.line}${entry.refs.length > 1 ? ` (+${entry.refs.length - 1})` : ''}`;
      refEl.title = entry.refs.map((r) => `${r.file}:${r.line}`).join('\n');
      refEl.addEventListener('click', () => openCodeFile(first.file, first.line));
      card.appendChild(refEl);
    }

    const nameRow = document.createElement('div');
    nameRow.className = 'u-prop-row';
    const nameLbl = document.createElement('span');
    nameLbl.className = 'u-prop-key';
    nameLbl.textContent = 'Name';
    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.style.fontFamily = 'var(--font-mono)';
    nameInput.style.fontSize = '10.5px';
    nameInput.value = entry.key;
    nameRow.append(nameLbl, nameInput);
    card.appendChild(nameRow);

    const valRow = document.createElement('div');
    valRow.className = 'u-prop-row';
    valRow.style.alignItems = 'start';
    const valLbl = document.createElement('span');
    valLbl.className = 'u-prop-key';
    valLbl.style.paddingTop = '4px';
    valLbl.textContent = 'Value';
    const valInput = document.createElement('textarea');
    valInput.className = 'storage-val-input';
    valInput.rows = entry.value && entry.value.length > 48 ? 3 : 1;
    valInput.placeholder = '(not set)';
    valInput.value = entry.value ?? '';
    valRow.append(valLbl, valInput);
    card.appendChild(valRow);

    const actions = document.createElement('div');
    actions.className = 'storage-card-actions';

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'primary';
    saveBtn.textContent = 'Save';
    saveBtn.addEventListener('click', () => {
      const nextKey = nameInput.value.trim();
      if (!nextKey) {
        addLog('editor', 'warn', 'Storage key Name cannot be empty.');
        return;
      }
      try {
        const store = getWebStorageObj(entry.source);
        if (nextKey !== entry.key && store.getItem(entry.key) !== null) {
          store.removeItem(entry.key);
        }
        store.setItem(nextKey, valInput.value);
        // Keep renamed key visible in the list
        if (nextKey !== entry.key) {
          const disc = discoveredStorageKeys.find((d) => d.key === entry.key && d.source === entry.source);
          if (disc) disc.key = nextKey;
          else discoveredStorageKeys.push({ key: nextKey, source: entry.source, refs: entry.refs || [] });
        }
        addLog('editor', 'success', `Saved ${entry.source}["${nextKey}"] = ${valInput.value.slice(0, 80)}`);
        renderStoragePanel();
      } catch (err) {
        addLog('editor', 'error', `Storage save failed: ${err.message}`);
      }
    });

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'danger';
    clearBtn.textContent = 'Clear';
    clearBtn.disabled = !entry.exists;
    clearBtn.addEventListener('click', () => {
      try {
        getWebStorageObj(entry.source).removeItem(entry.key);
        addLog('editor', 'warn', `Cleared ${entry.source}["${entry.key}"]`);
        renderStoragePanel();
      } catch (err) {
        addLog('editor', 'error', `Storage clear failed: ${err.message}`);
      }
    });

    actions.append(saveBtn, clearBtn);
    card.appendChild(actions);
    els.storageList.appendChild(card);
  }
}

async function loadProjectStorage() {
  if (!currentProject) {
    discoveredStorageKeys = [];
    renderStoragePanel();
    return;
  }
  try {
    const res = await fetch('/api/storage/discover');
    if (res.ok) {
      const data = await res.json();
      discoveredStorageKeys = data.keys || [];
      addLog('editor', 'info', `Storage scan complete: ${discoveredStorageKeys.length} key(s) found in code.`);
    }
  } catch (err) {
    addLog('editor', 'warn', `Storage scan failed: ${err.message}`);
  }
  renderStoragePanel();
}

els.storageSearch?.addEventListener('input', () => {
  storageSearchQuery = els.storageSearch.value;
  renderStoragePanel();
});
els.storageShowEditor?.addEventListener('change', () => {
  storageShowEditorKeys = Boolean(els.storageShowEditor.checked);
  renderStoragePanel();
});
els.btnStorageReload?.addEventListener('click', async () => {
  await loadProjectStorage();
  addLog('editor', 'info', 'Reloaded project storage keys and live values.');
});
els.btnStorageAdd?.addEventListener('click', async () => {
  const ok = await showModal({
    title: 'Add LocalStorage Key',
    bodyHtml: `
      <div class="field">
        <label for="modal-st-key">Key name</label>
        <input type="text" id="modal-st-key" placeholder="e.g. my_game_best_score" />
      </div>
      <div class="field">
        <label for="modal-st-val">Value</label>
        <textarea id="modal-st-val" rows="3" placeholder="e.g. 100 or {&quot;level&quot;:2}"></textarea>
      </div>`,
    okText: 'Save Key',
    focusSelector: '#modal-st-key',
  });
  if (!ok) return;
  const k = (els.modalBody.querySelector('#modal-st-key')?.value || '').trim();
  const v = els.modalBody.querySelector('#modal-st-val')?.value ?? '';
  if (!k) return;
  try {
    window.localStorage.setItem(k, v);
    if (!discoveredStorageKeys.some((d) => d.key === k && d.source === 'localStorage')) {
      discoveredStorageKeys.push({ key: k, source: 'localStorage', refs: [] });
    }
    addLog('editor', 'success', `Added localStorage["${k}"]`);
    renderStoragePanel();
  } catch (err) {
    addLog('editor', 'error', `Could not add key: ${err.message}`);
  }
});
els.btnStorageClearAll?.addEventListener('click', async () => {
  const entries = collectCombinedStorageEntries().filter((e) => e.exists);
  if (entries.length === 0) {
    addLog('editor', 'info', 'No saved storage values to clear.');
    return;
  }
  const ok = await showModal({
    title: 'Clear All Save Data',
    bodyHtml: `<div class="mono-small">Remove <strong>${entries.length}</strong> saved key(s) from storage?${storageShowEditorKeys ? '' : '<br/>(Editor preferences <code>pf_*</code> will be kept.)'}</div>`,
    okText: 'Clear All',
    danger: true,
  });
  if (!ok) return;
  for (const e of entries) {
    try { getWebStorageObj(e.source).removeItem(e.key); } catch {}
  }
  addLog('editor', 'warn', `Cleared ${entries.length} storage key(s).`);
  renderStoragePanel();
});

// Boot
(async function init() {
  // Make all sections in Inspector, Logic, Android, and Info panels collapsible (Unity-style foldouts, persisted)
  const COLLAPSE_KEY = 'pf_sidebar_collapsed';
  let savedCollapsed = {};
  try { savedCollapsed = JSON.parse(localStorage.getItem(COLLAPSE_KEY) || '{}') || {}; } catch {}

  const decorateCollapsibleSections = (root) => {
    if (!root) return;
    root.querySelectorAll('.u-section').forEach((sec) => {
      if (sec.dataset.collapsibleBound === '1') return;
      const head = sec.querySelector(':scope > .u-section-head');
      const titleSpan = head?.querySelector('span');
      if (!head || !titleSpan) return;
      sec.dataset.collapsibleBound = '1';
      sec.classList.add('is-collapsible');

      const panelId = sec.closest('.tab-pane')?.id || 'panel';
      // Normalize dynamic counts like "Script Properties (12)" so state persists cleanly
      const rawTitle = titleSpan.textContent.replace(/\(\d+\)/g, '').trim();
      const key = `${panelId}:${sec.id || rawTitle}`;

      if (!titleSpan.querySelector('.u-collapse-arrow')) {
        const arrow = document.createElement('span');
        arrow.className = 'u-collapse-arrow';
        arrow.textContent = '▾';
        titleSpan.prepend(arrow);
      }
      if (savedCollapsed[key]) sec.classList.add('is-collapsed');

      head.addEventListener('click', (e) => {
        if (e.target.closest('button, input, select, textarea, a')) return;
        const collapsed = sec.classList.toggle('is-collapsed');
        savedCollapsed[key] = collapsed;
        try { localStorage.setItem(COLLAPSE_KEY, JSON.stringify(savedCollapsed)); } catch {}
      });
    });
  };

  // Restore saved editor layout preset
  try {
    const savedLayout = localStorage.getItem(LAYOUT_STORAGE_KEY);
    if (savedLayout && LAYOUT_PRESETS[savedLayout]) {
      applyEditorLayout(savedLayout, { persist: false, log: false });
    }
  } catch {}

  ['tab-inspector', 'tab-logic', 'tab-storage', 'tab-android', 'tab-project'].forEach((id) => {
    const pane = document.getElementById(id);
    if (!pane) return;
    decorateCollapsibleSections(pane);
    if (id === 'tab-inspector') {
      const mo = new MutationObserver(() => decorateCollapsibleSections(pane));
      mo.observe(pane, { childList: true, subtree: true });
    }
  });

  try {
    const res = await fetch('/api/info');
    const info = await res.json();
    tsLiveEnabled = Boolean(info.tsLiveMode);
    els.btnTsLive.classList.toggle('active', tsLiveEnabled);
    els.btnTsLive.textContent = tsLiveEnabled ? '⚡ TS Live: ON' : '⚡ TS Live';
    if (info.defaultProjectPath) {
      els.projectPath.value = info.defaultProjectPath;
      await loadProject(info.defaultProjectPath);
    } else {
      els.projectPath.value = '';
      els.editorShell?.classList.add('no-project');
    }
    setBuildingUi(Boolean(info.isBuilding));
  } catch (err) {
    addLog('editor', 'error', `Failed to connect to local server: ${err.message}`);
  }
})();

els.btnWelcomeBrowse?.addEventListener('click', () => els.btnBrowse?.click());
