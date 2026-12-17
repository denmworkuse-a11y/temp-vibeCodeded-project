/* KickLab: дані-заглушка (база буде в практичній №6) */

const STYLES = {
  running: "Біг",
  basketball: "Баскетбол",
  casual: "Повсякденні"
};

/*
  id          – унікальний номер (product.html?id=1)
  oldPrice    – стара ціна або null
  date        – дата появи (для сортування «Спочатку нові»)
  popularity  – для сортування «За популярністю»
*/
let PRODUCTS = [
  {
    id: 1, brand: "Vektor", name: "Vektor Pulse 2", style: "running",
    price: 4290, oldPrice: null, colors: ["Білий", "Помаранчевий"],
    sizes: [39, 40, 41, 42, 43, 44], image: "images/sneaker-1.jpg",
    isNew: true, isHit: true, date: "2026-11-28", popularity: 96,
    description: "Білі бігові кросівки з помаранчевими акцентами. Сітчастий верх пропускає повітря, а пружна підошва допомагає на тренуваннях.",
    reviews: [
      { author: "Андрій", rating: 5, text: "Дуже легкі, після 10 км ноги не втомлюються." },
      { author: "Марта", rating: 4, text: "Зручні, але трохи маломірять." }
    ]
  },
  {
    id: 2, brand: "Nimbra", name: "Nimbra Cloud Black", style: "running",
    price: 3890, oldPrice: 4500, colors: ["Чорний"],
    sizes: [36, 37, 38, 39, 40, 41], image: "images/sneaker-2.jpg",
    isNew: false, isHit: true, date: "2026-08-15", popularity: 91,
    description: "Повністю чорні бігові кросівки з товстою м'якою підошвою та сітчастим верхом. Для довгих дистанцій і прогулянок.",
    reviews: [{ author: "Софія", rating: 5, text: "Ніби ходиш по хмарах!" }]
  },
  {
    id: 3, brand: "Strido", name: "Strido Breeze", style: "running",
    price: 4790, oldPrice: null, colors: ["Блакитний", "Білий"],
    sizes: [40, 41, 42, 43, 44, 45], image: "images/sneaker-3.jpg",
    isNew: true, isHit: false, date: "2026-11-10", popularity: 68,
    description: "Легкі блакитні бігові кросівки з білою підошвою. Дихаюча сітка для тренувань у теплу пору.",
    reviews: [{ author: "Богдан", rating: 4, text: "Дихають чудово, у спеку дуже комфортно." }]
  },
  {
    id: 4, brand: "Vektor", name: "Vektor Trail Grip", style: "running",
    price: 2990, oldPrice: null, colors: ["Зелений"],
    sizes: [37, 38, 39, 40, 41, 42], image: "images/sneaker-4.jpg",
    isNew: false, isHit: false, date: "2026-05-20", popularity: 55,
    description: "Трейлові кросівки кольору хакі з глибоким протектором для лісових і ґрунтових стежок.",
    reviews: [{ author: "Ірина", rating: 4, text: "Добре тримають на мокрій стежці." }]
  },
  {
    id: 5, brand: "Hoopra", name: "Hoopra Skyline", style: "basketball",
    price: 5490, oldPrice: null, colors: ["Червоний", "Чорний"],
    sizes: [41, 42, 43, 44, 45, 46], image: "images/sneaker-5.jpg",
    isNew: true, isHit: true, date: "2026-12-01", popularity: 98,
    description: "Високі червоно-чорні баскетбольні кросівки з фіксацією щиколотки та чіпкою підошвою.",
    reviews: [
      { author: "Макс", rating: 5, text: "Щиколотка тримається чудово." },
      { author: "Денис", rating: 5, text: "Виглядають ще краще, ніж на фото." }
    ]
  },
  {
    id: 6, brand: "Hoopra", name: "Hoopra Dunk Zone", style: "basketball",
    price: 4990, oldPrice: 5800, colors: ["Білий", "Синій"],
    sizes: [40, 41, 42, 43, 44], image: "images/sneaker-6.jpg",
    isNew: false, isHit: true, date: "2026-07-03", popularity: 87,
    description: "Високі білі баскетбольні кросівки з синіми вставками для гри в залі та на майданчику.",
    reviews: [{ author: "Олег", rating: 4, text: "Міцна підошва, добре для асфальту." }]
  },
  {
    id: 7, brand: "Strido", name: "Strido Court Gold", style: "basketball",
    price: 4390, oldPrice: null, colors: ["Чорний", "Золотий"],
    sizes: [39, 40, 41, 42, 43, 44, 45], image: "images/sneaker-7.jpg",
    isNew: false, isHit: false, date: "2026-03-18", popularity: 61,
    description: "Чорні баскетбольні кросівки середньої висоти із золотистими деталями.",
    reviews: [{ author: "Роман", rating: 4, text: "Легкі та маневрені." }]
  },
  {
    id: 8, brand: "Nimbra", name: "Nimbra Royal Jump", style: "basketball",
    price: 5990, oldPrice: null, colors: ["Фіолетовий", "Жовтий"],
    sizes: [42, 43, 44, 45, 46], image: "images/sneaker-8.jpg",
    isNew: true, isHit: false, date: "2026-10-22", popularity: 74,
    description: "Яскраві фіолетово-жовті баскетбольні кросівки з високим берцем.",
    reviews: [{ author: "Тарас", rating: 5, text: "М'яке приземлення, коліна дякують." }]
  },
  {
    id: 9, brand: "Urbo", name: "Urbo Clean White", style: "casual",
    price: 3290, oldPrice: null, colors: ["Білий"],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43], image: "images/sneaker-9.jpg",
    isNew: false, isHit: true, date: "2026-04-11", popularity: 94,
    description: "Мінімалістичні білі кросівки з гладким верхом. Пасують майже до будь-якого одягу.",
    reviews: [
      { author: "Катя", rating: 5, text: "Ношу майже щодня, дуже стильні." },
      { author: "Юля", rating: 4, text: "Гарні, але світлий колір швидко брудниться." }
    ]
  },
  {
    id: 10, brand: "Urbo", name: "Urbo Suede Sand", style: "casual",
    price: 2790, oldPrice: 3400, colors: ["Бежевий"],
    sizes: [37, 38, 39, 40, 41, 42, 43, 44], image: "images/sneaker-10.jpg",
    isNew: false, isHit: false, date: "2026-02-06", popularity: 79,
    description: "Бежеві замшеві кеди зі світлою підошвою для спокійного повсякденного образу.",
    reviews: [{ author: "Назар", rating: 4, text: "Прості й зручні." }]
  },
  {
    id: 11, brand: "Nimbra", name: "Nimbra Mellow", style: "casual",
    price: 3590, oldPrice: null, colors: ["Сірий", "Зелений"],
    sizes: [36, 37, 38, 39, 40, 41], image: "images/sneaker-11.jpg",
    isNew: true, isHit: false, date: "2026-11-02", popularity: 66,
    description: "Ретро-кросівки в сіро-оливкових тонах із замшевими вставками та кремовою підошвою.",
    reviews: [{ author: "Аліна", rating: 5, text: "Неймовірно приємний колір." }]
  },
  {
    id: 12, brand: "Vektor", name: "Vektor Chunk Black", style: "casual",
    price: 3990, oldPrice: null, colors: ["Чорний"],
    sizes: [39, 40, 41, 42, 43, 44], image: "images/sneaker-12.jpg",
    isNew: true, isHit: true, date: "2026-12-07", popularity: 89,
    description: "Чорні кросівки на масивній рельєфній платформі в міському стилі.",
    reviews: [{ author: "Влад", rating: 5, text: "Усі питають, де купив." }]
  }
];


