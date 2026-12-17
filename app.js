/* KickLab: логіка сайту у вигляді простих функцій.
   Файл не працює зі сторінкою (немає document), не використовує require
   і не змінює вхідні дані: кожна функція повертає результат. */

// Дозволені стилі кросівок (з SPEC.md)
const ALLOWED_STYLES = ["running", "basketball", "casual"];

// Пошук: повертає записи, у яких name або brand містить слово query.
// Регістр не важливий. Порожній запит повертає всі записи.
function searchSneakers(list, query) {
  const q = String(query ?? "").trim().toLowerCase();
  return list.filter(
    (item) =>
      String(item.name ?? "").toLowerCase().includes(q) ||
      String(item.brand ?? "").toLowerCase().includes(q)
  );
}

// Додавання: повертає НОВИЙ масив, де новий запис стоїть першим
// (як раніше робив unshift у renderer.js). Старий масив не змінюється.
// Запис уже має мати поле id.
function addSneaker(list, sneaker) {
  return [sneaker, ...list];
}

// Видалення: повертає НОВИЙ масив без запису з вказаним id.
// Порівняння через ===, тому id може бути і числом, і рядком.
function deleteSneaker(list, id) {
  return list.filter((item) => item.id !== id);
}

// Підсумок: кількість кросівок у каталозі.
function countSneakers(list) {
  return list.length;
}

// Перевірка запису. Повертає { ok: true } або { ok: false, error: "текст" }.
// Правила: name не порожня і до 50 символів; brand не порожній;
// price — число більше нуля; style — running, basketball або casual.
function validateSneaker(sneaker) {
  if (sneaker === null || typeof sneaker !== "object") {
    return { ok: false, error: "Запис має бути об'єктом." };
  }

  const name = typeof sneaker.name === "string" ? sneaker.name.trim() : "";
  const brand = typeof sneaker.brand === "string" ? sneaker.brand.trim() : "";

  if (name === "") {
    return { ok: false, error: "Назва не може бути порожньою." };
  }
  if (name.length > 50) {
    return { ok: false, error: "Назва не може бути довшою за 50 символів." };
  }
  if (brand === "") {
    return { ok: false, error: "Бренд не може бути порожнім." };
  }
  if (typeof sneaker.price !== "number" || !Number.isFinite(sneaker.price) || sneaker.price <= 0) {
    return { ok: false, error: "Ціна має бути числом більше 0." };
  }
  if (!ALLOWED_STYLES.includes(sneaker.style)) {
    return { ok: false, error: "Стиль має бути: running, basketball або casual." };
  }
  return { ok: true };
}

// ===== Кошик =====

// Максимальна кількість одного товару в кошику (так само перевіряє db.js)
const MAX_CART_QTY = 99;

// Кошик: додає товар (кількість 1) або збільшує кількість, якщо він уже є.
// Повертає НОВИЙ масив. Елемент кошика: { id, name, price, qty }.
function addToCart(cart, product) {
  if (cart.some((item) => item.id === product.id)) {
    return changeCartQty(cart, product.id, 1);
  }
  return [...cart, { id: product.id, name: product.name, price: product.price, qty: 1 }];
}

// Змінює кількість на delta (+1 / −1). Якщо кількість стає 0 або менше,
// товар прибирається. Верхня межа — MAX_CART_QTY. Повертає НОВИЙ масив.
function changeCartQty(cart, id, delta) {
  return cart
    .map((item) => (item.id === id
      ? { ...item, qty: Math.min(MAX_CART_QTY, item.qty + delta) }
      : item))
    .filter((item) => item.qty > 0);
}

// Прибирає товар із кошика повністю. Повертає НОВИЙ масив.
function removeFromCart(cart, id) {
  return cart.filter((item) => item.id !== id);
}

// Загальна сума кошика, грн. Рахуємо в копійках, щоб уникнути похибок дробових чисел.
function cartTotal(cart) {
  const cents = cart.reduce((sum, item) => sum + Math.round(item.price * 100) * item.qty, 0);
  return cents / 100;
}

// Узгоджує кошик із каталогом після перезавантаження списку:
// видалені з бази товари прибирає, назви й ціни оновлює. Повертає НОВИЙ масив.
function syncCartWithCatalog(cart, catalog) {
  return cart
    .map((item) => {
      const product = catalog.find((p) => p.id === item.id);
      return product ? { ...item, name: product.name, price: product.price } : null;
    })
    .filter(Boolean);
}