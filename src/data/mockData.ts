export type DealType = "فروش" | "رهن و اجاره" | "رهن کامل" | "پیش‌فروش";
export type PropertyCategory =
  | "آپارتمان"
  | "خانه و ویلا"
  | "زمین و باغ"
  | "تجاری"
  | "اداری"
  | "لوکس"
  | "پروژه‌ها";

export type ListingStatus =
  | "منتشرشده"
  | "فروخته‌شده"
  | "اجاره‌رفته"
  | "در انتظار تأیید"
  | "نیاز به تأیید مجدد";

export type ListingSource = "مشاور" | "املاک اول" | "مالک";

export interface PriceHistoryItem {
  date: string;
  price: number;
  note: string;
}

export interface PropertyListing {
  id: string;
  title: string;
  dealType: DealType;
  category: PropertyCategory;
  city: string;
  neighborhood: string;
  addressApprox: string;
  price: number; // Toman (for sale/presale)
  rahn?: number; // Toman
  rent?: number; // Toman/month
  transactedPrice?: number;
  area: number; // m2
  bedrooms: number;
  floor: number;
  totalFloors: number;
  buildYear: number;
  deedType: "تک‌برگ" | "منگوله‌دار" | "قولنامه‌ای" | "اوقافی" | "در دست اقدام";
  amenities: string[];
  source: ListingSource;
  consultantId?: string;
  ownerName?: string;
  ownerVerified: boolean;
  status: ListingStatus;
  lastVerifiedAt: string;
  expiresAt: string;
  hasVideo: boolean;
  images: string[]; // gradient/visual tokens for zero-external-dependency rendering
  mapPos: { x: number; y: number }; // percentage on Shiraz map
  description: string;
  priceHistory: PriceHistoryItem[];
  featured?: boolean;
  aiFlags?: string[];
}

export interface Consultant {
  id: string;
  name: string;
  roleTitle: string;
  specialty: string;
  neighborhoods: string[];
  activeFiles: number;
  dealsLast6Months: number;
  totalVolumeBillion: number;
  commissionRate: number;
  tenureMonths: number;
  verified: boolean;
  publicVisible: boolean;
  phone: string;
  nationalIdMasked: string;
  avatarBg: string;
  initials: string;
}

export interface CRMLead {
  id: string;
  name: string;
  phone: string;
  source: "تماس سایت" | "درخواست تماس" | "فرم مشاوره" | "مراجعه حضوری" | "معرف VIP";
  status: "فعال" | "معامله شده" | "منصرف";
  budget: string;
  goal: string;
  assignedConsultantId?: string;
  createdAt: string;
  listingId?: string;
}

export interface ContractRecord {
  id: string;
  trackingCode: string;
  propertyId: string;
  propertyTitle: string;
  dealType: DealType;
  buyerOrTenant: string;
  sellerOrLandlord: string;
  listingPrice: number;
  transactedPrice: number;
  date: string;
  durationMonths?: number;
  leaseEndDate?: string;
  consultants: { consultantId: string; name: string; sharePercent: number }[];
  totalCommission: number;
  paymentStatus: "تسویه‌شده" | "پرداخت جزئی" | "در انتظار پرداخت";
  hasAttachment: boolean;
}

export interface PrivateFile {
  id: string;
  title: string;
  ownerName: string;
  ownerPhone: string;
  neighborhood: string;
  price: number;
  area: number;
  notes: string;
  updatedAt: string;
}

export interface PrivateAppointment {
  id: string;
  clientName: string;
  clientPhone: string;
  type: "بازدید ملک" | "جلسه مذاکره" | "تماس پیگیری";
  date: string;
  time: string;
  propertyRef: string;
  reminderMorning: boolean;
  reminder30Min: boolean;
}

export interface Article {
  id: string;
  title: string;
  category: "تحلیل بازار شیراز" | "راهنمای حقوقی" | "سرمایه‌گذاری" | "معماری و لوکس";
  readTime: string;
  date: string;
  excerpt: string;
  content: string;
}

