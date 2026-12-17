const { contextBridge, ipcRenderer } = require('electron');

// Вікну відкрито лише ці виклики. Нічого зайвого
contextBridge.exposeInMainWorld('api', {
  ping: () => ipcRenderer.invoke('ping'),
  sneakersList: () => ipcRenderer.invoke('sneakers:list'),
  sneakersCreate: (data) => ipcRenderer.invoke('sneakers:create', data),
  sneakersUpdate: (id, data) => ipcRenderer.invoke('sneakers:update', id, data),
  sneakersDelete: (id) => ipcRenderer.invoke('sneakers:delete', id),
  historyList: () => ipcRenderer.invoke('history:list'),
  historyCreate: (action) => ipcRenderer.invoke('history:create', action),
  ordersCreate: (items) => ipcRenderer.invoke('orders:create', items)
});