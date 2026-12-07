import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  Award,
  Layers,
  Leaf,
  Users,
  ArrowRight,
  Compass,
  MapPin,
  Quote,
} from "lucide-react";
import { useStore } from "../context/StoreContext";

// "Biz haqimizda" sahifasi uchun 3 tildagi (UZ / RU / EN) to'liq kontent
const ABOUT_TEXT = {
  uz: {
    eyebrow: "BREND TARIXI • 2018-YILDAN BUYON",
    title: "Vaqt sinovidan o'tadigan",
    titleAccent: "arxitekturaviy mebellar",
    subtitle:
      "VERRA STUDIO — Toshkentda tashkil etilgan mualliflik mebel atelyesi. Biz italyan dizayn maktabi nafisligini Markaziy Osiyo hunarmandchiligi va zamonaviy muhandislik bilan birlashtiramiz.",
    heroQuote:
      "Haqiqiy hashamat — shovqinli bezakda emas, balki sokin proporsiya, tabiiy yog'och harorati va yillar davomida eskirmaydigan sifatda.",
    heroAuthor: "— VERRA STUDIO Arxitektura Kengashi",
    stats: [
      { value: "8+", label: "Yillik tajriba" },
      { value: "480+", label: "Tayyor interyerlar" },
      { value: "1 200 m²", label: "Shaxsiy ustaxona" },
      { value: "35+", label: "Usta va dizaynerlar" },
    ],
    valuesEyebrow: "BIZNING QADRIYATLAR",
    valuesTitle: "Nima bizni boshqalardan ajratib turadi",
    values: [
      {
        icon: Leaf,
        title: "Ekologik toza xomashyo",
        desc: "Faqat FSC sertifikatiga ega quritilgan yog'och, gipoallergen bo'yoqlar va tabiiy toshlardan foydalanamiz.",
      },
      {
        icon: Compass,
        title: "Mualliflik proporsiyasi",
        desc: "Har bir model ergonomika qoidalari asosida chiziladi — ko'zga chiroyli, tanaga esa maksimal qulay.",
      },
      {
        icon: Award,
        title: "4 bosqichli sifat nazorati",
        desc: "Karkas yig'ishdan tortib oxirgi tikuvgacha har bir buyum muhandis tekshiruvidan o'tadi.",
      },
    ],
    materialsEyebrow: "MATERIALLAR KUTUBXONASI",
    materialsTitle: "Qo'l bilan tanlangan teksturalar",
    materialsSub:
      "Showroomimizda 120 dan ortiq mato, tabiiy yog'och va tosh namunalarini jonli ko'rib tanlashingiz mumkin.",
    materials: [
      {
        name: "Italiya Bukle & Baxmal",
        origin: "Milano, Italiya",
        desc: "Dog'ga chidamli, nafas oluvchi va 100 000+ ishqalanish sikliga bardoshli premium matolar.",
        image:
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Amerikacha Qora Yong'oq",
        origin: "FSC Sertifikatlangan",
        desc: "Tabiiy moy bilan ishlov berilgan qattiq yog'och massivi — har bir stolning naqshi takrorlanmas.",
        image:
          "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Tabiiy Travertin & Marmar",
        origin: "Italiya & Turkiya",
        desc: "Mat sayqallangan tabiiy tosh qoplamalar — interyerga haykaltaroshlik ruhini olib kiradi.",
        image:
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=85",
      },
    ],
    timelineEyebrow: "RIVOJLANISH YO'LI",
    timelineTitle: "Ustaxonadan flagman studiyagacha",
    milestones: [
      {
        year: "2018",
        title: "Birinchi ustaxona",
        desc: "3 nafar usta va 1 nafar arxitektor bilan individual yog'och stollar ishlab chiqarishni boshladik.",
      },
      {
        year: "2021",
        title: "Italiya matolari bilan hamkorlik",
        desc: "Yevropaning yetakchi tekstil fabrikalari bilan to'g'ridan-to'g'ri shartnomalar imzolandi.",
      },
      {
        year: "2024",
        title: "Toshkent Flagman Showroom",
        desc: "Amir Temur shoh ko'chasida 600 m² maydonli arxitekturaviy ko'rgazma zali ochildi.",
      },
      {
        year: "2026",
        title: "VERRA OS & Onlayn Studiya",
        desc: "3D konfigurator, Telegram concierge va raqamli buyurtma tizimini to'liq ishga tushirdik.",
      },
    ],
    ctaTitle: "Toshkentdagi showroomimizga tashrif buyuring",
    ctaDesc:
      "Bir finjon kofe ustida materiallarni jonli ko'ring, divanlarimiz qulayligini sinab ko'ring va dizayner bilan suhbatlashing.",
    ctaBtn1: "Katalogni ko'rish",
    ctaBtn2: "Showroom manzili",
  },
  ru: {
    eyebrow: "ИСТОРИЯ БРЕНДА • С 2018 ГОДА",
    title: "Архитектурная мебель,",
    titleAccent: "созданная вне времени",
    subtitle:
      "VERRA STUDIO — авторское мебельное ателье в Ташкенте. Мы соединяем эстетику итальянской школы дизайна с ручной работой и современной инженерией.",
    heroQuote:
      "Настоящая роскошь — не в громком декоре, а в тихих пропорциях, тепле натурального дерева и качестве, которое служит десятилетиями.",
    heroAuthor: "— Архитектурный совет VERRA STUDIO",
    stats: [
      { value: "8+", label: "Лет опыта" },
      { value: "480+", label: "Готовых интерьеров" },
      { value: "1 200 м²", label: "Собственный цех" },
      { value: "35+", label: "Мастеров и архитекторов" },
    ],
    valuesEyebrow: "НАШИ ЦЕННОСТИ",
    valuesTitle: "Что отличает нас от массового рынка",
    values: [
      {
        icon: Leaf,
        title: "Экологичные материалы",
        desc: "Используем только сертифицированную древесину FSC, гипоаллергенные масла и природный камень.",
      },
      {
        icon: Compass,
        title: "Авторская эргономика",
        desc: "Каждая модель проектируется с учетом анатомии и архитектурного баланса пространства.",
      },
      {
        icon: Award,
        title: "4 этапа контроля качества",
        desc: "От сборки каркаса до финальной строчки каждое изделие проходит строгую проверку инженера.",
      },
    ],
    materialsEyebrow: "БИБЛИОТЕКА МАТЕРИАЛОВ",
    materialsTitle: "Отобранные вручную фактуры",
    materialsSub:
      "В нашем шоуруме представлено более 120 образцов тканей, массива дерева и камня для живого подбора.",
    materials: [
      {
        name: "Итальянский Букле и Велюр",
        origin: "Милан, Италия",
        desc: "Износостойкие дышащие ткани с защитой от пятен и ресурсом более 100 000 циклов.",
        image:
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Американский Черный Орех",
        origin: "Сертификат FSC",
        desc: "Массив дерева с обработкой натуральным маслом — рисунок каждой столешницы уникален.",
        image:
          "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Натуральный Травертин",
        origin: "Италия и Турция",
        desc: "Матовый полированный камень, который придает интерьеру скульптурную выразительность.",
        image:
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=85",
      },
    ],
    timelineEyebrow: "ПУТЬ РАЗВИТИЯ",
    timelineTitle: "От мастерской до флагманской студии",
    milestones: [
      {
        year: "2018",
        title: "Первая мастерская",
        desc: "Начали с команды из 3 мастеров и архитектора, создавая столы из массива по индивидуальным заказам.",
      },
      {
        year: "2021",
        title: "Партнерство с Италией",
        desc: "Прямые контракты с ведущими европейскими текстильными мануфактурами и поставщиками фурнитуры.",
      },
      {
        year: "2024",
        title: "Флагманский шоурум в Ташкенте",
        desc: "Открыли архитектурное пространство площадью 600 м² на проспекте Амира Темура.",
      },
      {
        year: "2026",
        title: "VERRA OS и Цифровая студия",
        desc: "Запустили 3D-расчет, Telegram-консьерж и современную онлайн-платформу.",
      },
    ],
    ctaTitle: "Посетите наш шоурум в Ташкенте",
    ctaDesc:
      "Оцените мягкость диванов, посмотрите образцы камня и дерева за чашкой кофе вместе с нашим архитектором.",
    ctaBtn1: "Смотреть каталог",
    ctaBtn2: "Адрес шоурума",
  },
  en: {
    eyebrow: "OUR STORY • ESTABLISHED 2018",
    title: "Architectural furniture",
    titleAccent: "designed to outlast trends",
    subtitle:
      "VERRA STUDIO is a bespoke furniture atelier founded in Tashkent. We unite Italian design clarity with master joinery and modern precision engineering.",
    heroQuote:
      "True luxury is never loud — it lives in calm proportions, the warmth of solid timber, and craftsmanship that ages gracefully.",
    heroAuthor: "— VERRA STUDIO Architectural Board",
    stats: [
      { value: "8+", label: "Years of Craft" },
      { value: "480+", label: "Curated Interiors" },
      { value: "1,200 m²", label: "In-House Atelier" },
      { value: "35+", label: "Artisans & Designers" },
    ],
    valuesEyebrow: "OUR PHILOSOPHY",
    valuesTitle: "What sets our atelier apart",
    values: [
      {
        icon: Leaf,
        title: "Responsibly Sourced Materials",
        desc: "FSC-certified kiln-dried hardwoods, zero-VOC natural oils, and authentic honed stone.",
      },
      {
        icon: Compass,
        title: "Sculptural Ergonomics",
        desc: "Every silhouette is drafted to balance visual stillness with effortless everyday comfort.",
      },
      {
        icon: Award,
        title: "4-Stage Quality Audit",
        desc: "From internal timber joinery to final upholstery stitching, every piece passes strict inspection.",
      },
    ],
    materialsEyebrow: "MATERIAL LIBRARY",
    materialsTitle: "Curated tactile finishes",
    materialsSub:
      "Explore over 120 physical fabric, hardwood, and stone swatches in person at our flagship showroom.",
    materials: [
      {
        name: "Italian Bouclé & Velvet",
        origin: "Milan, Italy",
        desc: "Stain-resistant, breathable upholstery rated above 100,000 Martindale abrasion cycles.",
        image:
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "American Black Walnut",
        origin: "FSC Certified",
        desc: "Hand-oiled solid hardwood slabs where every natural grain pattern is one of a kind.",
        image:
          "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=85",
      },
      {
        name: "Honed Travertine & Marble",
        origin: "Italy & Turkey",
        desc: "Architectural matte-finished natural stone surfaces that anchor contemporary living spaces.",
        image:
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=85",
      },
    ],
    timelineEyebrow: "MILESTONES",
    timelineTitle: "From workshop to flagship studio",
    milestones: [
      {
        year: "2018",
        title: "The First Workshop",
        desc: "Started with three master woodworkers and an architect crafting bespoke solid-wood dining tables.",
      },
      {
        year: "2021",
        title: "Italian Textile Partnerships",
        desc: "Established direct sourcing with leading Milanese fabric mills and German hardware engineers.",
      },
      {
        year: "2024",
        title: "Tashkent Flagship Showroom",
        desc: "Opened our 600 m² gallery showroom on Amir Temur Avenue for immersive spatial consultations.",
      },
      {
        year: "2026",
        title: "VERRA OS & Digital Atelier",
        desc: "Launched instant 3D estimation, Telegram concierge ordering, and our full digital catalog.",
      },
    ],
    ctaTitle: "Experience our Tashkent showroom in person",
    ctaDesc:
      "Feel the fabrics, test our seating comfort over espresso, and discuss your space with an interior architect.",
    ctaBtn1: "Explore Catalog",
    ctaBtn2: "Visit Showroom",
  },
};

