import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  X,
  Heart,
  Sparkles,
  ArrowUpDown,
  RotateCcw,
  CheckCircle2,
  LayoutGrid,
  Columns3,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

// Katalog sahifasi uchun 3 tildagi (UZ / RU / EN) matnlar
const CATALOG_TEXT = {
  uz: {
    eyebrow: "TO'LIQ KOLLEKSIYA • VERRA STUDIO",
    title: "Arxitekturaviy katalog",
    subtitle:
      "Har bir buyum tabiiy materiallar va zamonaviy ergonomika asosida yaratilgan. Qidiruv va filtrlar yordamida o'zingizga mos modelni toping.",
    searchPlaceholder: "Model nomi, material yoki izoh bo'yicha qidirish...",
    sortDefault: "Tavsiya etilgan",
    sortPriceAsc: "Narx: arzonidan qimmatiga",
    sortPriceDesc: "Narx: qimmatidan arzoniga",
    sortNameAsc: "Nomi bo'yicha (A — Z)",
    maxPrice: "Maksimal narx",
    onlyFavorites: "Sevimlilar",
    onlyInStock: "Sotuvda bor",
    found: "Topildi",
    items: "ta model",
    resetFilters: "Filtrlarni tozalash",
    emptyTitle: "Hech qanday mebel topilmadi",
    emptyDesc:
      "Qidiruv so'zini o'zgartirib ko'ring yoki narx va kategoriya filtrlarini tozalang.",
  },
  ru: {
    eyebrow: "ПОЛНАЯ КОЛЛЕКЦИЯ • VERRA STUDIO",
    title: "Архитектурный каталог",
    subtitle:
      "Каждый предмет создан из натуральных материалов с безупречной эргономикой. Используйте поиск и фильтры для подбора идеальной модели.",
    searchPlaceholder: "Поиск по названию, материалу или описанию...",
    sortDefault: "Рекомендуемые",
    sortPriceAsc: "Цена: по возрастанию",
    sortPriceDesc: "Цена: по убыванию",
    sortNameAsc: "По названию (A — Z)",
    maxPrice: "Максимальная цена",
    onlyFavorites: "Избранное",
    onlyInStock: "В наличии",
    found: "Найдено",
    items: "моделей",
    resetFilters: "Сбросить фильтры",
    emptyTitle: "Мебель не найдена",
    emptyDesc:
      "Попробуйте изменить поисковый запрос или сбросьте фильтры категории и цены.",
  },
  en: {
    eyebrow: "FULL COLLECTION • VERRA STUDIO",
    title: "Architectural Catalog",
    subtitle:
      "Every silhouette is crafted from certified natural materials and modern ergonomics. Filter by room, price, or search live.",
    searchPlaceholder: "Search by model name, material, or description...",
    sortDefault: "Featured",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
    sortNameAsc: "Name (A — Z)",
    maxPrice: "Max Price",
    onlyFavorites: "Favorites",
    onlyInStock: "In Stock",
    found: "Showing",
    items: "pieces",
    resetFilters: "Reset Filters",
    emptyTitle: "No matching furniture found",
    emptyDesc:
      "Try adjusting your search query or clearing the active category and price filters.",
  },
};

