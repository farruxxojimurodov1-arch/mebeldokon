import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ArrowUp,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useStore } from "../context/StoreContext";

// Footer uchun 3 tildagi qo'shimcha matnlar
const FOOTER_TEXT = {
  uz: {
    ctaBadge: "VIP KONSULTATSIYA",
    ctaTitle: "Interyeringiz uchun individual yechim kerakmi?",
    ctaDesc:
      "Telefon raqamingizni qoldiring — arxitektor-dizaynerimiz 15 daqiqada bog'lanadi va bepul maslahat beradi.",
    phonePlaceholder: "+998 90 123 45 67",
    ctaBtn: "So'rov yuborish",
    brandDesc:
      "Zamonaviy arxitektura va tabiiy materiallar uyg'unligida yaratilgan mualliflik mebellari studiyasi. Toshkentdagi flagman showroom.",
    colPages: "Sahifalar",
    colCollections: "Kolleksiyalar",
    colShowroom: "Showroom & Aloqa",
    address: "Toshkent sh., Amir Temur shoh ko'chasi, 108",
    hours: "Har kuni: 10:00 — 21:00",
    rights: "Barcha huquqlar himoyalangan.",
    backTop: "Tepaga",
    sentToast: "So'rovingiz qabul qilindi! Tez orada bog'lanamiz.",
  },
  ru: {
    ctaBadge: "VIP КОНСУЛЬТАЦИЯ",
    ctaTitle: "Нужно индивидуальное решение для интерьера?",
    ctaDesc:
      "Оставьте номер телефона — наш архитектор-дизайнер свяжется с вами в течение 15 минут для бесплатной консультации.",
    phonePlaceholder: "+998 90 123 45 67",
    ctaBtn: "Отправить запрос",
    brandDesc:
      "Студия авторской мебели на стыке современной архитектуры и натуральных материалов. Флагманский шоурум в Ташкенте.",
    colPages: "Страницы",
    colCollections: "Коллекции",
    colShowroom: "Шоурум и Контакты",
    address: "г. Ташкент, проспект Амира Темура, 108",
    hours: "Ежедневно: 10:00 — 21:00",
    rights: "Все права защищены.",
    backTop: "Наверх",
    sentToast: "Запрос принят! Мы скоро свяжемся с вами.",
  },
  en: {
    ctaBadge: "VIP CONSULTATION",
    ctaTitle: "Looking for a bespoke interior solution?",
    ctaDesc:
      "Leave your phone number — our lead interior architect will reach out within 15 minutes for a complimentary consultation.",
    phonePlaceholder: "+998 90 123 45 67",
    ctaBtn: "Request Callback",
    brandDesc:
      "Architectural furniture studio uniting solid natural wood, Italian textiles, and sculptural silhouettes. Flagship showroom in Tashkent.",
    colPages: "Navigation",
    colCollections: "Collections",
    colShowroom: "Showroom & Contact",
    address: "108 Amir Temur Avenue, Tashkent",
    hours: "Daily: 10:00 AM — 09:00 PM",
    rights: "All rights reserved.",
    backTop: "Back to Top",
    sentToast: "Request received! Our specialist will call you shortly.",
  },
};

