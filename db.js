const { MongoClient, ObjectId } = require('mongodb');
// ---- Налаштування ----
const URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = 'kicklab'; // назва бази
const SNEAKERS = 'sneakers'; // колекція 1: кросівки
const HISTORY = 'history'; // колекція 2: історія дій
const ORDERS = 'orders'; // колекція 3: замовлення
const STYLES = ['running', 'basketball', 'casual'];
let client = null;
let db = null;
// Підключення до бази. Виконується один раз, далі повертає готове з'єднання
async function connect() {
 if (db) return db;
 try {
 client = new MongoClient(URI, { serverSelectionTimeoutMS: 5000 });
 await client.connect();
 db = client.db(DB_NAME);
 } catch (err) {
 client = null;
 db = null;
 throw new Error('Не вдалося підключитися до MongoDB. Перевірте, що службазапущена. (' + err.message + ')');
 }
 await seed();
 return db;
}
// Тестові дані (12 кросівок із renderer.js, без id: його створює MongoDB)
const SEED_SNEAKERS = [
 {
 brand: 'Vektor', name: 'Vektor Pulse 2', style: 'running',
 price: 4290, oldPrice: null, colors: ['Білий', 'Помаранчевий'],
 sizes: [39, 40, 41, 42, 43, 44], image: 'images/sneaker-1.jpg',
 isNew: true, isHit: true, date: '2026-11-28', popularity: 96,
 description: 'Білі бігові кросівки з помаранчевими акцентами. Сітчастий верх пропускає повітря, а пружна підошва допомагає на тренуваннях.',
 reviews: [
 { author: 'Андрій', rating: 5, text: 'Дуже легкі, після 10 км ноги не втомлюються.' },
 { author: 'Марта', rating: 4, text: 'Зручні, але трохи маломірять.' }
 ]
 },
 {
 brand: 'Nimbra', name: 'Nimbra Cloud Black', style: 'running',
 price: 3890, oldPrice: 4500, colors: ['Чорний'],
 sizes: [36, 37, 38, 39, 40, 41], image: 'images/sneaker-2.jpg',
 isNew: false, isHit: true, date: '2026-08-15', popularity: 91,
 description: "Повністю чорні бігові кросівки з товстою м'якою підошвою та сітчастим верхом. Для довгих дистанцій і прогулянок.",
 reviews: [{ author: 'Софія', rating: 5, text: 'Ніби ходиш по хмарах!' }]
 },
 {
 brand: 'Strido', name: 'Strido Breeze', style: 'running',
 price: 4790, oldPrice: null, colors: ['Блакитний', 'Білий'],
 sizes: [40, 41, 42, 43, 44, 45], image: 'images/sneaker-3.jpg',
 isNew: true, isHit: false, date: '2026-11-10', popularity: 68,
 description: 'Легкі блакитні бігові кросівки з білою підошвою. Дихаюча сітка для тренувань у теплу пору.',
 reviews: [{ author: 'Богдан', rating: 4, text: 'Дихають чудово, у спеку дуже комфортно.' }]
 },
 {
 brand: 'Vektor', name: 'Vektor Trail Grip', style: 'running',
 price: 2990, oldPrice: null, colors: ['Зелений'],
 sizes: [37, 38, 39, 40, 41, 42], image: 'images/sneaker-4.jpg',
 isNew: false, isHit: false, date: '2026-05-20', popularity: 55,
 description: 'Трейлові кросівки кольору хакі з глибоким протектором для лісових і ґрунтових стежок.',
 reviews: [{ author: 'Ірина', rating: 4, text: 'Добре тримають на мокрій стежці.' }]
 },
 {
 brand: 'Hoopra', name: 'Hoopra Skyline', style: 'basketball',
 price: 5490, oldPrice: null, colors: ['Червоний', 'Чорний'],
 sizes: [41, 42, 43, 44, 45, 46], image: 'images/sneaker-5.jpg',
 isNew: true, isHit: true, date: '2026-12-01', popularity: 98,
 description: 'Високі червоно-чорні баскетбольні кросівки з фіксацією щиколотки та чіпкою підошвою.',
 reviews: [
 { author: 'Макс', rating: 5, text: 'Щиколотка тримається чудово.' },
 { author: 'Денис', rating: 5, text: 'Виглядають ще краще, ніж на фото.' }
 ]
 },
 {
 brand: 'Hoopra', name: 'Hoopra Dunk Zone', style: 'basketball',
 price: 4990, oldPrice: 5800, colors: ['Білий', 'Синій'],
 sizes: [40, 41, 42, 43, 44], image: 'images/sneaker-6.jpg',
 isNew: false, isHit: true, date: '2026-07-03', popularity: 87,
 description: 'Високі білі баскетбольні кросівки з синіми вставками для гри в залі та на майданчику.',
 reviews: [{ author: 'Олег', rating: 4, text: 'Міцна підошва, добре для асфальту.' }]
 },
 {
 brand: 'Strido', name: 'Strido Court Gold', style: 'basketball',
 price: 4390, oldPrice: null, colors: ['Чорний', 'Золотий'],
 sizes: [39, 40, 41, 42, 43, 44, 45], image: 'images/sneaker-7.jpg',
 isNew: false, isHit: false, date: '2026-03-18', popularity: 61,
 description: 'Чорні баскетбольні кросівки середньої висоти із золотистими деталями.',
 reviews: [{ author: 'Роман', rating: 4, text: 'Легкі та маневрені.' }]
 },
 {
 brand: 'Nimbra', name: 'Nimbra Royal Jump', style: 'basketball',
 price: 5990, oldPrice: null, colors: ['Фіолетовий', 'Жовтий'],
 sizes: [42, 43, 44, 45, 46], image: 'images/sneaker-8.jpg',
 isNew: true, isHit: false, date: '2026-10-22', popularity: 74,
 description: 'Яскраві фіолетово-жовті баскетбольні кросівки з високим берцем.',
 reviews: [{ author: 'Тарас', rating: 5, text: "М'яке приземлення, коліна дякують." }]
 },
 {
 brand: 'Urbo', name: 'Urbo Clean White', style: 'casual',
 price: 3290, oldPrice: null, colors: ['Білий'],
 sizes: [36, 37, 38, 39, 40, 41, 42, 43], image: 'images/sneaker-9.jpg',
 isNew: false, isHit: true, date: '2026-04-11', popularity: 94,
 description: 'Мінімалістичні білі кросівки з гладким верхом. Пасують майже до будь-якого одягу.',
 reviews: [
 { author: 'Катя', rating: 5, text: 'Ношу майже щодня, дуже стильні.' },
 { author: 'Юля', rating: 4, text: 'Гарні, але світлий колір швидко брудниться.' }
 ]
 },
 {
 brand: 'Urbo', name: 'Urbo Suede Sand', style: 'casual',
 price: 2790, oldPrice: 3400, colors: ['Бежевий'],
 sizes: [37, 38, 39, 40, 41, 42, 43, 44], image: 'images/sneaker-10.jpg',
 isNew: false, isHit: false, date: '2026-02-06', popularity: 79,
 description: 'Бежеві замшеві кеди зі світлою підошвою для спокійного повсякденного образу.',
 reviews: [{ author: 'Назар', rating: 4, text: 'Прості й зручні.' }]
 },
 {
 brand: 'Nimbra', name: 'Nimbra Mellow', style: 'casual',
 price: 3590, oldPrice: null, colors: ['Сірий', 'Зелений'],
 sizes: [36, 37, 38, 39, 40, 41], image: 'images/sneaker-11.jpg',
 isNew: true, isHit: false, date: '2026-11-02', popularity: 66,
 description: 'Ретро-кросівки в сіро-оливкових тонах із замшевими вставками та кремовою підошвою.',
 reviews: [{ author: 'Аліна', rating: 5, text: 'Неймовірно приємний колір.' }]
 },
 {
 brand: 'Vektor', name: 'Vektor Chunk Black', style: 'casual',
 price: 3990, oldPrice: null, colors: ['Чорний'],
 sizes: [39, 40, 41, 42, 43, 44], image: 'images/sneaker-12.jpg',
 isNew: true, isHit: true, date: '2026-12-07', popularity: 89,
 description: 'Чорні кросівки на масивній рельєфній платформі в міському стилі.',
 reviews: [{ author: 'Влад', rating: 5, text: 'Усі питають, де купив.' }]
 }
];
// Тестові дані: додаються, лише якщо колекція порожня
async function seed() {
 const sneakers = db.collection(SNEAKERS);
 if ((await sneakers.countDocuments()) === 0) {
 // копії об'єктів, щоб insertMany не додав _id у сам масив
 await sneakers.insertMany(SEED_SNEAKERS.map((s) => ({ ...s })));
 }
}
// Сьогоднішня дата рядком YYYY-MM-DD (за місцевим часом)
function today() {
 const d = new Date();
 const mm = String(d.getMonth() + 1).padStart(2, '0');
 const dd = String(d.getDate()).padStart(2, '0');
 return d.getFullYear() + '-' + mm + '-' + dd;
}
// Перевірка даних із вікна (лише поля форми). Невалідні дані = помилка українською
function cleanSneaker(data) {
 if (typeof data !== 'object' || data === null) throw new Error('Некоректні дані');
 const { name, brand, style, price, image, description, sizes, colors } = data;
 if (typeof name !== 'string' || name.trim() === '' || name.length > 50) {
 throw new Error('Назва: непорожній текст до 50 символів');
 }
 if (typeof brand !== 'string' || brand.trim() === '' || brand.length > 30) {
 throw new Error('Бренд: непорожній текст до 30 символів');
 }
 if (!STYLES.includes(style)) {
 throw new Error('Стиль: running, basketball або casual');
 }
 if (typeof price !== 'number' || !(price > 0)) {
 throw new Error('Ціна: число більше нуля');
 }
 if (typeof image !== 'string' || image.length > 200) {
 throw new Error('Фото: шлях до файлу до 200 символів');
 }
 if (typeof description !== 'string' || description.length > 500) {
 throw new Error('Опис: текст до 500 символів');
 }
 if (!Array.isArray(sizes) || !sizes.every((s) => typeof s === 'number' && Number.isFinite(s) && s >= 30 && s <= 50)) {
 throw new Error('Розміри: числа від 30 до 50');
 }
 if (!Array.isArray(colors) || !colors.every((c) => typeof c === 'string' && c.length <= 20)) {
 throw new Error('Кольори: текст до 20 символів кожен');
 }
 // Беремо лише дозволені поля: інші, що надійшли з вікна, ігноруємо
 return {
 name: name.trim(),
 brand: brand.trim(),
 style,
 price,
 image: image.trim(),
 description,
 sizes: [...sizes],
 colors: [...colors]
 };
}
// id приходить рядком; перевіряємо формат і перетворюємо на ObjectId
function toObjectId(id) {
 if (typeof id !== 'string' || !/^[0-9a-fA-F]{24}$/.test(id)) {
 throw new Error('Некоректний id');
 }
 return new ObjectId(id);
}
// У вікно віддаємо id як рядок
function out(doc) {
 const { _id, ...rest } = doc;
 return { id: String(_id), ...rest };
}
// ---- Колекція 1: кросівки ----
async function listSneakers() {
 const d = await connect();
 const docs = await d.collection(SNEAKERS).find({}).sort({ name: 1 }).toArray();
 return docs.map(out);
}
async function createSneaker(data) {
 const d = await connect();
 const doc = {
 ...cleanSneaker(data),
 oldPrice: null,
 isNew: false,
 isHit: false,
 popularity: 0,
 date: today(),
 reviews: []
 };
 const res = await d.collection(SNEAKERS).insertOne(doc);
 return out({ _id: res.insertedId, ...doc });
}
async function updateSneaker(id, data) {
 const d = await connect();
 // $set лише з полів форми: oldPrice, isNew, isHit, popularity, date, reviews не чіпаємо
 const res = await d.collection(SNEAKERS).updateOne(
 { _id: toObjectId(id) },
 { $set: cleanSneaker(data) }
 );
 if (res.matchedCount === 0) throw new Error('Запис не знайдено');
 return { id };
}
async function removeSneaker(id) {
 const d = await connect();
 const res = await d.collection(SNEAKERS).deleteOne({ _id: toObjectId(id) });
 if (res.deletedCount === 0) throw new Error('Запис не знайдено');
 return { id };
}
// ---- Колекція 2: історія ----
async function addHistory(action) {
 const d = await connect();
 if (typeof action !== 'string' || action.trim() === '' || action.length > 100) {
 throw new Error('Дія: непорожній текст до 100 символів');
 }
 const doc = { action: action.trim(), created_at: new Date() };
 const res = await d.collection(HISTORY).insertOne(doc);
 return out({ _id: res.insertedId, ...doc });
}
async function listHistory() {
 const d = await connect();
 const docs = await d.collection(HISTORY).find({}).sort({ created_at: -1 }).limit(50).toArray();
 return docs.map(out);
}
// ---- Колекція 3: замовлення ----
// Збирає товари замовлення з окремих перевірених полів (об'єкт із вікна не беремо як є)
function cleanOrderItems(items) {
 if (!Array.isArray(items) || items.length === 0) {
 throw new Error('Замовлення має містити хоча б один товар');
 }
 if (items.length > 100) throw new Error('Забагато товарів у замовленні');
 return items.map((it) => {
 if (typeof it !== 'object' || it === null) throw new Error('Некоректний товар у замовленні');
 const { id, name, price, qty } = it;
 if (typeof name !== 'string' || name.trim() === '' || name.length > 50) {
 throw new Error('Назва товару: непорожній текст до 50 символів');
 }
 if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0) {
 throw new Error('Ціна: число більше нуля');
 }
 if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
 throw new Error('Кількість: ціле число від 1 до 99');
 }
 return { productId: toObjectId(id), name: name.trim(), price, qty };
 });
}
// Створює замовлення: суму рахуємо тут, суму з вікна не приймаємо
async function createOrder(items) {
 const d = await connect();
 const clean = cleanOrderItems(items);
 const cents = clean.reduce((sum, it) => sum + Math.round(it.price * 100) * it.qty, 0);
 const doc = { items: clean, total: cents / 100, created_at: new Date() };
 const res = await d.collection(ORDERS).insertOne(doc);
 return { id: String(res.insertedId), total: doc.total };
}
async function close() {
 if (client) await client.close();
 client = null;
 db = null;
}
module.exports = {
 connect, close,
 listSneakers, createSneaker, updateSneaker, removeSneaker,
 addHistory, listHistory, createOrder
};