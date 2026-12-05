import { useState } from "react";
import { Link } from "react-router-dom";
import { FALLBACK_IMAGE } from "../context/StoreContext";

const SERVICES_LIST = [
  {
    id: "design",
    tag: "Eng ommabop",
    title: "3D Interyer Dizayn",
    price: "Bepul*",
    desc: "Xonangiz o‘lchamlari asosida mebellarning joylashuvi, yorug‘lik va rang uyg‘unligini realistik 3D vizualizatsiyada oldindan ko‘ring.",
    features: [
      "2 ta muqobil rang va joylashuv varianti",
      "Mato va yog‘och namunalarini uyda tanlash",
      "Buyurtma berilganda 3D loyiha to‘liq bepul",
    ],
    image:
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "custom",
    tag: "Individual",
    title: "Maxsus o‘lchamda ishlab chiqarish",
    price: "10–14 ish kuni",
    desc: "Standart o‘lchamlar mos kelmasa, xonadoningiz arxitekturasiga aniq mos tushadigan divan, stol, karavot va shkaf tizimlarini tayyorlaymiz.",
    features: [
      "120+ turdagi Italiya va Turkiya matolari",
      "Tabiiy eman, yong‘oq va zamonaviy MDF qoplamalar",
      "Har bir bosqichda foto-hisobot",
    ],
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "delivery",
    tag: "Tezkor servis",
    title: "Yetkazib berish va professional o‘rnatish",
    price: "Toshkent bo‘ylab bepul",
    desc: "Mebellaringiz maxsus yumshoq himoya qoplamalarida olib boriladi va tajribali ustalarimiz tomonidan xonangizda toza yig‘ib beriladi.",
    features: [
      "Qavatga ko‘tarish va ehtiyotkorlik bilan joylashtirish",
      "O‘rnatishdan so‘ng qadoqlarni olib ketish",
      "Viloyatlarga xavfsiz logistika xizmati",
    ],
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "care",
    tag: "Ishonch",
    title: "Kafolat va post-servis parvarish",
    price: "24 oy kafolat",
    desc: "Xariddan keyin ham siz bilan birgamiz: mexanizmlarni sozlash, yumshoq mebel matolarini yangilash va professional tozalash tavsiyalari.",
    features: [
      "2 yillik rasmiy kafolat shartnomasi",
      "Soft-close va transformatsiya mexanizmlari servisi",
      "Matoni qayta qoplash (restavratsiya) xizmati",
    ],
    image:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=80",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Bepul maslahat va o‘lchov",
    text: "Dizaynerimiz xonadoningizga tashrif buyurib, aniq o‘lchovlar oladi va uslubingizni o‘rganadi.",
  },
  {
    step: "02",
    title: "3D loyiha va mato tanlash",
    text: "Rang palitrasi, yog‘och teksturasi va 3D ko‘rinish siz bilan kelishilib tasdiqlanadi.",
  },
  {
    step: "03",
    title: "Fabrikada ishlab chiqarish",
    text: "Har bir detal Yevropa uskunalari va tajribali ustalar nazorati ostida yig‘iladi.",
  },
  {
    step: "04",
    title: "Yetkazish va o‘rnatish",
    text: "Kelishilgan kunda mebelingiz o‘rnatiladi, sifat tekshiruvidan o‘tkazilib topshiriladi.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Individual buyurtma qancha muddatda tayyor bo‘ladi?",
    a: "Murakkabligiga qarab o‘rtacha 10 dan 14 ish kunigacha tayyorlanadi. Tayyor ombordagi modellar esa 24–48 soat ichida yetkazib beriladi.",
  },
  {
    q: "3D interyer dizayn xizmati alohida pullikmi?",
    a: "Agar mebelni MODERA MEBEL orqali buyurtma qilsangiz, 3D joylashuv va rang tanlash xizmati mijozlarimiz uchun mutlaqo bepul taqdim etiladi.",
  },
  {
    q: "Bo‘lib to‘lash yoki muddatli to‘lov imkoniyati bormi?",
    a: "Ha, showroomimizda 6 oydan 12 oygacha bo‘lgan qulay muddatli to‘lov dasturlari mavjud. Batafsil shartlarni Aloqa sahifasi orqali bilib olishingiz mumkin.",
  },
  {
    q: "Boshqa viloyatlarga ham yetkazib berasizlarmi?",
    a: "Albatta, O‘zbekistonning barcha viloyatlariga maxsus qadoqlangan holda ishonchli transport orqali yetkazib beramiz.",
  },
];