/* ===== Логіка трьох екранів ===== */
const $ = (id) => document.getElementById(id);
const form = $("form");
const fields = form.elements;
let currentId = null; // який запис відкритий
let editId = null;    // який запис редагуємо (null = створюємо новий)

// Створює HTML-елемент із класом і текстом
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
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

// Екран 1: список із пошуком
function renderList() {
  const found = searchSneakers(PRODUCTS, $("search").value); // функція з app.js
  $("grid").replaceChildren(...found.map((p) => {
    const card = el("button", "card");
    const body = el("div", "card__body");
    body.append(el("span", "muted", p.brand), el("h3", "", p.name), price(p));
    card.append(photo(p), body);
    card.addEventListener("click", () => openView(p.id));
    return card;
  }));
  if (!found.length) $("grid").append(el("p", "empty", "Нічого не знайдено"));
}

// Екран 2: один запис
function openView(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  currentId = id;
  const info = el("div", "info");
  const sizes = el("div", "sizes");
  sizes.append(...p.sizes.map((s) => el("span", "size", s)));
  info.append(el("span", "muted", p.brand + " · " + STYLES[p.style]), el("h1", "", p.name),
    price(p), el("div", "", "Кольори: " + (p.colors.join(", ") || "не вказано")),
    sizes, el("p", "", p.description));
  $("product").replaceChildren(photo(p), info);
  show("view");
}

// Екран 3: форма (id = null означає новий запис)
function openForm(id) {
  editId = id;
  form.reset();
  $("error").textContent = "";
  $("form-title").textContent = id === null ? "Нові кросівки" : "Редагування";
  const p = PRODUCTS.find((x) => x.id === id);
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

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = (k) => fields.namedItem(k).value.trim();
  const data = {
    name: v("name"), brand: v("brand"), price: Number(v("price")), style: v("style"),
    image: v("image"), description: v("description"),
    sizes: split(v("sizes")), colors: split(v("colors"))
  };
  const check = validateSneaker(data); // функція з app.js
  if (!check.ok) {
    $("error").textContent = check.error;
    return;
  }
  let id = editId;
  if (id === null) {
    // id можуть бути і числами, і рядками, тому беремо максимум лише з чисел
    const numericIds = PRODUCTS.map((p) => p.id).filter((x) => typeof x === "number");
    id = Math.max(0, ...numericIds) + 1;
    PRODUCTS = addSneaker(PRODUCTS, { id, oldPrice: null, ...data }); // функція з app.js
    $("search").value = "";
    renderList();
    show("list");
  } else {
    Object.assign(PRODUCTS.find((p) => p.id === id), data);
    renderList();
    openView(id);
  }
});

// Enter зберігає (і в описі теж), Esc закриває форму
form.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.target.tagName !== "BUTTON") {
    e.preventDefault();
    form.requestSubmit();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("form-screen").hidden) closeForm();
});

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
renderList();