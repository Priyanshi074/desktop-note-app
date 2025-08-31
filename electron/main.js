import pkg from "electron";
import path from "node:path";
import { IPC } from "./ipcChannels.js";
const isDev = !!process.env.VITE_DEV_SERVER_URL;
const { app, BrowserWindow, ipcMain } = pkg;

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 400,
    minHeight: 300,
    webPreferences: {
      preload: path.join(process.cwd(), "electron", "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (isDev) {
    win.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    win.loadFile(path.join(process.cwd(), "dist", "index.html"));
  }

  ipcMain.on(IPC.WINDOW_RESIZE, (_evt, mode) => {
    if (!win) return;
    if (mode === "compact") win.setSize(400, 300);
    else if (mode === "expand") win.setSize(1200, 800);
    win.center();
  });
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
