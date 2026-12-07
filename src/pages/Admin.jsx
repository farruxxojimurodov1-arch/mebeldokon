import React, { useState, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Send,
  Plus,
  Search,
  Edit3,
  Trash2,
  Upload,
  Image as ImageIcon,
  Check,
  X,
  ArrowLeft,
  LogOut,
  Sun,
  Moon,
  ShieldCheck,
  Lock,
  Sparkles,
  TrendingUp,
  DollarSign,
  Layers,
  RefreshCw,
  Download,
  CheckCircle2,
  Clock,
  Grid,
  List,
  Phone,
  MapPin,
  User,
  Terminal,
  Wifi,
  KeyRound,
  Menu,
  Eye,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

// Tezkor sinov uchun tayyor yuqori sifatli mebel rasmlari
const PRESET_IMAGES = [
  {
    label: "Bouclé Sofa",
    url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=85",
  },
  {
    label: "Travertine Table",
    url: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=85",
  },
  {
    label: "Lounge Chair",
    url: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    label: "Velvet Bed",
    url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=85",
  },
  {
    label: "Walnut Sideboard",
    url: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=85",
  },
];

// Bo'sh mahsulot formasi shabloni
const EMPTY_PRODUCT_FORM = {
  name: "",
  price: "",
  category: "sofa",
  badge: "NEW",
  inStock: true,
  image: "",
  description: "",
};

// Admin panel uchun 3 tildagi qo'shimcha matnlar
const ADMIN_EXTRA = {
  uz: {
    lockedTitle: "VERRA OS — Himoyalangan Hudud",
    lockedDesc:
      "Boshqaruv paneliga kirish uchun administrator sifatida tizimga kiring (login: salom, parol: 0000).",
    unlockBtn: "Administrator sifatida kirish",
    systemOnline: "LOCALHOST SINXRON: FAOL",
    avgPrice: "O'rtacha narx",
    favCount: "Sevimlilarda",
    catDistribution: "Kategoriyalar bo'yicha taqsimot",
    catValueChart: "Kategoriyalar bo'yicha ombor qiymati ($)",
    recentOrders: "Oxirgi buyurtmalar",
    noOrdersYet: "Hozircha buyurtmalar kelib tushmagan. Do'kondan savatchaga qo'shib sinab ko'ring!",
    quickActions: "Tezkor amallar",
    exportBackup: "JSON Zaxira yuklash",
    searchAdmin: "Nomi yoki izohi bo'yicha qidirish...",
    confirmDelete: "O'chirishni tasdiqlaysizmi?",
    yesDelete: "Ha, o'chirish",
    badgeLabel: "Yorliq (Badge)",
    statusLabel: "Ombor holati",
    presetLabel: "Yoki tayyor shablon rasmdan tanlang:",
    statusNew: "Yangi",
    statusProcessing: "Jarayonda",
    statusCompleted: "Yakunlandi",
    statusCancelled: "Bekor qilindi",
    tgSentBadge: "Telegramga ketdi",
    tgNotSentBadge: "Faqat lokal",
    resendTg: "Telegramga qayta yuborish",
    tgGuideTitle: "Telegram Botni 2 daqiqada ulash qo'llanmasi",
    tgSteps: [
      "Telegramda @BotFather botiga kiring va /newbot buyrug'i bilan yangi bot yarating.",
      "Berilgan HTTP API Tokenni nusxalab pastdagi 'Bot Token' maydoniga joylashtiring.",
      "@userinfobot orqali o'zingizning Chat ID raqamingizni oling va 'Chat ID' ga yozing.",
      "Yaratgan botingizga kirib /start bosing, so'ng bu yerda 'Test xabar yuborish' tugmasini bosing.",
    ],
    tgPreviewTitle: "Telegram Xabar Ko'rinishi (Preview)",
    tgSaved: "Telegram Bot sozlamalari saqlandi!",
    tgTestOk: "Test xabar Telegram botingizga muvaffaqiyatli yuborildi!",
    tgTestFail: "Yuborib bo'lmadi! Token, Chat ID va botga /start bosganingizni tekshiring.",
  },
  ru: {
    lockedTitle: "VERRA OS — Защищенная Зона",
    lockedDesc:
      "Для доступа к командному центру войдите как администратор (логин: salom, пароль: 0000).",
    unlockBtn: "Войти как администратор",
    systemOnline: "LOCALHOST СИНХРОН: АКТИВЕН",
    avgPrice: "Средняя цена",
    favCount: "В избранном",
    catDistribution: "Распределение по категориям",
    catValueChart: "Стоимость склада по категориям ($)",
    recentOrders: "Последние заказы",
    noOrdersYet: "Заказов пока нет. Оформите тестовый заказ через корзину магазина!",
    quickActions: "Быстрые действия",
    exportBackup: "Скачать JSON бэкап",
    searchAdmin: "Поиск по названию или описанию...",
    confirmDelete: "Удалить товар?",
    yesDelete: "Да, удалить",
    badgeLabel: "Бейдж (Метка)",
    statusLabel: "Наличие на складе",
    presetLabel: "Или выберите готовое фото:",
    statusNew: "Новый",
    statusProcessing: "В работе",
    statusCompleted: "Выполнен",
    statusCancelled: "Отменен",
    tgSentBadge: "Отправлен в TG",
    tgNotSentBadge: "Только локально",
    resendTg: "Повторить в Telegram",
    tgGuideTitle: "Подключение Telegram Бота за 2 минуты",
    tgSteps: [
      "Откройте @BotFather в Telegram и создайте нового бота командой /newbot.",
      "Скопируйте полученный HTTP API Token в поле 'Bot Token' ниже.",
      "Узнайте свой Chat ID через @userinfobot и вставьте в поле 'Chat ID'.",
      "Нажмите /start в вашем новом боте, затем нажмите кнопку 'Отправить тест' здесь.",
    ],
    tgPreviewTitle: "Предпросмотр сообщения в Telegram",
    tgSaved: "Настройки Telegram Бота сохранены!",
    tgTestOk: "Тестовое сообщение успешно отправлено в ваш Telegram!",
    tgTestFail: "Ошибка отправки! Проверьте Token, Chat ID и нажали ли вы /start в боте.",
  },
  en: {
    lockedTitle: "VERRA OS — Restricted Access",
    lockedDesc:
      "Sign in with administrator credentials to enter the command center (login: salom, password: 0000).",
    unlockBtn: "Sign In as Administrator",
    systemOnline: "LOCALHOST SYNC: ACTIVE",
    avgPrice: "Average Price",
    favCount: "In Favorites",
    catDistribution: "Category Distribution",
    catValueChart: "Inventory Valuation by Category ($)",
    recentOrders: "Recent Orders",
    noOrdersYet: "No orders yet. Place a test order from the store cart to see it appear live!",
    quickActions: "Quick Actions",
    exportBackup: "Export JSON Backup",
    searchAdmin: "Search by name or description...",
    confirmDelete: "Confirm delete?",
    yesDelete: "Yes, Delete",
    badgeLabel: "Product Badge",
    statusLabel: "Stock Status",
    presetLabel: "Or pick a curated studio photo:",
    statusNew: "New",
    statusProcessing: "Processing",
    statusCompleted: "Completed",
    statusCancelled: "Cancelled",
    tgSentBadge: "Sent to TG",
    tgNotSentBadge: "Local Only",
    resendTg: "Resend to Telegram",
    tgGuideTitle: "Connect Your Telegram Bot in 2 Minutes",
    tgSteps: [
      "Open @BotFather in Telegram and run /newbot to generate your bot.",
      "Paste the HTTP API Token into the 'Bot Token' field below.",
      "Get your numeric Chat ID from @userinfobot and enter it into 'Chat ID'.",
      "Press /start inside your new bot chat, then click 'Send Test Message' here.",
    ],
    tgPreviewTitle: "Live Telegram Message Preview",
    tgSaved: "Telegram Bot settings saved!",
    tgTestOk: "Test message delivered to your Telegram bot!",
    tgTestFail: "Delivery failed! Verify Token, Chat ID, and ensure you pressed /start in your bot.",
  },
};

export default function Admin() {
  const {
    theme,
    toggleTheme,
    palette,
    lang,
    setLang,
    t,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetDemoProducts,
    orders,
    updateOrderStatus,
    favorites,
    isAdmin,
    logoutAdmin,
    setLoginModalOpen,
    tgConfig,
    setTgConfig,
    sendTelegramRaw,
    showToast,
  } = useStore();

  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const ax = ADMIN_EXTRA[lang] || ADMIN_EXTRA.uz;

  // Admin panel ichidagi faol bo'lim va UI holatlari
  const [activeTab, setActiveTab] = useState("overview"); // overview | products | orders | telegram
  const [mobileSidebar, setMobileSidebar] = useState(false);

  // Mahsulotlar (CRUD) bo'limi holatlari
  const [studioOpen, setStudioOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);
  const [adminSearch, setAdminSearch] = useState("");
  const [adminCatFilter, setAdminCatFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid"); // grid | list
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Buyurtmalar CRM filtri
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");

  // Telegram Bot sozlamalari formasi
  const [tgForm, setTgForm] = useState(tgConfig);
  const [tgTesting, setTgTesting] = useState(false);

  // --- ANALITIKA VA GRAFIKLAR HISOB-KITOBI ---
  const analytics = useMemo(() => {
    const totalProducts = products.length;
    const inventoryValue = products.reduce((sum, p) => sum + (Number(p.price) || 0), 0);
    const avgPrice = totalProducts > 0 ? Math.round(inventoryValue / totalProducts) : 0;
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const newOrdersCount = orders.filter((o) => o.status === "new").length;

    // Kategoriyalar bo'yicha hisoblash (SVG grafiklar uchun)
    const catKeys = ["sofa", "table", "chair", "bed", "cabinet", "lighting"];
    const byCategory = catKeys.map((key) => {
      const items = products.filter((p) => p.category === key);
      const val = items.reduce((s, i) => s + (Number(i.price) || 0), 0);
      return {
        key,
        label: t.common[key] || key,
        count: items.length,
        value: val,
      };
    });

    const maxCatValue = Math.max(...byCategory.map((c) => c.value), 1000);
    const maxCatCount = Math.max(...byCategory.map((c) => c.count), 1);

    return {
      totalProducts,
      inventoryValue,
      avgPrice,
      totalOrders,
      totalRevenue,
      newOrdersCount,
      byCategory,
      maxCatValue,
      maxCatCount,
    };
  }, [products, orders, t]);

  // Admin panel ichida mahsulotlarni qidirish va filtrlash
  const filteredAdminProducts = useMemo(() => {
    const q = adminSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (adminCatFilter !== "all" && p.category !== adminCatFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [products, adminSearch, adminCatFilter]);

  // Buyurtmalarni status bo'yicha filtrlash
  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === "all") return orders;
    return orders.filter((o) => o.status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  // --- CRUD STUDIYA FUNKSIYALARI ---
  const openCreateStudio = () => {
    setEditingId(null);
    setProductForm({
      ...EMPTY_PRODUCT_FORM,
      image: PRESET_IMAGES[0].url,
    });
    setActiveTab("products");
    setStudioOpen(true);
  };

  const openEditStudio = (product) => {
    setEditingId(product.id);
    setProductForm({
      name: product.name || "",
      price: String(product.price || ""),
      category: product.category || "sofa",
      badge: product.badge || "",
      inStock: product.inStock !== false,
      image: product.image || "",
      description: product.description || "",
    });
    setStudioOpen(true);
  };

  // Kompyuterdan lokal rasm faylini yuklash (Base64 formatida localStorage da saqlanadi)
  const handleLocalImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      showToast("Rasm hajmi 2.5 MB dan kichik bo'lishi kerak!", "error");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setProductForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  // Yangi mahsulot qo'shish yoki mavjudini saqlash
  const handleProductSubmit = (e) => {
    e.preventDefault();
    if (!productForm.name.trim() || !productForm.price) return;

    const payload = {
      name: productForm.name.trim(),
      price: Number(productForm.price),
      category: productForm.category,
      badge: productForm.badge.trim().toUpperCase(),
      inStock: productForm.inStock,
      image: productForm.image.trim() || PRESET_IMAGES[0].url,
      description: productForm.description.trim(),
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }

    setStudioOpen(false);
    setEditingId(null);
    setProductForm(EMPTY_PRODUCT_FORM);
  };

  // JSON zaxira faylini kompyuterga yuklab olish
  const handleExportJSON = () => {
    const blob = new Blob(
      [JSON.stringify({ exportedAt: new Date().toISOString(), products, orders }, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `verra-studio-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("JSON zaxira yuklab olindi!", "success");
  };

  // Telegram sozlamalarini saqlash
  const handleSaveTelegram = (e) => {
    e.preventDefault();
    setTgConfig({
      botToken: tgForm.botToken.trim(),
      chatId: tgForm.chatId.trim(),
    });
    showToast(ax.tgSaved, "success");
  };

  // Telegram Botga real test xabar yuborish
  const handleTestTelegram = async () => {
    setTgTesting(true);
    setTgConfig({
      botToken: tgForm.botToken.trim(),
      chatId: tgForm.chatId.trim(),
    });
    try {
      const res = await fetch(
        `https://api.telegram.org/bot${tgForm.botToken.trim()}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: tgForm.chatId.trim(),
            parse_mode: "HTML",
            text:
              `✅ <b>VERRA OS — TEST ALOQA MUVAFFAQIYATLI!</b>\n` +
              `━━━━━━━━━━━━━━━━━━━━\n` +
              `🛋 Do'kon: <b>VERRA STUDIO</b>\n` +
              `📦 Mahsulotlar soni: <b>${products.length} ta</b>\n` +
              `🕒 Vaqt: ${new Date().toLocaleString()}`,
          }),
        }
      );
      const data = await res.json();
      if (data.ok) {
        showToast(ax.tgTestOk, "success");
      } else {
        showToast(ax.tgTestFail, "error");
      }
    } catch {
      showToast(ax.tgTestFail, "error");
    }
    setTgTesting(false);
  };

  // Buyurtmani Telegramga qayta jo'natish
  const handleResendOrder = async (order) => {
    const list = order.items
      .map((i, idx) => `${idx + 1}. ${i.name} (${i.qty} x $${i.price})`)
      .join("\n");
    const res = await sendTelegramRaw(
      `🔁 <b>QAYTA YUBORILGAN BUYURTMA #${order.id}</b>\n` +
        `👤 ${order.customer.name} | 📞 ${order.customer.phone}\n` +
        `📍 ${order.customer.address}\n` +
        `📦 Mahsulotlar:\n${list}\n` +
        `💰 Jami: <b>$${order.total.toLocaleString()}</b>`
    );
    if (res.ok) {
      showToast(`#${order.id} Telegramga yuborildi!`, "success");
    } else {
      showToast(ax.tgTestFail, "error");
    }
  };

  // ==================== AGAR ADMIN KIRMAGAN BO'LSA: XAVFSIZLIK ESHIGI ====================
  if (!isAdmin) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          background: palette.bg,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${palette.accent}22 0%, transparent 70%)`,
            pointerEvents: "none",
          }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          style={{
            position: "relative",
            width: "100%",
            maxWidth: 460,
            padding: "42px 34px",
            borderRadius: 30,
            background: palette.surface,
            border: `1px solid ${palette.borderStrong}`,
            boxShadow: palette.shadow,
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 70,
              height: 70,
              margin: "0 auto 20px",
              borderRadius: 22,
              background: `${palette.accent}1C`,
              border: `1px solid ${palette.borderStrong}`,
              color: palette.accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Lock size={30} />
          </div>

          <h1 className="font-display" style={{ fontSize: 34, fontWeight: 700, marginBottom: 10 }}>
            {ax.lockedTitle}
          </h1>
          <p style={{ fontSize: 14.5, color: palette.textMuted, lineHeight: 1.65, marginBottom: 28 }}>
            {ax.lockedDesc}
          </p>

          <div style={{ display: "grid", gap: 12 }}>
            <button
              onClick={() => setLoginModalOpen(true)}
              style={{
                height: 52,
                borderRadius: 14,
                border: "none",
                background: `linear-gradient(135deg, ${palette.accent}, #A27C49)`,
                color: palette.accentText,
                fontSize: 14.5,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 9,
                cursor: "pointer",
              }}
            >
              <KeyRound size={17} />
              <span>{ax.unlockBtn}</span>
            </button>

            <button
              onClick={() => navigate("/")}
              style={{
                height: 46,
                borderRadius: 14,
                border: `1px solid ${palette.border}`,
                background: palette.bgSoft,
                color: palette.text,
                fontSize: 13.5,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                cursor: "pointer",
              }}
            >
              <ArrowLeft size={16} />
              <span>{t.admin.backToStore}</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Yon panel (Sidebar) menyu elementlari
  const sidebarItems = [
    { id: "overview", label: t.admin.tabOverview, icon: LayoutDashboard },
    { id: "products", label: t.admin.tabProducts, icon: Package, badge: products.length },
    {
      id: "orders",
      label: t.admin.tabOrders,
      icon: ShoppingBag,
      badge: orders.length,
      highlight: analytics.newOrdersCount > 0,
    },
    {
      id: "telegram",
      label: t.admin.tabTelegram,
      icon: Send,
      dot: Boolean(tgConfig.botToken && tgConfig.chatId),
    },
  ];

  // Buyurtma status ranglari
  const statusMeta = {
    new: { label: ax.statusNew, color: "#3B82F6", bg: "rgba(59,130,246,0.14)" },
    processing: { label: ax.statusProcessing, color: "#F59E0B", bg: "rgba(245,158,11,0.14)" },
    completed: { label: ax.statusCompleted, color: "#22C55E", bg: "rgba(34,197,94,0.14)" },
    cancelled: { label: ax.statusCancelled, color: "#EF4444", bg: "rgba(239,68,68,0.14)" },
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: palette.bg,
        color: palette.text,
        display: "flex",
      }}
    >
      {/* VERRA OS Admin Panel uchun JSX ichidagi barcha maxsus CSS stillari */}
      <style>{`
        .verra-os-sidebar {
          width: 274px;
          flex-shrink: 0;
          height: 100vh;
          position: sticky;
          top: 0;
          background: ${palette.surface};
          border-right: 1px solid ${palette.border};
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 22px 16px;
          z-index: 60;
        }
        .verra-os-main {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }
        .verra-os-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }
        .verra-os-bento-charts {
          display: grid;
          grid-template-columns: 1.45fr 1fr;
          gap: 20px;
        }
        .verra-os-products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .verra-os-studio-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.85fr;
          gap: 28px;
          align-items: start;
        }
        .verra-os-tg-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.95fr;
          gap: 24px;
          align-items: start;
        }
        .verra-os-input {
          width: 100%;
          padding: 12px 15px;
          border-radius: 13px;
          border: 1px solid ${palette.border};
          background: ${palette.bgSoft};
          color: ${palette.text};
          font-size: 14px;
          outline: none;
          transition: border-color 0.25s ease;
        }
        .verra-os-input:focus {
          border-color: ${palette.accent};
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(1.25); }
        }
        .verra-pulse-dot {
          animation: pulseDot 2s infinite;
        }
        @media (max-width: 1240px) {
          .verra-os-kpi-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .verra-os-products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 1024px) {
          .verra-os-sidebar {
            display: none;
          }
          .verra-os-bento-charts,
          .verra-os-studio-grid,
          .verra-os-tg-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .verra-os-kpi-grid,
          .verra-os-products-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* ==================== 1. CHAP COMMAND SIDEBAR (DESKTOP) ==================== */}
      <aside className="verra-os-sidebar">
        <div>
          {/* VERRA OS Brend bloki */}
          <div
            style={{
              padding: "10px 12px 22px",
              borderBottom: `1px solid ${palette.border}`,
              marginBottom: 18,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 13,
                  background: `linear-gradient(135deg, ${palette.accent}, #7A5C35)`,
                  color: "#0B0B0D",
                  fontWeight: 900,
                  fontSize: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 10px 24px rgba(200,169,126,0.3)",
                }}
              >
                V
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: "0.1em" }}>
                  VERRA OS
                </div>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    color: palette.success,
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    marginTop: 2,
                  }}
                >
                  <span
                    className="verra-pulse-dot"
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: palette.success,
                    }}
                  />
                  <span>v2.6 STUDIO</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tezkor "Yangi mahsulot" tugmasi */}
          <button
            onClick={openCreateStudio}
            style={{
              width: "100%",
              height: 46,
              marginBottom: 18,
              borderRadius: 14,
              border: "none",
              background: `linear-gradient(135deg, ${palette.accent}, #A27C49)`,
              color: palette.accentText,
              fontSize: 13.5,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              cursor: "pointer",
              boxShadow: "0 10px 24px rgba(200,169,126,0.22)",
            }}
          >
            <Plus size={18} />
            <span>{t.admin.addProduct}</span>
          </button>

          {/* Bo'limlar navigatsiyasi */}
          <nav style={{ display: "grid", gap: 6 }}>
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: 14,
                    border: `1px solid ${active ? palette.borderStrong : "transparent"}`,
                    background: active ? `${palette.accent}1A` : "transparent",
                    color: active ? palette.accent : palette.textMuted,
                    fontSize: 13.8,
                    fontWeight: active ? 800 : 600,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: 11 }}>
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      style={{
                        padding: "2px 8px",
                        borderRadius: 99,
                        fontSize: 11,
                        fontWeight: 800,
                        background: item.highlight
                          ? palette.accent
                          : active
                          ? `${palette.accent}2A`
                          : palette.bgSoft,
                        color: item.highlight ? palette.accentText : palette.text,
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                  {item.dot !== undefined && (
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: item.dot ? palette.success : palette.danger,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Pastki profil va chiqish bloki */}
        <div
          style={{
            paddingTop: 16,
            borderTop: `1px solid ${palette.border}`,
            display: "grid",
            gap: 10,
          }}
        >
          <div
            style={{
              padding: "11px 12px",
              borderRadius: 14,
              background: palette.bgSoft,
              border: `1px solid ${palette.border}`,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: `${palette.accent}26`,
                color: palette.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ShieldCheck size={18} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Admin (salom)</div>
              <div style={{ fontSize: 11, color: palette.textMuted }}>Super Administrator</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <button
              onClick={() => navigate("/")}
              style={{
                padding: "10px 8px",
                borderRadius: 12,
                border: `1px solid ${palette.border}`,
                background: palette.bgSoft,
                color: palette.text,
                fontSize: 12,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                cursor: "pointer",
              }}
            >
              <ArrowLeft size={14} />
              <span>Store</span>
            </button>
            <button
              onClick={() => {
                logoutAdmin();
                navigate("/");
              }}
              style={{
                padding: "10px 8px",
                borderRadius: 12,
                border: `1px solid ${palette.border}`,
                background: "rgba(239,68,68,0.1)",
                color: palette.danger,
                fontSize: 12,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                cursor: "pointer",
              }}
            >
              <LogOut size={14} />
              <span>{t.nav.logout}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ==================== 2. ASOSIY ISH MAYDONI (COMMAND WORKSPACE) ==================== */}
      <div className="verra-os-main">
        {/* Yuqori Command Bar */}
        <header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 40,
            height: 74,
            padding: "0 clamp(16px, 3vw, 32px)",
            background: palette.surfaceGlass,
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            borderBottom: `1px solid ${palette.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Mobil menyu tugmasi */}
            <button
              className="show-mobile-only"
              onClick={() => setMobileSidebar(true)}
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                border: `1px solid ${palette.border}`,
                background: palette.surface,
                color: palette.text,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <Menu size={19} />
            </button>

            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <h1 style={{ fontSize: 18, fontWeight: 800 }}>
                  {sidebarItems.find((i) => i.id === activeTab)?.label}
                </h1>
                <span
                  className="hide-mobile"
                  style={{
                    padding: "4px 10px",
                    borderRadius: 99,
                    background: "rgba(34,197,94,0.12)",
                    border: "1px solid rgba(34,197,94,0.3)",
                    color: palette.success,
                    fontSize: 10.5,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  <Wifi size={11} />
                  <span>{ax.systemOnline}</span>
                </span>
              </div>
            </div>
          </div>

          {/* O'ng taraf: Til + Dark/Light + Do'konga o'tish */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                display: "flex",
                padding: 3,
                borderRadius: 11,
                background: palette.bgSoft,
                border: `1px solid ${palette.border}`,
              }}
            >
              {["uz", "ru", "en"].map((code) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  style={{
                    padding: "5px 9px",
                    borderRadius: 8,
                    border: "none",
                    background: lang === code ? palette.accent : "transparent",
                    color: lang === code ? palette.accentText : palette.textMuted,
                    fontSize: 11,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    cursor: "pointer",
                  }}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              onClick={toggleTheme}
              style={{
                width: 38,
                height: 38,
                borderRadius: 11,
                border: `1px solid ${palette.border}`,
                background: palette.bgSoft,
                color: palette.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              onClick={() => navigate("/catalog")}
              className="hide-mobile"
              style={{
                height: 38,
                padding: "0 14px",
                borderRadius: 11,
                border: `1px solid ${palette.borderStrong}`,
                background: palette.bgSoft,
                color: palette.text,
                fontSize: 12.5,
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                cursor: "pointer",
              }}
            >
              <Eye size={15} color={palette.accent} />
              <span>{t.admin.backToStore}</span>
            </button>
          </div>
        </header>

        {/* ASOSIY KONTENT MAYDONI */}
        <div style={{ padding: "clamp(18px, 3vw, 32px)", maxWidth: 1400, width: "100%", margin: "0 auto" }}>
          <AnimatePresence mode="wait">
            {/* ==================== TAB 1: ANALITIKA VA BENTO OVERVIEW ==================== */}
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                style={{ display: "grid", gap: 22 }}
              >
                {/* 4 ta KPI statistika kartasi */}
                <div className="verra-os-kpi-grid">
                  {[
                    {
                      label: t.admin.totalProducts,
                      value: analytics.totalProducts,
                      sub: `${ax.avgPrice}: $${analytics.avgPrice.toLocaleString()}`,
                      icon: Package,
                      accent: palette.accent,
                    },
                    {
                      label: t.admin.inventoryValue,
                      value: `$${analytics.inventoryValue.toLocaleString()}`,
                      sub: `${ax.favCount}: ${favorites.length}`,
                      icon: Layers,
                      accent: "#38BDF8",
                    },
                    {
                      label: t.admin.totalOrders,
                      value: analytics.totalOrders,
                      sub: `${ax.statusNew}: ${analytics.newOrdersCount}`,
                      icon: ShoppingBag,
                      accent: "#A855F7",
                    },
                    {
                      label: t.admin.totalRevenue,
                      value: `$${analytics.totalRevenue.toLocaleString()}`,
                      sub: tgConfig.botToken ? "TG Bot: Online" : "TG Bot: Offline",
                      icon: DollarSign,
                      accent: palette.success,
                    },
                  ].map((kpi, idx) => {
                    const Icon = kpi.icon;
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        style={{
                          padding: 22,
                          borderRadius: 22,
                          background: palette.surface,
                          border: `1px solid ${palette.border}`,
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            right: -24,
                            top: -24,
                            width: 100,
                            height: 100,
                            borderRadius: "50%",
                            background: `radial-gradient(circle, ${kpi.accent}24 0%, transparent 70%)`,
                          }}
                        />
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                          <span style={{ fontSize: 12.5, fontWeight: 700, color: palette.textMuted }}>
                            {kpi.label}
                          </span>
                          <div
                            style={{
                              width: 38,
                              height: 38,
                              borderRadius: 11,
                              background: `${kpi.accent}1C`,
                              color: kpi.accent,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Icon size={18} />
                          </div>
                        </div>
                        <div className="font-display" style={{ fontSize: 38, fontWeight: 700, lineHeight: 1.05, marginBottom: 6 }}>
                          {kpi.value}
                        </div>
                        <div style={{ fontSize: 12, color: palette.textMuted, fontWeight: 600 }}>
                          {kpi.sub}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Jonli SVG Grafiklar va Tezkor Boshqaruv Bento Bloki */}
                <div className="verra-os-bento-charts">
                  {/* Chap grafik: Kategoriyalar bo'yicha ombor qiymati (Animatsiyali ustunli diagramma) */}
                  <div
                    style={{
                      padding: 26,
                      borderRadius: 24,
                      background: palette.surface,
                      border: `1px solid ${palette.border}`,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                      <div>
                        <h3 style={{ fontSize: 17, fontWeight: 800 }}>{ax.catValueChart}</h3>
                        <p style={{ fontSize: 12.5, color: palette.textMuted, marginTop: 3 }}>
                          {ax.catDistribution}
                        </p>
                      </div>
                      <TrendingUp size={20} color={palette.accent} />
                    </div>

                    {/* Maxsus SVG Bar Chart */}
                    <div style={{ display: "grid", gap: 15 }}>
                      {analytics.byCategory.map((cat, idx) => {
                        const pct = Math.max((cat.value / analytics.maxCatValue) * 100, cat.count > 0 ? 8 : 2);
                        return (
                          <div key={cat.key}>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                fontSize: 13,
                                marginBottom: 6,
                              }}
                            >
                              <span style={{ fontWeight: 700 }}>
                                {cat.label}{" "}
                                <span style={{ color: palette.textMuted, fontWeight: 500 }}>
                                  ({cat.count})
                                </span>
                              </span>
                              <span style={{ fontWeight: 800, color: palette.accent }}>
                                ${cat.value.toLocaleString()}
                              </span>
                            </div>
                            <div
                              style={{
                                height: 10,
                                borderRadius: 99,
                                background: palette.bgSoft,
                                overflow: "hidden",
                              }}
                            >
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${pct}%` }}
                                transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                                style={{
                                  height: "100%",
                                  borderRadius: 99,
                                  background: `linear-gradient(90deg, ${palette.accent}, #E5C89E)`,
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* O'ng blok: Tezkor amallar va oxirgi buyurtmalar */}
                  <div style={{ display: "grid", gap: 18 }}>
                    {/* Tezkor amallar dock */}
                    <div
                      style={{
                        padding: 24,
                        borderRadius: 24,
                        background: palette.surface,
                        border: `1px solid ${palette.border}`,
                      }}
                    >
                      <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 14 }}>
                        {ax.quickActions}
                      </h3>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                        <button
                          onClick={openCreateStudio}
                          style={{
                            padding: "13px 12px",
                            borderRadius: 14,
                            border: `1px solid ${palette.borderStrong}`,
                            background: `${palette.accent}18`,
                            color: palette.accent,
                            fontSize: 12.5,
                            fontWeight: 800,
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            cursor: "pointer",
                          }}
                        >
                          <Plus size={16} />
                          <span>{t.admin.addProduct}</span>
                        </button>

                        <button
                          onClick={() => setActiveTab("telegram")}
                          style={{
                            padding: "13px 12px",
                            borderRadius: 14,
                            border: `1px solid ${palette.border}`,
                            background: palette.bgSoft,
                            color: palette.text,
                            fontSize: 12.5,
                            fontWeight: 700,
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            cursor: "pointer",
                          }}
                        >
                          <Send size={15} color={palette.accent} />
                          <span>Telegram Bot</span>
                        </button>

                        <button
                          onClick={handleExportJSON}
                          style={{
                            padding: "13px 12px",
                            borderRadius: 14,
                            border: `1px solid ${palette.border}`,
                            background: palette.bgSoft,
                            color: palette.text,
                            fontSize: 12.5,
                            fontWeight: 700,
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            cursor: "pointer",
                          }}
                        >
                          <Download size={15} color={palette.accent} />
                          <span>{ax.exportBackup}</span>
                        </button>

                        <button
                          onClick={resetDemoProducts}
                          style={{
                            padding: "13px 12px",
                            borderRadius: 14,
                            border: `1px solid ${palette.border}`,
                            background: palette.bgSoft,
                            color: palette.text,
                            fontSize: 12.5,
                            fontWeight: 700,
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            cursor: "pointer",
                          }}
                        >
                          <RefreshCw size={15} color={palette.accent} />
                          <span>{t.admin.resetDemo}</span>
                        </button>
                      </div>
                    </div>

                    {/* Oxirgi kelgan buyurtmalar mini-ro'yxati */}
                    <div
                      style={{
                        padding: 24,
                        borderRadius: 24,
                        background: palette.surface,
                        border: `1px solid ${palette.border}`,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                        <h3 style={{ fontSize: 16, fontWeight: 800 }}>{ax.recentOrders}</h3>
                        {orders.length > 0 && (
                          <button
                            onClick={() => setActiveTab("orders")}
                            style={{
                              border: "none",
                              background: "transparent",
                              color: palette.accent,
                              fontSize: 12.5,
                              fontWeight: 700,
                              cursor: "pointer",
                            }}
                          >
                            {t.common.viewAll} →
                          </button>
                        )}
                      </div>

                      {orders.length === 0 ? (
                        <p style={{ fontSize: 13.5, color: palette.textMuted, lineHeight: 1.6 }}>
                          {ax.noOrdersYet}
                        </p>
                      ) : (
                        <div style={{ display: "grid", gap: 10 }}>
                          {orders.slice(0, 3).map((ord) => (
                            <div
                              key={ord.id}
                              style={{
                                padding: "11px 14px",
                                borderRadius: 14,
                                background: palette.bgSoft,
                                border: `1px solid ${palette.border}`,
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: 10,
                              }}
                            >
                              <div>
                                <div style={{ fontSize: 13.5, fontWeight: 700 }}>
                                  #{ord.id} • {ord.customer.name}
                                </div>
                                <div style={{ fontSize: 11.5, color: palette.textMuted }}>
                                  {ord.date}
                                </div>
                              </div>
                              <div style={{ fontWeight: 800, color: palette.accent }}>
                                ${ord.total.toLocaleString()}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ==================== TAB 2: MAHSULOTLAR STUDIYASI (TO'LIQ CRUD + LIVE PREVIEW) ==================== */}
            {activeTab === "products" && (
              <motion.div
                key="products"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                style={{ display: "grid", gap: 22 }}
              >
                {/* Qidiruv, kategoriya va "Yangi mahsulot" paneli */}
                <div
                  style={{
                    padding: 18,
                    borderRadius: 22,
                    background: palette.surface,
                    border: `1px solid ${palette.border}`,
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, flex: 1 }}>
                    <div style={{ position: "relative", minWidth: 230, flex: 1, maxWidth: 360 }}>
                      <Search
                        size={16}
                        color={palette.accent}
                        style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}
                      />
                      <input
                        type="text"
                        className="verra-os-input"
                        style={{ paddingLeft: 40, height: 42 }}
                        value={adminSearch}
                        onChange={(e) => setAdminSearch(e.target.value)}
                        placeholder={ax.searchAdmin}
                      />
                    </div>

                    <select
                      value={adminCatFilter}
                      onChange={(e) => setAdminCatFilter(e.target.value)}
                      className="verra-os-input"
                      style={{ width: "auto", height: 42, cursor: "pointer" }}
                    >
                      <option value="all">{t.common.all}</option>
                      {["sofa", "table", "chair", "bed", "cabinet", "lighting"].map((c) => (
                        <option key={c} value={c}>
                          {t.common[c]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {/* Grid / List almashtirgich */}
                    <div
                      style={{
                        display: "flex",
                        padding: 3,
                        borderRadius: 12,
                        background: palette.bgSoft,
                        border: `1px solid ${palette.border}`,
                      }}
                    >
                      <button
                        onClick={() => setViewMode("grid")}
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 9,
                          border: "none",
                          background: viewMode === "grid" ? palette.accent : "transparent",
                          color: viewMode === "grid" ? palette.accentText : palette.textMuted,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <Grid size={15} />
                      </button>
                      <button
                        onClick={() => setViewMode("list")}
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 9,
                          border: "none",
                          background: viewMode === "list" ? palette.accent : "transparent",
                          color: viewMode === "list" ? palette.accentText : palette.textMuted,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <List size={15} />
                      </button>
                    </div>

                    <button
                      onClick={openCreateStudio}
                      style={{
                        height: 42,
                        padding: "0 18px",
                        borderRadius: 12,
                        border: "none",
                        background: `linear-gradient(135deg, ${palette.accent}, #A27C49)`,
                        color: palette.accentText,
                        fontSize: 13.5,
                        fontWeight: 800,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 7,
                        cursor: "pointer",
                      }}
                    >
                      <Plus size={17} />
                      <span>{t.admin.addProduct}</span>
                    </button>
                  </div>
                </div>

                {/* JONLI MAHSULOT QO'SHISH / TAHRIRLASH STUDIYASI (SPLIT-SCREEN LIVE PREVIEW) */}
                <AnimatePresence>
                  {studioOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{ overflow: "hidden" }}
                    >
                      <div
                        style={{
                          padding: "clamp(20px, 3vw, 30px)",
                          borderRadius: 26,
                          background: palette.surface,
                          border: `1px solid ${palette.borderStrong}`,
                          boxShadow: palette.shadow,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: 22,
                            paddingBottom: 14,
                            borderBottom: `1px solid ${palette.border}`,
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <Sparkles size={19} color={palette.accent} />
                            <h2 style={{ fontSize: 19, fontWeight: 800 }}>
                              {editingId ? t.admin.editProduct : t.admin.addProduct}
                            </h2>
                          </div>
                          <button
                            onClick={() => setStudioOpen(false)}
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: 10,
                              border: `1px solid ${palette.border}`,
                              background: palette.bgSoft,
                              color: palette.textMuted,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                            }}
                          >
                            <X size={17} />
                          </button>
                        </div>

                        <div className="verra-os-studio-grid">
                          {/* Chap: Mahsulot formasi (Rasm, Nomi, Narxi, Izohi, Kategoriya) */}
                          <form onSubmit={handleProductSubmit} style={{ display: "grid", gap: 15 }}>
                            {/* Nomi va Narxi */}
                            <div style={{ display: "grid", gridTemplateColumns: "1.4fr 0.8fr", gap: 12 }}>
                              <div>
                                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: palette.textMuted, marginBottom: 6 }}>
                                  {t.admin.productName} *
                                </label>
                                <input
                                  required
                                  className="verra-os-input"
                                  value={productForm.name}
                                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                                  placeholder="Masalan: Milano Velvet Sofa"
                                />
                              </div>

                              <div>
                                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: palette.textMuted, marginBottom: 6 }}>
                                  {t.admin.productPrice} *
                                </label>
                                <input
                                  required
                                  type="number"
                                  min={1}
                                  className="verra-os-input"
                                  value={productForm.price}
                                  onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                                  placeholder="1450"
                                />
                              </div>
                            </div>

                            {/* Kategoriya, Yorliq va Ombor holati */}
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                              <div>
                                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: palette.textMuted, marginBottom: 6 }}>
                                  {t.admin.productCategory}
                                </label>
                                <select
                                  className="verra-os-input"
                                  value={productForm.category}
                                  onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                                >
                                  {["sofa", "table", "chair", "bed", "cabinet", "lighting"].map((c) => (
                                    <option key={c} value={c}>
                                      {t.common[c]}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <div>
                                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: palette.textMuted, marginBottom: 6 }}>
                                  {ax.badgeLabel}
                                </label>
                                <input
                                  className="verra-os-input"
                                  value={productForm.badge}
                                  onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                                  placeholder="NEW / VIP / TOP"
                                />
                              </div>

                              <div>
                                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: palette.textMuted, marginBottom: 6 }}>
                                  {ax.statusLabel}
                                </label>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setProductForm((prev) => ({ ...prev, inStock: !prev.inStock }))
                                  }
                                  style={{
                                    width: "100%",
                                    height: 44,
                                    borderRadius: 13,
                                    border: `1px solid ${
                                      productForm.inStock ? palette.success : palette.border
                                    }`,
                                    background: productForm.inStock
                                      ? "rgba(34,197,94,0.14)"
                                      : palette.bgSoft,
                                    color: productForm.inStock ? palette.success : palette.textMuted,
                                    fontSize: 13,
                                    fontWeight: 700,
                                    cursor: "pointer",
                                  }}
                                >
                                  {productForm.inStock ? t.common.inStock : t.common.outStock}
                                </button>
                              </div>
                            </div>

                            {/* Rasm URL + Kompyuterdan yuklash */}
                            <div>
                              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: palette.textMuted, marginBottom: 6 }}>
                                {t.admin.productImage} *
                              </label>
                              <div style={{ display: "flex", gap: 8 }}>
                                <input
                                  className="verra-os-input"
                                  value={productForm.image}
                                  onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                                  placeholder="https://images.unsplash.com/..."
                                />
                                <input
                                  ref={fileInputRef}
                                  type="file"
                                  accept="image/*"
                                  onChange={handleLocalImageUpload}
                                  style={{ display: "none" }}
                                />
                                <button
                                  type="button"
                                  onClick={() => fileInputRef.current?.click()}
                                  style={{
                                    padding: "0 16px",
                                    borderRadius: 13,
                                    border: `1px solid ${palette.borderStrong}`,
                                    background: `${palette.accent}1A`,
                                    color: palette.accent,
                                    fontSize: 12.5,
                                    fontWeight: 700,
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 7,
                                    cursor: "pointer",
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  <Upload size={15} />
                                  <span>{t.admin.uploadImage}</span>
                                </button>
                              </div>

                              {/* Tayyor studiya rasmlaridan bir klikda tanlash */}
                              <div style={{ marginTop: 10 }}>
                                <div style={{ fontSize: 11.5, color: palette.textMuted, marginBottom: 6 }}>
                                  {ax.presetLabel}
                                </div>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                  {PRESET_IMAGES.map((preset) => (
                                    <button
                                      key={preset.label}
                                      type="button"
                                      onClick={() => setProductForm({ ...productForm, image: preset.url })}
                                      style={{
                                        padding: "4px 10px 4px 4px",
                                        borderRadius: 10,
                                        border: `1px solid ${
                                          productForm.image === preset.url
                                            ? palette.accent
                                            : palette.border
                                        }`,
                                        background: palette.bgSoft,
                                        color: palette.text,
                                        fontSize: 11.5,
                                        fontWeight: 600,
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 7,
                                        cursor: "pointer",
                                      }}
                                    >
                                      <img
                                        src={preset.url}
                                        alt={preset.label}
                                        style={{ width: 24, height: 24, borderRadius: 6, objectFit: "cover" }}
                                      />
                                      <span>{preset.label}</span>
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {/* Mahsulot izohi */}
                            <div>
                              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: palette.textMuted, marginBottom: 6 }}>
                                {t.admin.productDesc} *
                              </label>
                              <textarea
                                required
                                rows={3}
                                className="verra-os-input"
                                style={{ resize: "vertical" }}
                                value={productForm.description}
                                onChange={(e) =>
                                  setProductForm({ ...productForm, description: e.target.value })
                                }
                                placeholder="Materiali, o'lchami, qulayligi haqida chiroyli izoh yozing..."
                              />
                            </div>

                            {/* Saqlash / Bekor qilish tugmalari */}
                            <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                              <button
                                type="submit"
                                style={{
                                  flex: 1,
                                  height: 48,
                                  borderRadius: 14,
                                  border: "none",
                                  background: `linear-gradient(135deg, ${palette.accent}, #A27C49)`,
                                  color: palette.accentText,
                                  fontSize: 14,
                                  fontWeight: 800,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  gap: 8,
                                  cursor: "pointer",
                                }}
                              >
                                <Check size={17} />
                                <span>{editingId ? t.admin.saveChanges : t.admin.createProduct}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setStudioOpen(false)}
                                style={{
                                  height: 48,
                                  padding: "0 20px",
                                  borderRadius: 14,
                                  border: `1px solid ${palette.border}`,
                                  background: palette.bgSoft,
                                  color: palette.text,
                                  fontSize: 13.5,
                                  fontWeight: 700,
                                  cursor: "pointer",
                                }}
                              >
                                {t.admin.cancel}
                              </button>
                            </div>
                          </form>

                          {/* O'ng: JONLI DO'KON KARTASI KO'RINISHI (LIVE PREVIEW) */}
                          <div
                            style={{
                              padding: 20,
                              borderRadius: 22,
                              background: palette.bgSoft,
                              border: `1px dashed ${palette.borderStrong}`,
                            }}
                          >
                            <div
                              style={{
                                fontSize: 11,
                                fontWeight: 800,
                                letterSpacing: "0.14em",
                                color: palette.accent,
                                marginBottom: 14,
                                display: "flex",
                                alignItems: "center",
                                gap: 6,
                              }}
                            >
                              <ImageIcon size={14} />
                              <span>{t.admin.livePreview}</span>
                            </div>

                            <ProductCard
                              previewMode={true}
                              product={{
                                id: "preview",
                                name: productForm.name || "Milano Cloud Sofa",
                                price: Number(productForm.price) || 1250,
                                category: productForm.category,
                                badge: productForm.badge || "NEW",
                                inStock: productForm.inStock,
                                image: productForm.image || PRESET_IMAGES[0].url,
                                description:
                                  productForm.description ||
                                  "Mahsulot haqida yozgan izohingiz do'konda aynan shu ko'rinishda aks etadi.",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* MAHSULOTLAR RO'YXATI (GRID YOKI LIST) */}
                {viewMode === "grid" ? (
                  <div className="verra-os-products-grid">
                    {filteredAdminProducts.map((item) => (
                      <motion.div
                        layout
                        key={item.id}
                        style={{
                          borderRadius: 22,
                          background: palette.surface,
                          border: `1px solid ${palette.border}`,
                          overflow: "hidden",
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        <div style={{ position: "relative", height: 190, background: palette.bgSoft }}>
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              top: 12,
                              left: 12,
                              padding: "5px 10px",
                              borderRadius: 99,
                              background: "rgba(12,12,15,0.75)",
                              color: palette.accent,
                              fontSize: 10.5,
                              fontWeight: 800,
                            }}
                          >
                            {t.common[item.category] || item.category}
                          </span>
                          <span
                            style={{
                              position: "absolute",
                              bottom: 12,
                              right: 12,
                              padding: "5px 11px",
                              borderRadius: 10,
                              background: "rgba(12,12,15,0.82)",
                              color: "#FFFFFF",
                              fontSize: 14,
                              fontWeight: 800,
                            }}
                          >
                            ${Number(item.price).toLocaleString()}
                          </span>
                        </div>

                        <div style={{ padding: 18, display: "flex", flexDirection: "column", flex: 1, gap: 8 }}>
                          <h3 style={{ fontSize: 16, fontWeight: 700 }}>{item.name}</h3>
                          <p
                            style={{
                              fontSize: 13,
                              color: palette.textMuted,
                              lineHeight: 1.5,
                              flex: 1,
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                            }}
                          >
                            {item.description}
                          </p>

                          {/* Tahrirlash va O'chirish (tasdiqlash bilan) */}
                          <div style={{ paddingTop: 12, borderTop: `1px solid ${palette.border}` }}>
                            {deleteConfirmId === item.id ? (
                              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                                <span style={{ fontSize: 12, fontWeight: 700, color: palette.danger }}>
                                  {ax.confirmDelete}
                                </span>
                                <div style={{ display: "flex", gap: 6 }}>
                                  <button
                                    onClick={() => {
                                      deleteProduct(item.id);
                                      setDeleteConfirmId(null);
                                    }}
                                    style={{
                                      padding: "6px 10px",
                                      borderRadius: 8,
                                      border: "none",
                                      background: palette.danger,
                                      color: "#FFFFFF",
                                      fontSize: 11.5,
                                      fontWeight: 700,
                                      cursor: "pointer",
                                    }}
                                  >
                                    {ax.yesDelete}
                                  </button>
                                  <button
                                    onClick={() => setDeleteConfirmId(null)}
                                    style={{
                                      padding: "6px 10px",
                                      borderRadius: 8,
                                      border: `1px solid ${palette.border}`,
                                      background: palette.bgSoft,
                                      color: palette.text,
                                      fontSize: 11.5,
                                      cursor: "pointer",
                                    }}
                                  >
                                    <X size={13} />
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                                <button
                                  onClick={() => openEditStudio(item)}
                                  style={{
                                    height: 38,
                                    borderRadius: 11,
                                    border: `1px solid ${palette.borderStrong}`,
                                    background: `${palette.accent}18`,
                                    color: palette.accent,
                                    fontSize: 12.5,
                                    fontWeight: 700,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 6,
                                    cursor: "pointer",
                                  }}
                                >
                                  <Edit3 size={14} />
                                  <span>{t.admin.edit}</span>
                                </button>
                                <button
                                  onClick={() => setDeleteConfirmId(item.id)}
                                  style={{
                                    height: 38,
                                    borderRadius: 11,
                                    border: `1px solid ${palette.border}`,
                                    background: "rgba(239,68,68,0.1)",
                                    color: palette.danger,
                                    fontSize: 12.5,
                                    fontWeight: 700,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 6,
                                    cursor: "pointer",
                                  }}
                                >
                                  <Trash2 size={14} />
                                  <span>{t.admin.delete}</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  /* IXCHAM JADVAL (LIST) KO'RINISHI */
                  <div
                    style={{
                      borderRadius: 22,
                      background: palette.surface,
                      border: `1px solid ${palette.border}`,
                      overflowX: "auto",
                    }}
                  >
                    <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 680 }}>
                      <thead>
                        <tr style={{ borderBottom: `1px solid ${palette.border}`, textAlign: "left", fontSize: 12, color: palette.textMuted }}>
                          <th style={{ padding: "14px 18px" }}>{t.admin.productName}</th>
                          <th style={{ padding: "14px 18px" }}>{t.admin.productCategory}</th>
                          <th style={{ padding: "14px 18px" }}>{t.admin.productPrice}</th>
                          <th style={{ padding: "14px 18px", textAlign: "right" }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAdminProducts.map((item) => (
                          <tr key={item.id} style={{ borderBottom: `1px solid ${palette.border}` }}>
                            <td style={{ padding: "12px 18px" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  style={{ width: 48, height: 48, borderRadius: 10, objectFit: "cover" }}
                                />
                                <div>
                                  <div style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</div>
                                  <div style={{ fontSize: 12, color: palette.textMuted, maxWidth: 280, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                    {item.description}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td style={{ padding: "12px 18px", fontSize: 13 }}>
                              {t.common[item.category] || item.category}
                            </td>
                            <td style={{ padding: "12px 18px", fontWeight: 800, color: palette.accent }}>
                              ${Number(item.price).toLocaleString()}
                            </td>
                            <td style={{ padding: "12px 18px", textAlign: "right" }}>
                              <div style={{ display: "inline-flex", gap: 8 }}>
                                <button
                                  onClick={() => openEditStudio(item)}
                                  style={{
                                    padding: "7px 12px",
                                    borderRadius: 9,
                                    border: `1px solid ${palette.borderStrong}`,
                                    background: `${palette.accent}18`,
                                    color: palette.accent,
                                    fontSize: 12,
                                    fontWeight: 700,
                                    cursor: "pointer",
                                  }}
                                >
                                  {t.admin.edit}
                                </button>
                                <button
                                  onClick={() => deleteProduct(item.id)}
                                  style={{
                                    padding: "7px 12px",
                                    borderRadius: 9,
                                    border: "none",
                                    background: "rgba(239,68,68,0.14)",
                                    color: palette.danger,
                                    fontSize: 12,
                                    fontWeight: 700,
                                    cursor: "pointer",
                                  }}
                                >
                                  {t.admin.delete}
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>
            )}

            {/* ==================== TAB 3: BUYURTMALAR CRM ==================== */}
            {activeTab === "orders" && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                style={{ display: "grid", gap: 18 }}
              >
                {/* Status filtrlari */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["all", "new", "processing", "completed", "cancelled"].map((stKey) => {
                    const active = orderStatusFilter === stKey;
                    return (
                      <button
                        key={stKey}
                        onClick={() => setOrderStatusFilter(stKey)}
                        style={{
                          padding: "9px 15px",
                          borderRadius: 12,
                          border: `1px solid ${active ? palette.accent : palette.border}`,
                          background: active ? palette.accent : palette.surface,
                          color: active ? palette.accentText : palette.text,
                          fontSize: 13,
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        {stKey === "all" ? t.common.all : statusMeta[stKey].label}
                      </button>
                    );
                  })}
                </div>

                {filteredOrders.length === 0 ? (
                  <div
                    style={{
                      padding: "64px 24px",
                      borderRadius: 24,
                      background: palette.surface,
                      border: `1px dashed ${palette.borderStrong}`,
                      textAlign: "center",
                      color: palette.textMuted,
                    }}
                  >
                    <ShoppingBag size={40} opacity={0.4} style={{ marginBottom: 12 }} />
                    <p style={{ fontSize: 15 }}>{ax.noOrdersYet}</p>
                  </div>
                ) : (
                  <div style={{ display: "grid", gap: 16 }}>
                    {filteredOrders.map((order) => {
                      const sm = statusMeta[order.status] || statusMeta.new;
                      return (
                        <div
                          key={order.id}
                          style={{
                            padding: 24,
                            borderRadius: 24,
                            background: palette.surface,
                            border: `1px solid ${palette.border}`,
                            display: "grid",
                            gap: 16,
                          }}
                        >
                          {/* Buyurtma sarlavha qatori */}
                          <div
                            style={{
                              display: "flex",
                              flexWrap: "wrap",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: 12,
                              paddingBottom: 14,
                              borderBottom: `1px solid ${palette.border}`,
                            }}
                          >
                            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
                              <span style={{ fontSize: 17, fontWeight: 800, color: palette.accent }}>
                                #{order.id}
                              </span>
                              <span
                                style={{
                                  padding: "4px 11px",
                                  borderRadius: 99,
                                  background: sm.bg,
                                  color: sm.color,
                                  fontSize: 12,
                                  fontWeight: 800,
                                }}
                              >
                                {sm.label}
                              </span>
                              <span
                                style={{
                                  padding: "4px 10px",
                                  borderRadius: 99,
                                  background: order.sentToTelegram
                                    ? "rgba(34,197,94,0.12)"
                                    : palette.bgSoft,
                                  color: order.sentToTelegram ? palette.success : palette.textMuted,
                                  fontSize: 11.5,
                                  fontWeight: 700,
                                }}
                              >
                                {order.sentToTelegram ? ax.tgSentBadge : ax.tgNotSentBadge}
                              </span>
                              <span style={{ fontSize: 12.5, color: palette.textMuted, display: "inline-flex", alignItems: "center", gap: 5 }}>
                                <Clock size={13} />
                                {order.date}
                              </span>
                            </div>

                            {/* Statusni o'zgartirish va Telegramga qayta yuborish */}
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              <select
                                value={order.status}
                                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                className="verra-os-input"
                                style={{ width: "auto", padding: "7px 12px", fontSize: 12.5, cursor: "pointer" }}
                              >
                                <option value="new">{ax.statusNew}</option>
                                <option value="processing">{ax.statusProcessing}</option>
                                <option value="completed">{ax.statusCompleted}</option>
                                <option value="cancelled">{ax.statusCancelled}</option>
                              </select>

                              <button
                                onClick={() => handleResendOrder(order)}
                                title={ax.resendTg}
                                style={{
                                  height: 36,
                                  padding: "0 12px",
                                  borderRadius: 10,
                                  border: `1px solid ${palette.borderStrong}`,
                                  background: `${palette.accent}18`,
                                  color: palette.accent,
                                  fontSize: 12,
                                  fontWeight: 700,
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: 6,
                                  cursor: "pointer",
                                }}
                              >
                                <Send size={13} />
                                <span className="hide-mobile">TG</span>
                              </button>
                            </div>
                          </div>

                          {/* Mijoz ma'lumotlari */}
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 20, fontSize: 13.5 }}>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                              <User size={15} color={palette.accent} />
                              <strong>{order.customer.name}</strong>
                            </span>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                              <Phone size={15} color={palette.accent} />
                              <span>{order.customer.phone}</span>
                            </span>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: 7, color: palette.textMuted }}>
                              <MapPin size={15} color={palette.accent} />
                              <span>{order.customer.address}</span>
                            </span>
                          </div>

                          {/* Buyurtmadagi mahsulotlar */}
                          <div style={{ display: "grid", gap: 8 }}>
                            {order.items.map((prod) => (
                              <div
                                key={prod.id}
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  padding: "10px 14px",
                                  borderRadius: 13,
                                  background: palette.bgSoft,
                                }}
                              >
                                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                  <img
                                    src={prod.image}
                                    alt={prod.name}
                                    style={{ width: 42, height: 42, borderRadius: 9, objectFit: "cover" }}
                                  />
                                  <div>
                                    <div style={{ fontSize: 14, fontWeight: 700 }}>{prod.name}</div>
                                    <div style={{ fontSize: 12, color: palette.textMuted }}>
                                      {prod.qty} x ${Number(prod.price).toLocaleString()}
                                    </div>
                                  </div>
                                </div>
                                <div style={{ fontWeight: 800 }}>
                                  ${(prod.qty * prod.price).toLocaleString()}
                                </div>
                              </div>
                            ))}
                          </div>

                          <div style={{ display: "flex", justifyContent: "flex-end", fontSize: 18, fontWeight: 800, color: palette.accent }}>
                            {t.common.total}: ${Number(order.total).toLocaleString()}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}

            {/* ==================== TAB 4: TELEGRAM BOT LABORATORIYASI ==================== */}
            {activeTab === "telegram" && (
              <motion.div
                key="telegram"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="verra-os-tg-grid"
              >
                {/* Chap blok: Bot Token va Chat ID sozlamalari */}
                <div
                  style={{
                    padding: 28,
                    borderRadius: 26,
                    background: palette.surface,
                    border: `1px solid ${palette.borderStrong}`,
                    display: "grid",
                    gap: 20,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 7,
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: "0.14em",
                        color: palette.accent,
                        marginBottom: 8,
                      }}
                    >
                      <Terminal size={14} />
                      <span>TELEGRAM BOT API</span>
                    </div>
                    <h2 className="font-display" style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>
                      {t.admin.tgTitle}
                    </h2>
                    <p style={{ fontSize: 14, color: palette.textMuted, lineHeight: 1.65 }}>
                      {t.admin.tgDesc}
                    </p>
                  </div>

                  <form onSubmit={handleSaveTelegram} style={{ display: "grid", gap: 16 }}>
                    <div>
                      <label style={{ display: "block", fontSize: 12.5, fontWeight: 700, color: palette.textMuted, marginBottom: 6 }}>
                        {t.admin.tgToken}
                      </label>
                      <input
                        className="verra-os-input"
                        value={tgForm.botToken}
                        onChange={(e) => setTgForm({ ...tgForm, botToken: e.target.value })}
                        placeholder="7123456789:AAHxxxxxxxxxxxxxxxxxxxxxxxxx"
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: 12.5, fontWeight: 700, color: palette.textMuted, marginBottom: 6 }}>
                        {t.admin.tgChatId}
                      </label>
                      <input
                        className="verra-os-input"
                        value={tgForm.chatId}
                        onChange={(e) => setTgForm({ ...tgForm, chatId: e.target.value })}
                        placeholder="123456789 yoki -1001234567890"
                      />
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                      <button
                        type="submit"
                        style={{
                          flex: 1,
                          height: 48,
                          borderRadius: 13,
                          border: "none",
                          background: `linear-gradient(135deg, ${palette.accent}, #A27C49)`,
                          color: palette.accentText,
                          fontSize: 14,
                          fontWeight: 800,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 8,
                          cursor: "pointer",
                        }}
                      >
                        <CheckCircle2 size={17} />
                        <span>{t.admin.tgSave}</span>
                      </button>

                      <button
                        type="button"
                        disabled={tgTesting || !tgForm.botToken || !tgForm.chatId}
                        onClick={handleTestTelegram}
                        style={{
                          height: 48,
                          padding: "0 20px",
                          borderRadius: 13,
                          border: `1px solid ${palette.borderStrong}`,
                          background: palette.bgSoft,
                          color: palette.accent,
                          fontSize: 13.5,
                          fontWeight: 800,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                          cursor:
                            tgTesting || !tgForm.botToken || !tgForm.chatId
                              ? "not-allowed"
                              : "pointer",
                          opacity: !tgForm.botToken || !tgForm.chatId ? 0.5 : 1,
                        }}
                      >
                        <Send size={15} />
                        <span>{tgTesting ? "..." : t.admin.tgTest}</span>
                      </button>
                    </div>
                  </form>

                  {/* 4 qadamli ulash qo'llanmasi */}
                  <div
                    style={{
                      padding: 18,
                      borderRadius: 18,
                      background: palette.bgSoft,
                      border: `1px solid ${palette.border}`,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 12 }}>
                      {ax.tgGuideTitle}
                    </h4>
                    <ol style={{ paddingLeft: 18, display: "grid", gap: 8, fontSize: 13, color: palette.textMuted, lineHeight: 1.55 }}>
                      {ax.tgSteps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* O'ng blok: Jonli Telegram chat ko'rinishi (Simulator Preview) */}
                <div
                  style={{
                    padding: 24,
                    borderRadius: 26,
                    background: palette.surface,
                    border: `1px solid ${palette.border}`,
                    display: "grid",
                    gap: 16,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 style={{ fontSize: 15, fontWeight: 800 }}>{ax.tgPreviewTitle}</h3>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: 99,
                        fontSize: 11,
                        fontWeight: 800,
                        background:
                          tgConfig.botToken && tgConfig.chatId
                            ? "rgba(34,197,94,0.14)"
                            : "rgba(239,68,68,0.14)",
                        color:
                          tgConfig.botToken && tgConfig.chatId ? palette.success : palette.danger,
                      }}
                    >
                      {tgConfig.botToken && tgConfig.chatId ? "CONNECTED" : "NOT CONFIGURED"}
                    </span>
                  </div>

                  {/* Mini Telegram Chat oynasi */}
                  <div
                    style={{
                      padding: 20,
                      borderRadius: 20,
                      background: theme === "dark" ? "#0E1621" : "#E5EEF7",
                      border: `1px solid ${palette.border}`,
                      fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                    }}
                  >
                    <div
                      style={{
                        padding: 16,
                        borderRadius: "16px 16px 16px 4px",
                        background: theme === "dark" ? "#182533" : "#FFFFFF",
                        color: theme === "dark" ? "#F3F6FA" : "#141416",
                        fontSize: 12.5,
                        lineHeight: 1.65,
                        boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                      }}
                    >
                      <div>🛋 <strong>YANGI BUYURTMA — VERRA STUDIO</strong></div>
                      <div style={{ opacity: 0.4 }}>━━━━━━━━━━━━━━━━━━━━</div>
                      <div>🆔 <strong>Buyurtma ID:</strong> #VR-849201</div>
                      <div>👤 <strong>Mijoz:</strong> Azizbek Karimov</div>
                      <div>📞 <strong>Telefon:</strong> +998 90 123 45 67</div>
                      <div>📍 <strong>Manzil:</strong> Toshkent, Amir Temur 45</div>
                      <div style={{ opacity: 0.4 }}>━━━━━━━━━━━━━━━━━━━━</div>
                      <div>📦 <strong>Mahsulotlar:</strong></div>
                      <div>1. Milano Cloud Modular Sofa (1 x $1,850)</div>
                      <div style={{ opacity: 0.4 }}>━━━━━━━━━━━━━━━━━━━━</div>
                      <div>💰 <strong>JAMI SUMMA: $1,850</strong></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ==================== MOBIL SIDEBAR DRAWER ==================== */}
      <AnimatePresence>
        {mobileSidebar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileSidebar(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 400,
              background: "rgba(0,0,0,0.65)",
              backdropFilter: "blur(6px)",
              display: "flex",
            }}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 280,
                height: "100%",
                background: palette.surface,
                padding: 20,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <span style={{ fontWeight: 800, letterSpacing: "0.1em" }}>VERRA OS</span>
                  <button
                    onClick={() => setMobileSidebar(false)}
                    style={{ border: "none", background: "transparent", color: palette.text, cursor: "pointer" }}
                  >
                    <X size={20} />
                  </button>
                </div>
                <div style={{ display: "grid", gap: 8 }}>
                  {sidebarItems.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setMobileSidebar(false);
                        }}
                        style={{
                          padding: "12px 14px",
                          borderRadius: 12,
                          border: "none",
                          background: active ? `${palette.accent}22` : "transparent",
                          color: active ? palette.accent : palette.text,
                          fontWeight: 700,
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          textAlign: "left",
                        }}
                      >
                        <Icon size={18} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: "grid", gap: 8 }}>
                <button
                  onClick={() => navigate("/")}
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    border: `1px solid ${palette.border}`,
                    background: palette.bgSoft,
                    color: palette.text,
                    fontWeight: 700,
                  }}
                >
                  {t.admin.backToStore}
                </button>
                <button
                  onClick={() => {
                    logoutAdmin();
                    navigate("/");
                  }}
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    border: "none",
                    background: "rgba(239,68,68,0.14)",
                    color: palette.danger,
                    fontWeight: 700,
                  }}
                >
                  {t.nav.logout}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}