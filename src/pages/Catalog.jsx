import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

const PRICE_FILTERS = [
  { id: "all", label: "Barchasi" },
  { id: "under5", label: "5 mln gacha" },
  { id: "mid", label: "5 – 10 mln" },
  { id: "over10", label: "10 mln+" },
];

export default function Catalog() {
  const { products, isAdmin, openLoginModal } = useStore();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [priceRange, setPriceRange] = useState("all");

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = products.filter((item) => {
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        (item.description && item.description.toLowerCase().includes(query));

      const price = Number(item.price) || 0;
      let matchesPrice = true;
      if (priceRange === "under5") matchesPrice = price <= 5000000;
      else if (priceRange === "mid")
        matchesPrice = price > 5000000 && price <= 10000000;
      else if (priceRange === "over10") matchesPrice = price > 10000000;

      return matchesSearch && matchesPrice;
    });

    const sorted = [...filtered];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    return sorted;
  }, [products, search, sortBy, priceRange]);

  const hasActiveFilters =
    search.trim() !== "" || priceRange !== "all" || sortBy !== "newest";

  const clearFilters = () => {
    setSearch("");
    setPriceRange("all");
    setSortBy("newest");
  };

  return (
    <>
      <style>{`
        .modera-catalog {
          padding: 126px 24px 40px;
          max-width: 1240px;
          margin: 0 auto;
        }

        .modera-catalog-hero {
          position: relative;
          background: linear-gradient(135deg, #1c1917 0%, #2f2822 100%);
          color: #faf8f5;
          border-radius: 32px;
          padding: 46px 44px;
          margin-bottom: 34px;
          overflow: hidden;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
          box-shadow: 0 24px 56px rgba(28, 25, 23, 0.16);
          animation: moderaCatReveal 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .modera-catalog-hero::before {
          content: "";
          position: absolute;
          top: -90px;
          right: -60px;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(166, 124, 82, 0.34) 0%,
            rgba(166, 124, 82, 0) 70%
          );
          pointer-events: none;
        }

        .modera-catalog-kicker {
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

        .modera-catalog-title {
          font-size: clamp(30px, 4.2vw, 48px);
          font-weight: 800;
          margin: 0 0 12px;
          letter-spacing: -1px;
          line-height: 1.1;
        }

        .modera-catalog-sub {
          font-size: 15.5px;
          color: #d6d3d1;
          max-width: 540px;
          margin: 0;
          line-height: 1.65;
        }

        .modera-catalog-count-box {
          position: relative;
          z-index: 1;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 16px 24px;
          text-align: right;
          min-width: 170px;
        }

        .modera-catalog-count-num {
          display: block;
          font-size: 30px;
          font-weight: 800;
          color: #faf8f5;
          line-height: 1.1;
        }

        .modera-catalog-count-label {
          font-size: 12.5px;
          color: #d6b187;
          font-weight: 600;
        }

        /* TOOLBAR */
        .modera-catalog-toolbar {
          background: #ffffff;
          border-radius: 24px;
          padding: 18px 20px;
          border: 1px solid rgba(28, 25, 23, 0.08);
          box-shadow: 0 12px 32px rgba(28, 25, 23, 0.04);
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 32px;
          animation: moderaCatReveal 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.08s backwards;
        }

        .modera-catalog-top-controls {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .modera-search-wrap {
          position: relative;
          flex: 1;
          min-width: 240px;
        }

        .modera-search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #a8a29e;
          display: flex;
          pointer-events: none;
        }

        .modera-search-input {
          width: 100%;
          padding: 13px 40px 13px 44px;
          border-radius: 14px;
          border: 1.5px solid #e7e2da;
          background: #faf8f5;
          font-size: 14.5px;
          font-family: inherit;
          color: #1c1917;
          outline: none;
          transition: border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }

        .modera-search-input:focus {
          background: #ffffff;
          border-color: #a67c52;
          box-shadow: 0 0 0 4px rgba(166, 124, 82, 0.14);
        }

        .modera-search-clear {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: none;
          background: #e7e2da;
          color: #44403c;
          cursor: pointer;
          font-size: 12px;
          display: grid;
          place-items: center;
          transition: background 0.2s ease, color 0.2s ease;
        }

        .modera-search-clear:hover {
          background: #1c1917;
          color: #ffffff;
        }

        .modera-sort-select {
          padding: 13px 18px;
          border-radius: 14px;
          border: 1.5px solid #e7e2da;
          background: #faf8f5;
          color: #1c1917;
          font-size: 14px;
          font-weight: 600;
          font-family: inherit;
          outline: none;
          cursor: pointer;
          min-width: 210px;
          transition: border-color 0.25s ease, background 0.25s ease;
        }

        .modera-sort-select:focus {
          background: #ffffff;
          border-color: #a67c52;
        }

        .modera-catalog-bottom-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          padding-top: 12px;
          border-top: 1px solid #f2eee8;
        }

        .modera-filter-pills {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .modera-filter-pill {
          padding: 8px 16px;
          border-radius: 999px;
          border: 1px solid #e7e2da;
          background: #ffffff;
          color: #57534e;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .modera-filter-pill:hover {
          border-color: #a67c52;
          color: #1c1917;
        }

        .modera-filter-pill.active {
          background: #1c1917;
          border-color: #1c1917;
          color: #faf8f5;
          box-shadow: 0 8px 18px rgba(28, 25, 23, 0.16);
        }

        .modera-reset-link {
          border: none;
          background: transparent;
          color: #a67c52;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          padding: 6px 10px;
          border-radius: 10px;
          transition: background 0.2s ease;
        }

        .modera-reset-link:hover {
          background: rgba(166, 124, 82, 0.1);
        }

        /* GRID */
        .modera-catalog-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 26px;
        }

        /* EMPTY STATE */
        .modera-catalog-empty {
          text-align: center;
          background: #ffffff;
          border-radius: 28px;
          padding: 64px 24px;
          border: 1px dashed rgba(166, 124, 82, 0.4);
          animation: moderaCatReveal 0.45s ease forwards;
        }

        .modera-catalog-empty-icon {
          width: 64px;
          height: 64px;
          border-radius: 20px;
          background: #f5f1eb;
          color: #a67c52;
          display: grid;
          place-items: center;
          margin: 0 auto 18px;
          font-size: 26px;
        }

        .modera-catalog-empty h3 {
          font-size: 22px;
          font-weight: 800;
          color: #1c1917;
          margin: 0 0 8px;
        }

        .modera-catalog-empty p {
          font-size: 14.5px;
          color: #78716c;
          margin: 0 auto 24px;
          max-width: 420px;
          line-height: 1.6;
        }

        .modera-catalog-empty-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: 999px;
          border: none;
          background: #1c1917;
          color: #faf8f5;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.25s ease;
        }

        .modera-catalog-empty-btn:hover {
          background: #a67c52;
          transform: translateY(-2px);
        }

        @keyframes moderaCatReveal {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 1024px) {
          .modera-catalog-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .modera-catalog {
            padding: 104px 18px 32px;
          }
          .modera-catalog-hero {
            padding: 32px 24px;
          }
          .modera-catalog-count-box {
            text-align: left;
            width: 100%;
          }
          .modera-sort-select {
            width: 100%;
          }
          .modera-catalog-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="modera-catalog">
        {/* HERO HEADER */}
        <section className="modera-catalog-hero">
          <div>
            <span className="modera-catalog-kicker">✦ MODERA KOLLEKSIYA</span>
            <h1 className="modera-catalog-title">Mebellar katalogi</h1>
            <p className="modera-catalog-sub">
              Mehmonxona, yotoqxona va oshxona uchun zamonaviy mebellar.
              Admin panelda qo‘shilgan har bir yangi mahsulot shu yerda darhol
              ko‘rinadi.
            </p>
          </div>

          <div className="modera-catalog-count-box">
            <span className="modera-catalog-count-num">
              {filteredProducts.length} / {products.length}
            </span>
            <span className="modera-catalog-count-label">
              Ko‘rsatilayotgan modellar
            </span>
          </div>
        </section>

        {/* SEARCH & FILTER TOOLBAR */}
        <section className="modera-catalog-toolbar">
          <div className="modera-catalog-top-controls">
            <div className="modera-search-wrap">
              <span className="modera-search-icon">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </span>
              <input
                type="text"
                className="modera-search-input"
                placeholder="Mebel nomi yoki izohi bo‘yicha qidiring..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  type="button"
                  className="modera-search-clear"
                  onClick={() => setSearch("")}
                  aria-label="Qidiruvni tozalash"
                >
                  ✕
                </button>
              )}
            </div>

            <select
              className="modera-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Saralash"
            >
              <option value="newest">Saralash: Eng yangilari</option>
              <option value="price-asc">Narx: Arzondan qimmatga</option>
              <option value="price-desc">Narx: Qimmatdan arzonga</option>
              <option value="name-asc">Nomi bo‘yicha (A – Z)</option>
            </select>
          </div>

          <div className="modera-catalog-bottom-controls">
            <div className="modera-filter-pills">
              {PRICE_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className={`modera-filter-pill ${
                    priceRange === filter.id ? "active" : ""
                  }`}
                  onClick={() => setPriceRange(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                className="modera-reset-link"
                onClick={clearFilters}
              >
                Filtrlarni tozalash ✕
              </button>
            )}
          </div>
        </section>

        {/* PRODUCT GRID OR EMPTY STATE */}
        {filteredProducts.length > 0 ? (
          <section className="modera-catalog-grid">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </section>
        ) : products.length === 0 ? (
          <div className="modera-catalog-empty">
            <div className="modera-catalog-empty-icon">🛋</div>
            <h3>Katalog hozircha bo‘sh</h3>
            <p>
              Hozircha birorta mahsulot mavjud emas. Admin panel orqali yangi
              mebel qo‘shishingiz mumkin.
            </p>
            {isAdmin ? (
              <Link to="/admin" className="modera-catalog-empty-btn">
                Admin panelga o‘tish →
              </Link>
            ) : (
              <button
                type="button"
                className="modera-catalog-empty-btn"
                onClick={openLoginModal}
              >
                Admin sifatida kirish
              </button>
            )}
          </div>
        ) : (
          <div className="modera-catalog-empty">
            <div className="modera-catalog-empty-icon">⌕</div>
            <h3>Hech narsa topilmadi</h3>
            <p>
              Tanlangan qidiruv so‘zi yoki narx oralig‘iga mos mebel topilmadi.
              Filtrlarni tozalab qayta urinib ko‘ring.
            </p>
            <button
              type="button"
              className="modera-catalog-empty-btn"
              onClick={clearFilters}
            >
              Barcha mahsulotlarni ko‘rsatish
            </button>
          </div>
        )}
      </div>
    </>
  );
}