export const SHIRAZ_NEIGHBORHOODS = [
  "قدوسی غربی",
  "معالی‌آباد",
  "ستارخان",
  "قصرالدشت",
  "فرهنگ‌شهر",
  "عفیف‌آباد",
  "چمران",
  "زرگری",
  "ارم",
  "صدرا",
];

export const CITIES = ["شیراز", "تهران", "اصفهان", "مشهد", "بوشهر", "کیش"];

export const CATEGORIES: PropertyCategory[] = [
  "آپارتمان",
  "خانه و ویلا",
  "زمین و باغ",
  "تجاری",
  "اداری",
  "لوکس",
  "پروژه‌ها",
];

export const ALL_AMENITIES = [
  "آسانسور",
  "پارکینگ مسقف",
  "انباری",
  "تراس قابل چیدمان",
  "لابی مجلل",
  "سرایداری مقیم",
  "استخر و سونا",
  "سیستم هوشمند",
  "روف گاردن",
  "ویو باغ",
];

export const CONSULTANTS: Consultant[] = [
  {
    id: "c-1",
    name: "امیرحسین رضایی",
    roleTitle: "کارشناس ارشد املاک لوکس",
    specialty: "آپارتمان‌های لوکس و پنت‌هاوس",
    neighborhoods: ["قدوسی غربی", "قصرالدشت", "عفیف‌آباد"],
    activeFiles: 18,
    dealsLast6Months: 14,
    totalVolumeBillion: 215,
    commissionRate: 45,
    tenureMonths: 38,
    verified: true,
    publicVisible: true,
    phone: "0917-312-4480",
    nationalIdMasked: "۲۲۹-***-۴۸۱۲",
    avatarBg: "from-navy-800 to-navy-600",
    initials: "ار",
  },
  {
    id: "c-2",
    name: "سارا کاظمی",
    roleTitle: "کارشناس فروش و پیش‌فروش",
    specialty: "پروژه‌های نوساز و پیش‌فروش",
    neighborhoods: ["معالی‌آباد", "فرهنگ‌شهر", "چمران"],
    activeFiles: 22,
    dealsLast6Months: 11,
    totalVolumeBillion: 148,
    commissionRate: 40,
    tenureMonths: 26,
    verified: true,
    publicVisible: true,
    phone: "0917-704-1192",
    nationalIdMasked: "۲۲۸-***-۹۳۰۱",
    avatarBg: "from-gold-600 to-gold-500",
    initials: "سک",
  },
  {
    id: "c-3",
    name: "محمدجواد شیرازی",
    roleTitle: "کارشناس ویلا، زمین و باغ",
    specialty: "ویلایی و مشارکت در ساخت",
    neighborhoods: ["قصرالدشت", "ارم", "ستارخان"],
    activeFiles: 12,
    dealsLast6Months: 7,
    totalVolumeBillion: 310,
    commissionRate: 50,
    tenureMonths: 52,
    verified: true,
    publicVisible: true,
    phone: "0917-118-9023",
    nationalIdMasked: "۲۲۹-***-۱۱۰۴",
    avatarBg: "from-slate-700 to-navy-700",
    initials: "مش",
  },
  {
    id: "c-4",
    name: "نگین فرهادی",
    roleTitle: "کارشناس رهن و اجاره و اداری",
    specialty: "واحدهای اداری، تجاری و اجاره",
    neighborhoods: ["ستارخان", "زرگری", "قدوسی غربی"],
    activeFiles: 25,
    dealsLast6Months: 19,
    totalVolumeBillion: 64,
    commissionRate: 40,
    tenureMonths: 19,
    verified: true,
    publicVisible: true,
    phone: "0917-554-7731",
    nationalIdMasked: "۲۳۰-***-۶۷۲۲",
    avatarBg: "from-navy-700 to-gold-600",
    initials: "نف",
  },
];

