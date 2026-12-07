import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info } from "lucide-react";

import { StoreProvider, useStore } from "./context/StoreContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoginModal from "./components/LoginModal";

import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";

// Har safar boshqa sahifaga o'tilganda ekranni tepaga qaytaruvchi komponent
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
};

// Sahifalararo almashish animatsiyasi uchun qobiq (wrapper)
const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

// Asosiy ilova qobig'i (StoreContext ichida ishlashi uchun ajratilgan)
const AppShell = () => {
  const { palette, theme, toast } = useStore();
  const location = useLocation();

  // Admin panel sahifasida do'kon Navbar va Footer ko'rinmaydi (alohida tizim)
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: palette.bg,
        color: palette.text,
        transition: "background-color 0.35s ease, color 0.35s ease",
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
        overflowX: "hidden",
      }}
    >
      {/* Barcha global CSS stillari JSX ichida yozilgan */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html, body {
          background-color: ${palette.bg};
          color: ${palette.text};
          scroll-behavior: smooth;
          -webkit-font-smoothing: antialiased;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button, input, textarea, select {
          font-family: inherit;
        }

        /* Chiroyli arxitekturaviy sarlavha shrifti */
        .font-display {
          font-family: 'Cormorant Garamond', Georgia, serif;
          letter-spacing: -0.02em;
        }

        /* Zamonaviy scrollbar dizayni */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background: ${palette.bg};
        }
        ::-webkit-scrollbar-thumb {
          background: ${theme === "dark" ? "#2A2A32" : "#CFCAC0"};
          border-radius: 99px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: ${palette.accent};
        }

        /* Konteyner va moslashuvchan (responsive) yordamchi klasslar */
        .verra-container {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 24px;
        }

        @media (max-width: 768px) {
          .verra-container {
            padding: 0 16px;
          }
          .hide-mobile {
            display: none !important;
          }
        }

        @media (min-width: 769px) {
          .show-mobile-only {
            display: none !important;
          }
        }
      `}</style>

      <ScrollToTop />

      {/* Do'kon navigatsiyasi (faqat oddiy sahifalarda) */}
      {!isAdminRoute && <Navbar />}

      {/* Sahifalar marshrutizatsiyasi (5 ta landing + 1 ta Admin) */}
      <main style={{ minHeight: isAdminRoute ? "100vh" : "calc(100vh - 80px)" }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <Home />
                </PageTransition>
              }
            />
            <Route
              path="/catalog"
              element={
                <PageTransition>
                  <Catalog />
                </PageTransition>
              }
            />
            <Route
              path="/services"
              element={
                <PageTransition>
                  <Services />
                </PageTransition>
              }
            />
            <Route
              path="/about"
              element={
                <PageTransition>
                  <About />
                </PageTransition>
              }
            />
            <Route
              path="/contact"
              element={
                <PageTransition>
                  <Contact />
                </PageTransition>
              }
            />
            <Route
              path="/admin"
              element={
                <PageTransition>
                  <Admin />
                </PageTransition>
              }
            />
            {/* Noma'lum manzil kiritilsa bosh sahifaga yo'naltirish */}
            <Route
              path="*"
              element={
                <PageTransition>
                  <Home />
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Do'kon footeri (faqat oddiy sahifalarda) */}
      {!isAdminRoute && <Footer />}

      {/* Global Login Modal oynasi (salom / 0000) */}
      <LoginModal />

      {/* Global suzuvchi bildirishnoma (Toast Notification) */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            style={{
              position: "fixed",
              bottom: 24,
              right: 24,
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "14px 20px",
              borderRadius: 16,
              background: palette.surfaceGlass,
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              border: `1px solid ${
                toast.type === "error"
                  ? palette.danger
                  : toast.type === "info"
                  ? palette.accent
                  : palette.success
              }`,
              boxShadow: palette.shadow,
              color: palette.text,
              fontSize: 14,
              fontWeight: 600,
              maxWidth: "calc(100vw - 48px)",
            }}
          >
            {toast.type === "error" ? (
              <AlertCircle size={20} color={palette.danger} />
            ) : toast.type === "info" ? (
              <Info size={20} color={palette.accent} />
            ) : (
              <CheckCircle2 size={20} color={palette.success} />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </BrowserRouter>
  );
}