require('dotenv').config();
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const db = require('./db');

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 750,
    minWidth: 1024,
    minHeight: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile('index.html');
}

// Обгортка для каналів: завжди повертає { ok: true, data }
// або { ok: false, error: 'текст' }
function handle(channel, fn) {
  ipcMain.handle(channel, async (event, ...args) => {
    try {
      return { ok: true, data: await fn(...args) };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  });
}

handle('ping', async () => 'pong');
handle('sneakers:list', () => db.listSneakers());
handle('sneakers:create', (data) => db.createSneaker(data));
handle('sneakers:update', (id, data) => db.updateSneaker(id, data));
handle('sneakers:delete', (id) => db.removeSneaker(id));
handle('history:list', () => db.listHistory());
handle('history:create', (action) => db.addHistory(action));

// Перевірка товарів замовлення: хоча б один товар, кількості й ціни — додатні числа
function checkOrderItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Замовлення має містити хоча б один товар');
  }
  for (const it of items) {
    if (typeof it !== 'object' || it === null) {
      throw new Error('Некоректний товар у замовленні');
    }
    if (!Number.isInteger(it.qty) || it.qty <= 0) {
      throw new Error('Кількість має бути цілим числом більше 0');
    }
    if (typeof it.price !== 'number' || !Number.isFinite(it.price) || it.price <= 0) {
      throw new Error('Ціна має бути числом більше 0');
    }
  }
}

handle('orders:create', (items) => {
  checkOrderItems(items);
  return db.createOrder(items); // суму рахує db.js, а не вікно
});

app.whenReady().then(async () => {
  try {
    await db.connect();
  } catch (err) {
    console.error(err.message); // програма все одно відкриється
  }
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('before-quit', () => { db.close(); });

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});