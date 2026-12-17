/* KickLab: екрани та робота з базою через window.api */

const STYLES = {
  running: "Біг",
  basketball: "Баскетбол",
  casual: "Повсякденні"
};

const HISTORY_LIMIT = 10;

const $ = (id) => document.getElementById(id);
const form = $("form");
const fields = form.elements;

let products = [];      // список, завантажений з бази
let currentId = null;   // який запис відкритий (рядок id з MongoDB)
let editId = null;      // який запис редагуємо (null = створюємо новий)
let isLoading = false;  // іде завантаження списку
let busy = false;       // іде запит на зміну (захист від подвійних кліків)
let cart = [];          // кошик у пам'яті вікна: { id, name, price, qty }

/* ===== Допоміжні функції ===== */

// Створює HTML-елемент із класом і текстом
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Обгортка: будь-який виклик window.api завжди повертає { ok, data | error }
async function call(request) {
  try {
    return await request();
  } catch (err) {
    return { ok: false, error: (err && err.message) || "Невідома помилка" };
  }
}

function findProduct(id) {
  return products.find((p) => p.id === id);
}

function photo(p) {
  const img = el("img", "photo");
  img.alt = p.name;
  if (p.image) img.src = p.image;
  return img;
}

function price(p) {
  const node = el("div", "price", p.price + " грн");
  if (p.oldPrice) node.append(el("s", "", p.oldPrice + " грн"));
  return node;
}

// Показує один екран, решту ховає
function show(screen) {
  for (const s of ["list", "view", "form"]) $(s + "-screen").hidden = s !== screen;
  $("add-btn").hidden = screen === "form";
  window.scrollTo(0, 0);
}

function setBusy(on) {
  busy = on;
  const ids = ["add-btn", "back-btn", "edit-btn", "delete-btn", "cancel-btn"];
  for (const id of ids) $(id).disabled = on;
  form.querySelector("[type=submit]").disabled = on;
  renderCart(); // кнопки кошика блокуються на час запиту
}

function setLoading(on) {
  isLoading = on;
  $("loading").hidden = !on;
}

/* ===== Завантаження даних ===== */

// Завантажує список із бази. Повертає true, якщо вдалося.
async function loadProducts() {
  setLoading(true);
  $("list-error").textContent = "";
  const res = await call(() => window.api.sneakersList());
  setLoading(false);
  if (!res.ok) {
    $("list-error").textContent = res.error;
    renderList();
    return false;
  }
  products = res.data;
  cart = syncCartWithCatalog(cart, products); // видалені/змінені товари в кошику
  renderCart();
  renderList();
  return true;
}

function historyText(item) {
  if (typeof item === "string") return item;
  const text = item.action || item.text || "";
  const when = item.date || item.createdAt;
  return when ? new Date(when).toLocaleString("uk-UA") + " — " + text : text;
}

async function loadHistory() {
  const res = await call(() => window.api.historyList());
  const box = $("history");
  if (!res.ok) {
    box.replaceChildren(el("li", "error", res.error));
    return;
  }
  let items = res.data.slice();
  // якщо записи мають дату — найновіші зверху
  if (items.length && typeof items[0] === "object") {
    const time = (i) => new Date(i.date || i.createdAt || 0).getTime();
    items.sort((a, b) => time(b) - time(a));
  }
  items = items.slice(0, HISTORY_LIMIT);
  box.replaceChildren(...(items.length
    ? items.map((i) => el("li", "", historyText(i)))
    : [el("li", "muted", "Поки що немає дій")]));
}

// Записує дію в історію й оновлює список дій. Повертає { ok, error }
async function record(text) {
  const res = await call(() => window.api.historyCreate(text));
  await loadHistory();
  return res;
}

/* ===== Екран 1: список із пошуком ===== */

