import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Layers,
  ShieldCheck,
  Truck,
  Compass,
  ShoppingBag,
  Star,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

// Bosh sahifa uchun 3 tildagi (UZ / RU / EN) qo'shimcha kontentlar
const HOME_CONTENT = {
  uz: {
    floatingTag: "HAFTA TANLOVI",
    floatingAction: "Savatchaga",
    marquee: [
      "ITALIYAN BUKLE MATOSI",
      "TABIIY YONG'OQ YOG'OCHI",
      "TRAVERTIN TOSH",
      "5 YILLIK KAFOLAT",
      "3D INTERYER DIZAYN",
      "BEPUL YETKAZIB BERISH",
    ],
    bentoEyebrow: "XONALAR BO'YICHA",
    bentoTitle: "Arxitekturaviy kolleksiyalar",
    bentoSub: "Har bir xona uchun muvozanatli va o'ziga xos uslubdagi mebellar",
    rooms: [
      {
        cat: "sofa",
        title: "Mehmonxona",
        subtitle: "Modulli divanlar & jurnal stollari",
        image:
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
      },
      {
        cat: "table",
        title: "Ovqatlanish zonasi",
        subtitle: "Travertin va eman stollar",
        image:
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=85",
      },
      {
        cat: "bed",
        title: "Yotoqxona",
        subtitle: "Sokin uyqu uchun premium karavotlar",
        image:
          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=85",
      },
      {
        cat: "chair",
        title: "Dam olish & Ofis",
        subtitle: "Skulptural kreslo va stullar",
        image:
          "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=85",
      },
    ],
    pillarsEyebrow: "NEGA AYNAN VERRA STUDIO",
    pillarsTitle: "Har bir detal — muhandislik san'ati",
    pillars: [
      {
        icon: Layers,
        title: "Sertifikatlangan tabiiy materiallar",
        desc: "Faqat quritilgan eman, qora yong'oq, tabiiy travertin va Yevropa matolaridan foydalanamiz.",
      },
      {
        icon: Compass,
        title: "Individual o'lcham va 3D loyiha",
        desc: "Xonangiz o'lchamiga mos rang, mato va konstruksiyani arxitektorlarimiz 3D formatda tayyorlab beradi.",
      },
      {
        icon: Truck,
        title: "White-Glove yetkazish va kafolat",
        desc: "Mebellarni uyingizgacha xavfsiz olib boramiz, o'rnatamiz va 5 yil davomida rasmiy kafolat beramiz.",
      },
    ],
    bannerEyebrow: "STUDIO XIZMATI",
    bannerTitle: "Uyingiz uchun bepul 3D mebel joylashuvini buyurtma qiling",
    bannerDesc:
      "Toshkentdagi showroomimizga tashrif buyuring yoki onlayn ariza qoldiring — dizaynerimiz siz uchun shaxsiy konsepsiya yaratadi.",
    bannerBtn1: "Xizmatlarni ko'rish",
    bannerBtn2: "Biz bilan bog'lanish",
  },
  ru: {
    floatingTag: "ВЫБОР НЕДЕЛИ",
    floatingAction: "В корзину",
    marquee: [
      "ИТАЛЬЯНСКИЙ БУКЛЕ",
      "МАССИВ ОРЕХА И ДУБА",
      "НАТУРАЛЬНЫЙ ТРАВЕРТИН",
      "ГАРАНТИЯ 5 ЛЕТ",
      "3D ДИЗАЙН ИНТЕРЬЕРА",
      "БЕСПЛАТНАЯ ДОСТАВКА",
    ],
    bentoEyebrow: "ПО ПРОСТРАНСТВАМ",
    bentoTitle: "Архитектурные коллекции",
    bentoSub: "Сбалансированные силуэты для каждой комнаты вашего дома",
    rooms: [
      {
        cat: "sofa",
        title: "Гостиная",
        subtitle: "Модульные диваны и журнальные столы",
        image:
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
      },
      {
        cat: "table",
        title: "Обеденная зона",
        subtitle: "Столы из травертина и дуба",
        image:
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=85",
      },
      {
        cat: "bed",
        title: "Спальня",
        subtitle: "Премиальные кровати для спокойного сна",
        image:
          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=85",
      },
      {
        cat: "chair",
        title: "Лаунж и Кабинет",
        subtitle: "Скульптурные кресла и стулья",
        image:
          "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=85",
      },
    ],
    pillarsEyebrow: "ПОЧЕМУ VERRA STUDIO",
    pillarsTitle: "Каждая деталь — инженерное искусство",
    pillars: [
      {
        icon: Layers,
        title: "Сертифицированные материалы",
        desc: "Используем только массив дуба и ореха, натуральный травертин и премиальные европейские ткани.",
      },
      {
        icon: Compass,
        title: "Индивидуальные размеры и 3D",
        desc: "Подберем точные размеры, оттенок и фактуру под ваш интерьер с бесплатной 3D-визуализацией.",
      },
      {
        icon: Truck,
        title: "White-Glove доставка и гарантия",
        desc: "Бережно доставим, соберем в вашем доме и предоставим официальную гарантию на 5 лет.",
      },
    ],
    bannerEyebrow: "УСЛУГИ СТУДИИ",
    bannerTitle: "Закажите бесплатную 3D-расстановку мебели для вашей квартиры",
    bannerDesc:
      "Посетите наш шоурум в Ташкенте или оставьте заявку онлайн — архитектор подготовит персональную концепцию.",
    bannerBtn1: "Смотреть услуги",
    bannerBtn2: "Связаться с нами",
  },
  en: {
    floatingTag: "EDITOR'S PICK",
    floatingAction: "Add to Cart",
    marquee: [
      "ITALIAN BOUCLÉ TEXTILES",
      "SOLID WALNUT & OAK",
      "NATURAL TRAVERTINE",
      "5-YEAR WARRANTY",
      "3D INTERIOR DESIGN",
      "WHITE-GLOVE DELIVERY",
    ],
    bentoEyebrow: "SHOP BY SPACE",
    bentoTitle: "Architectural Collections",
    bentoSub: "Sculptural balance designed for every room in your sanctuary",
    rooms: [
      {
        cat: "sofa",
        title: "Living Sanctuary",
        subtitle: "Modular sofas & marble tables",
        image:
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
      },
      {
        cat: "table",
        title: "Dining Architecture",
        subtitle: "Travertine & solid oak tables",
        image:
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=85",
      },
      {
        cat: "bed",
        title: "Bedroom Suite",
        subtitle: "Tailored upholstery & calm silhouettes",
        image:
          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=85",
      },
      {
        cat: "chair",
        title: "Lounge & Study",
        subtitle: "Sculptural accent chairs",
        image:
          "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=85",
      },
    ],
    pillarsEyebrow: "THE VERRA STANDARD",
    pillarsTitle: "Every joint is architectural craft",
    pillars: [
      {
        icon: Layers,
        title: "Certified Natural Materials",
        desc: "Kiln-dried solid walnut, Italian bouclé fabrics, and honed travertine stone built to endure decades.",
      },
      {
        icon: Compass,
        title: "Bespoke Dimensions & 3D",
        desc: "Customize widths, finishes, and textiles with complimentary 3D architectural visualization.",
      },
      {
        icon: Truck,
        title: "White-Glove Setup & Warranty",
        desc: "In-room placement, assembly, and a full 5-year structural warranty across Tashkent.",
      },
    ],
    bannerEyebrow: "BESPOKE STUDIO",
    bannerTitle: "Book a complimentary 3D furniture layout for your home",
    bannerDesc:
      "Visit our Tashkent flagship showroom or reach out online — our interior architect will prepare a tailored plan.",
    bannerBtn1: "Explore Services",
    bannerBtn2: "Contact Studio",
  },
};

