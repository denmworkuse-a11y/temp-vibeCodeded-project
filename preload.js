const { contextBridge, ipcRenderer } = require('electron');
// Вікну відкрито лише один дозволений виклик
contextBridge.exposeInMainWorld('api', {
 ping: () => ipcRenderer.invoke('ping')
});