function renderList() {
  const found = searchSneakers(products, $("search").value); // з app.js
  $("grid").replaceChildren(...found.map((p) => {
    // обгортка потрібна, бо кнопка не може лежати всередині кнопки-картки
    const item = el("div", "card-item");
    const card = el("button", "card");
    const body = el("div", "card__body");
    body.append(el("span", "muted", p.brand), el("h3", "", p.name), price(p));
    card.append(photo(p), body);
    card.addEventListener("click", () => openView(p.id));

    const addBtn = el("button", "cart-btn", "У кошик");
    addBtn.type = "button";
    addBtn.addEventListener("click", () => {
      cart = addToCart(cart, p);
      renderCart();
    });
    item.append(card, addBtn);
    return item;
  }));
  if (!found.length && !isLoading) {
    const text = products.length ? "Нічого не знайдено" : "Каталог порожній";
    $("grid").append(el("p", "empty", text));
  }
}

/* ===== Екран 2: один запис ===== */

function openView(id) {
  const p = findProduct(id);
  if (!p) { show("list"); return; }
  currentId = id;
  $("view-error").textContent = "";
  const info = el("div", "info");
  const sizes = el("div", "sizes");
  sizes.append(...p.sizes.map((s) => el("span", "size", s)));
  info.append(el("span", "muted", p.brand + " · " + (STYLES[p.style] || p.style)), el("h1", "", p.name),
    price(p), el("div", "", "Кольори: " + (p.colors.join(", ") || "не вказано")),
    sizes, el("p", "", p.description));
  $("product").replaceChildren(photo(p), info);
  show("view");
}

/* ===== Екран 3: форма ===== */

// id = null означає новий запис
function openForm(id) {
  editId = id;
  form.reset();
  $("error").textContent = "";
  $("form-title").textContent = id === null ? "Нові кросівки" : "Редагування";
  const p = findProduct(id);
  if (p) {
    for (const k of ["name", "brand", "price", "style", "image", "description"]) fields.namedItem(k).value = p[k];
    fields.namedItem("sizes").value = p.sizes.join(", ");
    fields.namedItem("colors").value = p.colors.join(", ");
  }
  show("form");
  fields.namedItem("name").focus();
}

function closeForm() {
  if (editId === null) show("list"); else openView(editId);
}

const split = (text) => text.split(",").map((x) => x.trim()).filter(Boolean);

// Розміри, що є числами, зберігаємо числами (як було в даних-заглушці)
const toSize = (x) => (x !== "" && Number.isFinite(Number(x)) ? Number(x) : x);

// Лише поля, які дозволено змінювати з вікна
function readForm() {
  const v = (k) => fields.namedItem(k).value.trim();
  return {
    name: v("name"),
    brand: v("brand"),
    price: Number(v("price")),
    style: v("style"),
    image: v("image"),
    description: v("description"),
    sizes: split(v("sizes")).map(toSize),
    colors: split(v("colors"))
  };
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (busy) return;

  const data = readForm();
  const check = validateSneaker(data); // з app.js
  if (!check.ok) {
    $("error").textContent = check.error;
    return;
  }

  const id = editId;
  const isNew = id === null;
  $("error").textContent = "";
  setBusy(true);

  const res = isNew
    ? await call(() => window.api.sneakersCreate(data))
    : await call(() => window.api.sneakersUpdate(id, data));

  if (!res.ok) {
    $("error").textContent = res.error;
    setBusy(false);
    return;
  }

  // запис збережено: оновлюємо список і пишемо в історію
  $("search").value = isNew ? "" : $("search").value;
  const listOk = await loadProducts();
  const hist = await record((isNew ? "Додано: " : "Змінено: ") + data.name);

  if (isNew || !listOk) show("list"); else openView(id);
  if (!hist.ok) {
    const target = isNew || !listOk ? "list-error" : "view-error";
    $(target).textContent = "Збережено, але не записано в історію: " + hist.error;
  }
  setBusy(false);
});

// Enter зберігає (і в описі теж), Esc закриває форму
form.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.target.tagName !== "BUTTON") {
    e.preventDefault();
    form.requestSubmit();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("form-screen").hidden && !busy) closeForm();
});

