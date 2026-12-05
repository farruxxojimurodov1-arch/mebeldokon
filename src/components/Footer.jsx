import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function Footer() {
  const { isAdmin, openLoginModal } = useStore();
  const currentYear = new Date().getFullYear();

  return (
    <>
      <style>{`
        .modera-footer {
          position: relative;
          background: #161412;
          color: #e7e2da;
          margin-top: 90px;
          overflow: hidden;
        }

        .modera-footer::before {
          content: "";
          position: absolute;
          top: -120px;
          left: 50%;
          transform: translateX(-50%);
          width: 720px;
          height: 240px;
          background: radial-gradient(
            ellipse at center,
            rgba(166, 124, 82, 0.2) 0%,
            rgba(166, 124, 82, 0) 70%
          );
          pointer-events: none;
        }

        .modera-footer-inner {
          position: relative;
          max-width: 1240px;
          margin: 0 auto;
          padding: 72px 24px 32px;
        }

        .modera-footer-top {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          padding-bottom: 48px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          flex-wrap: wrap;
        }

        .modera-footer-headline {
          max-width: 580px;
        }

        .modera-footer-kicker {
          display: inline-block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #c8a27a;
          margin-bottom: 12px;
        }

        .modera-footer-title {
          font-size: clamp(26px, 3.6vw, 40px);
          font-weight: 800;
          color: #faf8f5;
          margin: 0;
          line-height: 1.15;
          letter-spacing: -0.5px;
        }

        .modera-footer-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 15px 26px;
          border-radius: 999px;
          background: #a67c52;
          color: #ffffff;
          text-decoration: none;
          font-size: 14.5px;
          font-weight: 700;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                      background 0.25s ease,
                      box-shadow 0.3s ease;
          box-shadow: 0 12px 28px rgba(166, 124, 82, 0.28);
        }

        .modera-footer-cta:hover {
          background: #bc9063;
          transform: translateY(-3px);
          box-shadow: 0 18px 34px rgba(166, 124, 82, 0.4);
        }

        .modera-footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
          gap: 40px;
          padding: 48px 0;
        }

        .modera-footer-brand {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          margin-bottom: 16px;
        }

        .modera-footer-logo {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: linear-gradient(135deg, #a67c52 0%, #7d5936 100%);
          color: #ffffff;
          display: grid;
          place-items: center;
          font-weight: 800;
          font-size: 17px;
        }

        .modera-footer-brand-name {
          font-size: 18px;
          font-weight: 800;
          letter-spacing: 2px;
          color: #faf8f5;
          display: block;
        }

        .modera-footer-brand-sub {
          font-size: 10px;
          letter-spacing: 2.2px;
          color: #c8a27a;
          display: block;
          margin-top: 2px;
        }

        .modera-footer-desc {
          font-size: 14px;
          line-height: 1.7;
          color: #a8a29e;
          margin: 0 0 22px;
          max-width: 310px;
        }

        .modera-socials {
          display: flex;
          gap: 10px;
        }

        .modera-social-link {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: #e7e2da;
          display: grid;
          place-items: center;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          transition: all 0.25s ease;
        }

        .modera-social-link:hover {
          background: #a67c52;
          border-color: #a67c52;
          color: #ffffff;
          transform: translateY(-3px);
        }

        .modera-footer-col-title {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          color: #faf8f5;
          margin: 0 0 18px;
        }

        .modera-footer-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .modera-footer-link {
          color: #a8a29e;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.25s ease, transform 0.25s ease;
          display: inline-block;
        }

        .modera-footer-link:hover {
          color: #e7d5be;
          transform: translateX(4px);
        }

        .modera-footer-info-item {
          font-size: 14px;
          color: #a8a29e;
          line-height: 1.6;
        }

        .modera-footer-info-item strong {
          color: #faf8f5;
          font-weight: 600;
          display: block;
          font-size: 13px;
        }

        .modera-footer-bottom {
          padding-top: 26px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          font-size: 13px;
          color: #78716c;
        }

        .modera-footer-admin-btn {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #d6d3d1;
          padding: 8px 14px;
          border-radius: 999px;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.25s ease;
        }

        .modera-footer-admin-btn:hover {
          background: #a67c52;
          border-color: #a67c52;
          color: #ffffff;
        }

        @media (max-width: 960px) {
          .modera-footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 32px;
          }
        }

        @media (max-width: 600px) {
          .modera-footer-inner {
            padding: 52px 18px 28px;
          }
          .modera-footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }
      `}</style>

      <footer className="modera-footer">
        <div className="modera-footer-inner">
          <div className="modera-footer-top">
            <div className="modera-footer-headline">
              <span className="modera-footer-kicker">MODERA MEBEL STUDIO</span>
              <h2 className="modera-footer-title">
                Uyingizga sokin hashamat va italyan nafosatini olib kiring.
              </h2>
            </div>

            <Link to="/contact" className="modera-footer-cta">
              Bepul maslahat olish
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>

          <div className="modera-footer-grid">
            <div>
              <Link to="/" className="modera-footer-brand">
                <div className="modera-footer-logo">M</div>
                <div>
                  <span className="modera-footer-brand-name">MODERA</span>
                  <span className="modera-footer-brand-sub">MEBEL STUDIO</span>
                </div>
              </Link>
              <p className="modera-footer-desc">
                Tabiiy yog‘och, ekologik matolar va zamonaviy ergonomika asosida
                yaratilgan premium mebellar to‘plami.
              </p>
              <div className="modera-socials">
                <a
                  href="#instagram"
                  onClick={(e) => e.preventDefault()}
                  className="modera-social-link"
                  aria-label="Instagram"
                >
                  IG
                </a>
                <a
                  href="#telegram"
                  onClick={(e) => e.preventDefault()}
                  className="modera-social-link"
                  aria-label="Telegram"
                >
                  TG
                </a>
                <a
                  href="#youtube"
                  onClick={(e) => e.preventDefault()}
                  className="modera-social-link"
                  aria-label="YouTube"
                >
                  YT
                </a>
              </div>
            </div>

            <div>
              <h3 className="modera-footer-col-title">Sahifalar</h3>
              <ul className="modera-footer-list">
                <li>
                  <Link to="/" className="modera-footer-link">
                    Bosh sahifa
                  </Link>
                </li>
                <li>
                  <Link to="/catalog" className="modera-footer-link">
                    Katalog
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="modera-footer-link">
                    Xizmatlar
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="modera-footer-link">
                    Biz haqimizda
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="modera-footer-link">
                    Aloqa
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="modera-footer-col-title">Xizmatlar</h3>
              <ul className="modera-footer-list">
                <li>
                  <Link to="/services" className="modera-footer-link">
                    3D Interyer Dizayn
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="modera-footer-link">
                    Individual buyurtma
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="modera-footer-link">
                    Yetkazib berish va o‘rnatish
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="modera-footer-link">
                    2 yillik kafolat servisi
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="modera-footer-col-title">Showroom</h3>
              <ul className="modera-footer-list">
                <li className="modera-footer-info-item">
                  <strong>Manzil</strong>
                  Toshkent sh., Mirzo Ulug‘bek tumani, Mustaqillik shoh ko‘chasi 78
                </li>
                <li className="modera-footer-info-item">
                  <strong>Telefon</strong>
                  +998 (71) 200-45-45
                </li>
                <li className="modera-footer-info-item">
                  <strong>Ish vaqti</strong>
                  Dushanba – Yakshanba: 09:30 – 20:30
                </li>
              </ul>
            </div>
          </div>

          <div className="modera-footer-bottom">
            <span>
              © {currentYear} MODERA MEBEL. Barcha huquqlar himoyalangan.
            </span>

            {isAdmin ? (
              <Link to="/admin" className="modera-footer-admin-btn">
                Admin panelga o‘tish →
              </Link>
            ) : (
              <button
                type="button"
                className="modera-footer-admin-btn"
                onClick={openLoginModal}
              >
                Admin kirish
              </button>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}