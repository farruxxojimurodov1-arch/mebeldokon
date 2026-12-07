import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Eye,
  Check,
  X,
  Sparkles,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useStore } from "../context/StoreContext";

// Agar rasm yuklanmasa zaxira sifatida chiqadigan sifatli rasm
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80";

export default function ProductCard({ product, index = 0, previewMode = false }) {
  const {
    palette,
    theme,
    lang,
    t,
    cart,
    addToCart,
    toggleFavorite,
    isFavorite,
  } = useStore();

  // Kartaning holatlari: tezkor ko'rish modali, "qo'shildi" effekti va rasm xatosi
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [imgSrc, setImgSrc] = useState(product?.image || FALLBACK_IMAGE);

  // Admin panelda rasm URL o'zgarganda jonli yangilanishi uchun
  useEffect(() => {
    setImgSrc(product?.image || FALLBACK_IMAGE);
  }, [product?.image]);

  // ESC bosilganda Tezkor ko'rish (Quick View) modalini yopish
  useEffect(() => {
    if (!quickViewOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setQuickViewOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickViewOpen]);

  if (!product) return null;

  const favored = !previewMode && isFavorite(product.id);
  const cartItem = !previewMode ? cart.find((item) => item.id === product.id) : null;
  const categoryLabel = t.common[product.category] || product.category || "Furniture";

  // Savatchaga qo'shish va qisqa vizual tasdiq ko'rsatish
  const handleAddToCart = (e) => {
    if (e) e.stopPropagation();
    if (previewMode) return;
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  // Sevimlilarga qo'shish / olib tashlash
  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    if (previewMode) return;
    toggleFavorite(product.id);
  };

  // Tezkor ko'rish oynasini ochish
  const openQuickView = () => {
    if (previewMode) return;
    setQuickViewOpen(true);
  };

  return (
    <>
      {/* Karta va Quick View modali uchun JSX ichidagi CSS */}
      <style>{`
        .verra-card-desc {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .verra-qv-grid {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
        }
        @media (max-width: 780px) {
          .verra-qv-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* ASOSIY MAHSULOT KARTASI */}
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.45,
          delay: Math.min(index * 0.06, 0.3),
          ease: [0.22, 1, 0.36, 1],
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative",
          borderRadius: 24,
          background: palette.surface,
          border: `1px solid ${hovered ? palette.borderStrong : palette.border}`,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          transform: hovered ? "translateY(-6px)" : "translateY(0)",
          boxShadow: hovered
            ? palette.shadow
            : theme === "dark"
            ? "0 10px 30px rgba(0,0,0,0.28)"
            : "0 10px 28px rgba(20,20,22,0.05)",
          transition:
            "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.35s ease",
        }}
      >
        {/* 1. RASM BLOKI VA USTIDAGI TUGMALAR */}
        <div
          onClick={openQuickView}
          style={{
            position: "relative",
            width: "100%",
            height: 265,
            overflow: "hidden",
            cursor: previewMode ? "default" : "pointer",
            background: palette.bgSoft,
          }}
        >
          <img
            src={imgSrc}
            alt={product.name}
            onError={() => setImgSrc(FALLBACK_IMAGE)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: hovered ? "scale(1.07)" : "scale(1)",
              transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />

          {/* Pastki nozik qoraytirma (matn va tugmalar aniq ko'rinishi uchun) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.52) 100%)",
              opacity: hovered ? 1 : 0.72,
              transition: "opacity 0.3s ease",
              pointerEvents: "none",
            }}
          />

          {/* Chap tepa: Badge (NEW, BESTSELLER, VIP) */}
          {product.badge && (
            <div
              style={{
                position: "absolute",
                top: 14,
                left: 14,
                padding: "6px 12px",
                borderRadius: 99,
                background: "rgba(12, 12, 15, 0.72)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                border: `1px solid ${palette.borderStrong}`,
                color: "#F5E4C8",
                fontSize: 10.5,
                fontWeight: 800,
                letterSpacing: "0.12em",
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <Sparkles size={11} color={palette.accent} />
              <span>{product.badge}</span>
            </div>
          )}

          {/* O'ng tepa: Sevimlilar (Heart) tugmasi */}
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={handleToggleFavorite}
            aria-label={t.common.favorites}
            style={{
              position: "absolute",
              top: 14,
              right: 14,
              width: 40,
              height: 40,
              borderRadius: 13,
              border: `1px solid ${
                favored ? palette.accent : "rgba(255,255,255,0.22)"
              }`,
              background: favored
                ? palette.accent
                : "rgba(12, 12, 15, 0.62)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              color: favored ? palette.accentText : "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: previewMode ? "default" : "pointer",
              transition: "background 0.25s ease, color 0.25s ease",
            }}
          >
            <Heart size={18} fill={favored ? "currentColor" : "none"} />
          </motion.button>

          {/* Pastki o'rtada: Hover bo'lganda chiqadigan Tezkor ko'rish (Quick View) tugmasi */}
          {!previewMode && (
            <div
              style={{
                position: "absolute",
                left: 14,
                right: 14,
                bottom: 14,
                display: "flex",
                justifyContent: "center",
                opacity: hovered ? 1 : 0,
                transform: hovered ? "translateY(0)" : "translateY(10px)",
                transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openQuickView();
                }}
                style={{
                  padding: "9px 18px",
                  borderRadius: 12,
                  border: "1px solid rgba(255,255,255,0.26)",
                  background: "rgba(12, 12, 15, 0.76)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  color: "#FFFFFF",
                  fontSize: 12.5,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  cursor: "pointer",
                }}
              >
                <Eye size={15} color={palette.accent} />
                <span>{t.common.quickView}</span>
              </button>
            </div>
          )}
        </div>

        {/* 2. MA'LUMOTLAR QISMI */}
        <div
          style={{
            padding: "20px 20px 22px",
            display: "flex",
            flexDirection: "column",
            flex: 1,
            gap: 10,
          }}
        >
          {/* Kategoriya va ombor holati */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: palette.accent,
              }}
            >
              {categoryLabel}
            </span>

            <span
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                color: product.inStock !== false ? palette.success : palette.textMuted,
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background:
                    product.inStock !== false ? palette.success : palette.accent,
                }}
              />
              {product.inStock !== false ? t.common.inStock : t.common.outStock}
            </span>
          </div>

          {/* Mahsulot nomi */}
          <h3
            onClick={openQuickView}
            style={{
              fontSize: 18,
              fontWeight: 700,
              lineHeight: 1.3,
              color: palette.text,
              cursor: previewMode ? "default" : "pointer",
            }}
          >
            {product.name || "Yangi mebel nomi"}
          </h3>

          {/* Qisqa izoh (2 qator bilan chegaralangan) */}
          <p
            className="verra-card-desc"
            style={{
              fontSize: 13.5,
              lineHeight: 1.55,
              color: palette.textMuted,
              flex: 1,
            }}
          >
            {product.description || "Mahsulot haqida batafsil izoh shu yerda ko'rinadi."}
          </p>

          {/* Pastki qator: Narx va Savatcha tugmasi */}
          <div
            style={{
              marginTop: 8,
              paddingTop: 14,
              borderTop: `1px solid ${palette.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  color: palette.textMuted,
                  fontWeight: 600,
                  marginBottom: 2,
                }}
              >
                {t.common.price}
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: palette.text,
                  letterSpacing: "-0.02em",
                }}
              >
                ${Number(product.price || 0).toLocaleString()}
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={handleAddToCart}
              style={{
                height: 44,
                padding: "0 16px",
                borderRadius: 13,
                border: "none",
                background: justAdded
                  ? palette.success
                  : cartItem
                  ? `${palette.accent}24`
                  : `linear-gradient(135deg, ${palette.accent}, #A67E4A)`,
                color: justAdded
                  ? "#FFFFFF"
                  : cartItem
                  ? palette.accent
                  : palette.accentText,
                outline: cartItem && !justAdded ? `1px solid ${palette.borderStrong}` : "none",
                fontSize: 13,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                gap: 7,
                cursor: previewMode ? "default" : "pointer",
                transition: "all 0.25s ease",
              }}
            >
              {justAdded ? (
                <>
                  <Check size={16} />
                  <span>{t.common.added}</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={16} />
                  <span>
                    {cartItem
                      ? `${t.common.inCart} (${cartItem.qty})`
                      : t.common.addToCart}
                  </span>
                </>
              )}
            </motion.button>
          </div>
        </div>
      </motion.article>

      {/* ==================== TEZKOR KO'RISH (QUICK VIEW) MODALI ==================== */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {quickViewOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setQuickViewOpen(false)}
                style={{
                  position: "fixed",
                  inset: 0,
                  zIndex: 950,
                  background: "rgba(0, 0, 0, 0.74)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 16,
                }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.93, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 16 }}
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  onClick={(e) => e.stopPropagation()}
                  className="verra-qv-grid"
                  style={{
                    position: "relative",
                    width: "100%",
                    maxWidth: 880,
                    maxHeight: "90vh",
                    overflowY: "auto",
                    borderRadius: 28,
                    background: palette.surface,
                    border: `1px solid ${palette.borderStrong}`,
                    boxShadow: palette.shadow,
                  }}
                >
                  {/* Yopish tugmasi */}
                  <button
                    onClick={() => setQuickViewOpen(false)}
                    aria-label="Close"
                    style={{
                      position: "absolute",
                      top: 16,
                      right: 16,
                      zIndex: 10,
                      width: 38,
                      height: 38,
                      borderRadius: 12,
                      border: `1px solid ${palette.border}`,
                      background: palette.surfaceGlass,
                      backdropFilter: "blur(10px)",
                      color: palette.text,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <X size={18} />
                  </button>

                  {/* Chap blok: Katta rasm */}
                  <div
                    style={{
                      minHeight: 340,
                      background: palette.bgSoft,
                      position: "relative",
                    }}
                  >
                    <img
                      src={imgSrc}
                      alt={product.name}
                      onError={() => setImgSrc(FALLBACK_IMAGE)}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                    {product.badge && (
                      <span
                        style={{
                          position: "absolute",
                          top: 18,
                          left: 18,
                          padding: "7px 14px",
                          borderRadius: 99,
                          background: "rgba(12,12,15,0.78)",
                          color: palette.accent,
                          fontSize: 11,
                          fontWeight: 800,
                          letterSpacing: "0.12em",
                        }}
                      >
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* O'ng blok: To'liq ma'lumotlar va harakatlar */}
                  <div
                    style={{
                      padding: "32px 28px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 20,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: 11.5,
                          fontWeight: 800,
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          color: palette.accent,
                          marginBottom: 8,
                        }}
                      >
                        {categoryLabel} • VERRA STUDIO
                      </div>

                      <h2
                        className="font-display"
                        style={{
                          fontSize: 34,
                          fontWeight: 700,
                          lineHeight: 1.12,
                          marginBottom: 14,
                          color: palette.text,
                        }}
                      >
                        {product.name}
                      </h2>

                      <div
                        style={{
                          fontSize: 28,
                          fontWeight: 800,
                          color: palette.accent,
                          marginBottom: 18,
                        }}
                      >
                        ${Number(product.price || 0).toLocaleString()}
                      </div>

                      <p
                        style={{
                          fontSize: 14.5,
                          lineHeight: 1.7,
                          color: palette.textMuted,
                          marginBottom: 22,
                        }}
                      >
                        {product.description}
                      </p>

                      {/* Kafolat va yetkazib berish afzalliklari */}
                      <div style={{ display: "grid", gap: 10 }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "10px 14px",
                            borderRadius: 12,
                            background: palette.bgSoft,
                            fontSize: 13,
                            color: palette.text,
                          }}
                        >
                          <ShieldCheck size={17} color={palette.accent} />
                          <span>
                            {lang === "uz"
                              ? "5 yillik rasmiy sifat kafolati"
                              : lang === "ru"
                              ? "Официальная гарантия качества 5 лет"
                              : "5-Year Official Craftsmanship Warranty"}
                          </span>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "10px 14px",
                            borderRadius: 12,
                            background: palette.bgSoft,
                            fontSize: 13,
                            color: palette.text,
                          }}
                        >
                          <Truck size={17} color={palette.accent} />
                          <span>
                            {lang === "uz"
                              ? "Toshkent bo'ylab bepul yetkazish va o'rnatish"
                              : lang === "ru"
                              ? "Бесплатная доставка и сборка по Ташкенту"
                              : "Complimentary White-Glove Delivery & Setup"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Modal pastki tugmalari */}
                    <div style={{ display: "flex", gap: 10 }}>
                      <button
                        onClick={handleAddToCart}
                        style={{
                          flex: 1,
                          height: 50,
                          borderRadius: 14,
                          border: "none",
                          background: justAdded
                            ? palette.success
                            : `linear-gradient(135deg, ${palette.accent}, #A27C49)`,
                          color: justAdded ? "#FFFFFF" : palette.accentText,
                          fontSize: 14.5,
                          fontWeight: 800,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 9,
                          cursor: "pointer",
                        }}
                      >
                        {justAdded ? <Check size={18} /> : <ShoppingBag size={18} />}
                        <span>
                          {justAdded ? t.common.added : t.common.addToCart}
                        </span>
                      </button>

                      <button
                        onClick={handleToggleFavorite}
                        style={{
                          width: 50,
                          height: 50,
                          borderRadius: 14,
                          border: `1px solid ${
                            favored ? palette.accent : palette.border
                          }`,
                          background: favored ? `${palette.accent}20` : palette.bgSoft,
                          color: favored ? palette.accent : palette.text,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <Heart size={20} fill={favored ? "currentColor" : "none"} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}