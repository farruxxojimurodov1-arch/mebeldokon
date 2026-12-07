import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Lock,
  User,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
  KeyRound,
} from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function LoginModal() {
  const {
    loginModalOpen,
    setLoginModalOpen,
    loginAdmin,
    palette,
    theme,
    t,
  } = useStore();

  const navigate = useNavigate();

  // Forma maydonlari va xatolik holatlari
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [shakeCount, setShakeCount] = useState(0);

  // Modal yopilganda maydon va xatolikni tozalash
  useEffect(() => {
    if (!loginModalOpen) {
      setError("");
      setUsername("");
      setPassword("");
      setShowPassword(false);
    }
  }, [loginModalOpen]);

  // ESC tugmasi bilan modalni yopish
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape" && loginModalOpen) {
        setLoginModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [loginModalOpen, setLoginModalOpen]);

  // Login va parolni tekshirish (salom / 0000)
  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = loginAdmin(username, password);
    if (ok) {
      setError("");
      navigate("/admin");
    } else {
      setError(t.login.error);
      setShakeCount((prev) => prev + 1);
    }
  };

  // Tezkor to'ldirish tugmasi (sinov paytida qulay bo'lishi uchun)
  const fillDemoCredentials = () => {
    setUsername("salom");
    setPassword("0000");
    setError("");
  };

  return (
    <AnimatePresence>
      {loginModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setLoginModalOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 900,
            background: "rgba(0, 0, 0, 0.72)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
        >
          {/* Modal uchun JSX ichidagi CSS */}
          <style>{`
            .verra-login-field {
              width: 100%;
              padding: 14px 16px 14px 44px;
              border-radius: 14px;
              border: 1px solid ${palette.border};
              background: ${palette.bgSoft};
              color: ${palette.text};
              font-size: 14px;
              outline: none;
              transition: border-color 0.25s ease, box-shadow 0.25s ease;
            }
            .verra-login-field:focus {
              border-color: ${palette.accent};
              box-shadow: 0 0 0 3px ${
                theme === "dark"
                  ? "rgba(200, 169, 126, 0.16)"
                  : "rgba(158, 123, 79, 0.16)"
              };
            }
            .verra-login-submit {
              width: 100%;
              padding: 15px 20px;
              border-radius: 14px;
              border: none;
              background: linear-gradient(135deg, ${palette.accent}, #A27C49);
              color: ${palette.accentText};
              font-size: 15px;
              font-weight: 800;
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 10px;
              cursor: pointer;
              transition: transform 0.2s ease, box-shadow 0.25s ease;
            }
            .verra-login-submit:hover {
              transform: translateY(-2px);
              box-shadow: 0 14px 28px rgba(200, 169, 126, 0.28);
            }
          `}</style>

          {/* Xatolikda silkinuvchi (shake) glassmorphism karta */}
          <motion.div
            key={shakeCount}
            initial={shakeCount > 0 ? { x: 0 } : { opacity: 0, scale: 0.92, y: 24 }}
            animate={
              shakeCount > 0
                ? { x: [0, -10, 10, -8, 8, -4, 4, 0] }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={
              shakeCount > 0
                ? { duration: 0.42 }
                : { type: "spring", stiffness: 320, damping: 28 }
            }
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: 440,
              borderRadius: 28,
              background: palette.surface,
              border: `1px solid ${palette.borderStrong}`,
              boxShadow: palette.shadow,
              overflow: "hidden",
            }}
          >
            {/* Tepada nozik oltin nurli chiziq */}
            <div
              style={{
                height: 3,
                width: "100%",
                background: `linear-gradient(90deg, transparent, ${palette.accent}, transparent)`,
              }}
            />

            {/* Yopish tugmasi */}
            <button
              onClick={() => setLoginModalOpen(false)}
              aria-label="Close"
              style={{
                position: "absolute",
                top: 18,
                right: 18,
                width: 36,
                height: 36,
                borderRadius: 11,
                border: `1px solid ${palette.border}`,
                background: palette.bgSoft,
                color: palette.textMuted,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X size={18} />
            </button>

            <div style={{ padding: "34px 30px 30px" }}>
              {/* Sarlavha va qalqon ikonka */}
              <div style={{ textAlign: "center", marginBottom: 26 }}>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    margin: "0 auto 16px",
                    borderRadius: 18,
                    background: `linear-gradient(135deg, ${palette.accent}26, ${palette.accent}0A)`,
                    border: `1px solid ${palette.borderStrong}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: palette.accent,
                  }}
                >
                  <ShieldCheck size={28} />
                </div>

                <h2
                  className="font-display"
                  style={{
                    fontSize: 30,
                    fontWeight: 700,
                    lineHeight: 1.15,
                    marginBottom: 8,
                  }}
                >
                  {t.login.title}
                </h2>
                <p style={{ fontSize: 13.5, color: palette.textMuted, lineHeight: 1.5 }}>
                  {t.login.subtitle}
                </p>
              </div>

              {/* Login formasi */}
              <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
                {/* Login inputi */}
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.04em",
                      color: palette.textMuted,
                      marginBottom: 7,
                    }}
                  >
                    {t.login.username}
                  </label>
                  <div style={{ position: "relative" }}>
                    <User
                      size={17}
                      color={palette.accent}
                      style={{
                        position: "absolute",
                        left: 15,
                        top: "50%",
                        transform: "translateY(-50%)",
                        pointerEvents: "none",
                      }}
                    />
                    <input
                      autoFocus
                      required
                      type="text"
                      className="verra-login-field"
                      value={username}
                      onChange={(e) => {
                        setUsername(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="salom"
                    />
                  </div>
                </div>

                {/* Parol inputi */}
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.04em",
                      color: palette.textMuted,
                      marginBottom: 7,
                    }}
                  >
                    {t.login.password}
                  </label>
                  <div style={{ position: "relative" }}>
                    <Lock
                      size={17}
                      color={palette.accent}
                      style={{
                        position: "absolute",
                        left: 15,
                        top: "50%",
                        transform: "translateY(-50%)",
                        pointerEvents: "none",
                      }}
                    />
                    <input
                      required
                      type={showPassword ? "text" : "password"}
                      className="verra-login-field"
                      style={{ paddingRight: 46 }}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      style={{
                        position: "absolute",
                        right: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        border: "none",
                        background: "transparent",
                        color: palette.textMuted,
                        cursor: "pointer",
                        display: "flex",
                        padding: 4,
                      }}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                {/* Xatolik xabari */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      style={{
                        padding: "11px 14px",
                        borderRadius: 12,
                        background: "rgba(239, 68, 68, 0.12)",
                        border: `1px solid ${palette.danger}`,
                        color: palette.danger,
                        fontSize: 13,
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: 9,
                      }}
                    >
                      <AlertCircle size={17} style={{ flexShrink: 0 }} />
                      <span>{error}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Kirish tugmasi */}
                <button type="submit" className="verra-login-submit" style={{ marginTop: 4 }}>
                  <span>{t.login.submit}</span>
                  <ArrowRight size={17} />
                </button>
              </form>

              {/* Pastki eslatma va bir klikda to'ldirish */}
              <div
                style={{
                  marginTop: 22,
                  padding: "12px 14px",
                  borderRadius: 14,
                  background: palette.bgSoft,
                  border: `1px dashed ${palette.borderStrong}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: palette.textMuted }}>
                  <KeyRound size={15} color={palette.accent} />
                  <span>{t.login.hint}</span>
                </div>
                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  style={{
                    border: "none",
                    background: `${palette.accent}22`,
                    color: palette.accent,
                    padding: "5px 10px",
                    borderRadius: 8,
                    fontSize: 11.5,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Auto-fill
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}