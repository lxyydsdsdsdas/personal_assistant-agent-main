const { app, BrowserWindow, dialog, shell } = require("electron");
const fs = require("fs");
const path = require("path");

const {
  buildRuntime,
  findBackend,
  isServerReady,
  startBackend,
  stopBackend,
  waitForServer,
} = require("./server");
const { createPetController } = require("./pet");

let backendProcess = null;
let mainWindow = null;
let petController = null;
let runtime = null;

function copySeed(source, destination, overwrite = false) {
  if (!fs.existsSync(source) || (!overwrite && fs.existsSync(destination))) return;
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.cpSync(source, destination, { recursive: true, force: overwrite });
}

function preparePackagedRuntime() {
  if (!app.isPackaged) {
    process.env.PERSONAL_ASSISTANT_AGENT_INTEGRATED_DESKTOP_PET = "1";
    return buildRuntime(process.argv.slice(2), process.env, __dirname);
  }

  const seedRoot = path.join(process.resourcesPath, "app-resources");
  const workspace = path.join(app.getPath("userData"), "workspace");
  const bundledBackend = path.join(
    process.resourcesPath,
    "backend",
    "personal-assistant-agent-backend.exe",
  );
  fs.mkdirSync(workspace, { recursive: true });
  copySeed(path.join(seedRoot, "templates"), path.join(workspace, "templates"));
  copySeed(path.join(seedRoot, "skills"), path.join(workspace, "skills"));
  copySeed(path.join(seedRoot, "assets"), path.join(workspace, "assets"));
  copySeed(
    path.join(seedRoot, "model_config.example.json"),
    path.join(workspace, "model_config.example.json"),
  );
  copySeed(path.join(seedRoot, "webui", "dist"), path.join(workspace, "webui", "dist"), true);

  process.env.PERSONAL_ASSISTANT_AGENT_BACKEND = bundledBackend;
  process.env.PERSONAL_ASSISTANT_AGENT_INTEGRATED_DESKTOP_PET = "1";
  return buildRuntime(process.argv.slice(2), {
    ...process.env,
    PERSONAL_ASSISTANT_AGENT_ROOT: workspace,
    PERSONAL_ASSISTANT_AGENT_BACKEND: bundledBackend,
  }, __dirname);
}

function petDirectory() {
  return app.isPackaged
    ? path.join(process.resourcesPath, "app-resources", "desktop-pet")
    : path.join(__dirname, "..", "desktop-pet");
}

function showMainWindow() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 900,
    minHeight: 600,
    title: "Personal Assistant Agent",
    backgroundColor: "#f3ead7",
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      additionalArguments: [`--personal-assistant-webui-url=${runtime.webuiUrl}`],
    },
  });
  mainWindow.setMenuBarVisibility(false);

  mainWindow.once("ready-to-show", showMainWindow);
  mainWindow.webContents.once("did-finish-load", showMainWindow);
  setTimeout(showMainWindow, 3000);
  mainWindow.on("closed", () => {
    mainWindow = null;
    if (process.platform !== "darwin") app.quit();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("http://") || url.startsWith("https://")) {
      void shell.openExternal(url);
    }
    return { action: "deny" };
  });
  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (new URL(url).origin !== new URL(runtime.webuiUrl).origin) {
      event.preventDefault();
      if (url.startsWith("http://") || url.startsWith("https://")) {
        void shell.openExternal(url);
      }
    }
  });

  void mainWindow.loadURL(runtime.windowUrl);
  if (runtime.dev) {
    mainWindow.webContents.openDevTools({ mode: "detach" });
  }
}

async function ensureBackend() {
  if (await isServerReady(runtime.healthUrl)) {
    return;
  }

  const backend = findBackend(runtime.root);
  if (!backend) {
    throw new Error(
      "未找到可用且依赖完整的 Python 环境。请先运行 `python -m pip install -r requirements.txt`，"
        + "或设置 PERSONAL_ASSISTANT_AGENT_PYTHON 指向已安装项目依赖的 Python 3.10+ 可执行文件。",
    );
  }

  backendProcess = startBackend(runtime, backend);
  backendProcess.on("exit", (code) => {
    if (backendProcess && code !== 0) {
      console.error(`Personal Assistant Agent backend exited with code ${code}.`);
    }
  });
  try {
    await waitForServer(runtime.healthUrl, runtime.startupTimeoutMs, backendProcess);
  } catch (error) {
    stopBackend(backendProcess);
    backendProcess = null;
    throw error;
  }
}

async function start() {
  try {
    runtime = preparePackagedRuntime();
    await ensureBackend();
    createWindow();
    petController = createPetController({
      BrowserWindow,
      root: runtime.root,
      webuiUrl: runtime.webuiUrl,
      petDir: petDirectory(),
    });
    petController.start();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    dialog.showErrorBox("Personal Assistant Agent 启动失败", message);
    app.quit();
  }
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.whenReady().then(start);
  app.on("before-quit", () => {
    petController?.stop();
    petController = null;
    stopBackend(backendProcess);
    backendProcess = null;
  });
  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
      app.quit();
    }
  });
  app.on("activate", () => {
    if (mainWindow === null) {
      createWindow();
    }
  });
  app.on("second-instance", () => {
    showMainWindow();
  });
}
