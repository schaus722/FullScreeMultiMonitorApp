"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("electronAPI", {
  getMonitors: () => electron.ipcRenderer.invoke("get-monitors")
});