// Ctrl+N (на Mac Cmd+N) відкриває форму додавання й ставить курсор у перше поле.
// Перевіряємо e.code, а не e.key, щоб працювало і в українській розкладці.
document.addEventListener("keydown", (e) => {
  if (e.code !== "KeyN" || !(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
  e.preventDefault();
  // форма вже відкрита (користувач, імовірно, друкує) або іде запит до бази: нічого не робимо
  if (!$("form-screen").hidden || busy) return;
  openForm(null); // openForm сама ставить фокус на поле «name»
});

/* ===== Видалення ===== */

$("delete-btn").addEventListener("click", async () => {
  if (busy || currentId === null) return;
  const id = currentId;
  const p = findProduct(id);
  if (!p) return;
  if (!confirm("Видалити запис?")) return;

  $("view-error").textContent = "";
  setBusy(true);
  const res = await call(() => window.api.sneakersDelete(id));
  if (!res.ok) {
    $("view-error").textContent = res.error;
    setBusy(false);
    return;
  }

  currentId = null;
  await loadProducts();
  const hist = await record("Видалено: " + p.name);
  show("list");
  if (!hist.ok) $("list-error").textContent = "Видалено, але не записано в історію: " + hist.error;
  setBusy(false);
});

/* ===== Кошик ===== */

// Рядок кошика: назва, сума за позицію, кнопки − / + та «Прибрати»
function cartRow(item) {
  const li = el("li", "cart__row");
  const mkBtn = (label, onClick) => {
    const b = el("button", "cart-btn", label);
    b.type = "button";
    b.disabled = busy;
    b.addEventListener("click", onClick);
    return b;
  };
  li.append(
    el("span", "cart__name", item.name),
    el("span", "muted", item.price + " грн × " + item.qty + " = " + cartTotal([item]) + " грн"),
    mkBtn("−", () => { cart = changeCartQty(cart, item.id, -1); renderCart(); }),
    el("span", "cart__qty", item.qty),
    mkBtn("+", () => { cart = changeCartQty(cart, item.id, 1); renderCart(); }),
    mkBtn("Прибрати", () => { cart = removeFromCart(cart, item.id); renderCart(); })
  );
  return li;
}

// Малює панель кошика. Кнопка «Оформити замовлення» неактивна, якщо кошик порожній
function renderCart() {
  $("cart-items").replaceChildren(...(cart.length
    ? cart.map(cartRow)
    : [el("li", "muted", "Кошик порожній")]));
  $("cart-total").textContent = "Разом: " + cartTotal(cart) + " грн";
  $("cart-order").disabled = busy || cart.length === 0;
}

// Оформлення: надсилаємо в базу лише id, назву, ціну й кількість; суму там рахують наново
async function checkout() {
  if (busy || cart.length === 0) return;
  $("cart-error").textContent = "";
  const items = cart.map(({ id, name, price, qty }) => ({ id, name, price, qty }));
  const total = cartTotal(cart);
  setBusy(true);
  const res = await call(() => window.api.ordersCreate(items));
  if (!res.ok) {
    $("cart-error").textContent = res.error; // кошик не чіпаємо
    setBusy(false);
    return;
  }
  cart = [];
  renderCart(); // одразу показуємо порожній кошик, не чекаючи запису в історію
  const hist = await record("Оформлено замовлення на " + total + " грн");
  if (!hist.ok) $("cart-error").textContent = "Замовлення збережено, але не записано в історію: " + hist.error;
  setBusy(false); // викликає renderCart()
}

// Панель кошика будуємо один раз і додаємо під список на екрані каталогу
function buildCartPanel() {
  const panel = el("section", "cart");
  const items = el("ul", "cart__items");
  items.id = "cart-items";
  const total = el("div", "cart__total");
  total.id = "cart-total";
  const error = el("p", "error");
  error.id = "cart-error";
  const order = el("button", "cart-btn cart-btn--primary", "Оформити замовлення");
  order.id = "cart-order";
  order.type = "button";
  order.addEventListener("click", checkout);
  panel.append(el("h2", "", "Кошик"), items, total, error, order);
  $("list-screen").append(panel);
}

/* ===== Запуск ===== */

for (const [value, label] of Object.entries(STYLES)) {
  const option = el("option", "", label);
  option.value = value;
  fields.namedItem("style").append(option);
}
$("search").addEventListener("input", renderList);
$("add-btn").addEventListener("click", () => openForm(null));
$("edit-btn").addEventListener("click", () => openForm(currentId));
$("back-btn").addEventListener("click", () => show("list"));
$("cancel-btn").addEventListener("click", closeForm);

buildCartPanel();
renderCart();

async function init() {
  await Promise.all([loadProducts(), loadHistory()]);
}
init();