require('dotenv').config();
const { app, BrowserWindow, ipcMain, screen } = require('electron');
const fs = require('fs');
const path = require('path');
const db = require('./db');

// ---- Розмір і положення вікна ----
const MIN_WIDTH = 1024;
const MIN_HEIGHT = 700;
const DEFAULT_STATE = { width: 1100, height: 750, isMaximized: false };

// Файл window-state.json лежить у папці userData
function stateFile() {
  return path.join(app.getPath('userData'), 'window-state.json');
}

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

// Читає збережений стан. Якщо файлу немає чи він пошкоджений, повертає стандартний.
// Положення x/y використовуємо, лише якщо вікно потрапляє на один зі справжніх екранів
// (монітор могли відключити).
function loadWindowState() {
  try {
    const s = JSON.parse(fs.readFileSync(stateFile(), 'utf8'));
    if (!isNum(s.width) || !isNum(s.height)) return { ...DEFAULT_STATE };
    const state = {
      width: Math.max(MIN_WIDTH, Math.round(s.width)),
      height: Math.max(MIN_HEIGHT, Math.round(s.height)),
      isMaximized: s.isMaximized === true
    };
    if (isNum(s.x) && isNum(s.y)) {
      const x = Math.round(s.x);
      const y = Math.round(s.y);
      const visible = screen.getAllDisplays().some(({ workArea: a }) =>
        x >= a.x - state.width + 100 && x <= a.x + a.width - 100 &&
        y >= a.y && y <= a.y + a.height - 100);
      if (visible) { state.x = x; state.y = y; }
    }
    return state;
  } catch (err) {
    return { ...DEFAULT_STATE };
  }
}

// Записує стан. getNormalBounds() дає розмір «не на весь екран», навіть коли вікно розгорнуте.
function saveWindowState(win) {
  if (win.isDestroyed()) return;
  try {
    const b = win.getNormalBounds();
    const state = { x: b.x, y: b.y, width: b.width, height: b.height, isMaximized: win.isMaximized() };
    fs.mkdirSync(app.getPath('userData'), { recursive: true }); // на випадок, якщо папки ще немає
    fs.writeFileSync(stateFile(), JSON.stringify(state), 'utf8');
  } catch (err) {
    console.error('Не вдалося зберегти стан вікна: ' + err.message); // не заважає роботі
  }
}

function createWindow() {
  const state = loadWindowState();
  const win = new BrowserWindow({
    width: state.width,
    height: state.height,
    ...(state.x !== undefined ? { x: state.x, y: state.y } : {}),
    minWidth: MIN_WIDTH,
    minHeight: MIN_HEIGHT,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  if (state.isMaximized) win.maximize();
  win.loadFile('index.html');

  // Під час перетягування й зміни розміру пишемо не частіше, ніж раз на пів секунди
  let timer = null;
  const scheduleSave = () => {
    clearTimeout(timer);
    timer = setTimeout(() => saveWindowState(win), 500);
  };
  win.on('resize', scheduleSave);
  win.on('move', scheduleSave);
  // Остаточний запис перед закриттям (вікно ще не знищене)
  win.on('close', () => {
    clearTimeout(timer);
    saveWindowState(win);
  });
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