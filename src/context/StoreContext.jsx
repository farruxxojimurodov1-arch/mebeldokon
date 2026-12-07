import React, { createContext, useContext, useState, useEffect, useMemo } from "react";

const StoreContext = createContext();

// localStorage dan xavfsiz o'qish uchun yordamchi funksiya
const loadStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

// Boshlang'ich premium mebellar bazasi (localhostda birinchi marta ochilganda yuklanadi)
const INITIAL_PRODUCTS = [
  {
    id: "vr-101",
    name: "Milano Cloud Modular Sofa",
    category: "sofa",
    price: 1850,
    badge: "BESTSELLER",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=85",
    description:
      "Italiya bukle matosi va eman yog'och karkasidan yasalgan modulli divan. Keng mehmonxonalar uchun ideal qulaylik.",
  },
  {
    id: "vr-102",
    name: "Aurea Travertine Dining Table",
    category: "table",
    price: 1420,
    badge: "NEW",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=85",
    description:
      "Tabiiy travertin tosh ustki qoplama va qora yong'oq oyoqlari bilan ishlangan 8 kishilik ovqatlanish stoli.",
  },
  {
    id: "vr-103",
    name: "Sora Sculptural Lounge Chair",
    category: "chair",
    price: 680,
    badge: "VIP",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=85",
    description:
      "Minimalist skandinaviya uslubidagi ergonomik kreslo. Yumshoq baxmal qoplama va tabiiy yog'och detallar.",
  },
  {
    id: "vr-104",
    name: "Noir Velvet King Bed",
    category: "bed",
    price: 2150,
    badge: "BESTSELLER",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=85",
    description:
      "Ortopedik asosli va baland yumshoq suyanchli ikki kishilik premium karavot. Sokin uyqu uchun yaratilgan.",
  },
  {
    id: "vr-105",
    name: "Koto Walnut Sideboard",
    category: "cabinet",
    price: 1190,
    badge: "LIMITED",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=85",
    description:
      "Yapon minimalizmi ruhidagi qovurg'ali fasadga ega komod. Yumshoq yopiluvchi (soft-close) mexanizm.",
  },
  {
    id: "vr-106",
    name: "Oslo Leather Accent Armchair",
    category: "chair",
    price: 890,
    badge: "NEW",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=85",
    description:
      "Tabiiy konyak rangli charmdan tayyorlangan ofis va mehmonxona kreslosi. Vaqt o'tishi bilan yanada chiroyli tus oladi.",
  },
  {
    id: "vr-107",
    name: "Lumen Brass Arch Floor Lamp",
    category: "lighting",
    price: 430,
    badge: "NEW",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=85",
    description:
      "Marmar asosli va mat latun korpusli zamonaviy torsher. Xonaga iliq arxitekturaviy nur taratadi.",
  },
  {
    id: "vr-108",
    name: "Verona Marble Coffee Table",
    category: "table",
    price: 590,
    badge: "TOP",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=85",
    description:
      "Ikki qavatli marmar va qoraytirilgan oyna kombinatsiyasidagi jurnal stoli. Zamonaviy interyerlar markazi.",
  },
];

