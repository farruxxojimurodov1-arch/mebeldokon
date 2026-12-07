import React, { useState, useEffect, useMemo } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Heart,
  ShoppingBag,
  Sun,
  Moon,
  ShieldCheck,
  LogIn,
  LogOut,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  Send,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function Navbar() {
  const {
    theme,
    toggleTheme,
    palette,
    lang,
    setLang,
    t,
    products,
    cart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    cartCount,
    cartTotal,
    favoriteProducts,
    toggleFavorite,
    isAdmin,
    logoutAdmin,
    setLoginModalOpen,
    cartOpen,
    setCartOpen,
    favOpen,
    setFavOpen,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    submitOrder,
  } = useStore();

  const navigate = useNavigate();

  // Navbar skroll holati va mobil menyu
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Korzina ichidagi Telegram buyurtma formasi holatlari
  const [checkoutStep, setCheckoutStep] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [orderSuccessId, setOrderSuccessId] = useState(null);
  const [customerForm, setCustomerForm] = useState({
    name: "",
    phone: "+998 ",
    address: "",
    note: "",
  });

  // Sahifa pastga surilganda navbarga soya va ixcham ko'rinish berish
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ESC tugmasi bosilganda barcha ochiq modal/drawer oynalarni yopish
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setCartOpen(false);
        setFavOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setSearchOpen, setCartOpen, setFavOpen]);

  // Qidiruv natijalarini jonli filtrlash
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, searchQuery]);

  // 5 ta asosiy landing sahifa havolalari
  const navLinks = [
    { path: "/", label: t.nav.home },
    { path: "/catalog", label: t.nav.catalog },
    { path: "/services", label: t.nav.services },
    { path: "/about", label: t.nav.about },
    { path: "/contact", label: t.nav.contact },
  ];

  // Buyurtmani Telegram Botga yuborish funksiyasi
  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    if (!customerForm.name.trim() || !customerForm.phone.trim() || !customerForm.address.trim()) {
      return;
    }
    setIsSending(true);
    const result = await submitOrder(customerForm);
    setIsSending(false);
    setOrderSuccessId(result.orderId);
    setCustomerForm({ name: "", phone: "+998 ", address: "", note: "" });
  };

  // Korzinani yopishda formani boshlang'ich holatga qaytarish
  const closeCartDrawer = () => {
    setCartOpen(false);
    setTimeout(() => {
      setCheckoutStep(false);
      setOrderSuccessId(null);
    }, 300);
  };

  // Ikonkali dumaloq tugmalar uchun umumiy stil
  const iconBtnStyle = {
    position: "relative",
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
    transition: "all 0.25s ease",
  };

  // Kichik sanagich (badge) stili
  const badgeStyle = {
    position: "absolute",
    top: -6,
    right: -6,
    minWidth: 19,
    height: 19,
    padding: "0 5px",
    borderRadius: 99,
    background: palette.accent,
    color: palette.accentText,
    fontSize: 11,
    fontWeight: 800,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
  };

  return (
    <>
      {/* Navbar uchun maxsus JSX ichidagi responsive va hover stillar */}
      <style>{`
        .verra-nav-link {
          position: relative;
          font-size: 14px;
          font-weight: 500;
          padding: 8px 4px;
          color: ${palette.textMuted};
          transition: color 0.25s ease;
        }
        .verra-nav-link:hover,
        .verra-nav-link.active {
          color: ${palette.text};
        }
        .verra-nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0;
          height: 2px;
          border-radius: 2px;
          background: ${palette.accent};
          transition: width 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .verra-nav-link:hover::after,
        .verra-nav-link.active::after {
          width: 100%;
        }
        .verra-icon-btn:hover {
          border-color: ${palette.accent} !important;
          transform: translateY(-2px);
        }
        .verra-input {
          width: 100%;
          padding: 13px 16px;
          border-radius: 12px;
          border: 1px solid ${palette.border};
          background: ${palette.bgSoft};
          color: ${palette.text};
          font-size: 14px;
          outline: none;
          transition: border-color 0.25s ease;
        }
        .verra-input:focus {
          border-color: ${palette.accent};
        }
        @media (max-width: 1080px) {
          .verra-desktop-links {
            display: none !important;
          }
          .verra-mobile-trigger {
            display: flex !important;
          }
        }
        @media (min-width: 1081px) {
          .verra-mobile-trigger {
            display: none !important;
          }
        }
      `}</style>

      {/* ASOSIY STICKY HEADER */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: scrolled ? palette.surfaceGlass : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: `1px solid ${scrolled ? palette.border : "transparent"}`,
          transition: "all 0.35s ease",
        }}
      >
        <div
          className="verra-container"
          style={{
            height: scrolled ? 74 : 88,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            transition: "height 0.3s ease",
          }}
        >
          {/* Brend logotipi */}
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: `linear-gradient(135deg, ${palette.accent}, #7A5C35)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#0B0B0D",
                fontWeight: 900,
                fontSize: 18,
                letterSpacing: "-0.04em",
                boxShadow: "0 8px 20px rgba(200,169,126,0.28)",
              }}
            >
              V
            </div>
            <div>
              <div
                style={{
                  fontSize: 17,
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  lineHeight: 1.1,
                }}
              >
                VERRA STUDIO
              </div>
              <div
                style={{
                  fontSize: 9.5,
                  letterSpacing: "0.22em",
                  color: palette.accent,
                  fontWeight: 600,
                  marginTop: 2,
                }}
              >
                {t.brandSub}
              </div>
            </div>
          </Link>

          {/* 5 ta landing sahifa navigatsiya havolalari */}
          <nav
            className="verra-desktop-links"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 28,
            }}
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `verra-nav-link ${isActive ? "active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* O'ng tarafdagi boshqaruv tugmalari */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* 3 ta til almashtirgich: UZ | RU | EN */}
            <div
              className="hide-mobile"
              style={{
                display: "flex",
                alignItems: "center",
                padding: 3,
                borderRadius: 11,
                background: palette.surface,
                border: `1px solid ${palette.border}`,
              }}
            >
              {["uz", "ru", "en"].map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    onClick={() => setLang(code)}
                    style={{
                      padding: "6px 9px",
                      borderRadius: 8,
                      border: "none",
                      cursor: "pointer",
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      background: active ? palette.accent : "transparent",
                      color: active ? palette.accentText : palette.textMuted,
                      transition: "all 0.2s ease",
                    }}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            {/* Qidiruv (Live Search) tugmasi */}
            <button
              className="verra-icon-btn"
              style={iconBtnStyle}
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              title="Search"
            >
              <Search size={18} />
            </button>

            {/* Dark / Light rejim tugmasi */}
            <button
              className="verra-icon-btn"
              style={iconBtnStyle}
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              title={theme === "dark" ? "Light Mode" : "Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun size={18} color={palette.accent} />
              ) : (
                <Moon size={18} color={palette.accent} />
              )}
            </button>

            {/* Sevimlilar (Favorites / Izbranniy) tugmasi */}
            <button
              className="verra-icon-btn"
              style={iconBtnStyle}
              onClick={() => setFavOpen(true)}
              aria-label="Favorites"
              title={t.common.favorites}
            >
              <Heart
                size={18}
                fill={favoriteProducts.length > 0 ? palette.accent : "none"}
                color={favoriteProducts.length > 0 ? palette.accent : palette.text}
              />
              {favoriteProducts.length > 0 && (
                <span style={badgeStyle}>{favoriteProducts.length}</span>
              )}
            </button>

            {/* Korzina (Cart) tugmasi */}
            <button
              className="verra-icon-btn"
              style={iconBtnStyle}
              onClick={() => setCartOpen(true)}
              aria-label="Cart"
              title={t.common.cart}
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && <span style={badgeStyle}>{cartCount}</span>}
            </button>

            {/* Admin Panel yoki Login Modal tugmasi */}
            {isAdmin ? (
              <div className="hide-mobile" style={{ display: "flex", gap: 6 }}>
                <button
                  onClick={() => navigate("/admin")}
                  style={{
                    height: 40,
                    padding: "0 14px",
                    borderRadius: 12,
                    border: "none",
                    background: `linear-gradient(135deg, ${palette.accent}, #B68F5E)`,
                    color: palette.accentText,
                    fontSize: 13,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    cursor: "pointer",
                  }}
                >
                  <ShieldCheck size={16} />
                  <span>{t.nav.admin}</span>
                </button>
                <button
                  className="verra-icon-btn"
                  style={iconBtnStyle}
                  onClick={logoutAdmin}
                  title={t.nav.logout}
                >
                  <LogOut size={16} color={palette.danger} />
                </button>
              </div>
            ) : (
              <button
                className="hide-mobile"
                onClick={() => setLoginModalOpen(true)}
                style={{
                  height: 40,
                  padding: "0 15px",
                  borderRadius: 12,
                  border: `1px solid ${palette.borderStrong}`,
                  background: "transparent",
                  color: palette.text,
                  fontSize: 13,
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                }}
              >
                <LogIn size={15} color={palette.accent} />
                <span>{t.nav.login}</span>
              </button>
            )}

            {/* Mobil menyu tugmasi */}
            <button
              className="verra-mobile-trigger"
              style={{ ...iconBtnStyle }}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* ==================== 1. JONLI QIDIRUV (LIVE SEARCH) MODALI ==================== */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 500,
              background: "rgba(0,0,0,0.65)",
              backdropFilter: "blur(10px)",
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "center",
              padding: "90px 16px 24px",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: -24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: 680,
                borderRadius: 24,
                background: palette.surface,
                border: `1px solid ${palette.borderStrong}`,
                boxShadow: palette.shadow,
                overflow: "hidden",
              }}
            >
              {/* Qidiruv maydoni */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "18px 22px",
                  borderBottom: `1px solid ${palette.border}`,
                }}
              >
                <Search size={20} color={palette.accent} />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.nav.searchPlaceholder}
                  style={{
                    flex: 1,
                    border: "none",
                    background: "transparent",
                    color: palette.text,
                    fontSize: 16,
                    outline: "none",
                  }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    style={{
                      border: "none",
                      background: palette.bgSoft,
                      color: palette.textMuted,
                      padding: "4px 10px",
                      borderRadius: 8,
                      fontSize: 12,
                      cursor: "pointer",
                    }}
                  >
                    {t.common.clear}
                  </button>
                )}
                <button
                  onClick={() => setSearchOpen(false)}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: palette.textMuted,
                    cursor: "pointer",
                    display: "flex",
                  }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Qidiruv natijalari ro'yxati */}
              <div style={{ maxHeight: 420, overflowY: "auto", padding: 16 }}>
                {searchResults.length === 0 ? (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "40px 16px",
                      color: palette.textMuted,
                      fontSize: 14,
                    }}
                  >
                    {t.common.searchEmpty}
                  </div>
                ) : (
                  <div style={{ display: "grid", gap: 10 }}>
                    {searchResults.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          padding: 10,
                          borderRadius: 16,
                          background: palette.bgSoft,
                          border: `1px solid ${palette.border}`,
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{
                            width: 64,
                            height: 64,
                            borderRadius: 12,
                            objectFit: "cover",
                            flexShrink: 0,
                          }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div
                            style={{
                              fontWeight: 700,
                              fontSize: 15,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {item.name}
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              color: palette.textMuted,
                              marginTop: 2,
                            }}
                          >
                            ${item.price.toLocaleString()} • {t.common[item.category] || item.category}
                          </div>
                        </div>
                        <button
                          onClick={() => addToCart(item)}
                          style={{
                            padding: "8px 14px",
                            borderRadius: 10,
                            border: "none",
                            background: palette.accent,
                            color: palette.accentText,
                            fontSize: 12,
                            fontWeight: 700,
                            cursor: "pointer",
                            flexShrink: 0,
                          }}
                        >
                          + {t.common.addToCart}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Katalogga o'tish tugmasi */}
              <div
                style={{
                  padding: "12px 20px",
                  borderTop: `1px solid ${palette.border}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: palette.bgSoft,
                }}
              >
                <span style={{ fontSize: 12, color: palette.textMuted }}>
                  {searchResults.length} / {products.length}
                </span>
                <button
                  onClick={() => {
                    setSearchOpen(false);
                    navigate("/catalog");
                  }}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: palette.accent,
                    fontSize: 13,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    cursor: "pointer",
                  }}
                >
                  <span>{t.common.viewAll}</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== 2. SEVIMLILAR (FAVORITES / IZBRANNIY) DRAWER ==================== */}
      <AnimatePresence>
        {favOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFavOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 500,
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(6px)",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: 430,
                height: "100%",
                background: palette.surface,
                borderLeft: `1px solid ${palette.border}`,
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Sarlavha */}
              <div
                style={{
                  padding: "22px 24px",
                  borderBottom: `1px solid ${palette.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Heart size={20} color={palette.accent} fill={palette.accent} />
                  <h3 style={{ fontSize: 18, fontWeight: 700 }}>
                    {t.common.favorites} ({favoriteProducts.length})
                  </h3>
                </div>
                <button
                  onClick={() => setFavOpen(false)}
                  style={{ ...iconBtnStyle, width: 36, height: 36 }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Sevimli mahsulotlar ro'yxati */}
              <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
                {favoriteProducts.length === 0 ? (
                  <div
                    style={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      color: palette.textMuted,
                      gap: 12,
                    }}
                  >
                    <Heart size={42} strokeWidth={1.3} opacity={0.4} />
                    <p style={{ fontSize: 15 }}>{t.common.emptyFav}</p>
                  </div>
                ) : (
                  <div style={{ display: "grid", gap: 14 }}>
                    {favoriteProducts.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          display: "flex",
                          gap: 14,
                          padding: 12,
                          borderRadius: 16,
                          background: palette.bgSoft,
                          border: `1px solid ${palette.border}`,
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{
                            width: 78,
                            height: 78,
                            borderRadius: 12,
                            objectFit: "cover",
                          }}
                        />
                        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                            <div style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</div>
                            <button
                              onClick={() => toggleFavorite(item.id)}
                              style={{
                                border: "none",
                                background: "transparent",
                                color: palette.textMuted,
                                cursor: "pointer",
                              }}
                              title="Remove"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              marginTop: 8,
                            }}
                          >
                            <span style={{ fontWeight: 800, color: palette.accent }}>
                              ${item.price.toLocaleString()}
                            </span>
                            <button
                              onClick={() => addToCart(item)}
                              style={{
                                padding: "6px 12px",
                                borderRadius: 9,
                                border: "none",
                                background: palette.accent,
                                color: palette.accentText,
                                fontSize: 12,
                                fontWeight: 700,
                                cursor: "pointer",
                              }}
                            >
                              + {t.common.addToCart}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== 3. KORZINA VA TELEGRAM CHECKOUT DRAWER ==================== */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCartDrawer}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 500,
              background: "rgba(0,0,0,0.65)",
              backdropFilter: "blur(6px)",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: 460,
                height: "100%",
                background: palette.surface,
                borderLeft: `1px solid ${palette.border}`,
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Korzina sarlavhasi */}
              <div
                style={{
                  padding: "22px 24px",
                  borderBottom: `1px solid ${palette.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <ShoppingBag size={20} color={palette.accent} />
                  <h3 style={{ fontSize: 18, fontWeight: 700 }}>
                    {t.common.cart} ({cartCount})
                  </h3>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {cart.length > 0 && !checkoutStep && (
                    <button
                      onClick={clearCart}
                      style={{
                        border: `1px solid ${palette.border}`,
                        background: "transparent",
                        color: palette.textMuted,
                        padding: "0 10px",
                        borderRadius: 10,
                        fontSize: 12,
                        cursor: "pointer",
                      }}
                    >
                      {t.common.clear}
                    </button>
                  )}
                  <button
                    onClick={closeCartDrawer}
                    style={{ ...iconBtnStyle, width: 36, height: 36 }}
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Korzina asosiy qismi: Muvaffaqiyatli / Buyurtma formasi / Mahsulotlar */}
              <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
                {orderSuccessId ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      padding: 20,
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: "50%",
                        background: "rgba(34,197,94,0.14)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <CheckCircle2 size={38} color={palette.success} />
                    </div>
                    <h4 style={{ fontSize: 22, fontWeight: 800 }}>
                      {lang === "uz"
                        ? "Buyurtmangiz qabul qilindi!"
                        : lang === "ru"
                        ? "Ваш заказ принят!"
                        : "Order Confirmed!"}
                    </h4>
                    <p style={{ color: palette.textMuted, fontSize: 14, lineHeight: 1.6 }}>
                      ID: <strong style={{ color: palette.accent }}>#{orderSuccessId}</strong>
                      <br />
                      {lang === "uz"
                        ? "Tez orada menejerimiz siz bilan bog'lanadi."
                        : lang === "ru"
                        ? "Наш менеджер свяжется с вами в ближайшее время."
                        : "Our specialist will contact you shortly."}
                    </p>
                    <button
                      onClick={closeCartDrawer}
                      style={{
                        marginTop: 10,
                        padding: "12px 26px",
                        borderRadius: 12,
                        border: "none",
                        background: palette.accent,
                        color: palette.accentText,
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      OK
                    </button>
                  </motion.div>
                ) : cart.length === 0 ? (
                  <div
                    style={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      color: palette.textMuted,
                      gap: 12,
                    }}
                  >
                    <ShoppingBag size={46} strokeWidth={1.3} opacity={0.4} />
                    <p style={{ fontSize: 15 }}>{t.common.emptyCart}</p>
                  </div>
                ) : checkoutStep ? (
                  /* TELEGRAM BOTGA BUYURTMA YUBORISH FORMASI */
                  <form id="verra-checkout-form" onSubmit={handleOrderSubmit} style={{ display: "grid", gap: 14 }}>
                    <div
                      style={{
                        padding: 14,
                        borderRadius: 14,
                        background: palette.bgSoft,
                        border: `1px solid ${palette.borderStrong}`,
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        fontSize: 13,
                      }}
                    >
                      <Send size={18} color={palette.accent} />
                      <span>
                        {lang === "uz"
                          ? "Buyurtma avtomatik ravishda Telegram Botga yuboriladi."
                          : lang === "ru"
                          ? "Заказ будет автоматически отправлен в Telegram Bot."
                          : "Your order will be dispatched directly to our Telegram Bot."}
                      </span>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6, color: palette.textMuted }}>
                        {t.common.customerName} *
                      </label>
                      <input
                        required
                        className="verra-input"
                        value={customerForm.name}
                        onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })}
                        placeholder="Azizbek Karimov"
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6, color: palette.textMuted }}>
                        {t.common.customerPhone} *
                      </label>
                      <input
                        required
                        className="verra-input"
                        value={customerForm.phone}
                        onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })}
                        placeholder="+998 90 123 45 67"
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6, color: palette.textMuted }}>
                        {t.common.customerAddress} *
                      </label>
                      <input
                        required
                        className="verra-input"
                        value={customerForm.address}
                        onChange={(e) => setCustomerForm({ ...customerForm, address: e.target.value })}
                        placeholder="Toshkent, Amir Temur ko'chasi 45"
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6, color: palette.textMuted }}>
                        {t.common.customerNote}
                      </label>
                      <textarea
                        rows={3}
                        className="verra-input"
                        value={customerForm.note}
                        onChange={(e) => setCustomerForm({ ...customerForm, note: e.target.value })}
                        placeholder="..."
                        style={{ resize: "none" }}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setCheckoutStep(false)}
                      style={{
                        border: "none",
                        background: "transparent",
                        color: palette.textMuted,
                        fontSize: 13,
                        cursor: "pointer",
                        textAlign: "left",
                        padding: "4px 0",
                      }}
                    >
                      ← {lang === "uz" ? "Savatchaga qaytish" : lang === "ru" ? "Назад к корзине" : "Back to cart"}
                    </button>
                  </form>
                ) : (
                  /* SAVATCHADAGI MAHSULOTLAR RO'YXATI */
                  <div style={{ display: "grid", gap: 14 }}>
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          display: "flex",
                          gap: 14,
                          padding: 12,
                          borderRadius: 16,
                          background: palette.bgSoft,
                          border: `1px solid ${palette.border}`,
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{
                            width: 76,
                            height: 76,
                            borderRadius: 12,
                            objectFit: "cover",
                          }}
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                            <div style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</div>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              style={{
                                border: "none",
                                background: "transparent",
                                color: palette.danger,
                                cursor: "pointer",
                              }}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <div style={{ fontSize: 13, color: palette.accent, fontWeight: 700, marginTop: 4 }}>
                            ${(item.price * item.qty).toLocaleString()}
                          </div>

                          {/* Miqdor (- / +) boshqaruvi */}
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 12,
                              marginTop: 10,
                              padding: "4px 8px",
                              borderRadius: 10,
                              background: palette.surface,
                              border: `1px solid ${palette.border}`,
                            }}
                          >
                            <button
                              onClick={() => updateCartQty(item.id, -1)}
                              style={{ border: "none", background: "transparent", color: palette.text, cursor: "pointer", display: "flex" }}
                            >
                              <Minus size={14} />
                            </button>
                            <span style={{ fontSize: 13, fontWeight: 700, minWidth: 16, textAlign: "center" }}>
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateCartQty(item.id, 1)}
                              style={{ border: "none", background: "transparent", color: palette.text, cursor: "pointer", display: "flex" }}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Korzina pastki qismi (Jami summa va Checkout tugmasi) */}
              {cart.length > 0 && !orderSuccessId && (
                <div
                  style={{
                    padding: 20,
                    borderTop: `1px solid ${palette.border}`,
                    background: palette.bgSoft,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 14,
                    }}
                  >
                    <span style={{ color: palette.textMuted, fontSize: 14 }}>{t.common.total}:</span>
                    <span style={{ fontSize: 22, fontWeight: 800, color: palette.accent }}>
                      ${cartTotal.toLocaleString()}
                    </span>
                  </div>

                  {!checkoutStep ? (
                    <button
                      onClick={() => setCheckoutStep(true)}
                      style={{
                        width: "100%",
                        padding: "15px 20px",
                        borderRadius: 14,
                        border: "none",
                        background: `linear-gradient(135deg, ${palette.accent}, #A98350)`,
                        color: palette.accentText,
                        fontSize: 14,
                        fontWeight: 800,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 10,
                        cursor: "pointer",
                      }}
                    >
                      <Send size={16} />
                      <span>{t.common.checkout}</span>
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="verra-checkout-form"
                      disabled={isSending}
                      style={{
                        width: "100%",
                        padding: "15px 20px",
                        borderRadius: 14,
                        border: "none",
                        background: palette.success,
                        color: "#FFFFFF",
                        fontSize: 14,
                        fontWeight: 800,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 10,
                        cursor: isSending ? "not-allowed" : "pointer",
                        opacity: isSending ? 0.7 : 1,
                      }}
                    >
                      <Sparkles size={16} />
                      <span>{isSending ? t.common.sending : t.common.sendOrder}</span>
                    </button>
                  )}
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== 4. MOBIL MENYU DRAWER ==================== */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 500,
              background: "rgba(0,0,0,0.65)",
              backdropFilter: "blur(6px)",
              display: "flex",
              justifyContent: "flex-start",
            }}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "85%",
                maxWidth: 320,
                height: "100%",
                background: palette.surface,
                borderRight: `1px solid ${palette.border}`,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
                  <span style={{ fontWeight: 800, letterSpacing: "0.14em" }}>VERRA STUDIO</span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    style={{ ...iconBtnStyle, width: 36, height: 36 }}
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Til almashtirish (mobil uchun) */}
                <div style={{ display: "flex", gap: 6, marginBottom: 24 }}>
                  {["uz", "ru", "en"].map((code) => (
                    <button
                      key={code}
                      onClick={() => setLang(code)}
                      style={{
                        flex: 1,
                        padding: "9px 0",
                        borderRadius: 10,
                        border: `1px solid ${lang === code ? palette.accent : palette.border}`,
                        background: lang === code ? palette.accent : palette.bgSoft,
                        color: lang === code ? palette.accentText : palette.text,
                        fontWeight: 700,
                        fontSize: 12,
                        textTransform: "uppercase",
                      }}
                    >
                      {code}
                    </button>
                  ))}
                </div>

                {/* Mobil sahifa havolalari */}
                <div style={{ display: "grid", gap: 8 }}>
                  {navLinks.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === "/"}
                      onClick={() => setMobileMenuOpen(false)}
                      style={({ isActive }) => ({
                        padding: "13px 16px",
                        borderRadius: 12,
                        fontWeight: 600,
                        fontSize: 15,
                        background: isActive ? palette.bgSoft : "transparent",
                        color: isActive ? palette.accent : palette.text,
                        border: `1px solid ${isActive ? palette.borderStrong : "transparent"}`,
                      })}
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>

              {/* Mobil Admin / Login tugmasi */}
              <div style={{ borderTop: `1px solid ${palette.border}`, paddingTop: 18 }}>
                {isAdmin ? (
                  <div style={{ display: "grid", gap: 8 }}>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        navigate("/admin");
                      }}
                      style={{
                        padding: "13px 16px",
                        borderRadius: 12,
                        border: "none",
                        background: palette.accent,
                        color: palette.accentText,
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                      }}
                    >
                      <ShieldCheck size={17} />
                      <span>{t.nav.admin}</span>
                    </button>
                    <button
                      onClick={() => {
                        logoutAdmin();
                        setMobileMenuOpen(false);
                      }}
                      style={{
                        padding: "11px 16px",
                        borderRadius: 12,
                        border: `1px solid ${palette.border}`,
                        background: "transparent",
                        color: palette.danger,
                        fontWeight: 600,
                      }}
                    >
                      {t.nav.logout}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setLoginModalOpen(true);
                    }}
                    style={{
                      width: "100%",
                      padding: "13px 16px",
                      borderRadius: 12,
                      border: `1px solid ${palette.borderStrong}`,
                      background: palette.bgSoft,
                      color: palette.text,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}
                  >
                    <LogIn size={16} color={palette.accent} />
                    <span>{t.nav.login} (Admin)</span>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}