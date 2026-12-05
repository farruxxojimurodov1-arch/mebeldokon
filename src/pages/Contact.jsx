import { useState } from "react";
import {
  useStore,
  formatPrice,
  FALLBACK_IMAGE,
} from "../context/StoreContext";

const CONTACT_CARDS = [
  {
    id: "phone",
    label: "Telefon raqam",
    value: "+998 (71) 200-45-45",
    sub: "Har kuni 09:30 – 20:30",
    copyable: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    id: "address",
    label: "Showroom manzili",
    value: "Mustaqillik shoh ko‘chasi 78",
    sub: "Toshkent sh., Mirzo Ulug‘bek tumani",
    copyable: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "Elektron pochta",
    value: "info@moderamebel.uz",
    sub: "Hamkorlik va loyihalar uchun",
    copyable: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

const INQUIRY_TYPES = [
  "Buyurtma berish",
  "3D Dizayn maslahati",
  "Individual o‘lcham",
  "Showroomga yozilish",
];

export default function Contact() {
  const { products } = useStore();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    topic: INQUIRY_TYPES[0],
    productId: "",
    message: "",
  });
  const [submittedData, setSubmittedData] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const chosenProduct = products.find(
      (item) => String(item.id) === String(formData.productId)
    );
    setSubmittedData({
      ...formData,
      productName: chosenProduct ? chosenProduct.name : "",
    });
    setFormData({
      name: "",
      phone: "",
      topic: INQUIRY_TYPES[0],
      productId: "",
      message: "",
    });
  };

  return (
    <>
      <style>{`
        .modera-contact {
          padding: 126px 24px 40px;
          max-width: 1240px;
          margin: 0 auto;
        }

        /* HERO */
        .modera-contact-hero {
          position: relative;
          border-radius: 34px;
          background: linear-gradient(135deg, #1c1917 0%, #302821 100%);
          color: #faf8f5;
          padding: 50px 46px;
          margin-bottom: 36px;
          overflow: hidden;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          box-shadow: 0 26px 58px rgba(28, 25, 23, 0.16);
          animation: moderaContactRise 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .modera-contact-hero::before {
          content: "";
          position: absolute;
          top: -90px;
          right: -50px;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(166, 124, 82, 0.35) 0%,
            rgba(166, 124, 82, 0) 70%
          );
          pointer-events: none;
        }

        .modera-contact-kicker {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #d6b187;
          margin-bottom: 12px;
        }

        .modera-contact-title {
          font-size: clamp(30px, 4.2vw, 48px);
          font-weight: 800;
          margin: 0 0 12px;
          letter-spacing: -1px;
          line-height: 1.1;
        }

        .modera-contact-sub {
          font-size: 15.5px;
          color: #d6d3d1;
          max-width: 560px;
          margin: 0;
          line-height: 1.65;
        }

        .modera-contact-hours {
          position: relative;
          z-index: 1;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 16px 22px;
          min-width: 220px;
        }

        .modera-contact-hours-top {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          font-weight: 700;
          color: #4ade80;
          margin-bottom: 6px;
        }

        .modera-contact-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.22);
        }

        .modera-contact-hours strong {
          display: block;
          font-size: 16px;
          color: #faf8f5;
          margin-bottom: 2px;
        }

        .modera-contact-hours span {
          font-size: 12.5px;
          color: #d6d3d1;
        }

        /* INFO CARDS */
        .modera-contact-cards {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          margin-bottom: 36px;
        }

        .modera-contact-card {
          position: relative;
          background: #ffffff;
          border-radius: 24px;
          padding: 24px;
          border: 1px solid rgba(28, 25, 23, 0.08);
          box-shadow: 0 10px 28px rgba(28, 25, 23, 0.03);
          display: flex;
          align-items: flex-start;
          gap: 16px;
          cursor: pointer;
          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.25s ease,
                      box-shadow 0.32s ease;
        }

        .modera-contact-card:hover {
          transform: translateY(-5px);
          border-color: rgba(166, 124, 82, 0.42);
          box-shadow: 0 20px 42px rgba(28, 25, 23, 0.09);
        }

        .modera-contact-icon {
          width: 46px;
          height: 46px;
          border-radius: 15px;
          background: #f5f1eb;
          color: #a67c52;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          transition: background 0.25s ease, color 0.25s ease;
        }

        .modera-contact-card:hover .modera-contact-icon {
          background: #1c1917;
          color: #e7d5be;
        }

        .modera-contact-card-lbl {
          display: block;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.9px;
          color: #a8a29e;
          margin-bottom: 5px;
        }

        .modera-contact-card-val {
          display: block;
          font-size: 16px;
          font-weight: 800;
          color: #1c1917;
          margin-bottom: 4px;
          line-height: 1.3;
        }

        .modera-contact-card-sub {
          display: block;
          font-size: 13px;
          color: #78716c;
        }

        .modera-copy-pill {
          position: absolute;
          top: 14px;
          right: 14px;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
          background: #f3efe9;
          color: #8c6239;
          transition: all 0.25s ease;
        }

        .modera-copy-pill.copied {
          background: #16a34a;
          color: #ffffff;
        }

        /* MAIN GRID: FORM + SHOWROOM */
        .modera-contact-main {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 28px;
          align-items: start;
        }

        .modera-contact-form-box {
          background: #ffffff;
          border-radius: 30px;
          padding: 36px 34px;
          border: 1px solid rgba(28, 25, 23, 0.08);
          box-shadow: 0 14px 38px rgba(28, 25, 23, 0.04);
          animation: moderaContactRise 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.1s backwards;
        }

        .modera-form-title {
          font-size: 25px;
          font-weight: 800;
          color: #1c1917;
          margin: 0 0 8px;
          letter-spacing: -0.4px;
        }

        .modera-form-sub {
          font-size: 14.5px;
          color: #78716c;
          margin: 0 0 24px;
          line-height: 1.6;
        }

        .modera-topic-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 22px;
        }

        .modera-topic-pill {
          padding: 9px 15px;
          border-radius: 999px;
          border: 1.5px solid #e7e2da;
          background: #faf8f5;
          color: #57534e;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.22s ease;
        }

        .modera-topic-pill:hover {
          border-color: #a67c52;
          color: #1c1917;
        }

        .modera-topic-pill.active {
          background: #1c1917;
          border-color: #1c1917;
          color: #faf8f5;
        }

        .modera-form-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .modera-form-group {
          margin-bottom: 16px;
        }

        .modera-form-label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: #44403c;
          margin-bottom: 7px;
        }

        .modera-form-input,
        .modera-form-select,
        .modera-form-textarea {
          width: 100%;
          padding: 13px 16px;
          border-radius: 14px;
          border: 1.5px solid #e7e2da;
          background: #faf8f5;
          color: #1c1917;
          font-size: 14.5px;
          font-family: inherit;
          outline: none;
          transition: border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }

        .modera-form-input:focus,
        .modera-form-select:focus,
        .modera-form-textarea:focus {
          background: #ffffff;
          border-color: #a67c52;
          box-shadow: 0 0 0 4px rgba(166, 124, 82, 0.14);
        }

        .modera-form-textarea {
          min-height: 118px;
          resize: vertical;
        }

        .modera-form-submit {
          width: 100%;
          padding: 15px 24px;
          border: none;
          border-radius: 16px;
          background: linear-gradient(135deg, #1c1917 0%, #3a3028 100%);
          color: #faf8f5;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          box-shadow: 0 14px 28px rgba(28, 25, 23, 0.18);
          transition: transform 0.28s ease, box-shadow 0.28s ease, background 0.28s ease;
        }

        .modera-form-submit:hover {
          background: linear-gradient(135deg, #a67c52 0%, #8c6239 100%);
          transform: translateY(-2px);
          box-shadow: 0 18px 34px rgba(166, 124, 82, 0.34);
        }

        /* SUCCESS MESSAGE */
        .modera-success-box {
          text-align: center;
          padding: 36px 20px;
          animation: moderaContactPop 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modera-success-badge {
          width: 66px;
          height: 66px;
          border-radius: 50%;
          background: #dcfce7;
          color: #16a34a;
          font-size: 28px;
          display: grid;
          place-items: center;
          margin: 0 auto 18px;
        }

        .modera-success-box h3 {
          font-size: 24px;
          font-weight: 800;
          color: #1c1917;
          margin: 0 0 10px;
        }

        .modera-success-box p {
          font-size: 14.5px;
          color: #57534e;
          line-height: 1.65;
          max-width: 440px;
          margin: 0 auto 22px;
        }

        .modera-success-meta {
          display: inline-flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-bottom: 24px;
        }

        .modera-success-chip {
          padding: 6px 12px;
          border-radius: 999px;
          background: #f5f1eb;
          color: #57534e;
          font-size: 12.5px;
          font-weight: 600;
        }

        .modera-success-again {
          padding: 12px 24px;
          border-radius: 999px;
          border: 1.5px solid #1c1917;
          background: transparent;
          color: #1c1917;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .modera-success-again:hover {
          background: #1c1917;
          color: #faf8f5;
        }

        /* SHOWROOM SIDEBAR */
        .modera-showroom-box {
          display: flex;
          flex-direction: column;
          gap: 20px;
          animation: moderaContactRise 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.16s backwards;
        }

        .modera-showroom-card {
          background: #ffffff;
          border-radius: 30px;
          overflow: hidden;
          border: 1px solid rgba(28, 25, 23, 0.08);
          box-shadow: 0 14px 36px rgba(28, 25, 23, 0.04);
        }

        .modera-showroom-img {
          position: relative;
          height: 240px;
          background: #efece6;
          overflow: hidden;
        }

        .modera-showroom-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modera-showroom-card:hover .modera-showroom-img img {
          transform: scale(1.06);
        }

        .modera-showroom-tag {
          position: absolute;
          bottom: 14px;
          left: 14px;
          padding: 7px 14px;
          border-radius: 999px;
          background: rgba(28, 25, 23, 0.85);
          backdrop-filter: blur(8px);
          color: #faf8f5;
          font-size: 12px;
          font-weight: 700;
        }

        .modera-showroom-body {
          padding: 24px 26px 26px;
        }

        .modera-showroom-body h3 {
          font-size: 20px;
          font-weight: 800;
          color: #1c1917;
          margin: 0 0 8px;
        }

        .modera-showroom-body p {
          font-size: 14px;
          line-height: 1.65;
          color: #57534e;
          margin: 0 0 18px;
        }

        .modera-showroom-perks {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding-top: 16px;
          border-top: 1px solid #f1ede7;
        }

        .modera-showroom-perk {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13.5px;
          font-weight: 600;
          color: #44403c;
        }

        .modera-showroom-perk span {
          color: #a67c52;
        }

        .modera-direct-box {
          background: #f3efe9;
          border: 1px solid rgba(166, 124, 82, 0.25);
          border-radius: 26px;
          padding: 24px 26px;
        }

        .modera-direct-box h4 {
          font-size: 16px;
          font-weight: 800;
          color: #1c1917;
          margin: 0 0 6px;
        }

        .modera-direct-box p {
          font-size: 13.5px;
          color: #57534e;
          margin: 0 0 16px;
          line-height: 1.55;
        }

        .modera-direct-links {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .modera-direct-pill {
          padding: 10px 16px;
          border-radius: 999px;
          background: #ffffff;
          border: 1px solid rgba(28, 25, 23, 0.1);
          color: #1c1917;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          transition: all 0.25s ease;
        }

        .modera-direct-pill:hover {
          background: #1c1917;
          color: #faf8f5;
          transform: translateY(-2px);
        }

        @keyframes moderaContactRise {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes moderaContactPop {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @media (max-width: 1024px) {
          .modera-contact-cards {
            grid-template-columns: 1fr;
          }
          .modera-contact-main {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .modera-contact {
            padding: 104px 18px 32px;
          }
          .modera-contact-hero {
            padding: 34px 24px;
          }
          .modera-contact-form-box {
            padding: 26px 20px;
          }
          .modera-form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="modera-contact">
        {/* HERO */}
        <section className="modera-contact-hero">
          <div>
            <span className="modera-contact-kicker">✦ ALOQA VA SHOWROOM</span>
            <h1 className="modera-contact-title">Biz bilan bog‘laning</h1>
            <p className="modera-contact-sub">
              Savollaringiz bormi yoki maxsus o‘lchamda mebel buyurtma qilmoqchimisiz?
              Ariza qoldiring — dizayner-konsultantimiz siz bilan bog‘lanadi.
            </p>
          </div>

          <div className="modera-contact-hours">
            <div className="modera-contact-hours-top">
              <span className="modera-contact-dot" />
              Showroom ochiq
            </div>
            <strong>09:30 – 20:30</strong>
            <span>Dushanba – Yakshanba (dam olishsiz)</span>
          </div>
        </section>

        {/* QUICK CONTACT CARDS */}
        <section className="modera-contact-cards">
          {CONTACT_CARDS.map((card) => (
            <div
              key={card.id}
              className="modera-contact-card"
              onClick={() => handleCopy(card.id, card.value)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleCopy(card.id, card.value);
                }
              }}
              title="Nusxalash uchun bosing"
            >
              <div className="modera-contact-icon">{card.icon}</div>
              <div>
                <span className="modera-contact-card-lbl">{card.label}</span>
                <span className="modera-contact-card-val">{card.value}</span>
                <span className="modera-contact-card-sub">{card.sub}</span>
              </div>
              <span
                className={`modera-copy-pill ${
                  copiedId === card.id ? "copied" : ""
                }`}
              >
                {copiedId === card.id ? "Nusxalandi ✓" : "Nusxa"}
              </span>
            </div>
          ))}
        </section>

        {/* FORM + SHOWROOM */}
        <section className="modera-contact-main">
          <div className="modera-contact-form-box">
            {submittedData ? (
              <div className="modera-success-box">
                <div className="modera-success-badge">✓</div>
                <h3>Arizangiz muvaffaqiyatli qabul qilindi!</h3>
                <p>
                  Rahmat, <strong>{submittedData.name}</strong>! Mutaxassisimiz
                  tez orada <strong>{submittedData.phone}</strong> raqamiga
                  qo‘ng‘iroq qiladi.
                </p>

                <div className="modera-success-meta">
                  <span className="modera-success-chip">
                    Mavzu: {submittedData.topic}
                  </span>
                  {submittedData.productName && (
                    <span className="modera-success-chip">
                      Model: {submittedData.productName}
                    </span>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    className="modera-success-again"
                    onClick={() => setSubmittedData(null)}
                  >
                    Yangi xabar yuborish
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="modera-form-title">Bepul maslahat va buyurtma</h2>
                <p className="modera-form-sub">
                  Qiziqtirgan yo‘nalishni tanlang va ma’lumotlaringizni qoldiring.
                </p>

                <div className="modera-topic-pills">
                  {INQUIRY_TYPES.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      className={`modera-topic-pill ${
                        formData.topic === topic ? "active" : ""
                      }`}
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, topic }))
                      }
                    >
                      {topic}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="modera-form-row">
                    <div className="modera-form-group">
                      <label className="modera-form-label" htmlFor="c-name">
                        Ismingiz
                      </label>
                      <input
                        id="c-name"
                        name="name"
                        type="text"
                        className="modera-form-input"
                        placeholder="Masalan: Jasur"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="modera-form-group">
                      <label className="modera-form-label" htmlFor="c-phone">
                        Telefon raqamingiz
                      </label>
                      <input
                        id="c-phone"
                        name="phone"
                        type="tel"
                        className="modera-form-input"
                        placeholder="+998 90 123 45 67"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="modera-form-group">
                    <label className="modera-form-label" htmlFor="c-product">
                      Qiziqtirgan mebel modeli (ixtiyoriy)
                    </label>
                    <select
                      id="c-product"
                      name="productId"
                      className="modera-form-select"
                      value={formData.productId}
                      onChange={handleChange}
                    >
                      <option value="">Umumiy maslahat / Tanlanmagan</option>
                      {products.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name} — {formatPrice(item.price)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="modera-form-group">
                    <label className="modera-form-label" htmlFor="c-msg">
                      Xabar yoki o‘lcham tafsilotlari
                    </label>
                    <textarea
                      id="c-msg"
                      name="message"
                      className="modera-form-textarea"
                      placeholder="Xona o‘lchami, yoqtirgan rangingiz yoki qo‘shimcha savolingizni yozing..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button type="submit" className="modera-form-submit">
                    Ariza yuborish
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </button>
                </form>
              </>
            )}
          </div>

          <aside className="modera-showroom-box">
            <div className="modera-showroom-card">
              <div className="modera-showroom-img">
                <img
                  src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80"
                  alt="MODERA Toshkent Showroom"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
                <span className="modera-showroom-tag">
                  MODERA Flagship Showroom
                </span>
              </div>

              <div className="modera-showroom-body">
                <h3>Toshkent Markaziy Showroom</h3>
                <p>
                  1 200 m² maydonda 60 dan ortiq tayyor mebel ekspozitsiyalari,
                  120+ mato namunalari va bepul 3D dizayn zonasi sizni kutmoqda.
                </p>

                <div className="modera-showroom-perks">
                  <div className="modera-showroom-perk">
                    <span>✦</span> Bepul avtoturargoh mavjud
                  </div>
                  <div className="modera-showroom-perk">
                    <span>✦</span> Joyida bepul 3D dizayn maslahati
                  </div>
                  <div className="modera-showroom-perk">
                    <span>✦</span> Barcha mato va yog‘och kataloglari
                  </div>
                </div>
              </div>
            </div>

            <div className="modera-direct-box">
              <h4>Tezkor messenjerlar</h4>
              <p>
                Xonangiz rasmini yuboring — dizaynerimiz mos mebel variantlarini
                tanlab beradi.
              </p>
              <div className="modera-direct-links">
                <a
                  href="#telegram"
                  onClick={(e) => e.preventDefault()}
                  className="modera-direct-pill"
                >
                  Telegram →
                </a>
                <a
                  href="#instagram"
                  onClick={(e) => e.preventDefault()}
                  className="modera-direct-pill"
                >
                  Instagram →
                </a>
                <a
                  href="#whatsapp"
                  onClick={(e) => e.preventDefault()}
                  className="modera-direct-pill"
                >
                  WhatsApp →
                </a>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </>
  );
}