export const INITIAL_LISTINGS: PropertyListing[] = [
  {
    id: "AML-1405-1001",
    title: "آپارتمان ۱۸۵ متری ۳ خوابه مستردار — قدوسی غربی",
    dealType: "فروش",
    category: "لوکس",
    city: "شیراز",
    neighborhood: "قدوسی غربی",
    addressApprox: "قدوسی غربی، محدوده کوچه ۱۸ (موقعیت تقریبی)",
    price: 16800000000,
    area: 185,
    bedrooms: 3,
    floor: 4,
    totalFloors: 6,
    buildYear: 1403,
    deedType: "تک‌برگ",
    amenities: ["آسانسور", "پارکینگ مسقف", "انباری", "تراس قابل چیدمان", "لابی مجلل", "سیستم هوشمند"],
    source: "مشاور",
    consultantId: "c-1",
    ownerVerified: true,
    status: "منتشرشده",
    lastVerifiedAt: "۱۴۰۵/۰۹/۲۴",
    expiresAt: "۱۴۰۵/۱۰/۲۴",
    hasVideo: true,
    images: ["luxury-apt-1", "luxury-apt-2", "luxury-apt-3"],
    mapPos: { x: 34, y: 42 },
    description:
      "واحد فوق‌العاده خوش‌نقشه با نورگیری جنوبی-شمالی، ۲ خواب مستر، آشپزخانه تمیز و کثیف، سیستم BMS کامل، متریال وارداتی و لابی مجلل با سرایداری مقیم در یکی از بهترین فرعی‌های قدوسی غربی.",
    priceHistory: [
      { date: "۱۴۰۵/۰۷/۱۰", price: 17500000000, note: "ثبت اولیه آگهی" },
      { date: "۱۴۰۵/۰۸/۱۸", price: 17100000000, note: "تعدیل قیمت با نظر مالک" },
      { date: "۱۴۰۵/۰۹/۲۴", price: 16800000000, note: "به‌روزرسانی و تأیید مجدد" },
    ],
    featured: true,
  },
  {
    id: "AML-1405-1002",
    title: "آپارتمان ۱۳۵ متری ۲ خوابه نوساز — معالی‌آباد",
    dealType: "فروش",
    category: "آپارتمان",
    city: "شیراز",
    neighborhood: "معالی‌آباد",
    addressApprox: "بلوار معالی‌آباد، محدوده دوستان",
    price: 11200000000,
    area: 135,
    bedrooms: 2,
    floor: 3,
    totalFloors: 5,
    buildYear: 1404,
    deedType: "تک‌برگ",
    amenities: ["آسانسور", "پارکینگ مسقف", "انباری", "تراس قابل چیدمان"],
    source: "املاک اول",
    consultantId: "c-2",
    ownerVerified: true,
    status: "منتشرشده",
    lastVerifiedAt: "۱۴۰۵/۰۹/۲۵",
    expiresAt: "۱۴۰۵/۱۰/۲۵",
    hasVideo: false,
    images: ["modern-apt-1", "modern-apt-2"],
    mapPos: { x: 22, y: 31 },
    description:
      "دسترسی عالی به مترو و مراکز خرید معالی‌آباد، سالن بزرگ بدون پرتی، کابینت های‌گلاس ترک، سند تک‌برگ آماده انتقال.",
    priceHistory: [
      { date: "۱۴۰۵/۰۸/۲۰", price: 11200000000, note: "ثبت اولیه" },
    ],
    featured: true,
  },
  {
    id: "AML-1405-1003",
    title: "ویلای دوبلکس ۴۲۰ متری مشجر — قصرالدشت",
    dealType: "فروش",
    category: "خانه و ویلا",
    city: "شیراز",
    neighborhood: "قصرالدشت",
    addressApprox: "محدوده باغات قصرالدشت، کوچه بن‌بست اختصاصی",
    price: 48500000000,
    area: 420,
    bedrooms: 4,
    floor: 1,
    totalFloors: 2,
    buildYear: 1401,
    deedType: "تک‌برگ",
    amenities: ["پارکینگ مسقف", "انباری", "استخر و سونا", "ویو باغ", "روف گاردن", "سیستم هوشمند"],
    source: "مشاور",
    consultantId: "c-3",
    ownerVerified: true,
    status: "منتشرشده",
    lastVerifiedAt: "۱۴۰۵/۰۹/۲۲",
    expiresAt: "۱۴۰۵/۱۰/۲۲",
    hasVideo: true,
    images: ["villa-1", "villa-2", "villa-3"],
    mapPos: { x: 46, y: 36 },
    description:
      "ویلای مدرن بازسازی‌شده با حیاط مشجر، استخر چهارفصل، ۴ خواب مستر، آشپزخانه فرنیش و امنیت کامل در دل باغات قصرالدشت.",
    priceHistory: [
      { date: "۱۴۰۵/۰۶/۱۵", price: 46000000000, note: "ثبت اولیه" },
      { date: "۱۴۰۵/۰۹/۰۱", price: 48500000000, note: "افزایش قیمت بازار" },
    ],
    featured: true,
  },
  {
    id: "AML-1405-1004",
    title: "واحد اداری ۱۱۰ متری برِ اصلی — ستارخان",
    dealType: "رهن و اجاره",
    category: "اداری",
    city: "شیراز",
    neighborhood: "ستارخان",
    addressApprox: "خیابان ستارخان، نزدیک عفیف‌آباد",
    price: 0,
    rahn: 600000000,
    rent: 38000000,
    area: 110,
    bedrooms: 2,
    floor: 2,
    totalFloors: 5,
    buildYear: 1400,
    deedType: "تک‌برگ",
    amenities: ["آسانسور", "پارکینگ مسقف", "لابی مجلل"],
    source: "مشاور",
    consultantId: "c-4",
    ownerVerified: true,
    status: "منتشرشده",
    lastVerifiedAt: "۱۴۰۵/۰۹/۲۶",
    expiresAt: "۱۴۰۵/۱۰/۲۶",
    hasVideo: false,
    images: ["office-1", "office-2"],
    mapPos: { x: 54, y: 55 },
    description:
      "مناسب مطب، دفتر وکالت یا شرکت‌های مهندسی. پلان اداری استاندارد با دو اتاق مدیریت، سالن انتظار و تابلوخور عالی.",
    priceHistory: [
      { date: "۱۴۰۵/۰۹/۱۰", price: 600000000, note: "ثبت اولیه رهن و اجاره" },
    ],
    featured: true,
  },
  {
    id: "AML-1405-1005",
    title: "پروژه پیش‌فروش برج باغ چمران — تحویل ۱۸ ماهه",
    dealType: "پیش‌فروش",
    category: "پروژه‌ها",
    city: "شیراز",
    neighborhood: "چمران",
    addressApprox: "بلوار چمران، مشرف به باغات",
    price: 14200000000,
    area: 160,
    bedrooms: 3,
    floor: 6,
    totalFloors: 10,
    buildYear: 1406,
    deedType: "در دست اقدام",
    amenities: ["آسانسور", "پارکینگ مسقف", "انباری", "لابی مجلل", "استخر و سونا", "روف گاردن", "سرایداری مقیم"],
    source: "املاک اول",
    consultantId: "c-2",
    ownerVerified: true,
    status: "منتشرشده",
    lastVerifiedAt: "۱۴۰۵/۰۹/۲۰",
    expiresAt: "۱۴۰۵/۱۰/۲۰",
    hasVideo: true,
    images: ["project-1", "project-2"],
    mapPos: { x: 40, y: 24 },
    description:
      "شرایط پرداخت منعطف (۴۰٪ نقد، مابقی اقساط ۱۸ ماهه طبق پیشرفت کار). سازنده معتبر با رزومه درخشان در منطقه ۱ شیراز.",
    priceHistory: [
      { date: "۱۴۰۵/۰۸/۰۱", price: 13600000000, note: "فاز اول پیش‌فروش" },
      { date: "۱۴۰۵/۰۹/۲۰", price: 14200000000, note: "فاز دوم (اتمام اسکلت)" },
    ],
    featured: true,
  },
  {
    id: "AML-1405-1006",
    title: "آپارتمان ۱۱۵ متری ۲ خوابه — فرهنگ‌شهر (آگهی مستقیم مالک)",
    dealType: "فروش",
    category: "آپارتمان",
    city: "شیراز",
    neighborhood: "فرهنگ‌شهر",
    addressApprox: "بلوار فرهنگ‌شهر، کوچه ۳۲",
    price: 8900000000,
    area: 115,
    bedrooms: 2,
    floor: 2,
    totalFloors: 4,
    buildYear: 1398,
    deedType: "تک‌برگ",
    amenities: ["آسانسور", "پارکینگ مسقف", "انباری"],
    source: "مالک",
    ownerName: "مهندس حمیدرضا نادری",
    ownerVerified: true,
    status: "منتشرشده",
    lastVerifiedAt: "۱۴۰۵/۰۹/۲۳",
    expiresAt: "۱۴۰۵/۱۰/۲۳",
    hasVideo: false,
    images: ["owner-apt-1", "owner-apt-2"],
    mapPos: { x: 28, y: 58 },
    description:
      "فروش مستقیم توسط مالک، بدون واسطه. واحد بسیار تمیز، کم‌واحد (۸ واحدی)، دسترسی سریع به خیابان اصلی و پارک.",
    priceHistory: [
      { date: "۱۴۰۵/۰۹/۱۲", price: 9100000000, note: "ثبت توسط مالک" },
      { date: "۱۴۰۵/۰۹/۲۳", price: 8900000000, note: "کاهش قیمت برای فروش فوری" },
    ],
    featured: true,
  },
  {
    id: "AML-1405-1007",
    title: "مغازه تجاری ۶۵ متری همکف — عفیف‌آباد",
    dealType: "فروش",
    category: "تجاری",
    city: "شیراز",
    neighborhood: "عفیف‌آباد",
    addressApprox: "خیابان عفیف‌آباد، پاخور عالی",
    price: 29000000000,
    transactedPrice: 27800000000,
    area: 65,
    bedrooms: 0,
    floor: 0,
    totalFloors: 4,
    buildYear: 1396,
    deedType: "تک‌برگ",
    amenities: ["انباری"],
    source: "مشاور",
    consultantId: "c-4",
    ownerVerified: true,
    status: "فروخته‌شده",
    lastVerifiedAt: "۱۴۰۵/۰۹/۰۵",
    expiresAt: "۱۴۰۵/۱۰/۰۵",
    hasVideo: false,
    images: ["commercial-1"],
    mapPos: { x: 61, y: 63 },
    description:
      "ملک تجاری بر اصلی عفیف‌آباد با دهنه ۶ متر، انشعابات کامل و سند ملکی تجاری. (این فایل معامله شده و صرفاً جهت آرشیو نمایش داده می‌شود).",
    priceHistory: [
      { date: "۱۴۰۵/۰۷/۰۲", price: 29000000000, note: "ثبت اولیه" },
    ],
  },
  {
    id: "AML-1405-1008",
    title: "زمین ۵۰۰ متری با ضابطه M4 — زرگری",
    dealType: "فروش",
    category: "زمین و باغ",
    city: "شیراز",
    neighborhood: "زرگری",
    addressApprox: "محدوده بلوار مطهری / زرگری",
    price: 38000000000,
    area: 500,
    bedrooms: 0,
    floor: 0,
    totalFloors: 0,
    buildYear: 1405,
    deedType: "تک‌برگ",
    amenities: ["ویو باغ"],
    source: "مشاور",
    consultantId: "c-3",
    ownerVerified: true,
    status: "منتشرشده",
    lastVerifiedAt: "۱۴۰۵/۰۹/۲۱",
    expiresAt: "۱۴۰۵/۱۰/۲۱",
    hasVideo: false,
    images: ["land-1"],
    mapPos: { x: 58, y: 44 },
    description:
      "زمین عرض ۱۶ متر، جنوبی، مناسب ساخت آپارتمان لوکس با توجیه اقتصادی بالا. سند تک‌برگ ملکی بدون مشکل.",
    priceHistory: [
      { date: "۱۴۰۵/۰۹/۰۱", price: 38000000000, note: "ثبت اولیه" },
    ],
  },
  {
    id: "AML-1405-1009",
    title: "آپارتمان ۱۶۵ متری ۳ خوابه — قدوسی غربی (صف تأیید ادمین)",
    dealType: "فروش",
    category: "آپارتمان",
    city: "شیراز",
    neighborhood: "قدوسی غربی",
    addressApprox: "قدوسی غربی، کوچه ۱۸",
    price: 16900000000,
    area: 185,
    bedrooms: 3,
    floor: 4,
    totalFloors: 6,
    buildYear: 1403,
    deedType: "تک‌برگ",
    amenities: ["آسانسور", "پارکینگ مسقف", "لابی مجلل"],
    source: "مالک",
    ownerName: "آقای سعید جلالی",
    ownerVerified: false,
    status: "در انتظار تأیید",
    lastVerifiedAt: "۱۴۰۵/۰۹/۲۷",
    expiresAt: "۱۴۰۵/۱۰/۲۷",
    hasVideo: false,
    images: ["luxury-apt-1"],
    mapPos: { x: 35, y: 43 },
    description:
      "آپارتمان ۱۸۵ متری ۳ خواب قدوسی غربی برای بازدید با شماره ۰۹۱۷۹۹۹۸۸۷۷ تماس بگیرید.",
    priceHistory: [{ date: "۱۴۰۵/۰۹/۲۷", price: 16900000000, note: "ثبت جدید" }],
    aiFlags: [
      "هشدار هوش مصنوعی: شباهت ۹۴٪ (احتمال تکراری) با شناسه AML-1405-1001",
      "هشدار محتوا: شناسایی شماره تماس در متن توضیحات آگهی",
    ],
  },
];

