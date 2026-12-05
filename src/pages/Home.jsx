import { Link } from "react-router-dom";
import { useStore, FALLBACK_IMAGE } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

const HIGHLIGHTS = [
  {
    number: "01",
    title: "Tabiiy eman va yong‘oq",
    text: "Har bir karkas quritilgan tabiiy yog‘ochdan tayyorlanadi va yillar davomida shaklini yo‘qotmaydi.",
  },
  {
    number: "02",
    title: "Italiya eko-matolari",
    text: "Dog‘ga chidamli, nafas oluvchi baxmal va bukle matolar bolali oilalar uchun ham to‘liq xavfsiz.",
  },
  {
    number: "03",
    title: "48 soatda o‘rnatish",
    text: "Toshkent bo‘ylab bepul yetkazib berish va tajribali ustalar tomonidan ehtiyotkorlik bilan yig‘ib berish.",
  },
  {
    number: "04",
    title: "Individual o‘lchamlar",
    text: "Xonangiz o‘lchamiga mos rang, mato va konfiguratsiyani dizaynerlarimiz bilan birga tanlang.",
  },
];

const MARQUEE_ITEMS = [
  "ITALIYA DIZAYNI",
  "TABIIY YOG‘OCH",
  "2 YILLIK RASMIY KAFOLAT",
  "BEPUL YETKAZIB BERISH",
  "3D INTERYER LOYIHA",
  "INDIVIDUAL BUYURTMA",
];

