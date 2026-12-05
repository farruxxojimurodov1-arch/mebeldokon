import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  useStore,
  formatPrice,
  FALLBACK_IMAGE,
} from "../context/StoreContext";

export default function ProductCard({ product, index = 0 }) {
  const { setSelectedProduct } = useStore();

  return (
    <>
      <style>{`
        .modera-card {
          position: relative;
          background: #ffffff;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid rgba(28, 25, 23, 0.07);
          box-shadow: 0 10px 30px rgba(28, 25, 23, 0.04);
          display: flex;
          flex-direction: column;
          cursor: pointer;
          opacity: 0;
          transform: translateY(24px);
          animation: moderaCardRise 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.38s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.3s ease;
        }

        .modera-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 24px 50px rgba(28, 25, 23, 0.12);
          border-color: rgba(166, 124, 82, 0.35);
        }

        .modera-card-media {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          background: #f3efe9;
        }

        .modera-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modera-card:hover .modera-card-img {
          transform: scale(1.08);
        }

        .modera-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(28, 25, 23, 0) 45%,
            rgba(28, 25, 23, 0.42) 100%
          );
          opacity: 0;
          transition: opacity 0.35s ease;
          display: flex;
          align-items: flex-end;
          justify-content: flex-end;
          padding: 16px;
        }

        .modera-card:hover .modera-card-overlay {
          opacity: 1;
        }

        .modera-card-quickbtn {
          padding: 9px 16px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.94);
          backdrop-filter: blur(8px);
          color: #1c1917;
          font-size: 12.5px;
          font-weight: 700;
          border: none;
          cursor: pointer;
          transform: translateY(10px);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      background 0.25s ease,
                      color 0.25s ease;
        }

        .modera-card:hover .modera-card-quickbtn {
          transform: translateY(0);
        }

        .modera-card-quickbtn:hover {
          background: #a67c52;
          color: #ffffff;
        }

        .modera-card-tag {
          position: absolute;
          top: 14px;
          left: 14px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.88);
          backdrop-filter: blur(8px);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.7px;
          text-transform: uppercase;
          color: #1c1917;
        }

        .modera-card-body {
          padding: 20px 22px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .modera-card-title {
          font-size: 18px;
          font-weight: 700;
          color: #1c1917;
          margin: 0 0 8px;
          line-height: 1.3;
          letter-spacing: -0.2px;
        }

        .modera-card-desc {
          font-size: 13.5px;
          color: #78716c;
          line-height: 1.55;
          margin: 0 0 18px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }

        .modera-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-top: 14px;
          border-top: 1px solid #f1ede7;
        }

        .modera-card-price-label {
          display: block;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #a8a29e;
          font-weight: 600;
          margin-bottom: 2px;
        }

        .modera-card-price {
          font-size: 17px;
          font-weight: 800;
          color: #1c1917;
        }

        .modera-card-arrow {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(28, 25, 23, 0.12);
          background: #faf8f5;
          color: #1c1917;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          transition: all 0.3s ease;
        }

        .modera-card:hover .modera-card-arrow {
          background: #1c1917;
          border-color: #1c1917;
          color: #faf8f5;
          transform: rotate(-45deg);
        }

        @keyframes moderaCardRise {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <article
        className="modera-card"
        style={{ animationDelay: `${Math.min(index, 8) * 70}ms` }}
        onClick={() => setSelectedProduct(product)}
      >
        <div className="modera-card-media">
          <img
            src={product.image || FALLBACK_IMAGE}
            alt={product.name}
            className="modera-card-img"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
          />
          <span className="modera-card-tag">MODERA</span>
          <div className="modera-card-overlay">
            <button
              type="button"
              className="modera-card-quickbtn"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProduct(product);
              }}
            >
              Batafsil ko‘rish
            </button>
          </div>
        </div>

        <div className="modera-card-body">
          <h3 className="modera-card-title">{product.name}</h3>
          <p className="modera-card-desc">
            {product.description || "Premium sifatli zamonaviy mebel kolleksiyasi."}
          </p>

          <div className="modera-card-footer">
            <div>
              <span className="modera-card-price-label">Narxi</span>
              <span className="modera-card-price">
                {formatPrice(product.price)}
              </span>
            </div>

            <span className="modera-card-arrow" aria-hidden="true">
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
            </span>
          </div>
        </div>
      </article>
    </>
  );
}

// Mahsulotni batafsil ko'rish modali (App.jsx ichida ulanadi)
export function ProductDetailModal() {
  const { selectedProduct, setSelectedProduct, isAdmin } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!selectedProduct) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedProduct, setSelectedProduct]);

  if (!selectedProduct) return null;

  const handleOrderClick = () => {
    setSelectedProduct(null);
    navigate("/contact");
  };

  const handleAdminClick = () => {
    setSelectedProduct(null);
    navigate("/admin");
  };

  return (
    <>
      <style>{`
        .modera-detail-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1150;
          background: rgba(18, 15, 13, 0.65);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          display: grid;
          place-items: center;
          padding: 20px;
          animation: moderaDetailFade 0.25s ease forwards;
        }

        .modera-detail-box {
          position: relative;
          width: 100%;
          max-width: 860px;
          max-height: 90vh;
          overflow-y: auto;
          background: #ffffff;
          border-radius: 30px;
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          box-shadow: 0 36px 90px rgba(0, 0, 0, 0.35);
          border: 1px solid rgba(255, 255, 255, 0.2);
          animation: moderaDetailPop 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .modera-detail-close {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 10;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(28, 25, 23, 0.1);
          background: rgba(255, 255, 255, 0.94);
          color: #1c1917;
          font-size: 16px;
          cursor: pointer;
          display: grid;
          place-items: center;
          transition: all 0.25s ease;
        }

        .modera-detail-close:hover {
          background: #1c1917;
          color: #ffffff;
          transform: rotate(90deg);
        }

        .modera-detail-media {
          background: #f3efe9;
          min-height: 360px;
          height: 100%;
          overflow: hidden;
        }

        .modera-detail-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .modera-detail-info {
          padding: 36px 32px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 20px;
        }

        .modera-detail-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(166, 124, 82, 0.14);
          color: #8c6239;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          width: fit-content;
          margin-bottom: 12px;
        }

        .modera-detail-title {
          font-size: 28px;
          font-weight: 800;
          color: #1c1917;
          margin: 0 0 12px;
          line-height: 1.2;
        }

        .modera-detail-price {
          font-size: 24px;
          font-weight: 800;
          color: #a67c52;
          margin: 0 0 18px;
        }

        .modera-detail-desc {
          font-size: 15px;
          line-height: 1.7;
          color: #57534e;
          margin: 0 0 22px;
        }

        .modera-detail-perks {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          margin-bottom: 8px;
        }

        .modera-detail-perk {
          padding: 10px 12px;
          border-radius: 14px;
          background: #faf8f5;
          border: 1px solid #efece6;
          font-size: 12.5px;
          font-weight: 600;
          color: #44403c;
        }

        .modera-detail-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .modera-detail-primary {
          flex: 1;
          padding: 14px 20px;
          border-radius: 14px;
          border: none;
          background: #1c1917;
          color: #faf8f5;
          font-size: 14.5px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .modera-detail-primary:hover {
          background: #a67c52;
          transform: translateY(-2px);
        }

        .modera-detail-secondary {
          padding: 14px 18px;
          border-radius: 14px;
          border: 1.5px solid #e7e2da;
          background: #ffffff;
          color: #1c1917;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .modera-detail-secondary:hover {
          border-color: #1c1917;
          background: #faf8f5;
        }

        @keyframes moderaDetailFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes moderaDetailPop {
          from {
            opacity: 0;
            transform: translateY(22px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 760px) {
          .modera-detail-box {
            grid-template-columns: 1fr;
          }
          .modera-detail-media {
            min-height: 240px;
            max-height: 280px;
          }
          .modera-detail-info {
            padding: 24px 20px;
          }
          .modera-detail-title {
            font-size: 22px;
          }
        }
      `}</style>

      <div
        className="modera-detail-backdrop"
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelectedProduct(null);
        }}
      >
        <div className="modera-detail-box" role="dialog" aria-modal="true">
          <button
            type="button"
            className="modera-detail-close"
            onClick={() => setSelectedProduct(null)}
            aria-label="Yopish"
          >
            ✕
          </button>

          <div className="modera-detail-media">
            <img
              src={selectedProduct.image || FALLBACK_IMAGE}
              alt={selectedProduct.name}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
            />
          </div>

          <div className="modera-detail-info">
            <div>
              <span className="modera-detail-pill">Premium Kolleksiya</span>
              <h2 className="modera-detail-title">{selectedProduct.name}</h2>
              <p className="modera-detail-price">
                {formatPrice(selectedProduct.price)}
              </p>
              <p className="modera-detail-desc">
                {selectedProduct.description ||
                  "Zamonaviy dizayn va yuqori sifatli xomashyodan tayyorlangan premium mebel."}
              </p>

              <div className="modera-detail-perks">
                <div className="modera-detail-perk">✦ 2 yillik rasmiy kafolat</div>
                <div className="modera-detail-perk">✦ Bepul yetkazib berish</div>
                <div className="modera-detail-perk">✦ Tabiiy eko-materiallar</div>
                <div className="modera-detail-perk">✦ Buyurtma o‘lchamda ham</div>
              </div>
            </div>

            <div className="modera-detail-actions">
              <button
                type="button"
                className="modera-detail-primary"
                onClick={handleOrderClick}
              >
                Buyurtma berish / Aloqa
              </button>
              {isAdmin && (
                <button
                  type="button"
                  className="modera-detail-secondary"
                  onClick={handleAdminClick}
                >
                  Admin panelda tahrirlash
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}