export const INITIAL_CRM_LEADS: CRMLead[] = [
  {
    id: "LD-401",
    name: "دکتر مهدی زارع",
    phone: "0917-220-8841",
    source: "فرم مشاوره",
    status: "فعال",
    budget: "۱۵ تا ۲۰ میلیارد تومان",
    goal: "خرید آپارتمان ۳ خوابه در قدوسی غربی یا قصرالدشت",
    assignedConsultantId: "c-1",
    createdAt: "۱۴۰۵/۰۹/۲۶ - ۱۱:۲۰",
  },
  {
    id: "LD-402",
    name: "خانم مریم توکلی",
    phone: "0917-615-3090",
    source: "تماس سایت",
    status: "فعال",
    budget: "۱۱ میلیارد تومان",
    goal: "بازدید فایل معالی‌آباد",
    assignedConsultantId: "c-2",
    createdAt: "۱۴۰۵/۰۹/۲۵ - ۱۶:۴۵",
    listingId: "AML-1405-1002",
  },
  {
    id: "LD-403",
    name: "مهندس علیرضا شریفی",
    phone: "0917-801-5520",
    source: "مراجعه حضوری",
    status: "معامله شده",
    budget: "۲۸ میلیارد تومان",
    goal: "خرید مغازه تجاری عفیف‌آباد",
    assignedConsultantId: "c-4",
    createdAt: "۱۴۰۵/۰۸/۱۴ - ۱۰:۰۰",
    listingId: "AML-1405-1007",
  },
  {
    id: "LD-404",
    name: "آقای پیمان کریمی",
    phone: "0935-441-1290",
    source: "درخواست تماس",
    status: "منصرف",
    budget: "۸ میلیارد تومان",
    goal: "خرید آپارتمان در فرهنگ‌شهر",
    assignedConsultantId: "c-2",
    createdAt: "۱۴۰۵/۰۹/۱۰ - ۱۸:۱۰",
    listingId: "AML-1405-1006",
  },
  {
    id: "LD-405",
    name: "خانم لیلا حسینی",
    phone: "0917-908-6612",
    source: "فرم مشاوره",
    status: "فعال",
    budget: "رهن ۶۰۰ میلیون + اجاره ۴۰ میلیون",
    goal: "اجاره واحد اداری در ستارخان یا زرگری",
    createdAt: "۱۴۰۵/۰۹/۲۷ - ۰۹:۱۵",
  },
  {
    id: "LD-406",
    name: "آقای بهرام سلطانی",
    phone: "0917-302-7745",
    source: "معرف VIP",
    status: "فعال",
    budget: "۴۰ تا ۵۰ میلیارد تومان",
    goal: "خرید ویلا یا زمین در قصرالدشت",
    createdAt: "۱۴۰۵/۰۹/۲۷ - ۱۳:۴۰",
  },
];

