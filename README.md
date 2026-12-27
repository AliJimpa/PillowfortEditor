<p align="center">
  <img src="editor/icon.svg" alt="Pillowfort Editor Icon" width="128" height="128" />
</p>

# Pillowfort Editor

A lightweight, dark-themed local game editor for viewing, editing, testing, and packaging **Google Pillowfort** web game projects (HTML, CSS, TypeScript/JavaScript, 2D/3D assets, fonts, and audio) — plus optional **Android APK / AAB** builds via Capacitor.

Built with **zero external npm dependencies** using pure Node.js built-ins and vanilla web technologies, featuring a solid Unity-inspired dark interface.

---

## Creating & Loading a Pillowfort Project

You can build games directly with **Pillowfort**, export/download the project files, and open them in this editor to inspect assets, tweak UI/HTML, edit TypeScript/JavaScript logic, view 3D scenes, test runtime logs, or build for Android:

1. **Make a game with Pillowfort** and **download/export** the project archive.
2. **Extract** the downloaded project into its own folder on your computer (for example, `D:\Projects\MyGame`).
   - *Want to create a new project from scratch?* Create a new empty folder, open it in the editor, and use **`+ File`** in the **Project** panel to add files (such as `index.html`, `style.css`, and your scripts).
3. Open **Pillowfort Editor**.
4. In the top toolbar, click **`Browse…`** (or paste the folder path into the path box) and click **`Load`**.
5. Press **`▶ Play`** to run your game inside the editor, or switch between **Code**, **References**, **Scene**, **UI**, and **Game** tabs to start editing.

> Your original project files stay untouched during Android builds — all build files are isolated inside `.android-build/`.

---

## How to Use

### Option 1: Download the Release Version (No Dependencies)

If you just want to run the editor without installing Node.js or cloning the repository:

