/* KickLab: дані сайту (усі бренди та моделі вигадані) */

const STYLES = {
  running: "Біг",
  basketball: "Баскетбол",
  casual: "Повсякденні"
};

// Назва кольору -> код для кружечка у фільтрах
const COLORS = {
  "Чорний": "#1c1c1c",
  "Білий": "#ffffff",
  "Сірий": "#9a9a9a",
  "Помаранчевий": "#ff5a1f",
  "Синій": "#2f5bea",
  "Зелений": "#2f8f5b",
  "Червоний": "#d93636",
  "Бежевий": "#d8c3a5",
  "Блакитний": "#a9cbe6",
  "Золотий": "#c9a24b",
  "Фіолетовий": "#4f3791",
  "Жовтий": "#f5b52e"
};

/*
  id          – унікальний номер (product.html?id=1)
  oldPrice    – стара ціна або null
  date        – дата появи (для сортування «Спочатку нові»)
  popularity  – для сортування «За популярністю»
*/
const PRODUCTS = [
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

const COLLECTIONS = [
  { id: "city", title: "Міський ритм", text: "Зручні пари для навчання, прогулянок і зустрічей.", productIds: [9, 10, 11, 12] },
  { id: "court", title: "Король майданчика", text: "Для стрибків, ривків і гри до темряви.", productIds: [5, 6, 7, 8] },
  { id: "run", title: "Ранковий забіг", text: "Легкість та амортизація на кожному кілометрі.", productIds: [1, 2, 3, 4] },
  { id: "bright", title: "Яскравий акцент", text: "Моделі, які неможливо не помітити.", productIds: [1, 5, 6, 8] }
];

const WEEK_MODEL_ID = 5;
