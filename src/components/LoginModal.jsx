import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function LoginModal() {
  const { isLoginModalOpen, closeLoginModal, login } = useStore();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Modal ochilganda inputga fokus berish va formani tozalash
  useEffect(() => {
    if (isLoginModalOpen) {
      setError("");
      setUsername("");
      setPassword("");
      setShowPassword(false);
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isLoginModalOpen]);

  // ESC tugmasi bosilganda modalni yopish
  useEffect(() => {
    if (!isLoginModalOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLoginModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLoginModalOpen, closeLoginModal]);

  if (!isLoginModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(username, password);

    if (result.success) {
      setError("");
      navigate("/admin");
    } else {
      setError(result.message);
      setShake(false);
      requestAnimationFrame(() => setShake(true));
      setTimeout(() => setShake(false), 450);
    }
  };

  return (
    <>
      <style>{`
        .modera-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1200;
          background: rgba(20, 17, 15, 0.58);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          display: grid;
          place-items: center;
          padding: 20px;
          animation: moderaFadeIn 0.25s ease forwards;
        }

        .modera-login-card {
          position: relative;
          width: 100%;
          max-width: 430px;
          background: linear-gradient(180deg, #ffffff 0%, #faf8f5 100%);
          border-radius: 28px;
          padding: 36px 32px 32px;
          border: 1px solid rgba(166, 124, 82, 0.22);
          box-shadow: 0 32px 80px rgba(15, 12, 10, 0.34);
          animation: moderaModalPop 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          overflow: hidden;
        }

        .modera-login-card::before {
          content: "";
          position: absolute;
          top: -70px;
          right: -70px;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(166, 124, 82, 0.22) 0%, rgba(166, 124, 82, 0) 70%);
          pointer-events: none;
        }

        .modera-login-card.shake {
          animation: moderaShake 0.42s cubic-bezier(0.36, 0.07, 0.19, 0.97);
        }

        .modera-modal-close {
          position: absolute;
          top: 18px;
          right: 18px;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(28, 25, 23, 0.1);
          background: #ffffff;
          color: #57534e;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .modera-modal-close:hover {
          background: #1c1917;
          color: #faf8f5;
          transform: rotate(90deg);
        }

        .modera-login-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(166, 124, 82, 0.12);
          color: #8c6239;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .modera-login-title {
          font-size: 26px;
          font-weight: 800;
          color: #1c1917;
          margin: 0 0 8px;
          letter-spacing: -0.4px;
        }

        .modera-login-subtitle {
          font-size: 14px;
          color: #78716c;
          margin: 0 0 24px;
          line-height: 1.5;
        }

        .modera-field {
          margin-bottom: 16px;
        }

        .modera-label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: #44403c;
          margin-bottom: 7px;
        }

        .modera-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .modera-input-icon {
          position: absolute;
          left: 14px;
          color: #a8a29e;
          pointer-events: none;
          display: flex;
        }

        .modera-input {
          width: 100%;
          padding: 13px 44px 13px 42px;
          border-radius: 14px;
          border: 1.5px solid #e7e2da;
          background: #ffffff;
          color: #1c1917;
          font-size: 15px;
          font-family: inherit;
          outline: none;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .modera-input:focus {
          border-color: #a67c52;
          box-shadow: 0 0 0 4px rgba(166, 124, 82, 0.14);
        }

        .modera-eye-btn {
          position: absolute;
          right: 12px;
          border: none;
          background: transparent;
          color: #78716c;
          cursor: pointer;
          padding: 4px;
          display: grid;
          place-items: center;
          transition: color 0.2s ease;
        }

        .modera-eye-btn:hover {
          color: #1c1917;
        }

        .modera-error-box {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 11px 14px;
          border-radius: 12px;
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          font-size: 13px;
          font-weight: 500;
          margin-bottom: 16px;
        }

        .modera-submit-btn {
          width: 100%;
          padding: 14px 20px;
          border: none;
          border-radius: 14px;
          background: linear-gradient(135deg, #1c1917 0%, #3a3028 100%);
          color: #faf8f5;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
          box-shadow: 0 12px 24px rgba(28, 25, 23, 0.18);
          margin-top: 4px;
        }

        .modera-submit-btn:hover {
          background: linear-gradient(135deg, #a67c52 0%, #8c6239 100%);
          transform: translateY(-2px);
          box-shadow: 0 16px 28px rgba(166, 124, 82, 0.34);
        }

        .modera-submit-btn:active {
          transform: translateY(0);
        }

        .modera-hint-box {
          margin-top: 18px;
          padding: 12px 14px;
          border-radius: 14px;
          background: #f3efe9;
          border: 1px dashed rgba(166, 124, 82, 0.38);
          font-size: 12.5px;
          color: #57534e;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          flex-wrap: wrap;
        }

        .modera-hint-box code {
          background: #ffffff;
          color: #1c1917;
          padding: 2px 8px;
          border-radius: 6px;
          font-weight: 700;
          border: 1px solid rgba(28, 25, 23, 0.08);
        }

        @keyframes moderaFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes moderaModalPop {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes moderaShake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-6px); }
          80% { transform: translateX(6px); }
        }
      `}</style>

      <div
        className="modera-modal-backdrop"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLoginModal();
        }}
      >
        <div
          className={`modera-login-card ${shake ? "shake" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modera-login-heading"
        >
          <button
            type="button"
            className="modera-modal-close"
            onClick={closeLoginModal}
            aria-label="Yopish"
          >
            ✕
          </button>

          <div className="modera-login-badge">
            <span>●</span> MODERA Boshqaruv
          </div>

          <h2 id="modera-login-heading" className="modera-login-title">
            Admin panelga kirish
          </h2>
          <p className="modera-login-subtitle">
            Mahsulotlarni qo‘shish, tahrirlash va o‘chirish uchun administrator
            ma’lumotlarini kiriting.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="modera-field">
              <label className="modera-label" htmlFor="admin-login">
                Login
              </label>
              <div className="modera-input-wrap">
                <span className="modera-input-icon">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  ref={inputRef}
                  id="admin-login"
                  type="text"
                  className="modera-input"
                  placeholder="Loginni kiriting"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (error) setError("");
                  }}
                  required
                />
              </div>
            </div>

            <div className="modera-field">
              <label className="modera-label" htmlFor="admin-password">
                Parol
              </label>
              <div className="modera-input-wrap">
                <span className="modera-input-icon">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  className="modera-input"
                  placeholder="Parolni kiriting"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError("");
                  }}
                  required
                />
                <button
                  type="button"
                  className="modera-eye-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Parolni yashirish" : "Parolni ko'rsatish"}
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="modera-error-box">
                <span>⚠</span>
                <span>{error}</span>
              </div>
            )}

            <button type="submit" className="modera-submit-btn">
              Kirish
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </form>

          <div className="modera-hint-box">
            <span>
              Login: <code>salom</code>
            </span>
            <span>
              Parol: <code>0000</code>
            </span>
          </div>
        </div>
      </div>
    </>
  );
}