export const INITIAL_CONTRACTS: ContractRecord[] = [
  {
    id: "CTR-1405-089",
    trackingCode: "IR-711405982341",
    propertyId: "AML-1405-1007",
    propertyTitle: "مغازه تجاری ۶۵ متری همکف — عفیف‌آباد",
    dealType: "فروش",
    buyerOrTenant: "مهندس علیرضا شریفی",
    sellerOrLandlord: "آقای فرهاد بهرامی",
    listingPrice: 29000000000,
    transactedPrice: 27800000000,
    date: "۱۴۰۵/۰۹/۰۵",
    consultants: [
      { consultantId: "c-4", name: "نگین فرهادی", sharePercent: 60 },
      { consultantId: "c-1", name: "امیرحسین رضایی", sharePercent: 40 },
    ],
    totalCommission: 278000000,
    paymentStatus: "تسویه‌شده",
    hasAttachment: true,
  },
  {
    id: "CTR-1405-084",
    trackingCode: "IR-711405841209",
    propertyId: "AML-1405-0972",
    propertyTitle: "آپارتمان ۱۵۰ متری — قدوسی غربی",
    dealType: "رهن و اجاره",
    buyerOrTenant: "خانم نرگس محمدی",
    sellerOrLandlord: "دکتر پرویز ایمانی",
    listingPrice: 1200000000,
    transactedPrice: 1150000000,
    date: "۱۴۰۴/۱۰/۱۵",
    durationMonths: 12,
    leaseEndDate: "۱۴۰۵/۱۰/۱۵",
    consultants: [{ consultantId: "c-1", name: "امیرحسین رضایی", sharePercent: 100 }],
    totalCommission: 36000000,
    paymentStatus: "تسویه‌شده",
    hasAttachment: true,
  },
  {
    id: "CTR-1405-091",
    trackingCode: "IR-711405991004",
    propertyId: "AML-1405-0988",
    propertyTitle: "آپارتمان ۱۲۵ متری نوساز — معالی‌آباد",
    dealType: "فروش",
    buyerOrTenant: "آقای کیوان صادقی",
    sellerOrLandlord: "شرکت ساختمانی پارس‌سازه",
    listingPrice: 10600000000,
    transactedPrice: 10200000000,
    date: "۱۴۰۵/۰۹/۱۸",
    consultants: [{ consultantId: "c-2", name: "سارا کاظمی", sharePercent: 100 }],
    totalCommission: 102000000,
    paymentStatus: "پرداخت جزئی",
    hasAttachment: true,
  },
];

