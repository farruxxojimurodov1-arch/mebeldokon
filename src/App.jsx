import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { StoreProvider } from "./context/StoreContext";
import Navbar from "./components/Navbar";
import LoginModal from "./components/LoginModal";
import { ProductDetailModal } from "./components/ProductCard";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";

// Har safar sahifa almashganda ekran tepasiga yumshoq qaytarish
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

// Sahifa almashganda kirish animatsiyasini ishga tushiruvchi wrapper
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <main key={location.pathname} className="modera-page-transition">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,600;1,700&display=swap');

          *, *::before, *::after {
            box-sizing: border-box;
          }

          html {
            scroll-behavior: smooth;
          }

          body {
            margin: 0;
            padding: 0;
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: #faf8f5;
            color: #1c1917;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            overflow-x: hidden;
          }

          /* Vite standart App.css yoki index.css stillarini bekor qilish */
          #root {
            width: 100%;
            max-width: 100%;
            margin: 0;
            padding: 0;
            text-align: left;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
          }

          .modera-app-shell {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            background:
              radial-gradient(circle at 12% 8%, rgba(166, 124, 82, 0.08) 0%, rgba(166, 124, 82, 0) 36%),
              radial-gradient(circle at 88% 18%, rgba(214, 177, 135, 0.09) 0%, rgba(214, 177, 135, 0) 38%),
              #faf8f5;
          }

          .modera-page-transition {
            flex: 1;
            animation: moderaPageEnter 0.42s cubic-bezier(0.22, 1, 0.36, 1);
          }

          @keyframes moderaPageEnter {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          /* Tanlangan matn va scrollbar ko'rinishi */
          ::selection {
            background: rgba(166, 124, 82, 0.25);
            color: #1c1917;
          }

          ::-webkit-scrollbar {
            width: 10px;
          }

          ::-webkit-scrollbar-track {
            background: #f3efe9;
          }

          ::-webkit-scrollbar-thumb {
            background: #c7b8a8;
            border-radius: 999px;
            border: 2px solid #f3efe9;
          }

          ::-webkit-scrollbar-thumb:hover {
            background: #a67c52;
          }
        `}</style>

        <ScrollToTop />

        <div className="modera-app-shell">
          <Navbar />
          <AnimatedRoutes />
          <Footer />
          <LoginModal />
          <ProductDetailModal />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}