export default function Home() {
  const { products } = useStore();
  const featuredProducts = products.slice(0, 6);

  return (
    <>
      <style>{`
        .modera-home {
          padding-top: 108px;
          overflow-x: hidden;
        }

        /* HERO SECTION */
        .modera-home-hero {
          position: relative;
          max-width: 1240px;
          margin: 0 auto;
          padding: 36px 24px 72px;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          align-items: center;
          gap: 54px;
        }

        .modera-home-orb {
          position: absolute;
          top: -60px;
          left: -120px;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(166, 124, 82, 0.16) 0%,
            rgba(166, 124, 82, 0) 70%
          );
          pointer-events: none;
          z-index: -1;
          animation: moderaHomeFloatSlow 9s ease-in-out infinite;
        }

        .modera-home-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 16px;
          border-radius: 999px;
          background: #ffffff;
          border: 1px solid rgba(166, 124, 82, 0.28);
          color: #8c6239;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          margin-bottom: 22px;
          box-shadow: 0 8px 24px rgba(28, 25, 23, 0.04);
          animation: moderaHomeReveal 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .modera-home-eyebrow-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #a67c52;
        }

        .modera-home-title {
          font-size: clamp(38px, 5vw, 64px);
          font-weight: 800;
          line-height: 1.06;
          letter-spacing: -1.6px;
          color: #1c1917;
          margin: 0 0 22px;
          opacity: 0;
          animation: moderaHomeReveal 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.1s forwards;
        }

        .modera-home-title span {
          color: #a67c52;
          font-style: italic;
          font-weight: 700;
        }

        .modera-home-lead {
          font-size: 16.5px;
          line-height: 1.72;
          color: #57534e;
          max-width: 510px;
          margin: 0 0 34px;
          opacity: 0;
          animation: moderaHomeReveal 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.2s forwards;
        }

        .modera-home-cta-group {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 44px;
          opacity: 0;
          animation: moderaHomeReveal 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.3s forwards;
        }

        .modera-home-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 16px 28px;
          border-radius: 999px;
          background: #1c1917;
          color: #faf8f5;
          text-decoration: none;
          font-size: 15px;
          font-weight: 700;
          box-shadow: 0 14px 30px rgba(28, 25, 23, 0.2);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                      background 0.25s ease,
                      box-shadow 0.3s ease;
        }

        .modera-home-btn-primary:hover {
          background: #a67c52;
          transform: translateY(-3px);
          box-shadow: 0 18px 36px rgba(166, 124, 82, 0.35);
        }

        .modera-home-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 15px 26px;
          border-radius: 999px;
          background: #ffffff;
          color: #1c1917;
          text-decoration: none;
          font-size: 15px;
          font-weight: 600;
          border: 1.5px solid rgba(28, 25, 23, 0.14);
          transition: all 0.28s ease;
        }

        .modera-home-btn-secondary:hover {
          border-color: #1c1917;
          background: #efece6;
          transform: translateY(-2px);
        }

        .modera-home-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          padding-top: 28px;
          border-top: 1px solid rgba(28, 25, 23, 0.1);
          opacity: 0;
          animation: moderaHomeReveal 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.4s forwards;
        }

        .modera-home-stat-num {
          display: block;
          font-size: 28px;
          font-weight: 800;
          color: #1c1917;
          letter-spacing: -0.6px;
        }

        .modera-home-stat-label {
          font-size: 13px;
          color: #78716c;
        }

        /* HERO VISUAL */
        .modera-home-visual {
          position: relative;
          opacity: 0;
          animation: moderaHomeImageIn 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.18s forwards;
        }

        .modera-home-frame {
          position: relative;
          border-radius: 34px;
          overflow: hidden;
          aspect-ratio: 4 / 4.6;
          background: #ebe5dc;
          box-shadow: 0 32px 70px rgba(28, 25, 23, 0.16);
          border: 6px solid #ffffff;
        }

        .modera-home-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modera-home-frame:hover img {
          transform: scale(1.05);
        }

        .modera-home-float-card {
          position: absolute;
          bottom: 26px;
          left: -28px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.7);
          border-radius: 22px;
          padding: 16px 20px;
          box-shadow: 0 20px 44px rgba(28, 25, 23, 0.16);
          display: flex;
          align-items: center;
          gap: 14px;
          max-width: 285px;
          animation: moderaHomeFloatCard 5.5s ease-in-out infinite;
        }

        .modera-home-float-icon {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          background: linear-gradient(135deg, #1c1917 0%, #3d332a 100%);
          color: #e7d5be;
          display: grid;
          place-items: center;
          font-size: 20px;
          flex-shrink: 0;
        }

        .modera-home-float-title {
          font-size: 14px;
          font-weight: 700;
          color: #1c1917;
          margin: 0 0 3px;
        }

        .modera-home-float-sub {
          font-size: 12px;
          color: #78716c;
          margin: 0;
        }

        .modera-home-top-pill {
          position: absolute;
          top: 24px;
          right: -16px;
          background: #1c1917;
          color: #faf8f5;
          padding: 12px 18px;
          border-radius: 18px;
          font-size: 12.5px;
          font-weight: 600;
          box-shadow: 0 16px 32px rgba(28, 25, 23, 0.22);
          animation: moderaHomeFloatCard 6.5s ease-in-out 0.8s infinite;
        }

        .modera-home-top-pill strong {
          color: #d6b187;
          display: block;
          font-size: 15px;
        }

        /* MARQUEE */
        .modera-home-marquee-wrap {
          border-top: 1px solid rgba(28, 25, 23, 0.08);
          border-bottom: 1px solid rgba(28, 25, 23, 0.08);
          background: #f3efe9;
          padding: 18px 0;
          overflow: hidden;
          margin: 18px 0 84px;
        }

        .modera-home-marquee-track {
          display: flex;
          width: max-content;
          gap: 44px;
          animation: moderaHomeMarquee 26s linear infinite;
        }

        .modera-home-marquee-item {
          display: inline-flex;
          align-items: center;
          gap: 18px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2.2px;
          color: #44403c;
          white-space: nowrap;
        }

        .modera-home-marquee-sep {
          color: #a67c52;
          font-size: 15px;
        }

        /* FEATURED PRODUCTS */
        .modera-home-section {
          max-width: 1240px;
          margin: 0 auto 92px;
          padding: 0 24px;
        }

        .modera-home-sec-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 36px;
        }

        .modera-home-kicker {
          display: inline-block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #a67c52;
          margin-bottom: 8px;
        }

        .modera-home-sec-title {
          font-size: clamp(28px, 3.6vw, 42px);
          font-weight: 800;
          color: #1c1917;
          margin: 0;
          letter-spacing: -0.8px;
          line-height: 1.15;
        }

        .modera-home-all-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 22px;
          border-radius: 999px;
          background: #ffffff;
          border: 1.5px solid rgba(28, 25, 23, 0.12);
          color: #1c1917;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          transition: all 0.28s ease;
        }

        .modera-home-all-link:hover {
          background: #1c1917;
          border-color: #1c1917;
          color: #faf8f5;
          transform: translateY(-2px);
        }

        .modera-home-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 26px;
        }

        .modera-home-empty {
          padding: 56px 24px;
          text-align: center;
          background: #ffffff;
          border-radius: 26px;
          border: 1px dashed rgba(166, 124, 82, 0.4);
          color: #78716c;
        }

        /* WHY MODERA */
        .modera-home-why-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .modera-home-why-card {
          background: #ffffff;
          border-radius: 24px;
          padding: 28px 24px;
          border: 1px solid rgba(28, 25, 23, 0.07);
          box-shadow: 0 10px 28px rgba(28, 25, 23, 0.03);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.35s ease,
                      border-color 0.3s ease;
        }

        .modera-home-why-card:hover {
          transform: translateY(-6px);
          border-color: rgba(166, 124, 82, 0.35);
          box-shadow: 0 22px 44px rgba(28, 25, 23, 0.09);
        }

        .modera-home-why-num {
          display: inline-block;
          font-size: 13px;
          font-weight: 800;
          color: #a67c52;
          background: rgba(166, 124, 82, 0.12);
          padding: 6px 12px;
          border-radius: 999px;
          margin-bottom: 18px;
        }

        .modera-home-why-title {
          font-size: 18px;
          font-weight: 700;
          color: #1c1917;
          margin: 0 0 10px;
        }

        .modera-home-why-text {
          font-size: 14px;
          line-height: 1.65;
          color: #78716c;
          margin: 0;
        }

        /* EDITORIAL SHOWCASE BANNER */
        .modera-home-banner {
          position: relative;
          border-radius: 34px;
          background: linear-gradient(135deg, #1c1917 0%, #2d2620 100%);
          color: #faf8f5;
          padding: 52px;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: 40px;
          overflow: hidden;
          box-shadow: 0 30px 65px rgba(28, 25, 23, 0.22);
        }

        .modera-home-banner::after {
          content: "";
          position: absolute;
          right: -100px;
          bottom: -120px;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(166, 124, 82, 0.35) 0%,
            rgba(166, 124, 82, 0) 70%
          );
          pointer-events: none;
        }

        .modera-home-banner-title {
          font-size: clamp(28px, 3.4vw, 40px);
          font-weight: 800;
          line-height: 1.15;
          margin: 0 0 16px;
          letter-spacing: -0.6px;
        }

        .modera-home-banner-text {
          font-size: 15.5px;
          line-height: 1.7;
          color: #d6d3d1;
          margin: 0 0 28px;
          max-width: 500px;
        }

        .modera-home-banner-actions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .modera-home-banner-gold {
          padding: 14px 26px;
          border-radius: 999px;
          background: #a67c52;
          color: #ffffff;
          text-decoration: none;
          font-size: 14.5px;
          font-weight: 700;
          transition: all 0.28s ease;
        }

        .modera-home-banner-gold:hover {
          background: #c19568;
          transform: translateY(-2px);
        }

        .modera-home-banner-outline {
          padding: 14px 24px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #faf8f5;
          text-decoration: none;
          font-size: 14.5px;
          font-weight: 600;
          transition: all 0.28s ease;
        }

        .modera-home-banner-outline:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .modera-home-banner-img {
          position: relative;
          z-index: 1;
          border-radius: 24px;
          overflow: hidden;
          aspect-ratio: 4 / 3;
          border: 1px solid rgba(255, 255, 255, 0.14);
        }

        .modera-home-banner-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        @keyframes moderaHomeReveal {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes moderaHomeImageIn {
          from {
            opacity: 0;
            transform: translateY(28px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes moderaHomeFloatCard {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes moderaHomeFloatSlow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(24px, 18px); }
        }

        @keyframes moderaHomeMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @media (max-width: 1024px) {
          .modera-home-hero {
            grid-template-columns: 1fr;
            gap: 44px;
          }
          .modera-home-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .modera-home-why-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .modera-home-banner {
            grid-template-columns: 1fr;
            padding: 36px 28px;
          }
          .modera-home-float-card {
            left: 14px;
            bottom: 14px;
          }
          .modera-home-top-pill {
            right: 14px;
            top: 14px;
          }
        }

        @media (max-width: 640px) {
          .modera-home {
            padding-top: 90px;
          }
          .modera-home-hero {
            padding: 20px 18px 48px;
          }
          .modera-home-section {
            padding: 0 18px;
            margin-bottom: 68px;
          }
          .modera-home-grid,
          .modera-home-why-grid {
            grid-template-columns: 1fr;
          }
          .modera-home-stats {
            gap: 12px;
          }
          .modera-home-stat-num {
            font-size: 22px;
          }
        }
      `}</style>

      <div className="modera-home">
        {/* 1. HERO SECTION */}
        <section className="modera-home-hero">
          <div className="modera-home-orb" />

          <div>
            <span className="modera-home-eyebrow">
              <span className="modera-home-eyebrow-dot" />
              Yangi Kolleksiya • 2026
            </span>

            <h1 className="modera-home-title">
              Uyingiz uchun <span>sokin hashamat</span> va zamonaviy mebellar
            </h1>

            <p className="modera-home-lead">
              MODERA MEBEL — tabiiy yog‘och, nafis minimalist chiziqlar va
              kundalik qulaylik uyg‘unligi. Har bir detal sizning xonadoningiz
              muhitini yanada iliq va zamonaviy qilish uchun yaratilgan.
            </p>

            <div className="modera-home-cta-group">
              <Link to="/catalog" className="modera-home-btn-primary">
                Katalogni ko‘rish
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link to="/services" className="modera-home-btn-secondary">
                3D Dizayn xizmati
              </Link>
            </div>

            <div className="modera-home-stats">
              <div>
                <span className="modera-home-stat-num">12+</span>
                <span className="modera-home-stat-label">Yillik tajriba</span>
              </div>
              <div>
                <span className="modera-home-stat-num">4 800+</span>
                <span className="modera-home-stat-label">Mamnun oilalar</span>
              </div>
              <div>
                <span className="modera-home-stat-num">{products.length} ta</span>
                <span className="modera-home-stat-label">Faol modellar</span>
              </div>
            </div>
          </div>

          <div className="modera-home-visual">
            <div className="modera-home-frame">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1100&q=85"
                alt="MODERA zamonaviy mehmonxona interyeri"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
            </div>

            <div className="modera-home-top-pill">
              <strong>100% Tabiiy</strong>
              Eman & Yong‘oq yog‘ochi
            </div>

            <div className="modera-home-float-card">
              <div className="modera-home-float-icon">✦</div>
              <div>
                <p className="modera-home-float-title">Bepul 3D maslahat</p>
                <p className="modera-home-float-sub">
                  Interyeringizga mos rang va o‘lcham tanlash
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. INFINITE MARQUEE */}
        <div className="modera-home-marquee-wrap" aria-hidden="true">
          <div className="modera-home-marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
              <span key={idx} className="modera-home-marquee-item">
                {text}
                <span className="modera-home-marquee-sep">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* 3. FEATURED PRODUCTS */}
        <section className="modera-home-section">
          <div className="modera-home-sec-head">
            <div>
              <span className="modera-home-kicker">Tanlangan kolleksiya</span>
              <h2 className="modera-home-sec-title">
                Eng ommabop mebellarimiz
              </h2>
            </div>

            <Link to="/catalog" className="modera-home-all-link">
              Barcha mahsulotlar ({products.length}) →
            </Link>
          </div>

          {featuredProducts.length > 0 ? (
            <div className="modera-home-grid">
              {featuredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <div className="modera-home-empty">
              Hozircha katalogda mahsulot yo‘q. Admin panel orqali yangi mebel
              qo‘shishingiz mumkin.
            </div>
          )}
        </section>

        {/* 4. WHY MODERA */}
        <section className="modera-home-section">
          <div className="modera-home-sec-head">
            <div>
              <span className="modera-home-kicker">Nega aynan MODERA?</span>
              <h2 className="modera-home-sec-title">
                Har bir detalda muhandislik va nafosat
              </h2>
            </div>
          </div>

          <div className="modera-home-why-grid">
            {HIGHLIGHTS.map((item) => (
              <div key={item.number} className="modera-home-why-card">
                <span className="modera-home-why-num">{item.number}</span>
                <h3 className="modera-home-why-title">{item.title}</h3>
                <p className="modera-home-why-text">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. EDITORIAL CTA BANNER */}
        <section className="modera-home-section">
          <div className="modera-home-banner">
            <div>
              <span className="modera-home-kicker">Individual yondashuv</span>
              <h2 className="modera-home-banner-title">
                Orzungizdagi interyerni birga yaratamiz
              </h2>
              <p className="modera-home-banner-text">
                Tayyor modellardan tashqari, uyingiz loyihasiga to‘liq mos
                keladigan maxsus o‘lchamdagi mebellarni 14 ish kunida ishlab
                chiqarib beramiz.
              </p>
              <div className="modera-home-banner-actions">
                <Link to="/contact" className="modera-home-banner-gold">
                  Showroomga tashrif
                </Link>
                <Link to="/about" className="modera-home-banner-outline">
                  Biz haqimizda batafsil
                </Link>
              </div>
            </div>

            <div className="modera-home-banner-img">
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=950&q=80"
                alt="MODERA showroom interyeri"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}