1. Go to the **[GitHub Releases](https://github.com/AliJimpa/PillowfortEditor/releases)** page.
2. Download the latest standalone release package for your platform.
3. Extract (if zipped) and launch the executable directly — no installation or extra dependencies required.

> **Note:** Check the Releases page for the latest packaged desktop build availability. If no release asset is posted yet for your OS, use Option 2 below.

### Option 2: Clone and Run with Node.js

**Requirements:**
- [Node.js](https://nodejs.org/) (modern Node.js recommended; built-in TypeScript stripping is required for the **`⚡ TS Live`** preview mode)
- *Optional:* Android SDK, Java (`JAVA_HOME`), and Capacitor tooling only if you want to build Android APKs/AABs

```bash
git clone https://github.com/AliJimpa/PillowfortEditor.git
cd PillowfortEditor
```

**Start on Windows (one-click):**
Double-click `PillofortEditor.bat`. It runs the local server and opens the editor in your browser automatically.

**Start from the terminal (Windows / macOS / Linux):**
```bash
node editor/server.mjs --open
```

**Useful startup options:**
```bash
# Open a specific project folder immediately
node editor/server.mjs "D:/Projects/MyGame" --open

# Use a custom port (default: 4173, auto-increments up to 4210 if busy)
PORT=4200 node editor/server.mjs --open

# Allow access from other devices on your local network
node editor/server.mjs --lan
```

## Feature Manual

 <img src="editor\Screenshot.png" alt="DoorCore Icon" />

### Top Toolbar
- **`Browse…` / `Load`**: Choose and load any Pillowfort project folder (or any web game folder).
- **`▶ Play` | `↻` | `■ Stop`**: Start, reload, or stop the live game preview in the **Game** tab.
- **`Folder`**: Open the active project folder in your system file explorer.
- **`Build Android`**: Jump straight to building your project for Android.

### Center Workspace Tabs

#### `Code`
- Built-in code editor with syntax highlighting (JS/TS, HTML, CSS, JSON), line numbers, and dirty-file indicator.
- **`Functions`**: Toggles the live function/class outline sidebar with visual separator lines in the code editor.
- **`Find`**: Opens Find & Replace (`Aa` match case, Prev/Next, Replace, Replace All).
- **`Props`**: Opens detected script properties (including numeric and `#hex` / `0x...` color values) in the **Inspector** for quick editing.
- **`Save (Ctrl+S)`**, **`Save & Reload Game`**, and **`Revert`**.

#### `References`
- Scans JS/TS/HTML/CSS/glTF/JSON files to visualize project dependencies.
- Switch between interactive **`Graph`** view (click to focus, double-click to open) and **`List`** view.
- Filter by **`All`**, **`Missing`**, **`External`**, or **`Unused`**, and click **`↻ Scan`** to refresh.

#### `Scene`
- Offline WebGL 3D scene viewer supporting `.glb`, `.gltf`, and `.obj` models plus discovered `.json` scene data.
- Select **`All 3D Models`**, an individual model, or a JSON scene file from the dropdown combobox.
- Switch shading (**`Shaded`**, **`Wireframe`**, **`Shaded Wireframe`**), toggle **`Grid`** and **`Axes`**, **`Frame`** (`F`), **`Reset Cam`**, and use **`↶` / `↷`** Undo/Redo.
- Camera controls: orbit with mouse drag, **Right-Click + `WASD`/`QE`** (+ `Shift` to move faster) to fly, middle-click to pan, scroll to zoom, or click the XYZ gizmo.
- Select any item in the Scene Hierarchy to edit its **Vector3** transform in the **Inspector** and save back to the asset/scene file.

#### `UI`
- Full visual **and** command-level HTML/CSS editor with **`Design` | `Split` | `HTML`** modes and a draggable split handle.
- **UI Hierarchy** displays **all** HTML elements and commands — grouped into **`<head>`** (`<title>`, `<meta>`, `<link>`, `<style>`, `<script>`) and **`<body>`** — with a **`<head>`** visibility toggle and live search filter.
- Insert common elements (`+ Div`, `+ Text`, `+ Btn`, `+ Img`) or pick any tag from the **`+ Tag`** dropdown (head tags insert into `<head>` automatically).
- **HTML Source pane**: Line-numbered, syntax-highlighted editor with **`Format`** auto-indent, **`Apply HTML`**, and live two-way sync with the visual preview and hierarchy.
- **Inspector editing**: Change tag names, edit `id`/`class`/`hidden`, inline CSS (with color pickers and computed color previews), image source picker (`<img>` and `background-image`), add/remove attributes, edit raw **`outerHTML`** / **`innerHTML`**, and reorder/restructure elements (`↑ Up`, `↓ Down`, `Wrap`, `Unwrap`, `Duplicate`, `Delete`).
- Includes aspect toggles (**`9:16`**, **`16:9`**, **`Fill`**), **Scale** slider (`25%`–`200%`), selection **`Highlight`**, Undo/Redo, and clean **`Save HTML`** (editor highlight/helper attributes are never written to disk).

#### `Game`
- Plays your game inside the editor with aspect ratio controls (**`9:16`**, **`16:9`**, **`Free Aspect`**).
- **`⚡ TS Live`**: Runs exported Pillowfort TypeScript source files directly in preview using Node's built-in TypeScript stripping (with lightweight stubs for missing `@pillowfort/*` module imports).
- **`Open Tab ↗`**: Opens the running preview in a standalone browser tab while still forwarding logs to the editor Console.

### Right Dock Tabs
- **`Inspector`**: Context-sensitive properties for whatever is selected — files, textures (checkerboard preview), fonts (live preview), audio player, 3D scene elements (Vector3 scrub fields), UI elements, and script properties. Sections collapse/expand for readability.
- **`Logic`**:
  - **Player Status (Runtime)**: Live FPS, uptime, and runtime state snapshot while playing.
  - **Function Runner**: Pick any code file, choose a function from that file, pass optional arguments, and click **`▶ Run Function`**.
  - **Run JS Expression**: Quick runtime evaluation box.
- **`Android`**: Configure App Name, Package ID, target (**Debug APK**, **Release AAB**, or **Sync Capacitor Project Only**), optional `npm run build`, SDK/`JAVA_HOME` overrides, **Toolchain Status**, and **`Install & Launch (ADB)`**.
- **`Info`**: Project summary (file count, size, models, audio, scripts, entry HTML), built Android artifacts, and detected external CDN URLs.

### Bottom Dock Tabs
- **`Project`**: Flat file browser categorized by file type (including Code, Models, Textures, Audio, **Font**, HTML, Styles, Data), with search, **Grid / List** view, hidden files toggle, and **`+ File`** creation.
- **`Console`**: Unified live log viewer with filters for **`All`**, **`Editor`**, **`Game`**, **`Android Build`**, and **`Warnings / Errors`**. Game `console.log`/`warn`/`error` calls are automatically bridged into the Console during preview.

---

## Keyboard Shortcuts

| Context | Shortcut | Action |
| --- | --- | --- |
| Code Editor | `Ctrl+S` | Save file |
| Code Editor | `Ctrl+F` / `Ctrl+H` | Open Find & Replace |
| Code Editor | `Esc` | Close Find & Replace |
| Scene / UI | `Ctrl+Z` | Undo |
| Scene / UI | `Ctrl+Y` / `Ctrl+Shift+Z` | Redo |
| UI (selected element) | Arrow keys (`+ Shift`) | Nudge position by `1px` (`10px`) |
| UI HTML Source | `Ctrl+Enter` | Apply HTML immediately |
| UI HTML Source | `Ctrl+S` | Apply and save HTML |
| UI HTML Source | `Tab` | Insert 2 spaces |
| Scene View | `F` | Frame selected / all models |
| Scene View | `RMB` + `WASD` / `QE` (`+ Shift`) | Fly camera |

---

## Project Layout

```text
PillowfortEditor/
├── editor/
│   ├── server.mjs        # Zero-dependency local HTTP server, APIs, TS Live & Android build runner
│   ├── index.html        # Editor layout & panels
│   ├── editor.css        # Solid dark Unity-inspired theme
│   ├── app.js            # Frontend state, Code/UI/Scene/Logic/Refs/Console wiring
│   ├── scene-viewer.js   # Offline WebGL 3D scene viewer (.glb / .gltf / .obj)
│   └── icon.svg          # Editor icon
├── PillofortEditor.bat   # Windows quick-launch script
├── LICENSE               # MIT License
└── README.md
```

---

## License

MIT License — see [LICENSE](LICENSE).
