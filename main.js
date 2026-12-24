const { app, BrowserWindow, ipcMain, shell } = require("electron");
const path = require("node:path");
const os = require("node:os");
const { spawn } = require("node:child_process");
const updater = require("./updater");

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 880,
    minWidth: 760,
    minHeight: 650,
    show: false,
    backgroundColor: "#17191f",
    title: "Swift Nimble Exact Input System",
    icon: path.join(__dirname, "build", "icon.png"),
    autoHideMenuBar: true,
    titleBarStyle: process.platform === "darwin" ? "hiddenInset" : "hidden",   // на Mac остаются родные кнопки слева
    titleBarOverlay: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  // Окно сразу разворачивается, чтобы кнопки управления были в самом углу экрана.
  win.once("ready-to-show", () => { win.maximize(); win.show(); });
  // внешние ссылки (например, Boosty) открываем в браузере, а не внутри приложения
  win.webContents.setWindowOpenHandler(({url}) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return {action: "deny"}; });
  win.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("file:")) { e.preventDefault(); if (/^https:\/\//.test(url)) shell.openExternal(url); } });
  win.loadFile(path.join(__dirname, "app", "index.html"));
  return win;
}

// ===== обновления =====
let mainWin = null, lastFound = null, installing = false;
const send = (channel, payload) => { if (mainWin && !mainWin.isDestroyed()) mainWin.webContents.send(channel, payload); };
async function runCheck(silent) {
  try {
    const r = await updater.checkForUpdate(app.getVersion());
    if (r.available) { lastFound = r; send("update:available", r); }
    return r;
  } catch (e) {
    if (!silent) throw e;
    return {available: false, error: String(e.message || e)};
  }
}
function setupUpdates() {
  ipcMain.handle("app:version", () => app.getVersion());
  ipcMain.handle("update:check", async () => {
    try { return await runCheck(false); } catch (e) { return {available: false, error: String(e.message || e)}; }
  });
  ipcMain.handle("update:install", async () => {
    if (installing) return {ok: false, error: "Уже скачиваем"};
    const name = updater.assetName(process.platform, process.arch);
    if (!name) return {ok: false, error: "Эта система не поддерживается"};
    const url = updater.BASE + name;
    if (process.platform === "darwin") { await shell.openExternal(url); return {ok: true, manual: true}; }
    installing = true;
    try {
      const dest = path.join(os.tmpdir(), "sneis-update-" + Date.now() + ".exe");
      await updater.downloadAsset(name, dest, (p) => send("update:progress", p));
      send("update:progress", 100);
      // тихая установка поверх старой версии и запуск новой
      spawn(dest, ["/S", "--updated", "--force-run"], {detached: true, stdio: "ignore"}).unref();
      setTimeout(() => app.quit(), 600);
      return {ok: true};
    } catch (e) {
      installing = false;
      return {ok: false, error: String(e.message || e)};
    }
  });
  if (app.isPackaged) {
    setTimeout(() => runCheck(true), 4000);
    setInterval(() => runCheck(true), 30 * 60 * 1000);
  }
}

app.whenReady().then(() => {
  const fromEvent = (event) => BrowserWindow.fromWebContents(event.sender);
  ipcMain.on("window:minimize", (event) => fromEvent(event)?.minimize());
  ipcMain.on("window:toggle-maximize", (event) => {
    const win = fromEvent(event);
    if (!win) return;
    win.isMaximized() ? win.unmaximize() : win.maximize();
  });
  ipcMain.on("window:close", (event) => fromEvent(event)?.close());
  ipcMain.on("window:toggle-fullscreen", (event) => {
    const win = fromEvent(event);
    if (win) win.setFullScreen(!win.isFullScreen());
  });
  ipcMain.on("window:always-on-top", (event, value) => fromEvent(event)?.setAlwaysOnTop(!!value));
  ipcMain.on("window:zoom", (event, factor) => {
    const f = Math.min(2, Math.max(0.6, Number(factor) || 1));
    event.sender.setZoomFactor(f);
  });

  setupUpdates();
  mainWin = createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) mainWin = createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
