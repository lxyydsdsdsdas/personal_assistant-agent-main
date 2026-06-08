const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const DEFAULT_BOUNDS = { width: 300, height: 340 };
const MIN_BOUNDS = { width: 300, height: 340 };

function readBounds(boundsPath) {
  try {
    const raw = JSON.parse(fs.readFileSync(boundsPath, "utf8"));
    const width = Math.max(Number(raw.width) || DEFAULT_BOUNDS.width, MIN_BOUNDS.width);
    const height = Math.max(Number(raw.height) || DEFAULT_BOUNDS.height, MIN_BOUNDS.height);
    const bounds = { width, height };
    if (Number.isFinite(raw.x) && Number.isFinite(raw.y)) {
      bounds.x = Math.round(raw.x);
      bounds.y = Math.round(raw.y);
    }
    return bounds;
  } catch {
    return { ...DEFAULT_BOUNDS };
  }
}

function saveBounds(win, boundsPath) {
  if (!win || win.isDestroyed()) return;
  try {
    fs.mkdirSync(path.dirname(boundsPath), { recursive: true });
    fs.writeFileSync(boundsPath, `${JSON.stringify(win.getBounds(), null, 2)}\n`, "utf8");
  } catch {
    // Window persistence is best-effort.
  }
}

function createPetController({ BrowserWindow, root, webuiUrl, petDir }) {
  const boundsPath = path.join(root, "memory", "desktop_pet", "window.json");
  const assetBaseUrl = pathToFileURL(
    path.join(root, "assets", "desktop-pet", "clawd-tank") + path.sep,
  ).href;
  let window = null;
  let syncTimer = null;

  function createWindow() {
    if (window && !window.isDestroyed()) return window;
    window = new BrowserWindow({
      ...readBounds(boundsPath),
      frame: false,
      transparent: true,
      resizable: false,
      movable: true,
      alwaysOnTop: true,
      skipTaskbar: true,
      hasShadow: false,
      backgroundColor: "#00000000",
      show: false,
      webPreferences: {
        preload: path.join(petDir, "preload.js"),
        contextIsolation: true,
        nodeIntegration: false,
        additionalArguments: [
          `--personal-assistant-root=${root}`,
          `--personal-assistant-webui-url=${webuiUrl}`,
          `--personal-assistant-asset-base-url=${assetBaseUrl}`,
        ],
      },
    });
    window.setAlwaysOnTop(true, "floating");
    if (process.platform === "darwin") {
      window.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
    }
    void window.loadFile(path.join(petDir, "renderer.html"));
    window.once("ready-to-show", () => window?.showInactive());

    let saveTimer = null;
    const scheduleSave = () => {
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        saveTimer = null;
        saveBounds(window, boundsPath);
      }, 180);
    };
    window.on("move", scheduleSave);
    window.on("close", () => saveBounds(window, boundsPath));
    window.on("closed", () => {
      window = null;
    });
    return window;
  }

  function closeWindow() {
    if (window && !window.isDestroyed()) window.close();
    window = null;
  }

  async function sync() {
    try {
      const response = await fetch(`${webuiUrl.replace(/\/$/, "")}/api/desktop-pet`);
      if (!response.ok) return;
      const payload = await response.json();
      if (payload?.integrated ? payload.running : payload?.enabled) createWindow();
      else closeWindow();
    } catch {
      // The backend may be restarting; the next poll will reconcile state.
    }
  }

  function start() {
    void sync();
    syncTimer = setInterval(() => void sync(), 750);
    syncTimer.unref?.();
  }

  function stop() {
    if (syncTimer) clearInterval(syncTimer);
    syncTimer = null;
    closeWindow();
  }

  return { closeWindow, createWindow, start, stop, sync };
}

module.exports = { createPetController, readBounds, saveBounds };