// 3 ta til (UZ / RU / EN) to'liq lug'ati
const TRANSLATIONS = {
  uz: {
    brandSub: "ARXITEKTURAVIY MEBEL",
    nav: {
      home: "Bosh sahifa",
      catalog: "Katalog",
      services: "Xizmatlar",
      about: "Biz haqimizda",
      contact: "Aloqa",
      admin: "Admin Panel",
      login: "Kirish",
      logout: "Chiqish",
      searchPlaceholder: "Mebel qidirish (divan, stol, kreslo)...",
    },
    hero: {
      eyebrow: "2026 KOLLEKSIYASI • TOSHKENT SHOWROOM",
      title1: "Interyeringiz uchun",
      title2: "mukammal mebel san'ati",
      desc: "Tabiiy yog'och, italyan matolari va zamonaviy muhandislik uyg'unligi. Har bir buyum uyingizga xarakter va xotirjamlik olib kiradi.",
      ctaCatalog: "Katalogni ko'rish",
      ctaServices: "3D Dizayn buyurtma",
      stat1: "Tayyor loyihalar",
      stat2: "Yillik kafolat",
      stat3: "Mijoz mamnuniyati",
    },
    common: {
      addToCart: "Savatchaga",
      added: "Qo'shildi",
      inCart: "Savatchada",
      all: "Barchasi",
      sofa: "Divanlar",
      chair: "Kreslolar",
      table: "Stollar",
      bed: "Karavotlar",
      cabinet: "Shkaf & Komod",
      lighting: "Yoritish",
      price: "Narx",
      viewAll: "Barchasini ko'rish",
      emptyFav: "Sevimlilar ro'yxati bo'sh",
      emptyCart: "Savatchangiz hozircha bo'sh",
      favorites: "Sevimlilar",
      cart: "Savatcha",
      total: "Jami summa",
      checkout: "Buyurtma berish (Telegram)",
      customerName: "Ismingiz",
      customerPhone: "Telefon raqamingiz (+998...)",
      customerAddress: "Yetkazib berish manzili",
      customerNote: "Qo'shimcha izoh (ixtiyoriy)",
      sendOrder: "Buyurtmani tasdiqlash",
      sending: "Yuborilmoqda...",
      clear: "Tozalash",
      searchEmpty: "Mos keluvchi mebel topilmadi",
      featuredTitle: "Tanlangan kolleksiya",
      featuredSub: "Eng ko'p tanlanayotgan arxitekturaviy modellar",
      quickView: "Batafsil",
      inStock: "Sotuvda bor",
      outStock: "Buyurtmaga",
    },
    login: {
      title: "VERRA OS — Admin Kirish",
      subtitle: "Boshqaruv paneliga kirish uchun ma'lumotlarni kiriting",
      username: "Login",
      password: "Parol",
      submit: "Tizimga kirish",
      error: "Login yoki parol noto'g'ri! (salom / 0000)",
      success: "Admin panelga xush kelibsiz!",
      hint: "Kirish ma'lumotlari: login — salom, parol — 0000",
    },
    admin: {
      title: "VERRA OS Command Center",
      subtitle: "Real vaqtda mahsulotlar, buyurtmalar va Telegram Bot boshqaruvi",
      tabOverview: "Analitika & Umumiy",
      tabProducts: "Mahsulotlar (CRUD)",
      tabOrders: "Buyurtmalar",
      tabTelegram: "Telegram Bot",
      addProduct: "Yangi mahsulot",
      editProduct: "Mahsulotni tahrirlash",
      saveChanges: "O'zgarishlarni saqlash",
      createProduct: "Mahsulotni qo'shish",
      cancel: "Bekor qilish",
      delete: "O'chirish",
      edit: "Tahrirlash",
      productName: "Mahsulot nomi",
      productPrice: "Narxi ($)",
      productCategory: "Kategoriya",
      productImage: "Rasm URL manzili",
      uploadImage: "Yoki kompyuterdan yuklash",
      productDesc: "Mahsulot izohi",
      livePreview: "JONLI KO'RINISH (LIVE PREVIEW)",
      totalProducts: "Jami mahsulotlar",
      inventoryValue: "Ombor qiymati",
      totalOrders: "Kelgan buyurtmalar",
      totalRevenue: "Umumiy savdo",
      tgTitle: "Telegram Bot Integratsiyasi",
      tgDesc: "Mijozlar savatchadan buyurtma berganda barcha ma'lumotlar avtomatik sizning Telegram botingizga keladi.",
      tgToken: "Bot Token (@BotFather dan olingan)",
      tgChatId: "Chat ID (Sizning ID yoki guruh ID)",
      tgSave: "Sozlamalarni saqlash",
      tgTest: "Test xabar yuborish",
      resetDemo: "Demo bazani tiklash",
      backToStore: "Do'konga qaytish",
    },
  },
  ru: {
    brandSub: "АРХИТЕКТУРНАЯ МЕБЕЛЬ",
    nav: {
      home: "Главная",
      catalog: "Каталог",
      services: "Услуги",
      about: "О нас",
      contact: "Контакты",
      admin: "Админ Панель",
      login: "Войти",
      logout: "Выйти",
      searchPlaceholder: "Поиск мебели (диван, стол, кресло)...",
    },
    hero: {
      eyebrow: "КОЛЛЕКЦИЯ 2026 • ШОУРУМ ТАШКЕНТ",
      title1: "Искусство мебели",
      title2: "для вашего интерьера",
      desc: "Гармония натурального дерева, итальянских тканей и современной инженерии. Каждый предмет дарит пространству характер и уют.",
      ctaCatalog: "Смотреть каталог",
      ctaServices: "Заказать 3D дизайн",
      stat1: "Готовых проектов",
      stat2: "Лет гарантии",
      stat3: "Довольных клиентов",
    },
    common: {
      addToCart: "В корзину",
      added: "Добавлено",
      inCart: "В корзине",
      all: "Все",
      sofa: "Диваны",
      chair: "Кресла",
      table: "Столы",
      bed: "Кровати",
      cabinet: "Комоды и шкафы",
      lighting: "Освещение",
      price: "Цена",
      viewAll: "Смотреть все",
      emptyFav: "Список избранного пуст",
      emptyCart: "Ваша корзина пока пуста",
      favorites: "Избранное",
      cart: "Корзина",
      total: "Итого",
      checkout: "Оформить заказ (Telegram)",
      customerName: "Ваше имя",
      customerPhone: "Номер телефона (+998...)",
      customerAddress: "Адрес доставки",
      customerNote: "Комментарий (необязательно)",
      sendOrder: "Подтвердить заказ",
      sending: "Отправка...",
      clear: "Очистить",
      searchEmpty: "Подходящая мебель не найдена",
      featuredTitle: "Избранная коллекция",
      featuredSub: "Самые популярные архитектурные модели",
      quickView: "Подробнее",
      inStock: "В наличии",
      outStock: "Под заказ",
    },
    login: {
      title: "VERRA OS — Вход в Админку",
      subtitle: "Введите данные для доступа к панели управления",
      username: "Логин",
      password: "Пароль",
      submit: "Войти в систему",
      error: "Неверный логин или пароль! (salom / 0000)",
      success: "Добро пожаловать в админ-панель!",
      hint: "Доступ: логин — salom, пароль — 0000",
    },
    admin: {
      title: "VERRA OS Command Center",
      subtitle: "Управление товарами, заказами и Telegram-ботом в реальном времени",
      tabOverview: "Аналитика и Обзор",
      tabProducts: "Товары (CRUD)",
      tabOrders: "Заказы",
      tabTelegram: "Telegram Бот",
      addProduct: "Новый товар",
      editProduct: "Редактировать товар",
      saveChanges: "Сохранить изменения",
      createProduct: "Добавить товар",
      cancel: "Отмена",
      delete: "Удалить",
      edit: "Изменить",
      productName: "Название товара",
      productPrice: "Цена ($)",
      productCategory: "Категория",
      productImage: "URL изображения",
      uploadImage: "Или загрузить с ПК",
      productDesc: "Описание товара",
      livePreview: "ЖИВОЙ ПРЕДПРОСМОТР (LIVE PREVIEW)",
      totalProducts: "Всего товаров",
      inventoryValue: "Стоимость склада",
      totalOrders: "Всего заказов",
      totalRevenue: "Общая выручка",
      tgTitle: "Интеграция Telegram Бота",
      tgDesc: "Все заказы из корзины автоматически приходят в ваш Telegram бот с полными деталями.",
      tgToken: "Bot Token (от @BotFather)",
      tgChatId: "Chat ID (Ваш ID или ID группы)",
      tgSave: "Сохранить настройки",
      tgTest: "Отправить тест",
      resetDemo: "Сбросить демо-базу",
      backToStore: "Вернуться в магазин",
    },
  },
  en: {
    brandSub: "ARCHITECTURAL FURNITURE",
    nav: {
      home: "Home",
      catalog: "Catalog",
      services: "Services",
      about: "About",
      contact: "Contact",
      admin: "Admin Panel",
      login: "Sign In",
      logout: "Logout",
      searchPlaceholder: "Search furniture (sofa, table, chair)...",
    },
    hero: {
      eyebrow: "2026 COLLECTION • TASHKENT SHOWROOM",
      title1: "Sculptural furniture",
      title2: "crafted for modern living",
      desc: "A union of solid natural wood, Italian textiles, and architectural form. Every piece brings warmth and character to your space.",
      ctaCatalog: "Explore Catalog",
      ctaServices: "Book 3D Design",
      stat1: "Completed Projects",
      stat2: "Years Warranty",
      stat3: "Client Satisfaction",
    },
    common: {
      addToCart: "Add to Cart",
      added: "Added",
      inCart: "In Cart",
      all: "All",
      sofa: "Sofas",
      chair: "Chairs",
      table: "Tables",
      bed: "Beds",
      cabinet: "Sideboards",
      lighting: "Lighting",
      price: "Price",
      viewAll: "View All",
      emptyFav: "Your favorites list is empty",
      emptyCart: "Your cart is currently empty",
      favorites: "Favorites",
      cart: "Cart",
      total: "Total",
      checkout: "Place Order (Telegram)",
      customerName: "Your Name",
      customerPhone: "Phone Number (+998...)",
      customerAddress: "Delivery Address",
      customerNote: "Additional Note (optional)",
      sendOrder: "Confirm Order",
      sending: "Sending...",
      clear: "Clear",
      searchEmpty: "No matching furniture found",
      featuredTitle: "Curated Collection",
      featuredSub: "Most sought-after architectural silhouettes",
      quickView: "Quick View",
      inStock: "In Stock",
      outStock: "Made to Order",
    },
    login: {
      title: "VERRA OS — Admin Access",
      subtitle: "Enter credentials to access the command center",
      username: "Username",
      password: "Password",
      submit: "Sign In",
      error: "Invalid username or password! (salom / 0000)",
      success: "Welcome to Admin Command Center!",
      hint: "Credentials: login — salom, password — 0000",
    },
    admin: {
      title: "VERRA OS Command Center",
      subtitle: "Real-time inventory, orders CRM, and Telegram Bot control",
      tabOverview: "Analytics & Overview",
      tabProducts: "Products (CRUD)",
      tabOrders: "Orders",
      tabTelegram: "Telegram Bot",
      addProduct: "New Product",
      editProduct: "Edit Product",
      saveChanges: "Save Changes",
      createProduct: "Add Product",
      cancel: "Cancel",
      delete: "Delete",
      edit: "Edit",
      productName: "Product Name",
      productPrice: "Price ($)",
      productCategory: "Category",
      productImage: "Image URL",
      uploadImage: "Or upload from computer",
      productDesc: "Product Description",
      livePreview: "LIVE CARD PREVIEW",
      totalProducts: "Total Products",
      inventoryValue: "Inventory Value",
      totalOrders: "Total Orders",
      totalRevenue: "Total Revenue",
      tgTitle: "Telegram Bot Integration",
      tgDesc: "Orders placed in the store cart are instantly dispatched to your Telegram bot.",
      tgToken: "Bot Token (from @BotFather)",
      tgChatId: "Chat ID (Your ID or Group ID)",
      tgSave: "Save Settings",
      tgTest: "Send Test Message",
      resetDemo: "Reset Demo Data",
      backToStore: "Back to Store",
    },
  },
};

