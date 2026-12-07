import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  MessageSquare,
  ExternalLink,
  Copy,
  Check,
  Building2,
} from "lucide-react";
import { useStore } from "../context/StoreContext";

// Aloqa sahifasi uchun 3 tildagi (UZ / RU / EN) to'liq matnlar
const CONTACT_TEXT = {
  uz: {
    eyebrow: "CONCIERGE & SHOWROOM • TOSHKENT",
    title: "Biz bilan bog'laning",
    subtitle:
      "Savollaringiz bormi, individual buyurtma bermoqchimisiz yoki showroomga yozilmoqchimisiz? Xabaringiz to'g'ridan-to'g'ri menejerimizning Telegram botiga yetib boradi.",
    formTitle: "Telegram orqali xabar yuborish",
    formSub: "O'rtacha javob berish vaqti: 10 daqiqa",
    nameLabel: "Ismingiz",
    namePlaceholder: "Sardor Alimov",
    phoneLabel: "Telefon raqamingiz",
    subjectLabel: "Murojaat mavzusi",
    subjects: [
      "Mebel xaridi bo'yicha",
      "3D Dizayn & Individual o'lcham",
      "Showroomga tashrif",
      "Hamkorlik / Dizaynerlar uchun",
    ],
    messageLabel: "Xabaringiz",
    messagePlaceholder:
      "Qaysi mebel yoki loyiha sizni qiziqtirmoqda? O'lcham va istaklaringizni yozing...",
    submitBtn: "Telegramga yuborish",
    sentTitle: "Xabaringiz muvaffaqiyatli yuborildi!",
    sentDesc:
      "Rahmat! Mutaxassisimiz tez orada ko'rsatilgan telefon raqami orqali siz bilan bog'lanadi.",
    sendAnother: "Yana xabar yuborish",
    showroomsTitle: "Showroom va Ustaxona",
    locations: [
      {
        badge: "FLAGMAN SHOWROOM",
        title: "Amir Temur Galereyasi",
        address: "Toshkent sh., Amir Temur shoh ko'chasi, 108",
        hours: "Har kuni: 10:00 — 21:00",
        phone: "+998 71 200 88 99",
      },
      {
        badge: "ISHLAB CHIQARISH ATELYESI",
        title: "VERRA Ustaxonasi",
        address: "Toshkent sh., Yunusobod tumani, Ahmad Donish 24",
        hours: "Du — Sha: 09:00 — 19:00",
        phone: "+998 90 900 44 55",
      },
    ],
    directChannels: "Tezkor aloqa kanallari",
    copied: "Nusxalandi",
    openMap: "Xaritada ochish",
    faqEyebrow: "KO'P SO'RALADIGAN SAVOLLAR",
    faqTitle: "Sizni qiziqtirishi mumkin",
    faqs: [
      {
        q: "Buyurtma berilganda yetkazib berish qancha vaqt oladi?",
        a: "Sotuvda mavjud modellar Toshkent bo'ylab 24-48 soat ichida bepul yetkazib beriladi va o'rnatiladi. Individual o'lchamdagi buyurtmalar murakkabligiga qarab 12 dan 25 ish kunigacha tayyorlanadi.",
      },
      {
        q: "Divan yoki stolning rangini va o'lchamini o'zgartirish mumkinmi?",
        a: "Albatta. Bizda 120 dan ortiq italyan matolari, tabiiy yog'och va travertin namunalari mavjud. Istalgan modelni xonangiz o'lchamiga moslashtirib beramiz.",
      },
      {
        q: "To'lov usullari va kafolat qanday ishlaydi?",
        a: "Naqd, plastik karta (Uzcard/Humo/Visa) va pul o'tkazish orqali to'lash mumkin. Barcha mebellarimizga karkas va mexanizmlar uchun 5 yillik rasmiy kafolat beriladi.",
      },
      {
        q: "Viloyatlarga ham yetkazib berish xizmati bormi?",
        a: "Ha, O'zbekistonning barcha viloyatlariga maxsus himoyalangan yog'och qadoqlash orqali xavfsiz yetkazib berishni tashkil qilamiz.",
      },
    ],
  },
  ru: {
    eyebrow: "КОНСЬЕРЖ И ШОУРУМ • ТАШКЕНТ",
    title: "Свяжитесь с нами",
    subtitle:
      "Есть вопросы по моделям, нужен индивидуальный заказ или запись в шоурум? Ваше сообщение мгновенно поступит менеджеру в Telegram.",
    formTitle: "Отправить сообщение в Telegram",
    formSub: "Среднее время ответа: 10 минут",
    nameLabel: "Ваше имя",
    namePlaceholder: "Алексей Смирнов",
    phoneLabel: "Номер телефона",
    subjectLabel: "Тема обращения",
    subjects: [
      "Покупка мебели",
      "3D Дизайн и Индивидуальный размер",
      "Запись в шоурум",
      "Сотрудничество / Дизайнерам",
    ],
    messageLabel: "Сообщение",
    messagePlaceholder:
      "Расскажите, какая модель или проект вас интересует, укажите желаемые размеры...",
    submitBtn: "Отправить в Telegram",
    sentTitle: "Сообщение успешно отправлено!",
    sentDesc:
      "Спасибо! Наш специалист свяжется с вами в ближайшее время по указанному номеру.",
    sendAnother: "Отправить еще одно",
    showroomsTitle: "Шоурум и Мастерская",
    locations: [
      {
        badge: "ФЛАГМАНСКИЙ ШОУРУМ",
        title: "Галерея Амира Темура",
        address: "г. Ташкент, проспект Амира Темура, 108",
        hours: "Ежедневно: 10:00 — 21:00",
        phone: "+998 71 200 88 99",
      },
      {
        badge: "ПРОИЗВОДСТВЕННОЕ АТЕЛЬЕ",
        title: "Мастерская VERRA",
        address: "г. Ташкент, Юнусабадский район, Ахмада Дониша 24",
        hours: "Пн — Сб: 09:00 — 19:00",
        phone: "+998 90 900 44 55",
      },
    ],
    directChannels: "Прямые контакты",
    copied: "Скопировано",
    openMap: "Открыть на карте",
    faqEyebrow: "ЧАСТЫЕ ВОПРОСЫ",
    faqTitle: "Полезная информация",
    faqs: [
      {
        q: "Сколько времени занимает доставка заказа?",
        a: "Модели в наличии доставляются и собираются по Ташкенту бесплатно за 24–48 часов. Индивидуальное изготовление занимает от 12 до 25 рабочих дней.",
      },
      {
        q: "Можно ли изменить ткань, цвет дерева и размеры модели?",
        a: "Да, в шоуруме более 120 образцов итальянских тканей, массива дерева и камня. Мы адаптируем любую модель точно под вашу планировку.",
      },
      {
        q: "Какие способы оплаты и гарантия действуют?",
        a: "Принимаем наличные, карты Uzcard/Humo/Visa и безналичный расчет. На все изделия действует официальная гарантия 5 лет.",
      },
      {
        q: "Есть ли доставка в другие регионы Узбекистана?",
        a: "Да, организуем бережную доставку в любой регион страны в усиленной защитной упаковке.",
      },
    ],
  },
  en: {
    eyebrow: "CONCIERGE & SHOWROOM • TASHKENT",
    title: "Get in touch with our studio",
    subtitle:
      "Have questions about a piece, planning a bespoke commission, or booking a showroom visit? Your message goes straight to our Telegram concierge.",
    formTitle: "Send a Direct Telegram Message",
    formSub: "Average response time: 10 minutes",
    nameLabel: "Your Name",
    namePlaceholder: "David Miller",
    phoneLabel: "Phone Number",
    subjectLabel: "Inquiry Topic",
    subjects: [
      "Furniture Purchase",
      "3D Design & Bespoke Sizing",
      "Private Showroom Visit",
      "Trade & Architects Program",
    ],
    messageLabel: "Message",
    messagePlaceholder:
      "Tell us about the pieces or interior space you have in mind...",
    submitBtn: "Send to Telegram",
    sentTitle: "Message successfully dispatched!",
    sentDesc:
      "Thank you. A dedicated studio specialist will contact you shortly on the number provided.",
    sendAnother: "Send Another Message",
    showroomsTitle: "Showroom & Atelier",
    locations: [
      {
        badge: "FLAGSHIP SHOWROOM",
        title: "Amir Temur Gallery",
        address: "108 Amir Temur Avenue, Tashkent",
        hours: "Daily: 10:00 AM — 09:00 PM",
        phone: "+998 71 200 88 99",
      },
      {
        badge: "PRODUCTION ATELIER",
        title: "VERRA Workshop",
        address: "24 Ahmad Donish Street, Yunusabad, Tashkent",
        hours: "Mon — Sat: 09:00 AM — 07:00 PM",
        phone: "+998 90 900 44 55",
      },
    ],
    directChannels: "Direct Channels",
    copied: "Copied",
    openMap: "Open in Maps",
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqTitle: "Good to know",
    faqs: [
      {
        q: "How long does delivery and setup take?",
        a: "In-stock items are delivered and assembled across Tashkent free of charge within 24–48 hours. Bespoke pieces require 12 to 25 business days.",
      },
      {
        q: "Can I customize upholstery fabrics and exact dimensions?",
        a: "Yes. We offer 120+ Italian textiles, solid timber stains, and natural stones, with full dimensional customization.",
      },
      {
        q: "What payment options and warranty are included?",
        a: "We accept cash, Uzcard/Humo/Visa, and corporate bank transfers. Every piece includes a 5-year structural warranty.",
      },
      {
        q: "Do you ship outside Tashkent?",
        a: "Yes, we arrange crated nationwide delivery across all regions of Uzbekistan.",
      },
    ],
  },
};