export const INITIAL_PRIVATE_FILES: PrivateFile[] = [
  {
    id: "PRV-101",
    title: "پنت‌هاوس ۲۴۰ متری زیر قیمت (خارج از مارکت)",
    ownerName: "آقای دکتر شمس",
    ownerPhone: "0917-111-3940",
    neighborhood: "قدوسی غربی",
    price: 23500000000,
    area: 240,
    notes: "مالک تمایل به انتشار عمومی ندارد. فقط به خریدار نقدی معرفی شود.",
    updatedAt: "۱۴۰۵/۰۹/۲۶",
  },
  {
    id: "PRV-102",
    title: "کلنگی ۳۸۰ متری — مناسب سازنده VIP",
    ownerName: "خانم رضوی",
    ownerPhone: "0917-712-8801",
    neighborhood: "قصرالدشت",
    price: 34000000000,
    area: 380,
    notes: "آماده مذاکره مشارکت ۵۰-۵۰ با سازنده رزومه‌دار.",
    updatedAt: "۱۴۰۵/۰۹/۲۴",
  },
];

export const INITIAL_PRIVATE_APPOINTMENTS: PrivateAppointment[] = [
  {
    id: "APT-1",
    clientName: "دکتر مهدی زارع",
    clientPhone: "0917-220-8841",
    type: "بازدید ملک",
    date: "۱۴۰۵/۰۹/۲۷",
    time: "۱۷:۳۰",
    propertyRef: "AML-1405-1001 (قدوسی غربی)",
    reminderMorning: true,
    reminder30Min: true,
  },
  {
    id: "APT-2",
    clientName: "آقای دکتر شمس (مالک خصوصی)",
    clientPhone: "0917-111-3940",
    type: "جلسه مذاکره",
    date: "۱۴۰۵/۰۹/۲۸",
    time: "۱۱:۰۰",
    propertyRef: "PRV-101 (فایل خصوصی)",
    reminderMorning: true,
    reminder30Min: true,
  },
];

