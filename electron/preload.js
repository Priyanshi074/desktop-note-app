import { contextBridge, ipcRenderer } from "electron";
import { IPC } from "./ipcChannels.js";

contextBridge.exposeInMainWorld("electronAPI", {
  resizeWindow: (mode) => ipcRenderer.send(IPC.WINDOW_RESIZE, mode),
});
