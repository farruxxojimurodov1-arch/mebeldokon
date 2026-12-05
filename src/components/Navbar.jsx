import { useState, useEffect } from "react";
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";

const NAV_LINKS = [
  { to: "/", label: "Bosh sahifa" },
  { to: "/catalog", label: "Katalog" },
  { to: "/services", label: "Xizmatlar" },
  { to: "/about", label: "Biz haqimizda" },
  { to: "/contact", label: "Aloqa" },
];

export default function Navbar() {
  const { isAdmin, openLoginModal, logout, products } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Sahifa pastga tushganda navbar ko'rinishini o'zgartirish
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sahifa almashganda mobil menyuni yopish
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    if (location.pathname === "/admin") {
      navigate("/");
    }
  };

  return (
    <>
      <style>{`
        .modera-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 900;
          padding: 18px 24px;
          transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modera-header.scrolled {
          padding: 10px 24px;
        }

        .modera-nav-inner {
          max-width: 1240px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 12px 24px;
          border-radius: 999px;
          background: rgba(250, 248, 245, 0.78);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(28, 25, 23, 0.08);
          box-shadow: 0 10px 30px rgba(28, 25, 23, 0.05);
          transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modera-header.scrolled .modera-nav-inner {
          background: rgba(255, 255, 255, 0.92);
          box-shadow: 0 16px 40px rgba(28, 25, 23, 0.1);
          border-color: rgba(166, 124, 82, 0.2);
        }

        .modera-brand {
          display: flex;
          align-items: center;
          gap: 11px;
          text-decoration: none;
          color: #1c1917;
          flex-shrink: 0;
        }

        .modera-logo-mark {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          background: linear-gradient(135deg, #1c1917 0%, #3d352e 100%);
          color: #e7d5be;
          display: grid;
          place-items: center;
          font-weight: 700;
          font-size: 16px;
          letter-spacing: 0.5px;
          box-shadow: 0 6px 16px rgba(28, 25, 23, 0.22);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modera-brand:hover .modera-logo-mark {
          transform: rotate(-6deg) scale(1.06);
        }

        .modera-brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1.05;
        }

        .modera-brand-title {
          font-size: 16px;
          font-weight: 800;
          letter-spacing: 1.8px;
          color: #1c1917;
        }

        .modera-brand-sub {
          font-size: 10px;
          letter-spacing: 2.2px;
          color: #a67c52;
          font-weight: 600;
          margin-top: 2px;
        }

        .modera-links {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .modera-link {
          position: relative;
          text-decoration: none;
          color: #57534e;
          font-size: 14px;
          font-weight: 500;
          padding: 9px 15px;
          border-radius: 999px;
          transition: color 0.25s ease, background 0.25s ease;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .modera-link:hover {
          color: #1c1917;
          background: rgba(166, 124, 82, 0.1);
        }

        .modera-link.active {
          color: #1c1917;
          background: #efece6;
          font-weight: 600;
        }

        .modera-count-badge {
          font-size: 11px;
          font-weight: 700;
          background: rgba(166, 124, 82, 0.16);
          color: #8c6239;
          padding: 1px 7px;
          border-radius: 999px;
        }

        .modera-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .modera-admin-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 999px;
          border: none;
          background: #1c1917;
          color: #faf8f5;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
          box-shadow: 0 8px 20px rgba(28, 25, 23, 0.16);
        }

        .modera-admin-btn:hover {
          background: #a67c52;
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(166, 124, 82, 0.32);
        }

        .modera-admin-btn.logged-in {
          background: linear-gradient(135deg, #1c1917 0%, #3a3028 100%);
        }

        .modera-live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.65);
          animation: moderaPulseDot 2s infinite;
        }

        @keyframes moderaPulseDot {
          0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.65); }
          70% { box-shadow: 0 0 0 8px rgba(34, 197, 94, 0); }
          100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
        }

        .modera-logout-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(28, 25, 23, 0.12);
          background: #ffffff;
          color: #57534e;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .modera-logout-btn:hover {
          background: #fee2e2;
          border-color: #fecaca;
          color: #dc2626;
          transform: translateY(-2px);
        }

        .modera-burger {
          display: none;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid rgba(28, 25, 23, 0.12);
          background: #ffffff;
          cursor: pointer;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 5px;
          transition: background 0.25s ease;
        }

        .modera-burger span {
          display: block;
          width: 18px;
          height: 2px;
          border-radius: 2px;
          background: #1c1917;
          transition: transform 0.3s ease, opacity 0.3s ease;
        }

        .modera-burger.open span:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }
        .modera-burger.open span:nth-child(2) {
          opacity: 0;
        }
        .modera-burger.open span:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        .modera-mobile-drawer {
          display: none;
          max-width: 1240px;
          margin: 10px auto 0;
          padding: 18px;
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(28, 25, 23, 0.08);
          box-shadow: 0 24px 50px rgba(28, 25, 23, 0.14);
          flex-direction: column;
          gap: 8px;
          animation: moderaDropIn 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modera-mobile-drawer.open {
          display: flex;
        }

        @keyframes moderaDropIn {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 960px) {
          .modera-header {
            padding: 12px 14px;
          }
          .modera-nav-inner {
            padding: 10px 16px;
          }
          .modera-links,
          .modera-actions {
            display: none;
          }
          .modera-burger {
            display: flex;
          }
          .modera-mobile-actions {
            display: flex;
            gap: 10px;
            margin-top: 8px;
            padding-top: 12px;
            border-top: 1px solid rgba(28, 25, 23, 0.08);
          }
          .modera-mobile-actions .modera-admin-btn {
            flex: 1;
            justify-content: center;
          }
        }
      `}</style>

      <header className={`modera-header ${scrolled ? "scrolled" : ""}`}>
        <nav className="modera-nav-inner">
          <Link to="/" className="modera-brand">
            <div className="modera-logo-mark">M</div>
            <div className="modera-brand-text">
              <span className="modera-brand-title">MODERA</span>
              <span className="modera-brand-sub">MEBEL STUDIO</span>
            </div>
          </Link>

          <div className="modera-links">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `modera-link ${isActive ? "active" : ""}`
                }
              >
                {item.label}
                {item.to === "/catalog" && (
                  <span className="modera-count-badge">{products.length}</span>
                )}
              </NavLink>
            ))}
          </div>

          <div className="modera-actions">
            {isAdmin ? (
              <>
                <Link to="/admin" className="modera-admin-btn logged-in">
                  <span className="modera-live-dot" />
                  Admin Panel
                </Link>
                <button
                  type="button"
                  className="modera-logout-btn"
                  onClick={handleLogout}
                  title="Chiqish"
                  aria-label="Admin hisobidan chiqish"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                </button>
              </>
            ) : (
              <button
                type="button"
                className="modera-admin-btn"
                onClick={openLoginModal}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Admin kirish
              </button>
            )}
          </div>

          <button
            type="button"
            className={`modera-burger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Menyuni ochish"
          >
            <span />
            <span />
            <span />
          </button>
        </nav>

        <div className={`modera-mobile-drawer ${menuOpen ? "open" : ""}`}>
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `modera-link ${isActive ? "active" : ""}`
              }
            >
              {item.label}
              {item.to === "/catalog" && (
                <span className="modera-count-badge">{products.length}</span>
              )}
            </NavLink>
          ))}

          <div className="modera-mobile-actions">
            {isAdmin ? (
              <>
                <Link to="/admin" className="modera-admin-btn logged-in">
                  <span className="modera-live-dot" />
                  Admin Panel
                </Link>
                <button
                  type="button"
                  className="modera-logout-btn"
                  onClick={handleLogout}
                  title="Chiqish"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                </button>
              </>
            ) : (
              <button
                type="button"
                className="modera-admin-btn"
                onClick={() => {
                  setMenuOpen(false);
                  openLoginModal();
                }}
              >
                Admin kirish
              </button>
            )}
          </div>
        </div>
      </header>
    </>
  );
}