import { useState, useRef, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  useStore,
  formatPrice,
  FALLBACK_IMAGE,
} from "../context/StoreContext";

const EMPTY_FORM = {
  name: "",
  price: "",
  image: "",
  description: "",
};

export default function Admin() {
  const {
    products,
    isAdmin,
    logout,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProducts,
    openLoginModal,
  } = useStore();

  const navigate = useNavigate();
  const formRef = useRef(null);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (text, type = "success") => {
    setToast({ text, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && prev.text === text ? null : prev));
    }, 3000);
  };

  // Statistika hisoblash
  const stats = useMemo(() => {
    const count = products.length;
    const totalValue = products.reduce(
      (sum, item) => sum + (Number(item.price) || 0),
      0
    );
    const avgPrice = count > 0 ? Math.round(totalValue / count) : 0;
    return { count, totalValue, avgPrice };
  }, [products]);

  // Qidiruv bo'yicha filtrlash
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q))
    );
  }, [products, searchQuery]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Kompyuterdan rasm yuklash (localStorage uchun Base64 formatida)
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast("Faqat rasm faylini tanlang (JPG, PNG, WEBP).", "error");
      return;
    }

    if (file.size > 1.5 * 1024 * 1024) {
      showToast(
        "Rasm hajmi 1.5 MB dan kichik bo‘lishi kerak (yoki rasm URL kiriting).",
        "error"
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: String(reader.result || "") }));
      showToast("Rasm muvaffaqiyatli yuklandi!");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || !form.description.trim()) {
      showToast("Barcha majburiy maydonlarni to‘ldiring.", "error");
      return;
    }

    if (editingId !== null) {
      updateProduct(editingId, form);
      showToast(`"${form.name.trim()}" muvaffaqiyatli yangilandi!`);
      setEditingId(null);
    } else {
      addProduct(form);
      showToast(`"${form.name.trim()}" katalogga qo‘shildi!`);
    }

    setForm(EMPTY_FORM);
  };

  const handleEditStart = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name || "",
      price: String(product.price ?? ""),
      image: product.image || "",
      description: product.description || "",
    });
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deleteProduct(deleteTarget.id);
    if (editingId === deleteTarget.id) {
      setEditingId(null);
      setForm(EMPTY_FORM);
    }
    showToast(`"${deleteTarget.name}" o‘chirildi.`, "info");
    setDeleteTarget(null);
  };

  const handleResetDemo = () => {
    if (
      window.confirm(
        "Barcha o‘zgarishlar bekor qilinib, boshlang‘ich demo mahsulotlar tiklansinmi?"
      )
    ) {
      resetProducts();
      setEditingId(null);
      setForm(EMPTY_FORM);
      showToast("Boshlang‘ich demo mahsulotlar qayta tiklandi!");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Agar admin sifatida kirilmagan bo'lsa, himoya ekrani ko'rsatiladi
  if (!isAdmin) {
    return (
      <>
        <style>{`
          .modera-adm-lock {
            min-height: calc(100vh - 140px);
            padding: 136px 20px 60px;
            display: grid;
            place-items: center;
          }

          .modera-adm-lock-card {
            width: 100%;
            max-width: 470px;
            background: #ffffff;
            border-radius: 32px;
            padding: 46px 36px;
            text-align: center;
            border: 1px solid rgba(166, 124, 82, 0.24);
            box-shadow: 0 28px 64px rgba(28, 25, 23, 0.1);
            animation: moderaAdmPop 0.45s cubic-bezier(0.22, 1, 0.36, 1);
          }

          .modera-adm-lock-icon {
            width: 72px;
            height: 72px;
            border-radius: 22px;
            background: linear-gradient(135deg, #1c1917 0%, #3a3028 100%);
            color: #e7d5be;
            display: grid;
            place-items: center;
            margin: 0 auto 22px;
            box-shadow: 0 14px 28px rgba(28, 25, 23, 0.2);
          }

          .modera-adm-lock-card h1 {
            font-size: 26px;
            font-weight: 800;
            color: #1c1917;
            margin: 0 0 10px;
          }

          .modera-adm-lock-card p {
            font-size: 14.5px;
            line-height: 1.65;
            color: #78716c;
            margin: 0 0 28px;
          }

          .modera-adm-lock-actions {
            display: flex;
            flex-direction: column;
            gap: 10px;
          }

          .modera-adm-lock-primary {
            padding: 14px 24px;
            border-radius: 14px;
            border: none;
            background: #1c1917;
            color: #faf8f5;
            font-size: 15px;
            font-weight: 700;
            cursor: pointer;
            font-family: inherit;
            transition: all 0.25s ease;
          }

          .modera-adm-lock-primary:hover {
            background: #a67c52;
            transform: translateY(-2px);
          }

          .modera-adm-lock-secondary {
            padding: 13px 24px;
            border-radius: 14px;
            border: 1.5px solid #e7e2da;
            background: #faf8f5;
            color: #44403c;
            font-size: 14px;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.25s ease;
          }

          .modera-adm-lock-secondary:hover {
            border-color: #1c1917;
            color: #1c1917;
          }

          @keyframes moderaAdmPop {
            from {
              opacity: 0;
              transform: translateY(20px) scale(0.96);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
        `}</style>

        <div className="modera-adm-lock">
          <div className="modera-adm-lock-card">
            <div className="modera-adm-lock-icon">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h1>Admin panel himoyalangan</h1>
            <p>
              Mahsulotlarni boshqarish uchun avval administrator login va paroli
              orqali tizimga kiring.
            </p>
            <div className="modera-adm-lock-actions">
              <button
                type="button"
                className="modera-adm-lock-primary"
                onClick={openLoginModal}
              >
                Admin sifatida kirish
              </button>
              <Link to="/" className="modera-adm-lock-secondary">
                ← Bosh sahifaga qaytish
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`
        .modera-adm {
          padding: 122px 24px 48px;
          max-width: 1240px;
          margin: 0 auto;
        }

        /* HEADER */
        .modera-adm-hero {
          position: relative;
          border-radius: 30px;
          background: linear-gradient(135deg, #1c1917 0%, #2f2822 100%);
          color: #faf8f5;
          padding: 36px 38px;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
          overflow: hidden;
          box-shadow: 0 24px 52px rgba(28, 25, 23, 0.16);
          animation: moderaAdmRise 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .modera-adm-hero::before {
          content: "";
          position: absolute;
          top: -80px;
          right: -60px;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(166, 124, 82, 0.34) 0%,
            rgba(166, 124, 82, 0) 70%
          );
          pointer-events: none;
        }

        .modera-adm-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(34, 197, 94, 0.16);
          border: 1px solid rgba(34, 197, 94, 0.32);
          color: #86efac;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .modera-adm-badge-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #22c55e;
        }

        .modera-adm-title {
          font-size: clamp(26px, 3.6vw, 38px);
          font-weight: 800;
          margin: 0 0 6px;
          letter-spacing: -0.7px;
        }

        .modera-adm-sub {
          font-size: 14.5px;
          color: #d6d3d1;
          margin: 0;
        }

        .modera-adm-header-btns {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .modera-adm-top-btn {
          padding: 11px 18px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.08);
          color: #faf8f5;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          font-family: inherit;
          transition: all 0.25s ease;
        }

        .modera-adm-top-btn:hover {
          background: rgba(255, 255, 255, 0.16);
          transform: translateY(-2px);
        }

        .modera-adm-top-btn.danger:hover {
          background: #dc2626;
          border-color: #dc2626;
        }

        /* KPI STATS */
        .modera-adm-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 28px;
        }

        .modera-adm-stat-card {
          background: #ffffff;
          border-radius: 22px;
          padding: 22px 24px;
          border: 1px solid rgba(28, 25, 23, 0.08);
          box-shadow: 0 10px 26px rgba(28, 25, 23, 0.03);
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .modera-adm-stat-card:hover {
          transform: translateY(-3px);
          border-color: rgba(166, 124, 82, 0.35);
        }

        .modera-adm-stat-lbl {
          display: block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.9px;
          text-transform: uppercase;
          color: #a8a29e;
          margin-bottom: 8px;
        }

        .modera-adm-stat-val {
          font-size: 24px;
          font-weight: 800;
          color: #1c1917;
          letter-spacing: -0.4px;
        }

        /* MAIN WORKSPACE */
        .modera-adm-workspace {
          display: grid;
          grid-template-columns: 420px 1fr;
          gap: 28px;
          align-items: start;
        }

        /* FORM PANEL */
        .modera-adm-form-card {
          position: sticky;
          top: 96px;
          background: #ffffff;
          border-radius: 28px;
          padding: 28px;
          border: 1.5px solid rgba(28, 25, 23, 0.08);
          box-shadow: 0 14px 36px rgba(28, 25, 23, 0.05);
          transition: border-color 0.3s ease;
        }

        .modera-adm-form-card.editing {
          border-color: #a67c52;
          box-shadow: 0 18px 42px rgba(166, 124, 82, 0.16);
        }

        .modera-adm-form-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 20px;
        }

        .modera-adm-form-title {
          font-size: 20px;
          font-weight: 800;
          color: #1c1917;
          margin: 0;
        }

        .modera-adm-mode-pill {
          padding: 5px 11px;
          border-radius: 999px;
          font-size: 11.5px;
          font-weight: 700;
          background: #f3efe9;
          color: #8c6239;
        }

        .modera-adm-mode-pill.edit {
          background: #fef3c7;
          color: #b45309;
        }

        .modera-adm-field {
          margin-bottom: 16px;
        }

        .modera-adm-label-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .modera-adm-label {
          font-size: 13px;
          font-weight: 600;
          color: #44403c;
        }

        .modera-adm-price-hint {
          font-size: 12px;
          font-weight: 700;
          color: #a67c52;
        }

        .modera-adm-input,
        .modera-adm-textarea {
          width: 100%;
          padding: 12px 14px;
          border-radius: 13px;
          border: 1.5px solid #e7e2da;
          background: #faf8f5;
          color: #1c1917;
          font-size: 14px;
          font-family: inherit;
          outline: none;
          transition: border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }

        .modera-adm-input:focus,
        .modera-adm-textarea:focus {
          background: #ffffff;
          border-color: #a67c52;
          box-shadow: 0 0 0 4px rgba(166, 124, 82, 0.14);
        }

        .modera-adm-textarea {
          min-height: 98px;
          resize: vertical;
        }

        .modera-adm-upload-row {
          display: flex;
          gap: 8px;
          margin-top: 8px;
        }

        .modera-adm-upload-btn {
          flex: 1;
          padding: 9px 12px;
          border-radius: 11px;
          border: 1.5px dashed rgba(166, 124, 82, 0.45);
          background: #faf8f5;
          color: #8c6239;
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.22s ease;
        }

        .modera-adm-upload-btn:hover {
          background: rgba(166, 124, 82, 0.1);
          border-color: #a67c52;
        }

        .modera-adm-clear-img {
          padding: 9px 12px;
          border-radius: 11px;
          border: 1px solid #e7e2da;
          background: #ffffff;
          color: #78716c;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .modera-adm-clear-img:hover {
          color: #dc2626;
          border-color: #fecaca;
        }

        /* LIVE IMAGE PREVIEW */
        .modera-adm-preview {
          margin-bottom: 18px;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid #ece7df;
          background: #f5f1eb;
          aspect-ratio: 16 / 9;
          position: relative;
        }

        .modera-adm-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .modera-adm-preview-tag {
          position: absolute;
          bottom: 10px;
          left: 10px;
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(28, 25, 23, 0.78);
          color: #faf8f5;
          font-size: 11px;
          font-weight: 600;
        }

        .modera-adm-form-actions {
          display: flex;
          gap: 10px;
        }

        .modera-adm-submit {
          flex: 1;
          padding: 14px 18px;
          border-radius: 14px;
          border: none;
          background: linear-gradient(135deg, #1c1917 0%, #3a3028 100%);
          color: #faf8f5;
          font-size: 14.5px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.25s ease;
          box-shadow: 0 12px 24px rgba(28, 25, 23, 0.16);
        }

        .modera-adm-submit:hover {
          background: linear-gradient(135deg, #a67c52 0%, #8c6239 100%);
          transform: translateY(-2px);
        }

        .modera-adm-cancel {
          padding: 14px 16px;
          border-radius: 14px;
          border: 1.5px solid #e7e2da;
          background: #ffffff;
          color: #57534e;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.22s ease;
        }

        .modera-adm-cancel:hover {
          border-color: #1c1917;
          color: #1c1917;
        }

        /* LIST PANEL */
        .modera-adm-list-card {
          background: #ffffff;
          border-radius: 28px;
          padding: 26px;
          border: 1px solid rgba(28, 25, 23, 0.08);
          box-shadow: 0 14px 36px rgba(28, 25, 23, 0.04);
        }

        .modera-adm-list-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }

        .modera-adm-list-title {
          font-size: 20px;
          font-weight: 800;
          color: #1c1917;
          margin: 0;
        }

        .modera-adm-search {
          padding: 10px 14px;
          border-radius: 12px;
          border: 1.5px solid #e7e2da;
          background: #faf8f5;
          font-size: 13.5px;
          font-family: inherit;
          color: #1c1917;
          min-width: 220px;
          outline: none;
          transition: border-color 0.25s ease, background 0.25s ease;
        }

        .modera-adm-search:focus {
          background: #ffffff;
          border-color: #a67c52;
        }

        .modera-adm-items {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .modera-adm-item {
          display: grid;
          grid-template-columns: 96px 1fr auto;
          align-items: center;
          gap: 18px;
          padding: 14px;
          border-radius: 20px;
          border: 1.5px solid #f0ece5;
          background: #faf8f5;
          transition: all 0.25s ease;
          animation: moderaAdmRise 0.35s ease backwards;
        }

        .modera-adm-item:hover {
          background: #ffffff;
          border-color: rgba(166, 124, 82, 0.35);
          box-shadow: 0 10px 26px rgba(28, 25, 23, 0.06);
        }

        .modera-adm-item.active-edit {
          background: #fffbeb;
          border-color: #d97706;
        }

        .modera-adm-thumb {
          width: 96px;
          height: 78px;
          border-radius: 14px;
          overflow: hidden;
          background: #efece6;
          flex-shrink: 0;
        }

        .modera-adm-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .modera-adm-item-info {
          min-width: 0;
        }

        .modera-adm-item-name {
          font-size: 16px;
          font-weight: 800;
          color: #1c1917;
          margin: 0 0 4px;
        }

        .modera-adm-item-price {
          font-size: 14px;
          font-weight: 700;
          color: #a67c52;
          margin: 0 0 6px;
        }

        .modera-adm-item-desc {
          font-size: 13px;
          color: #78716c;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          line-height: 1.45;
        }

        .modera-adm-row-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .modera-adm-btn-edit,
        .modera-adm-btn-del {
          padding: 8px 14px;
          border-radius: 10px;
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          border: 1px solid transparent;
          transition: all 0.22s ease;
          white-space: nowrap;
        }

        .modera-adm-btn-edit {
          background: #ffffff;
          border-color: #e7e2da;
          color: #1c1917;
        }

        .modera-adm-btn-edit:hover {
          background: #1c1917;
          border-color: #1c1917;
          color: #faf8f5;
        }

        .modera-adm-btn-del {
          background: #fef2f2;
          border-color: #fecaca;
          color: #dc2626;
        }

        .modera-adm-btn-del:hover {
          background: #dc2626;
          border-color: #dc2626;
          color: #ffffff;
        }

        .modera-adm-empty {
          text-align: center;
          padding: 46px 20px;
          color: #78716c;
          font-size: 14.5px;
          border-radius: 20px;
          border: 1px dashed rgba(166, 124, 82, 0.35);
          background: #faf8f5;
        }

        /* DELETE CONFIRM MODAL */
        .modera-adm-confirm-bg {
          position: fixed;
          inset: 0;
          z-index: 1250;
          background: rgba(20, 17, 15, 0.58);
          backdrop-filter: blur(8px);
          display: grid;
          place-items: center;
          padding: 20px;
          animation: moderaAdmFade 0.2s ease;
        }

        .modera-adm-confirm-box {
          width: 100%;
          max-width: 400px;
          background: #ffffff;
          border-radius: 26px;
          padding: 30px 26px;
          text-align: center;
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.3);
          animation: moderaAdmPop 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modera-adm-confirm-icon {
          width: 56px;
          height: 56px;
          border-radius: 18px;
          background: #fef2f2;
          color: #dc2626;
          font-size: 24px;
          display: grid;
          place-items: center;
          margin: 0 auto 16px;
        }

        .modera-adm-confirm-box h3 {
          font-size: 20px;
          font-weight: 800;
          color: #1c1917;
          margin: 0 0 8px;
        }

        .modera-adm-confirm-box p {
          font-size: 14px;
          color: #57534e;
          margin: 0 0 24px;
          line-height: 1.55;
        }

        .modera-adm-confirm-btns {
          display: flex;
          gap: 10px;
        }

        .modera-adm-confirm-cancel {
          flex: 1;
          padding: 12px 16px;
          border-radius: 12px;
          border: 1.5px solid #e7e2da;
          background: #ffffff;
          color: #44403c;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
        }

        .modera-adm-confirm-del {
          flex: 1;
          padding: 12px 16px;
          border-radius: 12px;
          border: none;
          background: #dc2626;
          color: #ffffff;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
        }

        .modera-adm-confirm-del:hover {
          background: #b91c1c;
        }

        /* TOAST */
        .modera-adm-toast {
          position: fixed;
          right: 24px;
          bottom: 24px;
          z-index: 1300;
          padding: 14px 20px;
          border-radius: 16px;
          background: #1c1917;
          color: #faf8f5;
          font-size: 14px;
          font-weight: 600;
          box-shadow: 0 20px 44px rgba(0, 0, 0, 0.28);
          display: flex;
          align-items: center;
          gap: 10px;
          animation: moderaAdmToastIn 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modera-adm-toast.error {
          background: #b91c1c;
        }

        .modera-adm-toast.info {
          background: #44403c;
        }

        @keyframes moderaAdmRise {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes moderaAdmFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes moderaAdmToastIn {
          from {
            opacity: 0;
            transform: translateY(16px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 1040px) {
          .modera-adm-workspace {
            grid-template-columns: 1fr;
          }
          .modera-adm-form-card {
            position: static;
          }
        }

        @media (max-width: 680px) {
          .modera-adm {
            padding: 102px 16px 36px;
          }
          .modera-adm-hero {
            padding: 28px 22px;
          }
          .modera-adm-stats {
            grid-template-columns: 1fr;
          }
          .modera-adm-item {
            grid-template-columns: 1fr;
          }
          .modera-adm-thumb {
            width: 100%;
            height: 170px;
          }
          .modera-adm-row-actions {
            flex-direction: row;
          }
          .modera-adm-btn-edit,
          .modera-adm-btn-del {
            flex: 1;
          }
          .modera-adm-search {
            width: 100%;
          }
        }
      `}</style>

      <div className="modera-adm">
        {/* TOP HEADER */}
        <section className="modera-adm-hero">
          <div>
            <span className="modera-adm-badge">
              <span className="modera-adm-badge-dot" />
              Administrator: salom
            </span>
            <h1 className="modera-adm-title">MODERA Admin Panel</h1>
            <p className="modera-adm-sub">
              Mahsulotlarni qo‘shing, tahrirlang yoki o‘chiring — barcha o‘zgarishlar
              localhost (localStorage) da avtomatik saqlanadi.
            </p>
          </div>

          <div className="modera-adm-header-btns">
            <Link to="/catalog" className="modera-adm-top-btn">
              Katalogni ko‘rish ↗
            </Link>
            <button
              type="button"
              className="modera-adm-top-btn"
              onClick={handleResetDemo}
            >
              Demo tiklash
            </button>
            <button
              type="button"
              className="modera-adm-top-btn danger"
              onClick={handleLogout}
            >
              Chiqish
            </button>
          </div>
        </section>

        {/* KPI CARDS */}
        <section className="modera-adm-stats">
          <div className="modera-adm-stat-card">
            <span className="modera-adm-stat-lbl">Jami mahsulotlar</span>
            <span className="modera-adm-stat-val">{stats.count} ta</span>
          </div>
          <div className="modera-adm-stat-card">
            <span className="modera-adm-stat-lbl">O‘rtacha narx</span>
            <span className="modera-adm-stat-val">
              {formatPrice(stats.avgPrice)}
            </span>
          </div>
          <div className="modera-adm-stat-card">
            <span className="modera-adm-stat-lbl">Katalog umumiy qiymati</span>
            <span className="modera-adm-stat-val">
              {formatPrice(stats.totalValue)}
            </span>
          </div>
        </section>

        {/* WORKSPACE: FORM + PRODUCT LIST */}
        <section className="modera-adm-workspace">
          {/* ADD / EDIT FORM */}
          <div
            ref={formRef}
            className={`modera-adm-form-card ${
              editingId !== null ? "editing" : ""
            }`}
          >
            <div className="modera-adm-form-head">
              <h2 className="modera-adm-form-title">
                {editingId !== null
                  ? "Mahsulotni tahrirlash"
                  : "Yangi mahsulot qo‘shish"}
              </h2>
              <span
                className={`modera-adm-mode-pill ${
                  editingId !== null ? "edit" : ""
                }`}
              >
                {editingId !== null ? "Tahrirlash" : "Yangi"}
              </span>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modera-adm-field">
                <div className="modera-adm-label-row">
                  <label className="modera-adm-label" htmlFor="adm-name">
                    Mahsulot nomi *
                  </label>
                </div>
                <input
                  id="adm-name"
                  name="name"
                  type="text"
                  className="modera-adm-input"
                  placeholder="Masalan: Roma Premium Divan"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="modera-adm-field">
                <div className="modera-adm-label-row">
                  <label className="modera-adm-label" htmlFor="adm-price">
                    Narxi (so‘mda) *
                  </label>
                  {form.price && (
                    <span className="modera-adm-price-hint">
                      {formatPrice(form.price)}
                    </span>
                  )}
                </div>
                <input
                  id="adm-price"
                  name="price"
                  type="number"
                  min="0"
                  step="1000"
                  className="modera-adm-input"
                  placeholder="Masalan: 9500000"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="modera-adm-field">
                <div className="modera-adm-label-row">
                  <label className="modera-adm-label" htmlFor="adm-image">
                    Mahsulot rasmi (URL yoki fayl)
                  </label>
                </div>
                <input
                  id="adm-image"
                  name="image"
                  type="text"
                  className="modera-adm-input"
                  placeholder="https://... rasm havolasi"
                  value={form.image}
                  onChange={handleChange}
                />

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleFileUpload}
                />

                <div className="modera-adm-upload-row">
                  <button
                    type="button"
                    className="modera-adm-upload-btn"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    + Kompyuterdan rasm yuklash
                  </button>
                  {form.image && (
                    <button
                      type="button"
                      className="modera-adm-clear-img"
                      onClick={() => setForm((prev) => ({ ...prev, image: "" }))}
                    >
                      Tozalash
                    </button>
                  )}
                </div>
              </div>

              <div className="modera-adm-preview">
                <img
                  src={form.image.trim() || FALLBACK_IMAGE}
                  alt="Rasm ko‘rinishi"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
                <span className="modera-adm-preview-tag">
                  Jonli rasm ko‘rinishi
                </span>
              </div>

              <div className="modera-adm-field">
                <div className="modera-adm-label-row">
                  <label className="modera-adm-label" htmlFor="adm-desc">
                    Mahsulot izohi *
                  </label>
                </div>
                <textarea
                  id="adm-desc"
                  name="description"
                  className="modera-adm-textarea"
                  placeholder="Materiali, o‘lchami va asosiy afzalliklari haqida yozing..."
                  value={form.description}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="modera-adm-form-actions">
                <button type="submit" className="modera-adm-submit">
                  {editingId !== null
                    ? "O‘zgarishlarni saqlash"
                    : "Mahsulot qo‘shish"}
                </button>
                {editingId !== null && (
                  <button
                    type="button"
                    className="modera-adm-cancel"
                    onClick={handleCancelEdit}
                  >
                    Bekor
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* PRODUCTS MANAGEMENT LIST */}
          <div className="modera-adm-list-card">
            <div className="modera-adm-list-top">
              <h2 className="modera-adm-list-title">
                Mahsulotlar ro‘yxati ({filteredProducts.length})
              </h2>
              <input
                type="text"
                className="modera-adm-search"
                placeholder="Ro‘yxatdan qidirish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {filteredProducts.length > 0 ? (
              <div className="modera-adm-items">
                {filteredProducts.map((item) => (
                  <div
                    key={item.id}
                    className={`modera-adm-item ${
                      editingId === item.id ? "active-edit" : ""
                    }`}
                  >
                    <div className="modera-adm-thumb">
                      <img
                        src={item.image || FALLBACK_IMAGE}
                        alt={item.name}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />
                    </div>

                    <div className="modera-adm-item-info">
                      <h3 className="modera-adm-item-name">{item.name}</h3>
                      <p className="modera-adm-item-price">
                        {formatPrice(item.price)}
                      </p>
                      <p className="modera-adm-item-desc">
                        {item.description || "Izoh kiritilmagan."}
                      </p>
                    </div>

                    <div className="modera-adm-row-actions">
                      <button
                        type="button"
                        className="modera-adm-btn-edit"
                        onClick={() => handleEditStart(item)}
                      >
                        Tahrirlash
                      </button>
                      <button
                        type="button"
                        className="modera-adm-btn-del"
                        onClick={() => setDeleteTarget(item)}
                      >
                        O‘chirish
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="modera-adm-empty">
                {products.length === 0
                  ? "Hozircha birorta mahsulot yo‘q. Chap tomondagi forma orqali birinchi mahsulotni qo‘shing."
                  : "Qidiruv so‘ziga mos mahsulot topilmadi."}
              </div>
            )}
          </div>
        </section>

        {/* DELETE CONFIRMATION MODAL */}
        {deleteTarget && (
          <div
            className="modera-adm-confirm-bg"
            onClick={(e) => {
              if (e.target === e.currentTarget) setDeleteTarget(null);
            }}
          >
            <div className="modera-adm-confirm-box" role="dialog" aria-modal="true">
              <div className="modera-adm-confirm-icon">🗑</div>
              <h3>Mahsulotni o‘chirish</h3>
              <p>
                <strong>{deleteTarget.name}</strong> mahsulotini katalogdan
                butunlay o‘chirib tashlamoqchimisiz?
              </p>
              <div className="modera-adm-confirm-btns">
                <button
                  type="button"
                  className="modera-adm-confirm-cancel"
                  onClick={() => setDeleteTarget(null)}
                >
                  Bekor qilish
                </button>
                <button
                  type="button"
                  className="modera-adm-confirm-del"
                  onClick={handleConfirmDelete}
                >
                  Ha, o‘chirish
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TOAST NOTIFICATION */}
        {toast && (
          <div key={toast.id} className={`modera-adm-toast ${toast.type}`}>
            <span>{toast.type === "error" ? "⚠" : "✓"}</span>
            <span>{toast.text}</span>
          </div>
        )}
      </div>
    </>
  );
}