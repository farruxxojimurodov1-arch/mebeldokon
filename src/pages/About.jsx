import { Link } from "react-router-dom";
import { FALLBACK_IMAGE } from "../context/StoreContext";

const VALUES = [
  {
    icon: "✦",
    title: "Ekologik soflik",
    text: "Faqat sertifikatlangan tabiiy yog‘och, zaharsiz suv asosidagi laklar va gipoallergen matolardan foydalanamiz.",
  },
  {
    icon: "◈",
    title: "Uzoq umrli muhandislik",
    text: "Har bir birikma va yumshoq mexanizm 10 yildan ortiq kundalik yuklamaga bardosh beradigan standartda sinovdan o‘tadi.",
  },
  {
    icon: "❖",
    title: "Vaqtdan tashqari dizayn",
    text: "Bir mavsumlik trendlar emas, yillar o‘tsa ham o‘z jozibasini yo‘qotmaydigan minimalist italyan proporsiyalarini tanlaymiz.",
  },
];

const MILESTONES = [
  {
    year: "2014",
    title: "Kichik ustaxonadan boshlanish",
    desc: "Toshkentda 6 nafar duradgor va dizayner bilan individual yog‘och mebellar tayyorlash studiyasi sifatida ish boshladik.",
  },
  {
    year: "2018",
    title: "Italiya xomashyo hamkorligi",
    desc: "Milan va Venetsiya mato hamda furnitura ishlab chiqaruvchilari bilan to‘g‘ridan-to‘g‘ri hamkorlik yo‘lga qo‘yildi.",
  },
  {
    year: "2022",
    title: "Zamonaviy MODERA Showroom",
    desc: "1 200 m² maydonga ega interyer studiyasi va bepul 3D dizayn markazi ochildi.",
  },
  {
    year: "2026",
    title: "4 800+ xonadon ishonchi",
    desc: "Bugun MODERA — mamlakat bo‘ylab premium minimalizm va sifatli mebel standartini belgilovchi yetakchi brendlardan biri.",
  },
];

const TEAM = [
  {
    name: "Azizbek Karimov",
    role: "Asoschi va Bosh dizayner",
    quote: "Yaxshi mebel xonani to‘ldirmaydi — u insonga erkin nafas oladigan makon beradi.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Madina Rustamova",
    role: "Interyer arxitektori (3D)",
    quote: "Rang va yorug‘lik to‘g‘ri tanlansa, hatto kichik xona ham sokin galereyaga aylanadi.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Javohir Tursunov",
    role: "Ishlab chiqarish rahbari",
    quote: "Har bir millimetr aniqlik va yashirin chok sifati — bizning haqiqiy imzomiz.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=80",
  },
];