export default function Services() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <style>{`
        .modera-srv {
          padding: 126px 24px 40px;
          max-width: 1240px;
          margin: 0 auto;
        }

        /* HERO */
        .modera-srv-hero {
          position: relative;
          border-radius: 34px;
          background: linear-gradient(135deg, #1c1917 0%, #312922 100%);
          color: #faf8f5;
          padding: 54px 48px;
          margin-bottom: 56px;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          align-items: center;
          gap: 36px;
          box-shadow: 0 28px 60px rgba(28, 25, 23, 0.18);
          animation: moderaSrvReveal 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .modera-srv-hero::before {
          content: "";
          position: absolute;
          top: -90px;
          right: -60px;
          width: 340px;
          height: 340px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(166, 124, 82, 0.34) 0%,
            rgba(166, 124, 82, 0) 70%
          );
          pointer-events: none;
        }

        .modera-srv-kicker {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #d6b187;
          margin-bottom: 14px;
        }

        .modera-srv-title {
          font-size: clamp(32px, 4.4vw, 52px);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -1.1px;
          margin: 0 0 18px;
        }

        .modera-srv-lead {
          font-size: 16px;
          line-height: 1.7;
          color: #d6d3d1;
          margin: 0 0 28px;
          max-width: 540px;
        }

        .modera-srv-hero-btns {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .modera-srv-btn-gold {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 26px;
          border-radius: 999px;
          background: #a67c52;
          color: #ffffff;
          text-decoration: none;
          font-size: 14.5px;
          font-weight: 700;
          transition: all 0.28s ease;
          box-shadow: 0 12px 26px rgba(166, 124, 82, 0.3);
        }

        .modera-srv-btn-gold:hover {
          background: #be9164;
          transform: translateY(-2px);
        }

        .modera-srv-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #faf8f5;
          text-decoration: none;
          font-size: 14.5px;
          font-weight: 600;
          transition: all 0.25s ease;
        }

        .modera-srv-btn-ghost:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .modera-srv-hero-metrics {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }

        .modera-srv-metric-card {
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(10px);
          border-radius: 22px;
          padding: 22px 20px;
          transition: transform 0.3s ease, background 0.3s ease;
        }

        .modera-srv-metric-card:hover {
          transform: translateY(-4px);
          background: rgba(255, 255, 255, 0.11);
        }

        .modera-srv-metric-val {
          display: block;
          font-size: 26px;
          font-weight: 800;
          color: #faf8f5;
          margin-bottom: 4px;
        }

        .modera-srv-metric-lbl {
          font-size: 12.5px;
          color: #d6b187;
          font-weight: 600;
        }

        /* SERVICES GRID */
        .modera-srv-section {
          margin-bottom: 84px;
        }

        .modera-srv-head {
          margin-bottom: 34px;
        }

        .modera-srv-sec-kicker {
          display: inline-block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #a67c52;
          margin-bottom: 8px;
        }

        .modera-srv-sec-title {
          font-size: clamp(26px, 3.4vw, 40px);
          font-weight: 800;
          color: #1c1917;
          margin: 0;
          letter-spacing: -0.7px;
        }

        .modera-srv-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 26px;
        }

        .modera-srv-card {
          background: #ffffff;
          border-radius: 28px;
          overflow: hidden;
          border: 1px solid rgba(28, 25, 23, 0.08);
          box-shadow: 0 12px 32px rgba(28, 25, 23, 0.04);
          display: flex;
          flex-direction: column;
          opacity: 0;
          transform: translateY(24px);
          animation: moderaSrvReveal 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.35s ease,
                      border-color 0.3s ease;
        }

        .modera-srv-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 48px rgba(28, 25, 23, 0.11);
          border-color: rgba(166, 124, 82, 0.35);
        }

        .modera-srv-card-media {
          position: relative;
          height: 230px;
          overflow: hidden;
          background: #efece6;
        }

        .modera-srv-card-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modera-srv-card:hover .modera-srv-card-media img {
          transform: scale(1.06);
        }

        .modera-srv-card-badges {
          position: absolute;
          top: 16px;
          left: 16px;
          right: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }

        .modera-srv-tag {
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(8px);
          font-size: 11.5px;
          font-weight: 700;
          color: #1c1917;
        }

        .modera-srv-price {
          padding: 6px 13px;
          border-radius: 999px;
          background: rgba(28, 25, 23, 0.85);
          backdrop-filter: blur(8px);
          font-size: 12px;
          font-weight: 700;
          color: #e7d5be;
        }

        .modera-srv-card-body {
          padding: 26px 26px 28px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .modera-srv-card-title {
          font-size: 22px;
          font-weight: 800;
          color: #1c1917;
          margin: 0 0 10px;
        }

        .modera-srv-card-desc {
          font-size: 14.5px;
          line-height: 1.65;
          color: #57534e;
          margin: 0 0 20px;
        }

        .modera-srv-feat-list {
          list-style: none;
          padding: 18px 0 0;
          margin: auto 0 0;
          border-top: 1px solid #f1ede7;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .modera-srv-feat-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 13.5px;
          color: #44403c;
          font-weight: 500;
        }

        .modera-srv-check {
          color: #a67c52;
          font-weight: 800;
          flex-shrink: 0;
        }

        /* WORKFLOW */
        .modera-srv-steps {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .modera-srv-step-card {
          position: relative;
          background: #ffffff;
          border-radius: 24px;
          padding: 28px 24px;
          border: 1px solid rgba(28, 25, 23, 0.08);
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .modera-srv-step-card:hover {
          transform: translateY(-6px);
          border-color: rgba(166, 124, 82, 0.4);
          box-shadow: 0 20px 40px rgba(28, 25, 23, 0.08);
        }

        .modera-srv-step-num {
          font-size: 34px;
          font-weight: 800;
          color: rgba(166, 124, 82, 0.32);
          line-height: 1;
          margin-bottom: 16px;
          display: block;
          letter-spacing: -1px;
        }

        .modera-srv-step-title {
          font-size: 17px;
          font-weight: 700;
          color: #1c1917;
          margin: 0 0 8px;
        }

        .modera-srv-step-text {
          font-size: 13.5px;
          line-height: 1.65;
          color: #78716c;
          margin: 0;
        }

        /* FAQ ACCORDION */
        .modera-srv-faq-wrap {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 40px;
          align-items: start;
          background: #ffffff;
          border-radius: 32px;
          padding: 42px;
          border: 1px solid rgba(28, 25, 23, 0.08);
          box-shadow: 0 14px 38px rgba(28, 25, 23, 0.04);
        }

        .modera-srv-faq-note {
          font-size: 14.5px;
          line-height: 1.7;
          color: #57534e;
          margin: 14px 0 24px;
        }

        .modera-srv-faq-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 22px;
          border-radius: 999px;
          background: #1c1917;
          color: #faf8f5;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          transition: all 0.25s ease;
        }

        .modera-srv-faq-cta:hover {
          background: #a67c52;
          transform: translateY(-2px);
        }

        .modera-srv-faq-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .modera-srv-faq-item {
          border-radius: 18px;
          border: 1px solid #ece7df;
          background: #faf8f5;
          overflow: hidden;
          transition: border-color 0.25s ease, background 0.25s ease;
        }

        .modera-srv-faq-item.open {
          border-color: rgba(166, 124, 82, 0.45);
          background: #ffffff;
        }

        .modera-srv-faq-btn {
          width: 100%;
          padding: 18px 20px;
          background: transparent;
          border: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          text-align: left;
          font-size: 15px;
          font-weight: 700;
          color: #1c1917;
          cursor: pointer;
          font-family: inherit;
        }

        .modera-srv-faq-plus {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #efece6;
          color: #1c1917;
          display: grid;
          place-items: center;
          font-size: 16px;
          flex-shrink: 0;
          transition: transform 0.3s ease, background 0.25s ease, color 0.25s ease;
        }

        .modera-srv-faq-item.open .modera-srv-faq-plus {
          transform: rotate(45deg);
          background: #a67c52;
          color: #ffffff;
        }

        .modera-srv-faq-answer {
          padding: 0 20px 18px;
          font-size: 14px;
          line-height: 1.7;
          color: #57534e;
          animation: moderaSrvFade 0.28s ease;
        }

        @keyframes moderaSrvReveal {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes moderaSrvFade {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 1024px) {
          .modera-srv-hero {
            grid-template-columns: 1fr;
            padding: 38px 30px;
          }
          .modera-srv-steps {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .modera-srv-faq-wrap {
            grid-template-columns: 1fr;
            padding: 30px 24px;
          }
        }

        @media (max-width: 720px) {
          .modera-srv {
            padding: 104px 18px 32px;
          }
          .modera-srv-grid,
          .modera-srv-steps {
            grid-template-columns: 1fr;
          }
          .modera-srv-hero-metrics {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>

      <div className="modera-srv">
        {/* HERO */}
        <section className="modera-srv-hero">
          <div>
            <span className="modera-srv-kicker">✦ PREMIUM XIZMATLAR</span>
            <h1 className="modera-srv-title">
              G‘oyadan tayyor interyergacha to‘liq xizmat
            </h1>
            <p className="modera-srv-lead">
              Biz shunchaki mebel sotmaymiz — uyingizning har bir kvadrat
              metriga mos keladigan 3D dizayn, individual ishlab chiqarish va
              kafolatlangan servisni taqdim etamiz.
            </p>
            <div className="modera-srv-hero-btns">
              <Link to="/contact" className="modera-srv-btn-gold">
                Dizayner chaqirish →
              </Link>
              <Link to="/catalog" className="modera-srv-btn-ghost">
                Tayyor kolleksiya
              </Link>
            </div>
          </div>

          <div className="modera-srv-hero-metrics">
            <div className="modera-srv-metric-card">
              <span className="modera-srv-metric-val">3D</span>
              <span className="modera-srv-metric-lbl">Bepul vizual loyiha</span>
            </div>
            <div className="modera-srv-metric-card">
              <span className="modera-srv-metric-val">14 kun</span>
              <span className="modera-srv-metric-lbl">Buyurtma muddati</span>
            </div>
            <div className="modera-srv-metric-card">
              <span className="modera-srv-metric-val">120+</span>
              <span className="modera-srv-metric-lbl">Mato va rang turi</span>
            </div>
            <div className="modera-srv-metric-card">
              <span className="modera-srv-metric-val">2 yil</span>
              <span className="modera-srv-metric-lbl">Rasmiy kafolat</span>
            </div>
          </div>
        </section>

        {/* CORE SERVICES */}
        <section className="modera-srv-section">
          <div className="modera-srv-head">
            <span className="modera-srv-sec-kicker">Yo‘nalishlarimiz</span>
            <h2 className="modera-srv-sec-title">
              Mijozlarimiz uchun maxsus xizmatlar
            </h2>
          </div>

          <div className="modera-srv-grid">
            {SERVICES_LIST.map((service, idx) => (
              <article
                key={service.id}
                className="modera-srv-card"
                style={{ animationDelay: `${idx * 90}ms` }}
              >
                <div className="modera-srv-card-media">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                  <div className="modera-srv-card-badges">
                    <span className="modera-srv-tag">{service.tag}</span>
                    <span className="modera-srv-price">{service.price}</span>
                  </div>
                </div>

                <div className="modera-srv-card-body">
                  <h3 className="modera-srv-card-title">{service.title}</h3>
                  <p className="modera-srv-card-desc">{service.desc}</p>
                  <ul className="modera-srv-feat-list">
                    {service.features.map((feat, i) => (
                      <li key={i}>
                        <span className="modera-srv-check">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4-STEP WORKFLOW */}
        <section className="modera-srv-section">
          <div className="modera-srv-head">
            <span className="modera-srv-sec-kicker">Ish jarayoni</span>
            <h2 className="modera-srv-sec-title">
              Buyurtma qanday amalga oshiriladi?
            </h2>
          </div>

          <div className="modera-srv-steps">
            {WORKFLOW_STEPS.map((item) => (
              <div key={item.step} className="modera-srv-step-card">
                <span className="modera-srv-step-num">{item.step}</span>
                <h3 className="modera-srv-step-title">{item.title}</h3>
                <p className="modera-srv-step-text">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="modera-srv-faq-wrap">
          <div>
            <span className="modera-srv-sec-kicker">Savol va javoblar</span>
            <h2 className="modera-srv-sec-title">
              Ko‘p beriladigan savollar
            </h2>
            <p className="modera-srv-faq-note">
              O‘zingizni qiziqtirgan qo‘shimcha savolingiz bo‘lsa, mutaxassislarimiz
              bilan bog‘laning — 10 daqiqa ichida javob beramiz.
            </p>
            <Link to="/contact" className="modera-srv-faq-cta">
              Savol yo‘llash →
            </Link>
          </div>

          <div className="modera-srv-faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`modera-srv-faq-item ${isOpen ? "open" : ""}`}
                >
                  <button
                    type="button"
                    className="modera-srv-faq-btn"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span className="modera-srv-faq-plus">+</span>
                  </button>
                  {isOpen && (
                    <div className="modera-srv-faq-answer">{item.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}