export default function Footer() {
  const {
    palette,
    theme,
    lang,
    t,
    isAdmin,
    setLoginModalOpen,
    sendTelegramRaw,
    showToast,
  } = useStore();

  const navigate = useNavigate();
  const ft = FOOTER_TEXT[lang] || FOOTER_TEXT.uz;

  // Tezkor qayta qo'ng'iroq (callback) formasi holati
  const [callbackPhone, setCallbackPhone] = useState("");
  const [sending, setSending] = useState(false);

  // So'rovni Telegram botga yuborish
  const handleCallback = async (e) => {
    e.preventDefault();
    if (!callbackPhone.trim()) return;
    setSending(true);
    await sendTelegramRaw(
      `📞 <b>TEZKOR KONSULTATSIYA SO'ROVI — VERRA STUDIO</b>\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        `📱 <b>Telefon:</b> ${callbackPhone.trim()}\n` +
        `🌐 <b>Til:</b> ${lang.toUpperCase()}`
    );
    setSending(false);
    setCallbackPhone("");
    showToast(ft.sentToast, "success");
  };

  // Sahifa tepasiga silliq qaytish
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 5 ta asosiy sahifa havolalari
  const pageLinks = [
    { path: "/", label: t.nav.home },
    { path: "/catalog", label: t.nav.catalog },
    { path: "/services", label: t.nav.services },
    { path: "/about", label: t.nav.about },
    { path: "/contact", label: t.nav.contact },
  ];

  // Katalog kategoriyalari havolalari
  const categoryLinks = [
    { id: "sofa", label: t.common.sofa },
    { id: "table", label: t.common.table },
    { id: "chair", label: t.common.chair },
    { id: "bed", label: t.common.bed },
    { id: "cabinet", label: t.common.cabinet },
    { id: "lighting", label: t.common.lighting },
  ];

  return (
    <footer
      style={{
        marginTop: 96,
        background: palette.bgSoft,
        borderTop: `1px solid ${palette.border}`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Footer uchun responsive va hover CSS stillari */}
      <style>{`
        .verra-footer-cta {
          display: grid;
          grid-template-columns: 1.25fr 1fr;
          gap: 32px;
          align-items: center;
        }
        .verra-footer-grid {
          display: grid;
          grid-template-columns: 1.45fr 0.85fr 0.85fr 1.2fr;
          gap: 40px;
        }
        .verra-footer-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          color: ${palette.textMuted};
          transition: color 0.25s ease, transform 0.25s ease;
        }
        .verra-footer-link:hover {
          color: ${palette.accent};
          transform: translateX(4px);
        }
        .verra-social-pill {
          padding: 8px 14px;
          border-radius: 99px;
          border: 1px solid ${palette.border};
          background: ${palette.surface};
          color: ${palette.text};
          font-size: 12px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          transition: all 0.25s ease;
        }
        .verra-social-pill:hover {
          border-color: ${palette.accent};
          color: ${palette.accent};
          transform: translateY(-2px);
        }
        @media (max-width: 1024px) {
          .verra-footer-cta {
            grid-template-columns: 1fr;
          }
          .verra-footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 600px) {
          .verra-footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .verra-cta-form {
            flex-direction: column;
          }
        }
      `}</style>

      {/* Orqa fondagi nozik oltin nur effekti */}
      <div
        style={{
          position: "absolute",
          top: -120,
          right: "10%",
          width: 380,
          height: 380,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${palette.accent}18 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div className="verra-container" style={{ paddingTop: 64, paddingBottom: 34, position: "relative" }}>
        {/* 1. YUQORI VIP KONSULTATSIYA BLOKI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="verra-footer-cta"
          style={{
            padding: "34px 36px",
            borderRadius: 26,
            background: palette.surface,
            border: `1px solid ${palette.borderStrong}`,
            boxShadow: theme === "dark" ? "0 20px 50px rgba(0,0,0,0.35)" : palette.shadow,
            marginBottom: 60,
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: palette.accent,
                marginBottom: 10,
              }}
            >
              <Sparkles size={13} />
              <span>{ft.ctaBadge}</span>
            </div>
            <h3
              className="font-display"
              style={{
                fontSize: 34,
                fontWeight: 700,
                lineHeight: 1.12,
                marginBottom: 10,
              }}
            >
              {ft.ctaTitle}
            </h3>
            <p style={{ fontSize: 14, color: palette.textMuted, lineHeight: 1.6 }}>
              {ft.ctaDesc}
            </p>
          </div>

          <form
            onSubmit={handleCallback}
            className="verra-cta-form"
            style={{ display: "flex", gap: 10 }}
          >
            <input
              type="tel"
              required
              value={callbackPhone}
              onChange={(e) => setCallbackPhone(e.target.value)}
              placeholder={ft.phonePlaceholder}
              style={{
                flex: 1,
                height: 52,
                padding: "0 18px",
                borderRadius: 14,
                border: `1px solid ${palette.border}`,
                background: palette.bgSoft,
                color: palette.text,
                fontSize: 14.5,
                outline: "none",
              }}
            />
            <button
              type="submit"
              disabled={sending}
              style={{
                height: 52,
                padding: "0 24px",
                borderRadius: 14,
                border: "none",
                background: `linear-gradient(135deg, ${palette.accent}, #A27C49)`,
                color: palette.accentText,
                fontSize: 14,
                fontWeight: 800,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                cursor: sending ? "not-allowed" : "pointer",
                whiteSpace: "nowrap",
              }}
            >
              <Send size={15} />
              <span>{sending ? t.common.sending : ft.ctaBtn}</span>
            </button>
          </form>
        </motion.div>

        {/* 2. ASOSIY 4 USTUNLI FOOTER GRID */}
        <div className="verra-footer-grid" style={{ paddingBottom: 48 }}>
          {/* 1-ustun: Brend va ijtimoiy tarmoqlar */}
          <div>
            <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: `linear-gradient(135deg, ${palette.accent}, #7A5C35)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#0B0B0D",
                  fontWeight: 900,
                  fontSize: 19,
                }}
              >
                V
              </div>
              <div>
                <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "0.14em" }}>
                  VERRA STUDIO
                </div>
                <div style={{ fontSize: 9.5, letterSpacing: "0.22em", color: palette.accent, fontWeight: 700 }}>
                  {t.brandSub}
                </div>
              </div>
            </Link>

            <p style={{ fontSize: 14, lineHeight: 1.7, color: palette.textMuted, marginBottom: 22, maxWidth: 330 }}>
              {ft.brandDesc}
            </p>

            {/* Ijtimoiy tarmoqlar */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {[
                { name: "Telegram", href: "https://t.me" },
                { name: "Instagram", href: "https://instagram.com" },
                { name: "Pinterest", href: "https://pinterest.com" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="verra-social-pill"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* 2-ustun: 5 ta landing sahifa */}
          <div>
            <h4
              style={{
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: palette.text,
                marginBottom: 18,
              }}
            >
              {ft.colPages}
            </h4>
            <div style={{ display: "grid", gap: 12 }}>
              {pageLinks.map((item) => (
                <Link key={item.path} to={item.path} className="verra-footer-link">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* 3-ustun: Kolleksiyalar */}
          <div>
            <h4
              style={{
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: palette.text,
                marginBottom: 18,
              }}
            >
              {ft.colCollections}
            </h4>
            <div style={{ display: "grid", gap: 12 }}>
              {categoryLinks.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/catalog?cat=${cat.id}`}
                  className="verra-footer-link"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>

          {/* 4-ustun: Showroom va Admin kirish */}
          <div>
            <h4
              style={{
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: palette.text,
                marginBottom: 18,
              }}
            >
              {ft.colShowroom}
            </h4>

            <div style={{ display: "grid", gap: 13, fontSize: 13.5, color: palette.textMuted }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <MapPin size={17} color={palette.accent} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{ft.address}</span>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <Phone size={16} color={palette.accent} style={{ flexShrink: 0 }} />
                <span>+998 71 200 88 99</span>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <Mail size={16} color={palette.accent} style={{ flexShrink: 0 }} />
                <span>concierge@verrastudio.uz</span>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <Clock size={16} color={palette.accent} style={{ flexShrink: 0 }} />
                <span>{ft.hours}</span>
              </div>
            </div>

            {/* Admin Portal tezkor tugmasi */}
            <button
              onClick={() => (isAdmin ? navigate("/admin") : setLoginModalOpen(true))}
              style={{
                marginTop: 20,
                padding: "10px 15px",
                borderRadius: 12,
                border: `1px solid ${palette.borderStrong}`,
                background: palette.surface,
                color: palette.text,
                fontSize: 12.5,
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                cursor: "pointer",
              }}
            >
              <ShieldCheck size={16} color={palette.accent} />
              <span>{isAdmin ? t.nav.admin : `${t.nav.login} — VERRA OS`}</span>
            </button>
          </div>
        </div>

        {/* 3. PASTKI COPYRIGHT VA TEPAGA QAYTISH QATORI */}
        <div
          style={{
            paddingTop: 24,
            borderTop: `1px solid ${palette.border}`,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div style={{ fontSize: 13, color: palette.textMuted }}>
            © {new Date().getFullYear()} <strong style={{ color: palette.text }}>VERRA STUDIO</strong>. {ft.rights}
          </div>

          <button
            onClick={scrollToTop}
            style={{
              padding: "9px 16px",
              borderRadius: 12,
              border: `1px solid ${palette.border}`,
              background: palette.surface,
              color: palette.text,
              fontSize: 12.5,
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              cursor: "pointer",
            }}
          >
            <span>{ft.backTop}</span>
            <ArrowUp size={15} color={palette.accent} />
          </button>
        </div>
      </div>
    </footer>
  );
}