export const ARTICLES: Article[] = [
  {
    id: "art-1",
    title: "تحلیل روند قیمت مسکن در منطقه ۱ و ۶ شیراز — پاییز ۱۴۰۵",
    category: "تحلیل بازار شیراز",
    readTime: "۶ دقیقه مطالعه",
    date: "۱۴۰۵/۰۹/۱۸",
    excerpt:
      "بررسی تقاضای واقعی در محله‌های قدوسی غربی، معالی‌آباد و قصرالدشت و مقایسه بازدهی آپارتمان‌های نوساز با پیش‌فروش.",
    content:
      "در پاییز ۱۴۰۵، حجم معاملات در محدوده قدوسی غربی و معالی‌آباد عمدتاً به سمت واحدهای ۱۲۰ تا ۱۸۰ متری با سند تک‌برگ متمایل بوده است. بررسی داده‌های داخلی املاک اول نشان می‌دهد فاصله قیمت پیشنهادی و قیمت معامله‌شده به طور میانگین بین ۴ تا ۷ درصد است...",
  },
  {
    id: "art-2",
    title: "نکات حیاتی پیش از امضای قرارداد پیش‌فروش آپارتمان",
    category: "راهنمای حقوقی",
    readTime: "۵ دقیقه مطالعه",
    date: "۱۴۰۵/۰۹/۱۰",
    excerpt:
      "چگونه پروانه ساختمانی، تعهدات زمانی سازنده، وجه التزام و شرایط انتقال سند را به‌صورت حقوقی و مطمئن بررسی کنیم؟",
    content:
      "پیش‌فروش یکی از جذاب‌ترین روش‌های خرید ملک در شیراز است، اما نیازمند بررسی دقیق جواز ساخت، درصد پیشرفت فیزیکی، لیست متریال (چک‌لیست فنی) و درج دقیق زمان تحویل و تنظیم سند رسمی در قرارداد است...",
  },
  {
    id: "art-3",
    title: "تفاوت سند تک‌برگ، اوقافی و قولنامه‌ای در ارزش‌گذاری ملک",
    category: "راهنمای حقوقی",
    readTime: "۴ دقیقه مطالعه",
    date: "۱۴۰۵/۰۸/۲۸",
    excerpt:
      "تأثیر نوع سند بر دریافت تسهیلات بانکی، نقدشوندگی ملک و نکات استعلام ثبتی که هر خریدار باید بداند.",
    content:
      "سند تک‌برگ کاداستری بالاترین سطح شفافیت حقوقی و نقدشوندگی را در بازار املاک دارد. در مقابل، املاک اوقافی نیازمند استعلام از اداره اوقاف و بررسی شرایط اجاره‌نامه عرصه هستند...",
  },
];

export function formatToman(amount: number): string {
  if (!amount || amount <= 0) return "توافقی";
  if (amount >= 1_000_000_000) {
    const billions = amount / 1_000_000_000;
    const formatted = Number.isInteger(billions)
      ? billions.toLocaleString("fa-IR")
      : billions.toFixed(1).replace(/\.0$/, "");
    return `${formatted} میلیارد تومان`;
  }
  if (amount >= 1_000_000) {
    const millions = Math.round(amount / 1_000_000);
    return `${millions.toLocaleString("fa-IR")} میلیون تومان`;
  }
  return `${amount.toLocaleString("fa-IR")} تومان`;
}

export function formatPricePerMeter(price: number, area: number): string {
  if (!price || !area) return "—";
  const perMeter = Math.round(price / area / 1_000_000);
  return `${perMeter.toLocaleString("fa-IR")} میلیون / متر`;
}