export const StoreProvider = ({ children }) => {
  // 1. Mavzu (Dark / Light) va Til (uz / ru / en)
  const [theme, setTheme] = useState(() => loadStorage("verra_theme", "dark"));
  const [lang, setLang] = useState(() => loadStorage("verra_lang", "uz"));

  // 2. Mahsulotlar bazasi (Admin panel orqali CRUD qilinadi)
  const [products, setProducts] = useState(() =>
    loadStorage("verra_products", INITIAL_PRODUCTS)
  );

  // 3. Korzina va Sevimlilar (Favorites / Izbranniy)
  const [cart, setCart] = useState(() => loadStorage("verra_cart", []));
  const [favorites, setFavorites] = useState(() => loadStorage("verra_favs", []));

  // 4. Buyurtmalar tarixi (Admin panel CRM va analitika uchun)
  const [orders, setOrders] = useState(() => loadStorage("verra_orders", []));

  // 5. Admin autentifikatsiya (login: salom, parol: 0000)
  const [isAdmin, setIsAdmin] = useState(() => loadStorage("verra_admin_auth", false));

  // 6. Telegram Bot sozlamalari (Admin paneldan jonli o'zgartirish mumkin)
  const [tgConfig, setTgConfig] = useState(() =>
    loadStorage("verra_tg_config", {
      botToken: "",
      chatId: "",
    })
  );

  // 7. Global UI oynalar holati (Modal, Drawer, Search, Toast)
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [favOpen, setFavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);

  // Barcha o'zgarishlarni localStorage ga avtomatik saqlash
  useEffect(() => localStorage.setItem("verra_theme", JSON.stringify(theme)), [theme]);
  useEffect(() => localStorage.setItem("verra_lang", JSON.stringify(lang)), [lang]);
  useEffect(() => localStorage.setItem("verra_products", JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem("verra_cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("verra_favs", JSON.stringify(favorites)), [favorites]);
  useEffect(() => localStorage.setItem("verra_orders", JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem("verra_admin_auth", JSON.stringify(isAdmin)), [isAdmin]);
  useEffect(() => localStorage.setItem("verra_tg_config", JSON.stringify(tgConfig)), [tgConfig]);

  // Bildirishnoma (Toast) chiqarish funksiyasi
  const showToast = (message, type = "success") => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3000);
  };

  // Mavzuni almashtirish
  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  // Admin Login / Logout (Qat'iy: login = salom, parol = 0000)
  const loginAdmin = (username, password) => {
    if (username.trim() === "salom" && password.trim() === "0000") {
      setIsAdmin(true);
      setLoginModalOpen(false);
      showToast(TRANSLATIONS[lang].login.success, "success");
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    showToast(lang === "uz" ? "Tizimdan chiqildi" : lang === "ru" ? "Вы вышли из системы" : "Logged out", "info");
  };

  // --- ADMIN PANEL CRUD FUNKSIYALARI ---
  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: `vr-${Date.now()}`,
      price: Number(productData.price) || 0,
      inStock: productData.inStock ?? true,
      badge: productData.badge || "NEW",
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(lang === "uz" ? "Mahsulot qo'shildi!" : lang === "ru" ? "Товар добавлен!" : "Product added!");
  };

  const updateProduct = (id, updatedData) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, ...updatedData, price: Number(updatedData.price) || item.price }
          : item
      )
    );
    showToast(lang === "uz" ? "Mahsulot yangilandi!" : lang === "ru" ? "Товар обновлен!" : "Product updated!");
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
    setCart((prev) => prev.filter((item) => item.id !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id));
    showToast(lang === "uz" ? "Mahsulot o'chirildi" : lang === "ru" ? "Товар удален" : "Product deleted", "info");
  };

  const resetDemoProducts = () => {
    setProducts(INITIAL_PRODUCTS);
    showToast(lang === "uz" ? "Boshlang'ich baza tiklandi" : "Demo products restored");
  };

  // --- KORZINA FUNKSIYALARI ---
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} — ${TRANSLATIONS[lang].common.added}`);
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  // --- SEVIMLILAR (FAVORITES / IZBRANNIY) ---
  const toggleFavorite = (productId) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        return prev.filter((id) => id !== productId);
      }
      return [productId, ...prev];
    });
  };

  const isFavorite = (productId) => favorites.includes(productId);

  const favoriteProducts = useMemo(
    () => products.filter((p) => favorites.includes(p.id)),
    [products, favorites]
  );

  // --- TELEGRAM BOT INTEGRATSIYASI ---
  const sendTelegramRaw = async (text) => {
    if (!tgConfig.botToken || !tgConfig.chatId) {
      return { ok: false, reason: "no_config" };
    }
    try {
      const res = await fetch(
        `https://api.telegram.org/bot${tgConfig.botToken.trim()}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: tgConfig.chatId.trim(),
            text,
            parse_mode: "HTML",
          }),
        }
      );
      const data = await res.json();
      return { ok: data.ok, data };
    } catch (error) {
      return { ok: false, reason: error.message };
    }
  };

  // Korzinadan buyurtma berish va Telegram Botga jo'natish
  const submitOrder = async ({ name, phone, address, note }) => {
    const orderId = `VR-${Math.floor(100000 + Math.random() * 900000)}`;
    const itemsList = cart
      .map(
        (item, i) =>
          `${i + 1}. <b>${item.name}</b>\n    ${item.qty} x $${item.price.toLocaleString()} = <b>$${(
            item.qty * item.price
          ).toLocaleString()}</b>`
      )
      .join("\n");

    const message =
      `🛋 <b>YANGI BUYURTMA — VERRA STUDIO</b>\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `🆔 <b>Buyurtma ID:</b> #${orderId}\n` +
      `👤 <b>Mijoz:</b> ${name}\n` +
      `📞 <b>Telefon:</b> ${phone}\n` +
      `📍 <b>Manzil:</b> ${address}\n` +
      (note ? `📝 <b>Izoh:</b> ${note}\n` : "") +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `📦 <b>Mahsulotlar:</b>\n${itemsList}\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `💰 <b>JAMI SUMMA: $${cartTotal.toLocaleString()}</b>`;

    const tgResult = await sendTelegramRaw(message);

    // Buyurtmani Admin Panel CRM tarixiga saqlash
    const newOrder = {
      id: orderId,
      date: new Date().toLocaleString(),
      customer: { name, phone, address, note },
      items: cart,
      total: cartTotal,
      status: "new",
      sentToTelegram: tgResult.ok,
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();

    if (tgResult.ok) {
      showToast(
        lang === "uz"
          ? `Buyurtma #${orderId} Telegram botga yuborildi!`
          : lang === "ru"
          ? `Заказ #${orderId} отправлен в Telegram!`
          : `Order #${orderId} sent to Telegram!`,
        "success"
      );
    } else if (tgResult.reason === "no_config") {
      showToast(
        lang === "uz"
          ? `Buyurtma #${orderId} saqlandi! Telegram Bot tokenini Admin Panelda ulang.`
          : `Order #${orderId} saved! Configure Telegram Bot in Admin Panel.`,
        "info"
      );
    } else {
      showToast(
        lang === "uz"
          ? `Buyurtma #${orderId} bazaga saqlandi (Telegram token/Chat ID ni tekshiring).`
          : `Order #${orderId} saved (Check Telegram Token/Chat ID).`,
        "error"
      );
    }
    return { orderId, tgSent: tgResult.ok };
  };

  // Aloqa sahifasidan xabar yuborish
  const sendContactMessage = async ({ name, phone, subject, message }) => {
    const text =
      `📩 <b>ALOQA XABARI — VERRA STUDIO</b>\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `👤 <b>Ism:</b> ${name}\n` +
      `📞 <b>Telefon:</b> ${phone}\n` +
      `📌 <b>Mavzu:</b> ${subject}\n` +
      `💬 <b>Xabar:</b> ${message}`;

    const res = await sendTelegramRaw(text);
    if (res.ok) {
      showToast(lang === "uz" ? "Xabaringiz Telegramga yuborildi!" : "Message sent to Telegram!");
    } else {
      showToast(
        lang === "uz"
          ? "Xabar qabul qilindi! (Telegram uchun Admin panelda botni ulang)"
          : "Message received! (Connect Telegram Bot in Admin Panel)",
        "info"
      );
    }
    return res.ok;
  };

  // Buyurtma statusini yangilash (Admin Panel uchun)
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  // Dark / Light ranglar palitrasi (barcha JSX fayllar shu tokenlardan foydalanadi)
  const palette = useMemo(
    () =>
      theme === "dark"
        ? {
            bg: "#09090B",
            bgSoft: "#111114",
            surface: "#16161A",
            surfaceGlass: "rgba(20, 20, 24, 0.78)",
            border: "rgba(255, 255, 255, 0.09)",
            borderStrong: "rgba(200, 169, 126, 0.35)",
            text: "#F5F4F0",
            textMuted: "#9A9892",
            accent: "#C8A97E",
            accentHover: "#D9BE96",
            accentText: "#0B0B0D",
            danger: "#EF4444",
            success: "#22C55E",
            shadow: "0 24px 60px rgba(0,0,0,0.55)",
          }
        : {
            bg: "#F6F4EF",
            bgSoft: "#EDE9E0",
            surface: "#FFFFFF",
            surfaceGlass: "rgba(255, 255, 255, 0.84)",
            border: "rgba(20, 20, 22, 0.1)",
            borderStrong: "rgba(158, 123, 79, 0.45)",
            text: "#141416",
            textMuted: "#5E5D59",
            accent: "#9E7B4F",
            accentHover: "#86653C",
            accentText: "#FFFFFF",
            danger: "#DC2626",
            success: "#16A34A",
            shadow: "0 20px 50px rgba(20,20,22,0.08)",
          },
    [theme]
  );

  const value = {
    theme,
    toggleTheme,
    palette,
    lang,
    setLang,
    t: TRANSLATIONS[lang],
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetDemoProducts,
    cart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    cartCount,
    cartTotal,
    favorites,
    favoriteProducts,
    toggleFavorite,
    isFavorite,
    orders,
    updateOrderStatus,
    isAdmin,
    loginAdmin,
    logoutAdmin,
    loginModalOpen,
    setLoginModalOpen,
    cartOpen,
    setCartOpen,
    favOpen,
    setFavOpen,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    tgConfig,
    setTgConfig,
    sendTelegramRaw,
    submitOrder,
    sendContactMessage,
    toast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export const useStore = () => useContext(StoreContext);