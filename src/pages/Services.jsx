import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Ruler,
  Truck,
  Sparkles,
  Layers,
  ShieldCheck,
  Check,
  Send,
  Clock,
  Calculator,
  Paintbrush,
  ArrowRight,
  Phone,
} from "lucide-react";
import { useStore } from "../context/StoreContext";

// Xizmatlar sahifasi uchun 3 tildagi (UZ / RU / EN) to'liq matnlar
const SERVICES_TEXT = {
  uz: {
    eyebrow: "BESPOKE STUDIO • VERRA ARXITEKTURA",
    title: "Shaxsiy loyiha va mukammal xizmat",
    subtitle:
      "Biz shunchaki mebel sotmaymiz — xonangiz me'morchiligiga mos individual o'lcham, 3D vizualizatsiya va kalit topshirish xizmatini taqdim etamiz.",
    services: [
      {
        id: "3d",
        icon: Compass,
        tag: "BEPUL BONUS",
        title: "3D Interyer Vizualizatsiya",
        desc: "Xonangizga mebellar qanday tushishini buyurtmadan oldin fotorealistik 3D renderlarda ko'rib chiqing.",
        points: [
          "Lazerli aniq o'lchov olish",
          "2 xil rang va joylashuv varianti",
          "Yoritish va tekstura uyg'unligi",
        ],
      },
      {
        id: "bespoke",
        icon: Ruler,
        tag: "INDIVIDUAL",
        title: "Maxsus O'lchamda Ishlab Chiqarish",
        desc: "Har bir divan, stol yoki shkafni xonangiz o'lchamiga, italyan matosi va yog'och rangiga moslab tayyorlaymiz.",
        points: [
          "120+ italyan bukle, baxmal va charm",
          "Tabiiy eman, yong'oq va travertin",
          "Millimetrgacha aniq muhandislik",
        ],
      },
      {
        id: "delivery",
        icon: Truck,
        tag: "WHITE-GLOVE",
        title: "VIP Yetkazish va O'rnatish",
        desc: "Mebellarni maxsus yumshoq qadoqda uyingizgacha olib boramiz, qavatga ko'taramiz va toza holda o'rnatib beramiz.",
        points: [
          "Toshkent bo'ylab bepul yetkazish",
          "Tajribali ustalar tomonidan yig'ish",
          "Qadoqlarni to'liq olib chiqib ketish",
        ],
      },
      {
        id: "care",
        icon: Paintbrush,
        tag: "5 YIL KAFOLAT",
        title: "Servis va Restavratsiya",
        desc: "Xariddan keyin ham siz bilanmiz — yog'och parvarishi, mato almashtirish va mexanizm sozlash xizmatlari.",
        points: [
          "5 yillik karkas va mexanizm kafolati",
          "Mato va qoplamani yangilash",
          "Shaxsiy servis menejeri",
        ],
      },
    ],
    calcEyebrow: "INTERAKTIV KALKULYATOR",
    calcTitle: "Loyihangiz byudjetini soniyalarda hisoblang",
    calcSub:
      "Xona turi, maydoni va material darajasini tanlang — tizim taxminiy narx va tayyorlash muddatini chiqaradi.",
    roomLabel: "1. Xona turini tanlang",
    rooms: [
      { id: "living", label: "Mehmonxona", base: 2400 },
      { id: "bedroom", label: "Yotoqxona", base: 2100 },
      { id: "dining", label: "Ovqatlanish", base: 1800 },
      { id: "full", label: "Butun kvartira", base: 5800 },
    ],
    areaLabel: "2. Xona maydoni",
    tierLabel: "3. Material darajasi",
    tiers: [
      { id: "standard", label: "Essential", sub: "Eman & sifatli mato", mult: 1 },
      { id: "signature", label: "Signature", sub: "Yong'oq & italyan bukle", mult: 1.35 },
      { id: "reserve", label: "Reserve VIP", sub: "Travertin & tabiiy charm", mult: 1.75 },
    ],
    include3d: "Fotorealistik 3D loyiha qo'shish (+$250)",
    estimateLabel: "Taxminiy loyiha qiymati",
    timelineLabel: "Tayyorlash muddati",
    days: "ish kuni",
    phoneLabel: "Telefon raqamingiz (hisob-kitobni Telegramga yuborish)",
    nameLabel: "Ismingiz",
    submitCalc: "Hisob-kitobni Telegramga yuborish",
    sentSuccess: "Loyiha hisob-kitobi Telegram botga yuborildi!",
    processEyebrow: "QANDAY ISHLAYMIZ",
    processTitle: "G'oyadan tayyor interyergacha 4 qadam",
    steps: [
      {
        num: "01",
        title: "Konsultatsiya va O'lchov",
        desc: "Dizaynerimiz uyingizga borib aniq o'lchov oladi va materiallar katalogini ko'rsatadi.",
      },
      {
        num: "02",
        title: "3D Loyiha va Smeta",
        desc: "3 kun ichida fotorealistik vizualizatsiya, chizmalar va yakuniy narx tasdiqlanadi.",
      },
      {
        num: "03",
        title: "Ustaxonada Yaratish",
        desc: "Har bir detal o'z ustaxonamizda 4 bosqichli sifat nazoratidan o'tib tayyorlanadi.",
      },
      {
        num: "04",
        title: "O'rnatish va Kafolat",
        desc: "Belgilangan kuni uyingizda yig'ib beramiz va 5 yillik rasmiy kafolat sertifikatini topshiramiz.",
      },
    ],
  },
  ru: {
    eyebrow: "BESPOKE STUDIO • АРХИТЕКТУРА VERRA",
    title: "Индивидуальный проект и премиальный сервис",
    subtitle:
      "Мы не просто продаем мебель — мы проектируем пространства под ваши размеры с 3D-визуализацией и установкой под ключ.",
    services: [
      {
        id: "3d",
        icon: Compass,
        tag: "БЕСПЛАТНЫЙ БОНУС",
        title: "3D Визуализация Интерьера",
        desc: "Увидьте, как мебель впишется в вашу квартиру на фотореалистичных 3D-рендерах еще до производства.",
        points: [
          "Точный лазерный замер помещения",
          "2 варианта цвета и планировки",
          "Подбор света и фактур",
        ],
      },
      {
        id: "bespoke",
        icon: Ruler,
        tag: "ИНДИВИДУАЛЬНО",
        title: "Производство по Размерам",
        desc: "Изготовим любой диван, стол или комод точно под вашу планировку из итальянских тканей и массива дерева.",
        points: [
          "120+ видов букле, велюра и кожи",
          "Массив дуба, ореха и травертин",
          "Инженерная точность до миллиметра",
        ],
      },
      {
        id: "delivery",
        icon: Truck,
        tag: "WHITE-GLOVE",
        title: "VIP Доставка и Сборка",
        desc: "Бережно доставим мебель в мягкой упаковке, поднимем на этаж, соберем и оставим идеальную чистоту.",
        points: [
          "Бесплатная доставка по Ташкенту",
          "Сборка мастерами студии",
          "Полный вывоз упаковки",
        ],
      },
      {
        id: "care",
        icon: Paintbrush,
        tag: "ГАРАНТИЯ 5 ЛЕТ",
        title: "Сервис и Реставрация",
        desc: "Сопровождаем клиентов после покупки: уход за деревом, перетяжка тканей и регулировка механизмов.",
        points: [
          "5 лет гарантии на каркас и фурнитуру",
          "Обновление обивки и покрытий",
          "Персональный сервис-менеджер",
        ],
      },
    ],
    calcEyebrow: "ИНТЕРАКТИВНЫЙ КАЛЬКУЛЯТОР",
    calcTitle: "Рассчитайте бюджет проекта за секунды",
    calcSub:
      "Выберите тип комнаты, площадь и класс материалов — система рассчитает ориентировочную стоимость и сроки.",
    roomLabel: "1. Выберите пространство",
    rooms: [
      { id: "living", label: "Гостиная", base: 2400 },
      { id: "bedroom", label: "Спальня", base: 2100 },
      { id: "dining", label: "Столовая", base: 1800 },
      { id: "full", label: "Вся квартира", base: 5800 },
    ],
    areaLabel: "2. Площадь помещения",
    tierLabel: "3. Класс материалов",
    tiers: [
      { id: "standard", label: "Essential", sub: "Дуб и премиум текстиль", mult: 1 },
      { id: "signature", label: "Signature", sub: "Орех и итальянский букле", mult: 1.35 },
      { id: "reserve", label: "Reserve VIP", sub: "Травертин и натуральная кожа", mult: 1.75 },
    ],
    include3d: "Добавить фотореалистичный 3D проект (+$250)",
    estimateLabel: "Ориентировочный бюджет",
    timelineLabel: "Срок изготовления",
    days: "раб. дней",
    phoneLabel: "Ваш телефон (отправить расчет в Telegram)",
    nameLabel: "Ваше имя",
    submitCalc: "Отправить расчет в Telegram",
    sentSuccess: "Расчет проекта успешно отправлен в Telegram!",
    processEyebrow: "КАК МЫ РАБОТАЕМ",
    processTitle: "4 шага от идеи до готового интерьера",
    steps: [
      {
        num: "01",
        title: "Консультация и Замер",
        desc: "Архитектор выезжает на объект, снимает точные размеры и привозит образцы материалов.",
      },
      {
        num: "02",
        title: "3D Проект и Смета",
        desc: "За 3 дня согласовываем фотореалистичную визуализацию, чертежи и фиксированную цену.",
      },
      {
        num: "03",
        title: "Собственное Производство",
        desc: "Каждое изделие проходит 4 этапа контроля качества в нашей мастерской.",
      },
      {
        num: "04",
        title: "Монтаж и Гарантия",
        desc: "Точно в срок собираем мебель в вашем доме и вручаем сертификат гарантии на 5 лет.",
      },
    ],
  },
  en: {
    eyebrow: "BESPOKE STUDIO • VERRA ARCHITECTURE",
    title: "Tailored design & white-glove service",
    subtitle:
      "Beyond furniture — we engineer bespoke dimensions, photorealistic 3D layouts, and turnkey installations crafted for your space.",
    services: [
      {
        id: "3d",
        icon: Compass,
        tag: "COMPLIMENTARY",
        title: "3D Interior Visualization",
        desc: "Preview every silhouette inside your actual room with photorealistic 3D renders before crafting begins.",
        points: [
          "Precision laser site measurement",
          "2 layout & palette concepts",
          "Lighting & material harmony",
        ],
      },
      {
        id: "bespoke",
        icon: Ruler,
        tag: "BESPOKE",
        title: "Custom-Made Dimensions",
        desc: "Tailor any sofa, dining table, or sideboard to exact architectural measurements and Italian upholstery.",
        points: [
          "120+ Italian bouclé, velvet & leather",
          "Solid oak, walnut & honed travertine",
          "Millimeter-level joinery precision",
        ],
      },
      {
        id: "delivery",
        icon: Truck,
        tag: "WHITE-GLOVE",
        title: "VIP Delivery & Assembly",
        desc: "Protective transit, careful in-room placement, expert assembly, and spotless packaging removal.",
        points: [
          "Free delivery across Tashkent",
          "In-house studio technicians",
          "Zero-clutter packaging haul-away",
        ],
      },
      {
        id: "care",
        icon: Paintbrush,
        tag: "5-YEAR WARRANTY",
        title: "Aftercare & Restoration",
        desc: "Long-term partnership covering wood conditioning, re-upholstery, and hardware calibration.",
        points: [
          "5-year structural warranty",
          "Fabric & finish renewal service",
          "Dedicated concierge specialist",
        ],
      },
    ],
    calcEyebrow: "INTERACTIVE ESTIMATOR",
    calcTitle: "Estimate your custom project in seconds",
    calcSub:
      "Choose your room type, floor area, and material tier — get an instant budget and production timeline.",
    roomLabel: "1. Select Space",
    rooms: [
      { id: "living", label: "Living Room", base: 2400 },
      { id: "bedroom", label: "Bedroom", base: 2100 },
      { id: "dining", label: "Dining Area", base: 1800 },
      { id: "full", label: "Full Residence", base: 5800 },
    ],
    areaLabel: "2. Room Area",
    tierLabel: "3. Material Tier",
    tiers: [
      { id: "standard", label: "Essential", sub: "Solid oak & European fabric", mult: 1 },
      { id: "signature", label: "Signature", sub: "Walnut & Italian bouclé", mult: 1.35 },
      { id: "reserve", label: "Reserve VIP", sub: "Travertine & full-grain leather", mult: 1.75 },
    ],
    include3d: "Include Photorealistic 3D Package (+$250)",
    estimateLabel: "Estimated Project Budget",
    timelineLabel: "Production Timeline",
    days: "business days",
    phoneLabel: "Phone Number (send estimate to Telegram)",
    nameLabel: "Your Name",
    submitCalc: "Send Estimate to Telegram",
    sentSuccess: "Project estimate sent to our Telegram Bot!",
    processEyebrow: "OUR PROCESS",
    processTitle: "4 steps from concept to reality",
    steps: [
      {
        num: "01",
        title: "Consultation & Measuring",
        desc: "Our architect visits your property with physical fabric, wood, and stone swatches.",
      },
      {
        num: "02",
        title: "3D Concept & Quote",
        desc: "Within 3 days you review photorealistic renders, technical drawings, and fixed pricing.",
      },
      {
        num: "03",
        title: "Artisan Production",
        desc: "Each piece is hand-finished in our workshop under a 4-stage quality inspection.",
      },
      {
        num: "04",
        title: "Installation & Warranty",
        desc: "White-glove assembly in your home backed by our 5-year official warranty certificate.",
      },
    ],
  },
};

