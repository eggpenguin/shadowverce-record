const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  loadBattles: () => ipcRenderer.invoke('load-battles'),
  saveBattles: (battles) => ipcRenderer.invoke('save-battles', battles),
  loadMaster: () => ipcRenderer.invoke('load-master'),
  saveMaster: (master) => ipcRenderer.invoke('save-master', master),
  exportCsv: (battles) => ipcRenderer.invoke('export-csv', battles),
});