export default function Contact() {
  const { palette, theme, lang, t, sendContactMessage } = useStore();
  const ct = CONTACT_TEXT[lang] || CONTACT_TEXT.uz;

  // Aloqa formasi holatlari
  const [formData, setFormData] = useState({
    name: "",
    phone: "+998 ",
    subject: ct.subjects[0],
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Nusxalash tugmasi va FAQ akkordeon holatlari
  const [copiedKey, setCopiedKey] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Telefon yoki emailni bir klikda nusxalash funksiyasi
  const handleCopy = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  // Xabarni Telegram Botga yuborish
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      return;
    }
    setSending(true);
    await sendContactMessage({
      ...formData,
      subject: formData.subject || ct.subjects[0],
    });
    setSending(false);
    setSubmitted(true);
    setFormData({
      name: "",
      phone: "+998 ",
      subject: ct.subjects[0],
      message: "",
    });
  };

  return (
    <div style={{ padding: "28px 0 40px" }}>
      {/* Contact sahifasi uchun JSX ichidagi CSS */}
      <style>{`
        .verra-contact-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.95fr;
          gap: 28px;
          align-items: start;
        }
        .verra-contact-input {
          width: 100%;
          padding: 14px 16px;
          border-radius: 14px;
          border: 1px solid ${palette.border};
          background: ${palette.bgSoft};
          color: ${palette.text};
          font-size: 14.5px;
          outline: none;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .verra-contact-input:focus {
          border-color: ${palette.accent};
          box-shadow: 0 0 0 3px ${
            theme === "dark"
              ? "rgba(200, 169, 126, 0.14)"
              : "rgba(158, 123, 79, 0.14)"
          };
        }
        .verra-contact-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }
        @media (max-width: 980px) {
          .verra-contact-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 600px) {
          .verra-contact-two-col {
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
            padding: "42px 36px",
            borderRadius: 30,
            background: palette.surface,
            border: `1px solid ${palette.border}`,
            marginBottom: 34,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -70,
              top: -70,
              width: 300,
              height: 300,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${palette.accent}22 0%, transparent 70%)`,
              pointerEvents: "none",
            }}
          />

          <div style={{ position: "relative", maxWidth: 720 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: palette.accent,
                marginBottom: 12,
              }}
            >
              <Sparkles size={14} />
              <span>{ct.eyebrow}</span>
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: "clamp(38px, 4.8vw, 56px)",
                fontWeight: 700,
                lineHeight: 1.06,
                marginBottom: 14,
              }}
            >
              {ct.title}
            </h1>

            <p style={{ fontSize: 15.5, color: palette.textMuted, lineHeight: 1.7 }}>
              {ct.subtitle}
            </p>
          </div>
        </motion.div>

        {/* 2. ASOSIY IKKI USTUNLI BLOK: FORMA + SHOWROOM MA'LUMOTLARI */}
        <div className="verra-contact-grid" style={{ marginBottom: 80 }}>
          {/* Chap ustun: Telegram Aloqa Formasi */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            style={{
              padding: "clamp(24px, 3.5vw, 38px)",
              borderRadius: 28,
              background: palette.surface,
              border: `1px solid ${palette.borderStrong}`,
              boxShadow: theme === "dark" ? "0 20px 50px rgba(0,0,0,0.35)" : palette.shadow,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 24,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 14,
                  background: `${palette.accent}1E`,
                  border: `1px solid ${palette.borderStrong}`,
                  color: palette.accent,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <MessageSquare size={22} />
              </div>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800 }}>{ct.formTitle}</h2>
                <p style={{ fontSize: 13, color: palette.textMuted, marginTop: 2 }}>
                  {ct.formSub}
                </p>
              </div>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  padding: "46px 20px",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: "50%",
                    background: "rgba(34,197,94,0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <CheckCircle2 size={36} color={palette.success} />
                </div>
                <h3 className="font-display" style={{ fontSize: 30, fontWeight: 700 }}>
                  {ct.sentTitle}
                </h3>
                <p style={{ fontSize: 14.5, color: palette.textMuted, maxWidth: 400, lineHeight: 1.6 }}>
                  {ct.sentDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  style={{
                    marginTop: 8,
                    padding: "12px 24px",
                    borderRadius: 13,
                    border: `1px solid ${palette.borderStrong}`,
                    background: palette.bgSoft,
                    color: palette.text,
                    fontSize: 13.5,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {ct.sendAnother}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "grid", gap: 18 }}>
                {/* Ism va telefon qatori */}
                <div className="verra-contact-two-col">
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: palette.textMuted,
                        marginBottom: 7,
                      }}
                    >
                      {ct.nameLabel} *
                    </label>
                    <input
                      required
                      type="text"
                      className="verra-contact-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={ct.namePlaceholder}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: palette.textMuted,
                        marginBottom: 7,
                      }}
                    >
                      {ct.phoneLabel} *
                    </label>
                    <input
                      required
                      type="tel"
                      className="verra-contact-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+998 90 123 45 67"
                    />
                  </div>
                </div>

                {/* Murojaat mavzusi tugmachalari */}
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: palette.textMuted,
                      marginBottom: 8,
                    }}
                  >
                    {ct.subjectLabel}
                  </label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {ct.subjects.map((subj) => {
                      const active = formData.subject === subj;
                      return (
                        <button
                          key={subj}
                          type="button"
                          onClick={() => setFormData({ ...formData, subject: subj })}
                          style={{
                            padding: "9px 14px",
                            borderRadius: 11,
                            border: `1px solid ${active ? palette.accent : palette.border}`,
                            background: active ? `${palette.accent}22` : palette.bgSoft,
                            color: active ? palette.accent : palette.text,
                            fontSize: 12.5,
                            fontWeight: 700,
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                          }}
                        >
                          {subj}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Xabar matni */}
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: palette.textMuted,
                      marginBottom: 7,
                    }}
                  >
                    {ct.messageLabel} *
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="verra-contact-input"
                    style={{ resize: "vertical", minHeight: 125 }}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={ct.messagePlaceholder}
                  />
                </div>

                {/* Yuborish tugmasi */}
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={sending}
                  style={{
                    height: 54,
                    borderRadius: 15,
                    border: "none",
                    background: `linear-gradient(135deg, ${palette.accent}, #A27C49)`,
                    color: palette.accentText,
                    fontSize: 15,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    cursor: sending ? "not-allowed" : "pointer",
                    opacity: sending ? 0.7 : 1,
                    boxShadow: "0 14px 30px rgba(200,169,126,0.25)",
                  }}
                >
                  <Send size={17} />
                  <span>{sending ? t.common.sending : ct.submitBtn}</span>
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* O'ng ustun: Showroom filiallari, tezkor nusxalash va xarita */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            style={{ display: "grid", gap: 18 }}
          >
            {/* 2 ta Showroom kartasi */}
            {ct.locations.map((loc, idx) => (
              <div
                key={idx}
                style={{
                  padding: 24,
                  borderRadius: 24,
                  background: palette.surface,
                  border: `1px solid ${idx === 0 ? palette.borderStrong : palette.border}`,
                  display: "grid",
                  gap: 12,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 800,
                      letterSpacing: "0.14em",
                      color: palette.accent,
                    }}
                  >
                    {loc.badge}
                  </span>
                  <Building2 size={18} color={palette.accent} opacity={0.8} />
                </div>

                <h3 className="font-display" style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.15 }}>
                  {loc.title}
                </h3>

                <div style={{ display: "grid", gap: 9, fontSize: 13.8, color: palette.textMuted }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <MapPin size={16} color={palette.accent} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{loc.address}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Clock size={16} color={palette.accent} style={{ flexShrink: 0 }} />
                    <span>{loc.hours}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, color: palette.text, fontWeight: 600 }}>
                      <Phone size={16} color={palette.accent} style={{ flexShrink: 0 }} />
                      <span>{loc.phone}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(`phone-${idx}`, loc.phone)}
                      style={{
                        padding: "5px 10px",
                        borderRadius: 9,
                        border: `1px solid ${palette.border}`,
                        background: palette.bgSoft,
                        color: copiedKey === `phone-${idx}` ? palette.success : palette.textMuted,
                        fontSize: 11.5,
                        fontWeight: 700,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        cursor: "pointer",
                      }}
                    >
                      {copiedKey === `phone-${idx}` ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedKey === `phone-${idx}` ? ct.copied : "Copy"}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Email & Xarita kartasi */}
            <div
              style={{
                padding: 24,
                borderRadius: 24,
                background: palette.surface,
                border: `1px solid ${palette.border}`,
                display: "grid",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Mail size={18} color={palette.accent} />
                  <div>
                    <div style={{ fontSize: 11.5, color: palette.textMuted }}>{ct.directChannels}</div>
                    <div style={{ fontSize: 14.5, fontWeight: 700 }}>concierge@verrastudio.uz</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("email", "concierge@verrastudio.uz")}
                  style={{
                    padding: "7px 12px",
                    borderRadius: 10,
                    border: `1px solid ${palette.border}`,
                    background: palette.bgSoft,
                    color: copiedKey === "email" ? palette.success : palette.text,
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {copiedKey === "email" ? ct.copied : "Copy"}
                </button>
              </div>

              {/* Interaktiv xarita kartasi */}
              <div
                style={{
                  position: "relative",
                  height: 170,
                  borderRadius: 18,
                  overflow: "hidden",
                  border: `1px solid ${palette.borderStrong}`,
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=900&q=80"
                  alt="Tashkent Map Preview"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    filter: theme === "dark" ? "brightness(0.45) contrast(1.1)" : "brightness(0.7)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    padding: 16,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      padding: "6px 14px",
                      borderRadius: 99,
                      background: "rgba(12,12,15,0.78)",
                      backdropFilter: "blur(8px)",
                      color: "#FFFFFF",
                      fontSize: 12.5,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <MapPin size={14} color="#C8A97E" />
                    <span>VERRA STUDIO • Toshkent</span>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Amir+Temur+Avenue+108+Tashkent"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      padding: "10px 18px",
                      borderRadius: 12,
                      background: palette.accent,
                      color: palette.accentText,
                      fontSize: 12.5,
                      fontWeight: 800,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <span>{ct.openMap}</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3. INTERAKTIV FAQ AKKORDEONI */}
        <section style={{ maxWidth: 920, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 34 }}>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: palette.accent,
                marginBottom: 8,
              }}
            >
              {ct.faqEyebrow}
            </div>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(32px, 4vw, 46px)", fontWeight: 700, lineHeight: 1.1 }}
            >
              {ct.faqTitle}
            </h2>
          </div>

          <div style={{ display: "grid", gap: 14 }}>
            {ct.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  style={{
                    borderRadius: 20,
                    background: palette.surface,
                    border: `1px solid ${isOpen ? palette.borderStrong : palette.border}`,
                    overflow: "hidden",
                    transition: "border-color 0.25s ease",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    style={{
                      width: "100%",
                      padding: "20px 24px",
                      border: "none",
                      background: "transparent",
                      color: palette.text,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 16,
                      textAlign: "left",
                      cursor: "pointer",
                      fontSize: 16,
                      fontWeight: 700,
                    }}
                  >
                    <span>{faq.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 10,
                        background: isOpen ? `${palette.accent}22` : palette.bgSoft,
                        color: isOpen ? palette.accent : palette.textMuted,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <ChevronDown size={18} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: "hidden" }}
                      >
                        <div
                          style={{
                            padding: "0 24px 22px",
                            fontSize: 14.5,
                            lineHeight: 1.7,
                            color: palette.textMuted,
                            borderTop: `1px solid ${palette.border}`,
                            paddingTop: 16,
                          }}
                        >
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}