export default function About() {
  return (
    <>
      <style>{`
        .modera-about {
          padding: 126px 24px 40px;
          max-width: 1240px;
          margin: 0 auto;
        }

        /* EDITORIAL HERO */
        .modera-about-hero {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          align-items: center;
          gap: 50px;
          margin-bottom: 84px;
        }

        .modera-about-kicker {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 14px;
          border-radius: 999px;
          background: rgba(166, 124, 82, 0.12);
          color: #8c6239;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 18px;
          animation: moderaAboutRise 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .modera-about-title {
          font-size: clamp(34px, 4.5vw, 54px);
          font-weight: 800;
          color: #1c1917;
          line-height: 1.08;
          letter-spacing: -1.3px;
          margin: 0 0 20px;
          opacity: 0;
          animation: moderaAboutRise 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.08s forwards;
        }

        .modera-about-title span {
          color: #a67c52;
          font-style: italic;
        }

        .modera-about-lead {
          font-size: 16px;
          line-height: 1.75;
          color: #57534e;
          margin: 0 0 28px;
          opacity: 0;
          animation: moderaAboutRise 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.16s forwards;
        }

        .modera-about-badges {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          opacity: 0;
          animation: moderaAboutRise 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.24s forwards;
        }

        .modera-about-stat {
          background: #ffffff;
          border: 1px solid rgba(28, 25, 23, 0.08);
          border-radius: 20px;
          padding: 18px 16px;
          box-shadow: 0 10px 26px rgba(28, 25, 23, 0.03);
        }

        .modera-about-stat strong {
          display: block;
          font-size: 26px;
          font-weight: 800;
          color: #1c1917;
          margin-bottom: 3px;
        }

        .modera-about-stat span {
          font-size: 12.5px;
          color: #78716c;
        }

        .modera-about-collage {
          position: relative;
          opacity: 0;
          animation: moderaAboutImage 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.14s forwards;
        }

        .modera-about-main-img {
          border-radius: 32px;
          overflow: hidden;
          aspect-ratio: 4 / 4.2;
          background: #efece6;
          border: 6px solid #ffffff;
          box-shadow: 0 28px 64px rgba(28, 25, 23, 0.14);
        }

        .modera-about-main-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modera-about-main-img:hover img {
          transform: scale(1.05);
        }

        .modera-about-quote-float {
          position: absolute;
          bottom: 24px;
          left: -26px;
          max-width: 300px;
          background: rgba(28, 25, 23, 0.92);
          backdrop-filter: blur(12px);
          color: #faf8f5;
          padding: 18px 22px;
          border-radius: 22px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 20px 40px rgba(28, 25, 23, 0.25);
          animation: moderaAboutFloat 6s ease-in-out infinite;
        }

        .modera-about-quote-float p {
          margin: 0 0 8px;
          font-size: 13.5px;
          line-height: 1.55;
          color: #e7e2da;
        }

        .modera-about-quote-float span {
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #d6b187;
        }

        /* VALUES */
        .modera-about-section {
          margin-bottom: 84px;
        }

        .modera-about-sec-head {
          margin-bottom: 34px;
        }

        .modera-about-sec-kicker {
          display: inline-block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #a67c52;
          margin-bottom: 8px;
        }

        .modera-about-sec-title {
          font-size: clamp(26px, 3.4vw, 40px);
          font-weight: 800;
          color: #1c1917;
          margin: 0;
          letter-spacing: -0.7px;
        }

        .modera-about-values {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        .modera-about-val-card {
          background: #ffffff;
          border-radius: 26px;
          padding: 32px 28px;
          border: 1px solid rgba(28, 25, 23, 0.08);
          box-shadow: 0 10px 28px rgba(28, 25, 23, 0.03);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.3s ease,
                      box-shadow 0.35s ease;
        }

        .modera-about-val-card:hover {
          transform: translateY(-7px);
          border-color: rgba(166, 124, 82, 0.38);
          box-shadow: 0 22px 46px rgba(28, 25, 23, 0.09);
        }

        .modera-about-val-icon {
          width: 50px;
          height: 50px;
          border-radius: 16px;
          background: linear-gradient(135deg, #1c1917 0%, #3d332a 100%);
          color: #e7d5be;
          display: grid;
          place-items: center;
          font-size: 20px;
          margin-bottom: 20px;
        }

        .modera-about-val-card h3 {
          font-size: 20px;
          font-weight: 800;
          color: #1c1917;
          margin: 0 0 10px;
        }

        .modera-about-val-card p {
          font-size: 14.5px;
          line-height: 1.68;
          color: #57534e;
          margin: 0;
        }

        /* TIMELINE */
        .modera-about-timeline-box {
          background: linear-gradient(135deg, #1c1917 0%, #2d2620 100%);
          border-radius: 34px;
          padding: 52px 44px;
          color: #faf8f5;
          margin-bottom: 84px;
          box-shadow: 0 28px 60px rgba(28, 25, 23, 0.18);
        }

        .modera-about-timeline-box .modera-about-sec-title {
          color: #faf8f5;
        }

        .modera-about-timeline-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          margin-top: 36px;
        }

        .modera-about-milestone {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.11);
          border-radius: 22px;
          padding: 24px 22px;
          transition: transform 0.3s ease, background 0.3s ease, border-color 0.3s ease;
        }

        .modera-about-milestone:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(214, 177, 135, 0.45);
        }

        .modera-about-year {
          display: inline-block;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 1.2px;
          color: #1c1917;
          background: #d6b187;
          padding: 5px 12px;
          border-radius: 999px;
          margin-bottom: 16px;
        }

        .modera-about-milestone h3 {
          font-size: 17px;
          font-weight: 700;
          color: #faf8f5;
          margin: 0 0 10px;
          line-height: 1.3;
        }

        .modera-about-milestone p {
          font-size: 13.5px;
          line-height: 1.65;
          color: #d6d3d1;
          margin: 0;
        }

        /* TEAM */
        .modera-about-team-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 26px;
        }

        .modera-about-team-card {
          background: #ffffff;
          border-radius: 26px;
          overflow: hidden;
          border: 1px solid rgba(28, 25, 23, 0.08);
          box-shadow: 0 12px 30px rgba(28, 25, 23, 0.04);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.35s ease;
        }

        .modera-about-team-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 48px rgba(28, 25, 23, 0.1);
        }

        .modera-about-team-photo {
          height: 290px;
          overflow: hidden;
          background: #efece6;
        }

        .modera-about-team-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          display: block;
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modera-about-team-card:hover .modera-about-team-photo img {
          transform: scale(1.06);
        }

        .modera-about-team-info {
          padding: 22px 24px 26px;
        }

        .modera-about-team-role {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.9px;
          text-transform: uppercase;
          color: #a67c52;
          margin-bottom: 6px;
        }

        .modera-about-team-info h3 {
          font-size: 20px;
          font-weight: 800;
          color: #1c1917;
          margin: 0 0 10px;
        }

        .modera-about-team-info p {
          font-size: 13.5px;
          line-height: 1.6;
          color: #78716c;
          margin: 0;
          font-style: italic;
        }

        /* BOTTOM CTA */
        .modera-about-cta {
          background: #f3efe9;
          border: 1px solid rgba(166, 124, 82, 0.25);
          border-radius: 30px;
          padding: 44px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        .modera-about-cta h2 {
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 800;
          color: #1c1917;
          margin: 0 0 8px;
        }

        .modera-about-cta p {
          font-size: 15px;
          color: #57534e;
          margin: 0;
          max-width: 520px;
        }

        .modera-about-cta-btns {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .modera-about-btn-dark {
          padding: 14px 26px;
          border-radius: 999px;
          background: #1c1917;
          color: #faf8f5;
          text-decoration: none;
          font-size: 14.5px;
          font-weight: 700;
          transition: all 0.25s ease;
        }

        .modera-about-btn-dark:hover {
          background: #a67c52;
          transform: translateY(-2px);
        }

        .modera-about-btn-light {
          padding: 14px 24px;
          border-radius: 999px;
          background: #ffffff;
          border: 1.5px solid rgba(28, 25, 23, 0.14);
          color: #1c1917;
          text-decoration: none;
          font-size: 14.5px;
          font-weight: 600;
          transition: all 0.25s ease;
        }

        .modera-about-btn-light:hover {
          border-color: #1c1917;
        }

        @keyframes moderaAboutRise {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes moderaAboutImage {
          from {
            opacity: 0;
            transform: translateY(26px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes moderaAboutFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @media (max-width: 1024px) {
          .modera-about-hero {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .modera-about-quote-float {
            left: 16px;
            bottom: 16px;
          }
          .modera-about-values,
          .modera-about-team-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .modera-about-timeline-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .modera-about {
            padding: 104px 18px 32px;
          }
          .modera-about-values,
          .modera-about-team-grid,
          .modera-about-timeline-grid {
            grid-template-columns: 1fr;
          }
          .modera-about-timeline-box {
            padding: 34px 22px;
          }
          .modera-about-cta {
            padding: 30px 22px;
          }
        }
      `}</style>

      <div className="modera-about">
        {/* HERO */}
        <section className="modera-about-hero">
          <div>
            <span className="modera-about-kicker">✦ MODERA HIKOYASI</span>
            <h1 className="modera-about-title">
              Har bir uy uchun <span>nafis muvozanat</span> yaratamiz
            </h1>
            <p className="modera-about-lead">
              2014-yildan buyon MODERA MEBEL zamonaviy italyan minimalizmi va
              o‘zbek hunarmandchiligining nozik didini birlashtirib kelmoqda.
              Bizning maqsadimiz — shunchaki chiroyli ko‘rinadigan emas, balki
              yillar davomida qulaylik va iliqlik baxsh etadigan mebellar
              yaratishdir.
            </p>

            <div className="modera-about-badges">
              <div className="modera-about-stat">
                <strong>12+</strong>
                <span>Yillik tajriba</span>
              </div>
              <div className="modera-about-stat">
                <strong>45+</strong>
                <span>Malakali ustalar</span>
              </div>
              <div className="modera-about-stat">
                <strong>99%</strong>
                <span>Ijobiy fikrlar</span>
              </div>
            </div>
          </div>

          <div className="modera-about-collage">
            <div className="modera-about-main-img">
              <img
                src="https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1000&q=80"
                alt="MODERA MEBEL studiyasi"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
            </div>

            <div className="modera-about-quote-float">
              <p>
                “Sifat — bu ko‘zga ko‘rinmaydigan ichki karkas va eng mayda
                choklarda ham mukammallikni saqlashdir.”
              </p>
              <span>MODERA STUDIO TAMOYILI</span>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="modera-about-section">
          <div className="modera-about-sec-head">
            <span className="modera-about-sec-kicker">Qadriyatlarimiz</span>
            <h2 className="modera-about-sec-title">
              Nima uchun mijozlar bizni tanlashadi?
            </h2>
          </div>

          <div className="modera-about-values">
            {VALUES.map((item) => (
              <article key={item.title} className="modera-about-val-card">
                <div className="modera-about-val-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* TIMELINE */}
        <section className="modera-about-timeline-box">
          <span className="modera-about-sec-kicker">Rivojlanish yo‘limiz</span>
          <h2 className="modera-about-sec-title">
            12 yillik sifat va ishonch solnomasi
          </h2>

          <div className="modera-about-timeline-grid">
            {MILESTONES.map((m) => (
              <div key={m.year} className="modera-about-milestone">
                <span className="modera-about-year">{m.year}</span>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TEAM */}
        <section className="modera-about-section">
          <div className="modera-about-sec-head">
            <span className="modera-about-sec-kicker">Jamoamiz</span>
            <h2 className="modera-about-sec-title">
              Har bir loyiha ortidagi mutaxassislar
            </h2>
          </div>

          <div className="modera-about-team-grid">
            {TEAM.map((member) => (
              <article key={member.name} className="modera-about-team-card">
                <div className="modera-about-team-photo">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                </div>
                <div className="modera-about-team-info">
                  <span className="modera-about-team-role">{member.role}</span>
                  <h3>{member.name}</h3>
                  <p>“{member.quote}”</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="modera-about-cta">
          <div>
            <h2>Showroomimizga tashrif buyuring</h2>
            <p>
              Matolarni qo‘l bilan his qiling, qulaylikni sinab ko‘ring va bir
              finjon qahva ustida interyeringizni rejalashtiring.
            </p>
          </div>

          <div className="modera-about-cta-btns">
            <Link to="/contact" className="modera-about-btn-dark">
              Manzil va aloqa →
            </Link>
            <Link to="/catalog" className="modera-about-btn-light">
              Katalogni ko‘rish
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}