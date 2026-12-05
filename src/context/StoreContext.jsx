import { createContext, useContext, useState, useEffect } from "react";

const StoreContext = createContext();

const PRODUCTS_STORAGE_KEY = "modera_mebel_products_v1";
const AUTH_STORAGE_KEY = "modera_mebel_admin_auth_v1";

// Internet bo'lmaganda yoki rasm havolasi ishlamaganda ko'rinadigan zaxira rasm
export const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23EFECE6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='26' fill='%238C7B6B'%3EMODERA MEBEL%3C/text%3E%3C/svg%3E";

// Boshlang'ich demo mahsulotlar
const INITIAL_PRODUCTS = [
  {
    id: 101,
    name: "Milano Velvet Divan",
    price: 12800000,
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",
    description:
      "Italiya baxmal matosi va tabiiy eman yog'ochidan tayyorlangan 3 o'rinli premium divan. Mehmonxona uchun zamonaviy va yumshoq tanlov.",
  },
  {
    id: 102,
    name: "Nordic Aura Kreslo",
    price: 4200000,
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80",
    description:
      "Ergonomik suyanchiq va yengil skandinaviya dizayniga ega dam olish kreslosi. O'qish burchagi va mehmonxona uchun juda qulay.",
  },
  {
    id: 103,
    name: "Verona Ovqatlanish Stoli",
    price: 8900000,
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80",
    description:
      "8 kishilik tabiiy yong'oq daraxtidan ishlangan mustahkam stol. Suv va issiqlikka chidamli mat qoplama bilan himoyalangan.",
  },
  {
    id: 104,
    name: "Siena Soft Yotoq Karavoti",
    price: 11500000,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    description:
      "Ortopedik asosli, yumshoq bosh qismiga ega ikki kishilik zamonaviy yotoq. Sokonlik va qulay uyqu uchun maxsus loyihalangan.",
  },
  {
    id: 105,
    name: "Lumina Minimal Jurnal Stoli",
    price: 3450000,
    image:
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=80",
    description:
      "Minimalist uslubdagi pastki javonli jurnal stoli. Tabiiy yog'och teksturasi har qanday zamonaviy interyerga iliqlik beradi.",
  },
  {
    id: 106,
    name: "Krona Yog'och Komod",
    price: 6700000,
    image:
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=80",
    description:
      "Yumshoq yopiluvchi (soft-close) mexanizmga ega keng sig'imli komod. Buyumlarni tartibli saqlash va xonani bezash uchun ideal.",
  },
];

// Narxni chiroyli formatlash: 12 800 000 so'm
export function formatPrice(price) {
  const num = Number(price);
  if (Number.isNaN(num)) return "0 so'm";
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

export function StoreProvider({ children }) {
  // Mahsulotlarni localStorage dan yuklash
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (error) {
      console.error("Mahsulotlarni yuklashda xatolik:", error);
    }
    return INITIAL_PRODUCTS;
  });

  // Admin sessiyasini localStorage dan yuklash
  const [isAdmin, setIsAdmin] = useState(() => {
    try {
      return localStorage.getItem(AUTH_STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  // Login modal va mahsulotni batafsil ko'rish modali holati
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Mahsulotlar o'zgarganda localStorage ga saqlash
  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch (error) {
      console.error("localStorage ga saqlashda xatolik (rasm hajmi katta bo'lishi mumkin):", error);
    }
  }, [products]);

  // Admin holatini saqlash
  useEffect(() => {
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, String(isAdmin));
    } catch (error) {
      console.error("Auth holatini saqlashda xatolik:", error);
    }
  }, [isAdmin]);

  // Login tekshiruvi: login = salom, parol = 0000
  const login = (username, password) => {
    if (username.trim().toLowerCase() === "salom" && password === "0000") {
      setIsAdmin(true);
      setIsLoginModalOpen(false);
      return { success: true };
    }
    return {
      success: false,
      message: "Login yoki parol noto'g'ri! Qayta urinib ko'ring.",
    };
  };

  const logout = () => {
    setIsAdmin(false);
  };

  // Mahsulot qo'shish (Create)
  const addProduct = (productData) => {
    const newProduct = {
      id: Date.now(),
      name: productData.name.trim(),
      price: Number(productData.price) || 0,
      image: productData.image.trim() || FALLBACK_IMAGE,
      description: productData.description.trim(),
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  // Mahsulotni tahrirlash (Update)
  const updateProduct = (id, updatedData) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              name: updatedData.name.trim(),
              price: Number(updatedData.price) || 0,
              image: updatedData.image.trim() || FALLBACK_IMAGE,
              description: updatedData.description.trim(),
            }
          : item
      )
    );
  };

  // Mahsulotni o'chirish (Delete)
  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
    if (selectedProduct && selectedProduct.id === id) {
      setSelectedProduct(null);
    }
  };

  // Demo mahsulotlarni qayta tiklash (ixtiyoriy qulaylik)
  const resetProducts = () => {
    setProducts(INITIAL_PRODUCTS);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        isAdmin,
        login,
        logout,
        addProduct,
        updateProduct,
        deleteProduct,
        resetProducts,
        isLoginModalOpen,
        openLoginModal: () => setIsLoginModalOpen(true),
        closeLoginModal: () => setIsLoginModalOpen(false),
        selectedProduct,
        setSelectedProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore faqat StoreProvider ichida ishlatilishi kerak");
  }
  return context;
}