export default function Home() {
  const { palette, theme, lang, t, products, addToCart } = useStore();
  const navigate = useNavigate();
  const hc = HOME_CONTENT[lang] || HOME_CONTENT.uz;

  // Bosh sahifadagi tezkor kategoriya filtri
  const [activeTab, setActiveTab] = useState("all");

  // Hero blokidagi suzuvchi karta uchun birinchi mahsulotni olish
  const heroSpotlight = products[0];

  // Tanlangan kategoriya bo'yicha 8 tagacha mahsulotni filtrlash
  const featuredProducts = useMemo(() => {
    const list =
      activeTab === "all"
        ? products
        : products.filter((p) => p.category === activeTab);
    return list.slice(0, 8);
  }, [products, activeTab]);

  // Tezkor filtr tugmalari ro'yxati
  const filterTabs = [
    { id: "all", label: t.common.all },
    { id: "sofa", label: t.common.sofa },
    { id: "table", label: t.common.table },
    { id: "chair", label: t.common.chair },
    { id: "bed", label: t.common.bed },
  ];

  return (
    <div>
      {/* Bosh sahifa uchun JSX ichidagi CSS va animatsiyalar */}
      <style>{`
        .verra-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 48px;
          align-items: center;
        }
        .verra-bento-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 20px;
        }
        .verra-bento-0 { grid-column: span 7; height: 390px; }
        .verra-bento-1 { grid-column: span 5; height: 390px; }
        .verra-bento-2 { grid-column: span 5; height: 350px; }
        .verra-bento-3 { grid-column: span 7; height: 350px; }

        .verra-bento-card:hover img {
          transform: scale(1.07);
        }

        .verra-products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .verra-pillars-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        /* Cheksiz harakatlanuvchi lenta (Marquee) */
        @keyframes verraMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .verra-marquee-track {
          display: flex;
          width: max-content;
          animation: verraMarquee 28s linear infinite;
        }
        .verra-marquee-track:hover {
          animation-play-state: paused;
        }

        @media (max-width: 1180px) {
          .verra-products-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 960px) {
          .verra-hero-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .verra-bento-0,
          .verra-bento-1,
          .verra-bento-2,
          .verra-bento-3 {
            grid-column: span 6;
            height: 300px;
          }
          .verra-products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .verra-pillars-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 600px) {
          .verra-bento-0,
          .verra-bento-1,
          .verra-bento-2,
          .verra-bento-3 {
            grid-column: span 12;
            height: 260px;
          }
          .verra-products-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* ==================== 1. ARXITEKTURAVIY HERO BO'LIMI ==================== */}
      <section style={{ position: "relative", padding: "36px 0 72px", overflow: "hidden" }}>
        {/* Orqa fondagi yumshoq nur */}
        <div
          style={{
            position: "absolute",
            top: -120,
            left: "50%",
            transform: "translateX(-50%)",
            width: 820,
            height: 500,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${palette.accent}1A 0%, transparent 70%)`,
            pointerEvents: "none",
          }}
        />

        <div className="verra-container" style={{ position: "relative" }}>
          <div className="verra-hero-grid">
            {/* Chap ustun: Sarlavha, tavsif va statistika */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Yuqori nishon */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 16px",
                  borderRadius: 99,
                  background: palette.surface,
                  border: `1px solid ${palette.borderStrong}`,
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  color: palette.accent,
                  marginBottom: 22,
                }}
              >
                <Sparkles size={13} />
                <span>{t.hero.eyebrow}</span>
              </div>

              {/* Katta display sarlavha */}
              <h1
                className="font-display"
                style={{
                  fontSize: "clamp(44px, 5.4vw, 72px)",
                  fontWeight: 600,
                  lineHeight: 1.03,
                  marginBottom: 22,
                  color: palette.text,
                }}
              >
                {t.hero.title1}{" "}
                <span style={{ fontStyle: "italic", color: palette.accent }}>
                  {t.hero.title2}
                </span>
              </h1>

              {/* Tavsif */}
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.75,
                  color: palette.textMuted,
                  maxWidth: 530,
                  marginBottom: 32,
                }}
              >
                {t.hero.desc}
              </p>

              {/* Harakat tugmalari */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 44 }}>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate("/catalog")}
                  style={{
                    height: 54,
                    padding: "0 28px",
                    borderRadius: 15,
                    border: "none",
                    background: `linear-gradient(135deg, ${palette.accent}, #A27C49)`,
                    color: palette.accentText,
                    fontSize: 14.5,
                    fontWeight: 800,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    cursor: "pointer",
                    boxShadow: "0 16px 32px rgba(200,169,126,0.28)",
                  }}
                >
                  <span>{t.hero.ctaCatalog}</span>
                  <ArrowRight size={17} />
                </motion.button>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate("/services")}
                  style={{
                    height: 54,
                    padding: "0 26px",
                    borderRadius: 15,
                    border: `1px solid ${palette.borderStrong}`,
                    background: palette.surface,
                    color: palette.text,
                    fontSize: 14.5,
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    cursor: "pointer",
                  }}
                >
                  <span>{t.hero.ctaServices}</span>
                  <ArrowUpRight size={17} color={palette.accent} />
                </motion.button>
              </div>

              {/* 3 ta asosiy raqamli ko'rsatkich */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 20,
                  paddingTop: 24,
                  borderTop: `1px solid ${palette.border}`,
                  maxWidth: 490,
                }}
              >
                {[
                  { num: "480+", label: t.hero.stat1 },
                  { num: "5+", label: t.hero.stat2 },
                  { num: "99%", label: t.hero.stat3 },
                ].map((stat, idx) => (
                  <div key={idx}>
                    <div
                      className="font-display"
                      style={{
                        fontSize: 34,
                        fontWeight: 700,
                        color: palette.accent,
                        lineHeight: 1.1,
                      }}
                    >
                      {stat.num}
                    </div>
                    <div style={{ fontSize: 12.5, color: palette.textMuted, marginTop: 4 }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* O'ng ustun: Katta interyer rasmi va suzuvchi mahsulot kartasi */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: "relative" }}
            >
              <div
                style={{
                  position: "relative",
                  borderRadius: 32,
                  overflow: "hidden",
                  height: 550,
                  border: `1px solid ${palette.borderStrong}`,
                  boxShadow: palette.shadow,
                  background: palette.bgSoft,
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85"
                  alt="VERRA STUDIO Luxury Interior"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.52) 100%)",
                  }}
                />

                {/* Tepa o'ngda reyting nishoni */}
                <div
                  style={{
                    position: "absolute",
                    top: 20,
                    right: 20,
                    padding: "10px 16px",
                    borderRadius: 16,
                    background: "rgba(12,12,15,0.72)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    border: "1px solid rgba(255,255,255,0.16)",
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  <Star size={15} color="#C8A97E" fill="#C8A97E" />
                  <span>4.9 / 5.0 Showroom</span>
                </div>

                {/* Pastda suzuvchi "Hafta tanlovi" mahsulot kartasi */}
                {heroSpotlight && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.5 }}
                    style={{
                      position: "absolute",
                      left: 20,
                      right: 20,
                      bottom: 20,
                      padding: 16,
                      borderRadius: 22,
                      background: palette.surfaceGlass,
                      backdropFilter: "blur(20px)",
                      WebkitBackdropFilter: "blur(20px)",
                      border: `1px solid ${palette.borderStrong}`,
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                    }}
                  >
                    <img
                      src={heroSpotlight.image}
                      alt={heroSpotlight.name}
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: 14,
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 10,
                          fontWeight: 800,
                          letterSpacing: "0.14em",
                          color: palette.accent,
                          marginBottom: 3,
                        }}
                      >
                        {hc.floatingTag}
                      </div>
                      <div
                        style={{
                          fontSize: 15,
                          fontWeight: 700,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {heroSpotlight.name}
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: palette.accent, marginTop: 2 }}>
                        ${Number(heroSpotlight.price).toLocaleString()}
                      </div>
                    </div>
                    <button
                      onClick={() => addToCart(heroSpotlight)}
                      style={{
                        height: 44,
                        padding: "0 16px",
                        borderRadius: 13,
                        border: "none",
                        background: palette.accent,
                        color: palette.accentText,
                        fontSize: 12.5,
                        fontWeight: 800,
                        display: "flex",
                        alignItems: "center",
                        gap: 7,
                        cursor: "pointer",
                        flexShrink: 0,
                      }}
                    >
                      <ShoppingBag size={15} />
                      <span className="hide-mobile">{hc.floatingAction}</span>
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== 2. CHEKSIZ MATERIALLAR LENTASI (MARQUEE) ==================== */}
      <div
        style={{
          borderTop: `1px solid ${palette.border}`,
          borderBottom: `1px solid ${palette.border}`,
          background: palette.bgSoft,
          padding: "18px 0",
          overflow: "hidden",
        }}
      >
        <div className="verra-marquee-track">
          {[...hc.marquee, ...hc.marquee].map((item, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                paddingRight: 28,
                fontSize: 12.5,
                fontWeight: 800,
                letterSpacing: "0.18em",
                color: palette.textMuted,
              }}
            >
              <span>{item}</span>
              <span style={{ color: palette.accent }}>✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* ==================== 3. BENTO XONA KOLLEKSIYALARI ==================== */}
      <section style={{ padding: "88px 0 40px" }}>
        <div className="verra-container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 16,
              marginBottom: 34,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11.5,
                  fontWeight: 800,
                  letterSpacing: "0.16em",
                  color: palette.accent,
                  marginBottom: 8,
                }}
              >
                {hc.bentoEyebrow}
              </div>
              <h2
                className="font-display"
                style={{ fontSize: "clamp(34px, 4vw, 48px)", fontWeight: 700, lineHeight: 1.1 }}
              >
                {hc.bentoTitle}
              </h2>
            </div>
            <p style={{ fontSize: 14.5, color: palette.textMuted, maxWidth: 380 }}>
              {hc.bentoSub}
            </p>
          </div>

          {/* 4 ta assimetrik Bento karta */}
          <div className="verra-bento-grid">
            {hc.rooms.map((room, i) => (
              <motion.div
                key={room.cat}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                onClick={() => navigate(`/catalog?cat=${room.cat}`)}
                className={`verra-bento-card verra-bento-${i}`}
                style={{
                  position: "relative",
                  borderRadius: 28,
                  overflow: "hidden",
                  cursor: "pointer",
                  border: `1px solid ${palette.border}`,
                }}
              >
                <img
                  src={room.image}
                  alt={room.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.05) 30%, rgba(0,0,0,0.78) 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 26,
                    right: 26,
                    bottom: 24,
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    gap: 12,
                    color: "#FFFFFF",
                  }}
                >
                  <div>
                    <h3 className="font-display" style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.1 }}>
                      {room.title}
                    </h3>
                    <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.78)", marginTop: 4 }}>
                      {room.subtitle}
                    </p>
                  </div>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 14,
                      background: "rgba(255,255,255,0.16)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255,255,255,0.28)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. TANLANGAN MAHSULOTLAR (DINAMIK KATALOG) ==================== */}
      <section style={{ padding: "76px 0 40px" }}>
        <div className="verra-container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 20,
              marginBottom: 30,
            }}
          >
            <div>
              <h2
                className="font-display"
                style={{ fontSize: "clamp(34px, 4vw, 48px)", fontWeight: 700, lineHeight: 1.1 }}
              >
                {t.common.featuredTitle}
              </h2>
              <p style={{ fontSize: 14.5, color: palette.textMuted, marginTop: 8 }}>
                {t.common.featuredSub}
              </p>
            </div>

            {/* Tezkor kategoriya tablari */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {filterTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      padding: "10px 18px",
                      borderRadius: 12,
                      border: `1px solid ${isActive ? palette.accent : palette.border}`,
                      background: isActive ? palette.accent : palette.surface,
                      color: isActive ? palette.accentText : palette.text,
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: "pointer",
                      transition: "all 0.25s ease",
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mahsulot kartalari panjarasi */}
          <div className="verra-products-grid">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          {/* To'liq katalogga o'tish tugmasi */}
          <div style={{ textAlign: "center", marginTop: 42 }}>
            <Link
              to="/catalog"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "15px 32px",
                borderRadius: 15,
                border: `1px solid ${palette.borderStrong}`,
                background: palette.surface,
                color: palette.text,
                fontSize: 14.5,
                fontWeight: 700,
              }}
            >
              <span>
                {t.common.viewAll} ({products.length})
              </span>
              <ArrowRight size={17} color={palette.accent} />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== 5. SIFAT VA USTUNLIKLAR (PILLARS) ==================== */}
      <section style={{ padding: "72px 0 32px" }}>
        <div className="verra-container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 42px" }}>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: palette.accent,
                marginBottom: 10,
              }}
            >
              {hc.pillarsEyebrow}
            </div>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(34px, 4vw, 48px)", fontWeight: 700, lineHeight: 1.1 }}
            >
              {hc.pillarsTitle}
            </h2>
          </div>

          <div className="verra-pillars-grid">
            {hc.pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  style={{
                    padding: "32px 28px",
                    borderRadius: 24,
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
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: palette.accent,
                    }}
                  >
                    <Icon size={24} />
                  </div>
                  <h3 style={{ fontSize: 19, fontWeight: 700 }}>{item.title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.68, color: palette.textMuted }}>
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 6. 3D INTERYER DIZAYN BANNERI ==================== */}
      <section style={{ padding: "56px 0 12px" }}>
        <div className="verra-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            style={{
              position: "relative",
              borderRadius: 32,
              overflow: "hidden",
              padding: "clamp(36px, 5vw, 68px)",
              background:
                theme === "dark"
                  ? "linear-gradient(135deg, #171513 0%, #101014 60%, #1C1712 100%)"
                  : "linear-gradient(135deg, #1D1A17 0%, #2A241D 100%)",
              color: "#F6F4EF",
              border: `1px solid ${palette.borderStrong}`,
            }}
          >
            {/* Oltin yorug'lik effekti */}
            <div
              style={{
                position: "absolute",
                right: -60,
                top: -60,
                width: 320,
                height: 320,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(200,169,126,0.28) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />

            <div style={{ position: "relative", maxWidth: 720 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  fontSize: 11.5,
                  fontWeight: 800,
                  letterSpacing: "0.16em",
                  color: "#C8A97E",
                  marginBottom: 14,
                }}
              >
                <ShieldCheck size={15} />
                <span>{hc.bannerEyebrow}</span>
              </div>

              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(32px, 4.2vw, 52px)",
                  fontWeight: 600,
                  lineHeight: 1.08,
                  marginBottom: 16,
                }}
              >
                {hc.bannerTitle}
              </h2>

              <p
                style={{
                  fontSize: 15.5,
                  lineHeight: 1.7,
                  color: "rgba(246, 244, 239, 0.78)",
                  marginBottom: 30,
                  maxWidth: 590,
                }}
              >
                {hc.bannerDesc}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                <button
                  onClick={() => navigate("/services")}
                  style={{
                    height: 52,
                    padding: "0 26px",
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
                  <span>{hc.bannerBtn1}</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => navigate("/contact")}
                  style={{
                    height: 52,
                    padding: "0 26px",
                    borderRadius: 14,
                    border: "1px solid rgba(255,255,255,0.25)",
                    background: "rgba(255,255,255,0.06)",
                    color: "#FFFFFF",
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {hc.bannerBtn2}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}