export default function About() {
  const { palette, theme, lang } = useStore();
  const navigate = useNavigate();
  const at = ABOUT_TEXT[lang] || ABOUT_TEXT.uz;

  return (
    <div style={{ padding: "28px 0 40px" }}>
      {/* About sahifasi uchun JSX ichidagi CSS */}
      <style>{`
        .verra-about-hero {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 40px;
          align-items: center;
        }
        .verra-about-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }
        .verra-about-values {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }
        .verra-about-materials {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }
        .verra-about-timeline {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }
        .verra-mat-card:hover img {
          transform: scale(1.06);
        }
        @media (max-width: 1024px) {
          .verra-about-hero {
            grid-template-columns: 1fr;
          }
          .verra-about-stats,
          .verra-about-timeline {
            grid-template-columns: repeat(2, 1fr);
          }
          .verra-about-values,
          .verra-about-materials {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 560px) {
          .verra-about-stats,
          .verra-about-timeline {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="verra-container">
        {/* 1. BREND HIKOYASI HERO BO'LIMI */}
        <section style={{ marginBottom: 56 }}>
          <div className="verra-about-hero">
            {/* Chap ustun: Matn va falsafa iqtibosi */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 14px",
                  borderRadius: 99,
                  background: palette.surface,
                  border: `1px solid ${palette.borderStrong}`,
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.15em",
                  color: palette.accent,
                  marginBottom: 18,
                }}
              >
                <Sparkles size={13} />
                <span>{at.eyebrow}</span>
              </div>

              <h1
                className="font-display"
                style={{
                  fontSize: "clamp(40px, 5vw, 62px)",
                  fontWeight: 700,
                  lineHeight: 1.04,
                  marginBottom: 20,
                }}
              >
                {at.title}{" "}
                <span style={{ fontStyle: "italic", color: palette.accent }}>
                  {at.titleAccent}
                </span>
              </h1>

              <p
                style={{
                  fontSize: 15.5,
                  lineHeight: 1.75,
                  color: palette.textMuted,
                  marginBottom: 28,
                }}
              >
                {at.subtitle}
              </p>

              {/* Falsafiy iqtibos kartasi */}
              <div
                style={{
                  padding: "22px 24px",
                  borderRadius: 22,
                  background: palette.surface,
                  borderLeft: `3px solid ${palette.accent}`,
                  borderTop: `1px solid ${palette.border}`,
                  borderRight: `1px solid ${palette.border}`,
                  borderBottom: `1px solid ${palette.border}`,
                }}
              >
                <Quote size={20} color={palette.accent} style={{ marginBottom: 8, opacity: 0.85 }} />
                <p
                  className="font-display"
                  style={{
                    fontSize: 22,
                    fontStyle: "italic",
                    lineHeight: 1.4,
                    color: palette.text,
                    marginBottom: 10,
                  }}
                >
                  "{at.heroQuote}"
                </p>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: palette.accent }}>
                  {at.heroAuthor}
                </div>
              </div>
            </motion.div>

            {/* O'ng ustun: Ikki qavatli arxitekturaviy fotosuratlar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
              }}
            >
              <div
                style={{
                  gridColumn: "span 2",
                  height: 310,
                  borderRadius: 28,
                  overflow: "hidden",
                  border: `1px solid ${palette.borderStrong}`,
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
                  alt="VERRA Showroom"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              <div
                style={{
                  height: 195,
                  borderRadius: 22,
                  overflow: "hidden",
                  border: `1px solid ${palette.border}`,
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=85"
                  alt="Craftsmanship Detail"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              <div
                style={{
                  height: 195,
                  borderRadius: 22,
                  overflow: "hidden",
                  border: `1px solid ${palette.border}`,
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=800&q=85"
                  alt="Design Studio"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. ASOSIY RAQAMLAR PANELI */}
        <section style={{ marginBottom: 76 }}>
          <div className="verra-about-stats">
            {at.stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                style={{
                  padding: "28px 24px",
                  borderRadius: 24,
                  background: palette.surface,
                  border: `1px solid ${palette.border}`,
                  textAlign: "center",
                }}
              >
                <div
                  className="font-display"
                  style={{
                    fontSize: 44,
                    fontWeight: 700,
                    color: palette.accent,
                    lineHeight: 1.05,
                    marginBottom: 8,
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: palette.textMuted }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 3. QADRIYATLAR BO'LIMI */}
        <section style={{ marginBottom: 82 }}>
          <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 40px" }}>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: palette.accent,
                marginBottom: 8,
              }}
            >
              {at.valuesEyebrow}
            </div>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(32px, 4vw, 46px)", fontWeight: 700, lineHeight: 1.1 }}
            >
              {at.valuesTitle}
            </h2>
          </div>

          <div className="verra-about-values">
            {at.values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.09 }}
                  style={{
                    padding: "32px 28px",
                    borderRadius: 26,
                    background: palette.surface,
                    border: `1px solid ${palette.border}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 15,
                      background: `${palette.accent}1C`,
                      border: `1px solid ${palette.borderStrong}`,
                      color: palette.accent,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={24} />
                  </div>
                  <h3 style={{ fontSize: 19, fontWeight: 700 }}>{val.title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: palette.textMuted }}>
                    {val.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* 4. MATERIALLAR KUTUBXONASI */}
        <section style={{ marginBottom: 82 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 16,
              marginBottom: 32,
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 11.5,
                  fontWeight: 800,
                  letterSpacing: "0.16em",
                  color: palette.accent,
                  marginBottom: 8,
                }}
              >
                <Layers size={14} />
                <span>{at.materialsEyebrow}</span>
              </div>
              <h2
                className="font-display"
                style={{ fontSize: "clamp(32px, 4vw, 46px)", fontWeight: 700, lineHeight: 1.1 }}
              >
                {at.materialsTitle}
              </h2>
            </div>
            <p style={{ fontSize: 14.5, color: palette.textMuted, maxWidth: 420 }}>
              {at.materialsSub}
            </p>
          </div>

          <div className="verra-about-materials">
            {at.materials.map((mat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="verra-mat-card"
                style={{
                  borderRadius: 26,
                  overflow: "hidden",
                  background: palette.surface,
                  border: `1px solid ${palette.border}`,
                }}
              >
                <div style={{ height: 220, overflow: "hidden", position: "relative" }}>
                  <img
                    src={mat.image}
                    alt={mat.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: 14,
                      left: 14,
                      padding: "6px 12px",
                      borderRadius: 99,
                      background: "rgba(12,12,15,0.74)",
                      backdropFilter: "blur(8px)",
                      color: "#F2DFC0",
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    {mat.origin}
                  </span>
                </div>
                <div style={{ padding: 24 }}>
                  <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 8 }}>{mat.name}</h3>
                  <p style={{ fontSize: 13.8, lineHeight: 1.65, color: palette.textMuted }}>
                    {mat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. BREND XRONOLOGIYASI (TIMELINE) */}
        <section style={{ marginBottom: 80 }}>
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 11.5,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: palette.accent,
                marginBottom: 8,
              }}
            >
              <Users size={14} />
              <span>{at.timelineEyebrow}</span>
            </div>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(32px, 4vw, 46px)", fontWeight: 700, lineHeight: 1.1 }}
            >
              {at.timelineTitle}
            </h2>
          </div>

          <div className="verra-about-timeline">
            {at.milestones.map((m, idx) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                style={{
                  padding: "26px 22px",
                  borderRadius: 24,
                  background: palette.surface,
                  border: `1px solid ${idx === 3 ? palette.borderStrong : palette.border}`,
                  position: "relative",
                }}
              >
                <div
                  className="font-display"
                  style={{
                    fontSize: 38,
                    fontWeight: 700,
                    color: palette.accent,
                    lineHeight: 1,
                    marginBottom: 14,
                  }}
                >
                  {m.year}
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{m.title}</h3>
                <p style={{ fontSize: 13.5, lineHeight: 1.65, color: palette.textMuted }}>
                  {m.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 6. SHOWROOMGA TAKLIF CTA BANNERI */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            padding: "clamp(32px, 5vw, 56px)",
            borderRadius: 30,
            background:
              theme === "dark"
                ? "linear-gradient(135deg, #161513 0%, #101014 100%)"
                : "linear-gradient(135deg, #1D1A17 0%, #2C261E 100%)",
            border: `1px solid ${palette.borderStrong}`,
            color: "#F6F4EF",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 28,
          }}
        >
          <div style={{ maxWidth: 620 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                fontSize: 12,
                fontWeight: 700,
                color: "#C8A97E",
                marginBottom: 10,
              }}
            >
              <MapPin size={15} />
              <span>Toshkent • Amir Temur 108</span>
            </div>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(30px, 4vw, 44px)", fontWeight: 600, lineHeight: 1.1, marginBottom: 12 }}
            >
              {at.ctaTitle}
            </h2>
            <p style={{ fontSize: 15, color: "rgba(246,244,239,0.78)", lineHeight: 1.65 }}>
              {at.ctaDesc}
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <button
              onClick={() => navigate("/catalog")}
              style={{
                height: 52,
                padding: "0 24px",
                borderRadius: 14,
                border: "none",
                background: "#C8A97E",
                color: "#0B0B0D",
                fontSize: 14,
                fontWeight: 800,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                cursor: "pointer",
              }}
            >
              <span>{at.ctaBtn1}</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => navigate("/contact")}
              style={{
                height: 52,
                padding: "0 24px",
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.24)",
                background: "rgba(255,255,255,0.06)",
                color: "#FFFFFF",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {at.ctaBtn2}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}