export default function Services() {
  const { palette, theme, lang, t, sendTelegramRaw, showToast } = useStore();
  const st = SERVICES_TEXT[lang] || SERVICES_TEXT.uz;

  // Interaktiv narx kalkulyatori holatlari
  const [selectedRoom, setSelectedRoom] = useState("living");
  const [area, setArea] = useState(32); // kvadrat metr
  const [selectedTier, setSelectedTier] = useState("signature");
  const [with3D, setWith3D] = useState(true);

  // Kalkulyator natijasini Telegramga yuborish formasi
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("+998 ");
  const [sending, setSending] = useState(false);

  // Taxminiy byudjet va tayyorlash muddatini jonli hisoblash
  const estimate = useMemo(() => {
    const roomObj = st.rooms.find((r) => r.id === selectedRoom) || st.rooms[0];
    const tierObj = st.tiers.find((tr) => tr.id === selectedTier) || st.tiers[0];

    const areaFactor = area * 45;
    const rawTotal = (roomObj.base + areaFactor) * tierObj.mult + (with3D ? 250 : 0);
    const total = Math.round(rawTotal / 10) * 10;

    // Tayyorlash muddati (ish kunlari)
    const minDays = selectedRoom === "full" ? 24 : 12;
    const extraDays = selectedTier === "reserve" ? 6 : selectedTier === "signature" ? 3 : 0;

    return {
      total,
      daysRange: `${minDays + extraDays} — ${minDays + extraDays + 5}`,
      roomLabel: roomObj.label,
      tierLabel: tierObj.label,
    };
  }, [selectedRoom, area, selectedTier, with3D, st]);

  // Kalkulyator so'rovini Telegram botga yuborish
  const handleCalcSubmit = async (e) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) return;

    setSending(true);
    const message =
      `📐 <b>3D & INDIVIDUAL LOYIHA SO'ROVI — VERRA STUDIO</b>\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `👤 <b>Mijoz:</b> ${clientName.trim()}\n` +
      `📞 <b>Telefon:</b> ${clientPhone.trim()}\n` +
      `🏠 <b>Xona:</b> ${estimate.roomLabel}\n` +
      `📏 <b>Maydon:</b> ${area} m²\n` +
      `✨ <b>Material darajasi:</b> ${estimate.tierLabel}\n` +
      `🎨 <b>3D Vizualizatsiya:</b> ${with3D ? "Ha (+$250)" : "Yo'q"}\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `💰 <b>Taxminiy byudjet:</b> ~$${estimate.total.toLocaleString()}\n` +
      `⏱ <b>Muddat:</b> ${estimate.daysRange} ${st.days}`;

    await sendTelegramRaw(message);
    setSending(false);
    setClientName("");
    setClientPhone("+998 ");
    showToast(st.sentSuccess, "success");
  };

  return (
    <div style={{ padding: "28px 0 40px" }}>
      {/* Xizmatlar sahifasi uchun JSX ichidagi CSS */}
      <style>{`
        .verra-services-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
        }
        .verra-calc-layout {
          display: grid;
          grid-template-columns: 1.25fr 1fr;
          gap: 28px;
          align-items: stretch;
        }
        .verra-steps-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .verra-area-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 6px;
          border-radius: 99px;
          background: ${palette.border};
          outline: none;
          cursor: pointer;
        }
        .verra-area-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: ${palette.accent};
          border: 3px solid ${palette.surface};
          box-shadow: 0 4px 12px rgba(0,0,0,0.35);
          cursor: pointer;
        }
        @media (max-width: 980px) {
          .verra-calc-layout {
            grid-template-columns: 1fr;
          }
          .verra-steps-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 760px) {
          .verra-services-grid {
            grid-template-columns: 1fr;
          }
          .verra-steps-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="verra-container">
        {/* 1. HERO SARLAVHA BLOKI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            padding: "44px 36px",
            borderRadius: 30,
            background: palette.surface,
            border: `1px solid ${palette.border}`,
            marginBottom: 42,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -70,
              top: -70,
              width: 320,
              height: 320,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${palette.accent}24 0%, transparent 70%)`,
              pointerEvents: "none",
            }}
          />

          <div style={{ position: "relative", maxWidth: 740 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: palette.accent,
                marginBottom: 12,
              }}
            >
              <Sparkles size={14} />
              <span>{st.eyebrow}</span>
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: "clamp(38px, 4.8vw, 58px)",
                fontWeight: 700,
                lineHeight: 1.06,
                marginBottom: 16,
              }}
            >
              {st.title}
            </h1>

            <p style={{ fontSize: 15.5, color: palette.textMuted, lineHeight: 1.7 }}>
              {st.subtitle}
            </p>
          </div>
        </motion.div>

        {/* 2. 4 TA PREMIUM XIZMAT KARTALARI */}
        <div className="verra-services-grid" style={{ marginBottom: 76 }}>
          {st.services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                style={{
                  padding: "32px 30px",
                  borderRadius: 26,
                  background: palette.surface,
                  border: `1px solid ${palette.border}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  transition: "border-color 0.3s ease",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 16,
                      background: `${palette.accent}1C`,
                      border: `1px solid ${palette.borderStrong}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: palette.accent,
                    }}
                  >
                    <Icon size={25} />
                  </div>
                  <span
                    style={{
                      padding: "6px 12px",
                      borderRadius: 99,
                      background: palette.bgSoft,
                      border: `1px solid ${palette.border}`,
                      fontSize: 10.5,
                      fontWeight: 800,
                      letterSpacing: "0.12em",
                      color: palette.accent,
                    }}
                  >
                    {srv.tag}
                  </span>
                </div>

                <h2 className="font-display" style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.15 }}>
                  {srv.title}
                </h2>

                <p style={{ fontSize: 14.5, lineHeight: 1.65, color: palette.textMuted }}>
                  {srv.desc}
                </p>

                <div
                  style={{
                    marginTop: 4,
                    paddingTop: 16,
                    borderTop: `1px solid ${palette.border}`,
                    display: "grid",
                    gap: 10,
                  }}
                >
                  {srv.points.map((pt, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        fontSize: 13.5,
                        fontWeight: 500,
                      }}
                    >
                      <span
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: 99,
                          background: `${palette.accent}22`,
                          color: palette.accent,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 3. INTERAKTIV LOYIHA NARX KALKULYATORI + TELEGRAM YUBORISH */}
        <motion.section
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          style={{
            padding: "clamp(24px, 4vw, 44px)",
            borderRadius: 32,
            background: palette.surface,
            border: `1px solid ${palette.borderStrong}`,
            boxShadow: theme === "dark" ? "0 24px 60px rgba(0,0,0,0.4)" : palette.shadow,
            marginBottom: 80,
          }}
        >
          <div style={{ marginBottom: 30, maxWidth: 680 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                fontSize: 11.5,
                fontWeight: 800,
                letterSpacing: "0.15em",
                color: palette.accent,
                marginBottom: 8,
              }}
            >
              <Calculator size={15} />
              <span>{st.calcEyebrow}</span>
            </div>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(32px, 4vw, 46px)", fontWeight: 700, lineHeight: 1.1, marginBottom: 10 }}
            >
              {st.calcTitle}
            </h2>
            <p style={{ fontSize: 14.5, color: palette.textMuted, lineHeight: 1.65 }}>
              {st.calcSub}
            </p>
          </div>

          <div className="verra-calc-layout">
            {/* Chap panel: Parametrlarni sozlash */}
            <div style={{ display: "grid", gap: 24 }}>
              {/* 1. Xona turi */}
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: palette.textMuted, marginBottom: 10 }}>
                  {st.roomLabel}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
                  {st.rooms.map((room) => {
                    const active = selectedRoom === room.id;
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => setSelectedRoom(room.id)}
                        style={{
                          padding: "14px 16px",
                          borderRadius: 14,
                          border: `1px solid ${active ? palette.accent : palette.border}`,
                          background: active ? `${palette.accent}20` : palette.bgSoft,
                          color: active ? palette.accent : palette.text,
                          fontSize: 14,
                          fontWeight: 700,
                          textAlign: "left",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                      >
                        {room.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Maydon (m²) slayderi */}
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 12,
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 700, color: palette.textMuted }}>
                    {st.areaLabel}
                  </span>
                  <span
                    style={{
                      padding: "5px 12px",
                      borderRadius: 10,
                      background: `${palette.accent}20`,
                      color: palette.accent,
                      fontWeight: 800,
                      fontSize: 14,
                    }}
                  >
                    {area} m²
                  </span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={180}
                  step={2}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="verra-area-slider"
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 11.5,
                    color: palette.textMuted,
                    marginTop: 6,
                  }}
                >
                  <span>12 m²</span>
                  <span>90 m²</span>
                  <span>180 m²</span>
                </div>
              </div>

              {/* 3. Material darajasi */}
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: palette.textMuted, marginBottom: 10 }}>
                  {st.tierLabel}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                  {st.tiers.map((tier) => {
                    const active = selectedTier === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTier(tier.id)}
                        style={{
                          padding: "14px 12px",
                          borderRadius: 14,
                          border: `1px solid ${active ? palette.accent : palette.border}`,
                          background: active ? `${palette.accent}20` : palette.bgSoft,
                          color: palette.text,
                          textAlign: "left",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                      >
                        <div
                          style={{
                            fontSize: 14,
                            fontWeight: 800,
                            color: active ? palette.accent : palette.text,
                            marginBottom: 4,
                          }}
                        >
                          {tier.label}
                        </div>
                        <div style={{ fontSize: 11.5, color: palette.textMuted, lineHeight: 1.4 }}>
                          {tier.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3D paket qo'shish tugmasi */}
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "14px 16px",
                  borderRadius: 14,
                  background: palette.bgSoft,
                  border: `1px solid ${with3D ? palette.borderStrong : palette.border}`,
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={with3D}
                  onChange={(e) => setWith3D(e.target.checked)}
                  style={{ width: 18, height: 18, accentColor: palette.accent, cursor: "pointer" }}
                />
                <Layers size={17} color={palette.accent} />
                <span style={{ fontSize: 13.5, fontWeight: 600 }}>{st.include3d}</span>
              </label>
            </div>

            {/* O'ng panel: Jonli natija va Telegramga yuborish */}
            <form
              onSubmit={handleCalcSubmit}
              style={{
                padding: 28,
                borderRadius: 24,
                background:
                  theme === "dark"
                    ? "linear-gradient(160deg, #141418 0%, #1B1712 100%)"
                    : palette.bgSoft,
                border: `1px solid ${palette.borderStrong}`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: palette.textMuted, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  {st.estimateLabel}
                </div>
                <motion.div
                  key={estimate.total}
                  initial={{ opacity: 0.4, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display"
                  style={{
                    fontSize: 52,
                    fontWeight: 700,
                    color: palette.accent,
                    lineHeight: 1.1,
                    marginTop: 6,
                    marginBottom: 14,
                  }}
                >
                  ~${estimate.total.toLocaleString()}
                </motion.div>

                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 14px",
                    borderRadius: 11,
                    background: palette.surface,
                    border: `1px solid ${palette.border}`,
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  <Clock size={15} color={palette.accent} />
                  <span>
                    {st.timelineLabel}: <strong>{estimate.daysRange} {st.days}</strong>
                  </span>
                </div>
              </div>

              <div style={{ display: "grid", gap: 12 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: palette.textMuted, marginBottom: 6 }}>
                    {st.nameLabel} *
                  </label>
                  <input
                    required
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Farrux"
                    style={{
                      width: "100%",
                      height: 46,
                      padding: "0 14px",
                      borderRadius: 12,
                      border: `1px solid ${palette.border}`,
                      background: palette.surface,
                      color: palette.text,
                      fontSize: 14,
                      outline: "none",
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: palette.textMuted, marginBottom: 6 }}>
                    {st.phoneLabel} *
                  </label>
                  <div style={{ position: "relative" }}>
                    <Phone
                      size={15}
                      color={palette.accent}
                      style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}
                    />
                    <input
                      required
                      type="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+998 90 123 45 67"
                      style={{
                        width: "100%",
                        height: 46,
                        padding: "0 14px 0 40px",
                        borderRadius: 12,
                        border: `1px solid ${palette.border}`,
                        background: palette.surface,
                        color: palette.text,
                        fontSize: 14,
                        outline: "none",
                      }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  style={{
                    marginTop: 6,
                    height: 52,
                    borderRadius: 14,
                    border: "none",
                    background: `linear-gradient(135deg, ${palette.accent}, #A27C49)`,
                    color: palette.accentText,
                    fontSize: 14,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 9,
                    cursor: sending ? "not-allowed" : "pointer",
                  }}
                >
                  <Send size={16} />
                  <span>{sending ? t.common.sending : st.submitCalc}</span>
                </button>
              </div>
            </form>
          </div>
        </motion.section>

        {/* 4. 4 BOSQICHLI ISH JARAYONI */}
        <section>
          <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 40px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                fontSize: 11.5,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: palette.accent,
                marginBottom: 8,
              }}
            >
              <ShieldCheck size={15} />
              <span>{st.processEyebrow}</span>
            </div>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(32px, 4vw, 46px)", fontWeight: 700, lineHeight: 1.1 }}
            >
              {st.processTitle}
            </h2>
          </div>

          <div className="verra-steps-grid">
            {st.steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                style={{
                  padding: "28px 24px",
                  borderRadius: 24,
                  background: palette.surface,
                  border: `1px solid ${palette.border}`,
                  position: "relative",
                }}
              >
                <div
                  className="font-display"
                  style={{
                    fontSize: 44,
                    fontWeight: 700,
                    color: `${palette.accent}55`,
                    lineHeight: 1,
                    marginBottom: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span>{step.num}</span>
                  {i < 3 && <ArrowRight size={18} color={palette.accent} opacity={0.5} />}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{step.title}</h3>
                <p style={{ fontSize: 13.5, lineHeight: 1.65, color: palette.textMuted }}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}