export default function Catalog() {
  const {
    palette,
    theme,
    lang,
    t,
    products,
    favorites,
    searchQuery,
    setSearchQuery,
  } = useStore();

  const [searchParams, setSearchParams] = useSearchParams();
  const ct = CATALOG_TEXT[lang] || CATALOG_TEXT.uz;

  // Bazadagi eng qimmat mahsulot narxini avtomatik aniqlash (slayder chegarasi uchun)
  const ceilingPrice = useMemo(() => {
    const highest = products.reduce(
      (max, item) => Math.max(max, Number(item.price) || 0),
      2500
    );
    return Math.ceil(highest / 100) * 100;
  }, [products]);

  // Filtr holatlari
  const [selectedCat, setSelectedCat] = useState(() => searchParams.get("cat") || "all");
  const [localSearch, setLocalSearch] = useState(() => searchQuery || "");
  const [maxPrice, setMaxPrice] = useState(ceilingPrice);
  const [sortBy, setSortBy] = useState("default");
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [gridCols, setGridCols] = useState(4); // 4 yoki 3 ustunli ko'rinish

  // Bosh sahifa yoki Footer'dan ?cat=... bilan o'tilganda kategoriyani sinxronlash
  useEffect(() => {
    const urlCat = searchParams.get("cat") || "all";
    setSelectedCat(urlCat);
  }, [searchParams]);

  // Yangi qimmat mahsulot qo'shilsa, maksimal narx chegarasini moslashtirish
  useEffect(() => {
    setMaxPrice((prev) => (prev < ceilingPrice && prev >= 2500 ? ceilingPrice : Math.min(prev, ceilingPrice)));
  }, [ceilingPrice]);

  // Global qidiruv bilan mahalliy qidiruvni uyg'unlashtirish
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  // Kategoriyalar ro'yxati va har biridagi mahsulotlar soni
  const categories = useMemo(() => {
    const keys = ["all", "sofa", "table", "chair", "bed", "cabinet", "lighting"];
    return keys.map((key) => ({
      id: key,
      label: t.common[key] || key,
      count:
        key === "all"
          ? products.length
          : products.filter((p) => p.category === key).length,
    }));
  }, [products, t]);

  // Kategoriya tanlanganda URL parametrini ham yangilash
  const handleCategoryChange = (catId) => {
    setSelectedCat(catId);
    if (catId === "all") {
      searchParams.delete("cat");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ cat: catId }, { replace: true });
    }
  };

  // Qidiruv matnini yangilash
  const handleSearchInput = (val) => {
    setLocalSearch(val);
    setSearchQuery(val);
  };

  // Barcha filtrlarni boshlang'ich holatga qaytarish
  const resetAllFilters = () => {
    handleCategoryChange("all");
    handleSearchInput("");
    setMaxPrice(ceilingPrice);
    setSortBy("default");
    setOnlyFavs(false);
    setOnlyInStock(false);
  };

  // Faol filtrlar borligini tekshirish
  const hasActiveFilters =
    selectedCat !== "all" ||
    localSearch.trim() !== "" ||
    maxPrice < ceilingPrice ||
    sortBy !== "default" ||
    onlyFavs ||
    onlyInStock;

  // Mahsulotlarni filtrlab va saralab olish
  const filteredProducts = useMemo(() => {
    const query = localSearch.trim().toLowerCase();

    const filtered = products.filter((item) => {
      // 1. Kategoriya tekshiruvi
      if (selectedCat !== "all" && item.category !== selectedCat) return false;

      // 2. Matnli qidiruv tekshiruvi
      if (query) {
        const matchName = item.name?.toLowerCase().includes(query);
        const matchDesc = item.description?.toLowerCase().includes(query);
        const matchCat = (t.common[item.category] || item.category)
          .toLowerCase()
          .includes(query);
        if (!matchName && !matchDesc && !matchCat) return false;
      }

      // 3. Maksimal narx tekshiruvi
      if (Number(item.price) > maxPrice) return false;

      // 4. Faqat sevimlilar filtri
      if (onlyFavs && !favorites.includes(item.id)) return false;

      // 5. Faqat sotuvda bor mahsulotlar
      if (onlyInStock && item.inStock === false) return false;

      return true;
    });

    // Saralash
    const sorted = [...filtered];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    return sorted;
  }, [products, selectedCat, localSearch, maxPrice, onlyFavs, onlyInStock, sortBy, favorites, t]);

  return (
    <div style={{ padding: "28px 0 40px" }}>
      {/* Katalog sahifasi uchun JSX ichidagi CSS */}
      <style>{`
        .verra-catalog-toolbar {
          display: grid;
          grid-template-columns: 1.4fr auto auto;
          gap: 14px;
          align-items: center;
        }
        .verra-catalog-subbar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }
        .verra-catalog-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }
        .verra-catalog-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .verra-cat-scroll {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 4px;
          scrollbar-width: none;
        }
        .verra-cat-scroll::-webkit-scrollbar {
          display: none;
        }
        .verra-range-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 190px;
          height: 5px;
          border-radius: 99px;
          background: ${palette.border};
          outline: none;
          cursor: pointer;
        }
        .verra-range-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: ${palette.accent};
          border: 2px solid ${palette.surface};
          box-shadow: 0 2px 8px rgba(0,0,0,0.35);
          cursor: pointer;
        }
        @media (max-width: 1180px) {
          .verra-catalog-grid-4 {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 900px) {
          .verra-catalog-toolbar {
            grid-template-columns: 1fr;
          }
          .verra-catalog-grid-4,
          .verra-catalog-grid-3 {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 600px) {
          .verra-catalog-grid-4,
          .verra-catalog-grid-3 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="verra-container">
        {/* 1. SAHIFA SARLAVHA BLOKI */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{
            padding: "36px 34px",
            borderRadius: 28,
            background: palette.surface,
            border: `1px solid ${palette.border}`,
            marginBottom: 28,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Orqa fondagi nozik oltin nur */}
          <div
            style={{
              position: "absolute",
              right: -80,
              top: -80,
              width: 300,
              height: 300,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${palette.accent}22 0%, transparent 70%)`,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "relative",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div style={{ maxWidth: 660 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.15em",
                  color: palette.accent,
                  marginBottom: 10,
                }}
              >
                <Sparkles size={13} />
                <span>{ct.eyebrow}</span>
              </div>
              <h1
                className="font-display"
                style={{
                  fontSize: "clamp(36px, 4.5vw, 54px)",
                  fontWeight: 700,
                  lineHeight: 1.08,
                  marginBottom: 12,
                }}
              >
                {ct.title}
              </h1>
              <p style={{ fontSize: 15, color: palette.textMuted, lineHeight: 1.65 }}>
                {ct.subtitle}
              </p>
            </div>

            {/* Topilgan mahsulotlar sanagichi */}
            <div
              style={{
                padding: "14px 20px",
                borderRadius: 16,
                background: palette.bgSoft,
                border: `1px solid ${palette.borderStrong}`,
                textAlign: "right",
              }}
            >
              <div style={{ fontSize: 11.5, color: palette.textMuted, fontWeight: 600 }}>
                {ct.found}
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, color: palette.accent }}>
                {filteredProducts.length}{" "}
                <span style={{ fontSize: 13, color: palette.text, fontWeight: 600 }}>
                  {ct.items}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2. QIDIRUV, SARALASH VA FILTRLAR PANELI */}
        <div
          style={{
            padding: 20,
            borderRadius: 24,
            background: palette.surface,
            border: `1px solid ${palette.border}`,
            marginBottom: 28,
            display: "grid",
            gap: 18,
          }}
        >
          {/* Yuqori qator: Qidiruv + Saralash + Tezkor tugmalar */}
          <div className="verra-catalog-toolbar">
            {/* Jonli qidiruv maydoni */}
            <div style={{ position: "relative" }}>
              <Search
                size={18}
                color={palette.accent}
                style={{
                  position: "absolute",
                  left: 16,
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                }}
              />
              <input
                type="text"
                value={localSearch}
                onChange={(e) => handleSearchInput(e.target.value)}
                placeholder={ct.searchPlaceholder}
                style={{
                  width: "100%",
                  height: 48,
                  padding: "0 42px 0 46px",
                  borderRadius: 14,
                  border: `1px solid ${palette.border}`,
                  background: palette.bgSoft,
                  color: palette.text,
                  fontSize: 14,
                  outline: "none",
                }}
              />
              {localSearch && (
                <button
                  onClick={() => handleSearchInput("")}
                  aria-label="Clear search"
                  style={{
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: 26,
                    height: 26,
                    borderRadius: 8,
                    border: "none",
                    background: palette.surface,
                    color: palette.textMuted,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Saralash tanlovi (Sort) */}
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <ArrowUpDown
                size={15}
                color={palette.accent}
                style={{
                  position: "absolute",
                  left: 14,
                  pointerEvents: "none",
                }}
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  height: 48,
                  padding: "0 18px 0 38px",
                  borderRadius: 14,
                  border: `1px solid ${palette.border}`,
                  background: palette.bgSoft,
                  color: palette.text,
                  fontSize: 13.5,
                  fontWeight: 600,
                  cursor: "pointer",
                  outline: "none",
                  width: "100%",
                }}
              >
                <option value="default">{ct.sortDefault}</option>
                <option value="price-asc">{ct.sortPriceAsc}</option>
                <option value="price-desc">{ct.sortPriceDesc}</option>
                <option value="name-asc">{ct.sortNameAsc}</option>
              </select>
            </div>

            {/* Sevimlilar + Sotuvda bor + Grid o'zgartirish */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button
                onClick={() => setOnlyFavs((prev) => !prev)}
                style={{
                  height: 48,
                  padding: "0 15px",
                  borderRadius: 14,
                  border: `1px solid ${onlyFavs ? palette.accent : palette.border}`,
                  background: onlyFavs ? `${palette.accent}22` : palette.bgSoft,
                  color: onlyFavs ? palette.accent : palette.text,
                  fontSize: 13,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  cursor: "pointer",
                }}
              >
                <Heart size={15} fill={onlyFavs ? "currentColor" : "none"} />
                <span>{ct.onlyFavorites}</span>
              </button>

              <button
                onClick={() => setOnlyInStock((prev) => !prev)}
                style={{
                  height: 48,
                  padding: "0 15px",
                  borderRadius: 14,
                  border: `1px solid ${onlyInStock ? palette.success : palette.border}`,
                  background: onlyInStock ? "rgba(34,197,94,0.14)" : palette.bgSoft,
                  color: onlyInStock ? palette.success : palette.text,
                  fontSize: 13,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  cursor: "pointer",
                }}
              >
                <CheckCircle2 size={15} />
                <span>{ct.onlyInStock}</span>
              </button>

              {/* Desktop ustunlar sonini (3 / 4) tanlash */}
              <div
                className="hide-mobile"
                style={{
                  display: "flex",
                  padding: 4,
                  borderRadius: 14,
                  background: palette.bgSoft,
                  border: `1px solid ${palette.border}`,
                }}
              >
                <button
                  onClick={() => setGridCols(4)}
                  title="4 ustun"
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    border: "none",
                    background: gridCols === 4 ? palette.accent : "transparent",
                    color: gridCols === 4 ? palette.accentText : palette.textMuted,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <LayoutGrid size={16} />
                </button>
                <button
                  onClick={() => setGridCols(3)}
                  title="3 ustun"
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    border: "none",
                    background: gridCols === 3 ? palette.accent : "transparent",
                    color: gridCols === 3 ? palette.accentText : palette.textMuted,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <Columns3 size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Pastki qator: Kategoriyalar va Narx slayderi */}
          <div
            className="verra-catalog-subbar"
            style={{
              paddingTop: 16,
              borderTop: `1px solid ${palette.border}`,
            }}
          >
            {/* Kategoriya tugmalari */}
            <div className="verra-cat-scroll">
              {categories.map((cat) => {
                const active = selectedCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    style={{
                      padding: "9px 15px",
                      borderRadius: 12,
                      border: `1px solid ${active ? palette.accent : palette.border}`,
                      background: active ? palette.accent : palette.bgSoft,
                      color: active ? palette.accentText : palette.text,
                      fontSize: 13,
                      fontWeight: 700,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <span>{cat.label}</span>
                    <span
                      style={{
                        fontSize: 11,
                        padding: "1px 7px",
                        borderRadius: 99,
                        background: active
                          ? "rgba(0,0,0,0.18)"
                          : theme === "dark"
                          ? "rgba(255,255,255,0.08)"
                          : "rgba(0,0,0,0.06)",
                      }}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Narx slayderi va Tozalash tugmasi */}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <SlidersHorizontal size={15} color={palette.accent} />
                <span style={{ fontSize: 12.5, color: palette.textMuted, fontWeight: 600 }}>
                  {ct.maxPrice}:{" "}
                  <strong style={{ color: palette.accent }}>
                    ${maxPrice.toLocaleString()}
                  </strong>
                </span>
                <input
                  type="range"
                  min={200}
                  max={ceilingPrice}
                  step={50}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="verra-range-slider"
                />
              </div>

              {hasActiveFilters && (
                <button
                  onClick={resetAllFilters}
                  style={{
                    padding: "8px 13px",
                    borderRadius: 10,
                    border: `1px solid ${palette.borderStrong}`,
                    background: "transparent",
                    color: palette.accent,
                    fontSize: 12.5,
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    cursor: "pointer",
                  }}
                >
                  <RotateCcw size={13} />
                  <span>{ct.resetFilters}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 3. MAHSULOTLAR PANJARASI YOKI BO'SH HOLAT */}
        <AnimatePresence mode="wait">
          {filteredProducts.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                padding: "72px 24px",
                borderRadius: 28,
                background: palette.surface,
                border: `1px dashed ${palette.borderStrong}`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  margin: "0 auto 16px",
                  borderRadius: 20,
                  background: `${palette.accent}1A`,
                  color: palette.accent,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Search size={28} />
              </div>
              <h3 className="font-display" style={{ fontSize: 30, fontWeight: 700, marginBottom: 8 }}>
                {ct.emptyTitle}
              </h3>
              <p style={{ fontSize: 14.5, color: palette.textMuted, maxWidth: 420, margin: "0 auto 24px" }}>
                {ct.emptyDesc}
              </p>
              <button
                onClick={resetAllFilters}
                style={{
                  padding: "13px 24px",
                  borderRadius: 14,
                  border: "none",
                  background: palette.accent,
                  color: palette.accentText,
                  fontSize: 14,
                  fontWeight: 800,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  cursor: "pointer",
                }}
              >
                <RotateCcw size={15} />
                <span>{ct.resetFilters}</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${selectedCat}-${gridCols}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={gridCols === 3 ? "verra-catalog-grid-3" : "verra-catalog-grid-4"}
            >
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}