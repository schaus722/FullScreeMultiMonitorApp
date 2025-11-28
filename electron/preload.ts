import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
    getMonitors: () => ipcRenderer.invoke('get-monitors'),
});
