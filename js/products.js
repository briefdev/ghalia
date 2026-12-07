// Ghalia — placeholder catalog. Replace with real products (names, prices, weights, images).
// strength: 1–5 (shown as the bag's dots ●●●○○) — placeholder values, confirm with the client.

window.GHALIA = window.GHALIA || {};

GHALIA.categories = [
  {
    id: 'hareri',
    no: '01',
    name: 'البن الهرري',
    group: 'قهوة سعودية',
    strength: 3,
    tone: 'sand',
    text: 'قهوة مميزة لعشاق القهوة السعودية، مناسبة للتقديم في المجالس والضيافة.',
  },
  {
    id: 'khawlani',
    no: '02',
    name: 'البن الخولاني',
    group: 'قهوة سعودية',
    strength: 4,
    tone: 'green',
    text: 'من أنواع البن المعروفة بمذاقها المميز، خيار لمحبي القهوة السعودية الأصيلة.',
  },
  {
    id: 'turkish',
    no: '03',
    name: 'القهوة التركية',
    group: 'قهوة تركية',
    strength: 5,
    tone: 'berry',
    text: 'لمن يفضلون القهوة ذات الطابع التركي، وتحضيرها بالطريقة التقليدية.',
  },
  {
    id: 'almond',
    no: '04',
    name: 'قهوة اللوز الحجازية',
    group: 'قهوة حجازية',
    strength: 2,
    tone: 'paper',
    text: 'نكهة مرتبطة بالتراث الحجازي، ومناسبة لمحبي المشروبات التقليدية.',
  },
];

// Shared option sets (placeholder prices in SAR)
const W = (a, b, c) => [
  { label: '250 جم', price: a },
  { label: '500 جم', price: b },
  { label: '1 كجم', price: c },
];
// Roast level ("الحمسة") — no price difference
const ROASTS = ['حمسة وسط', 'حمسة غامقة'];
const ADDONS_SAUDI = [
  { label: 'بدون إضافات', price: 0 },
  { label: 'هيل', price: 6 },
  { label: 'عويدي', price: 5 },
  { label: 'زعفران', price: 15 },
  { label: 'جميع الإضافات', price: 22 },
];
const ADDONS_TURKISH = [
  { label: 'سادة', price: 0 },
  { label: 'بالهيل', price: 6 },
];
const IMGS = ['assets/img/product-1.webp', 'assets/img/product-2.webp', 'assets/img/product-3.webp'];
// images: [] → the card shows a typographic tile instead of a photo (Turkish: the bag says "Saudi coffee")

GHALIA.products = [
  {
    id: 'hareri',
    cat: 'hareri',
    name: 'قهوة سعودية — بن هرري',
    note: 'حمسة وسط أو غامقة · مع الإضافات حسب ذوقك',
    badge: 'الأكثر طلباً',
    strength: 3,
    roasts: ROASTS,
    weights: W(45, 85, 160),
    addons: ADDONS_SAUDI,
    images: IMGS,
  },
  {
    id: 'khawlani',
    cat: 'khawlani',
    name: 'قهوة سعودية — بن خولاني',
    note: 'حمسة وسط أو غامقة · مع الإضافات حسب ذوقك',
    discount: 20, // percent off every option (placeholder offer)
    strength: 4,
    roasts: ROASTS,
    weights: W(55, 105, 199),
    addons: ADDONS_SAUDI,
    images: IMGS,
  },
  {
    id: 'turkish-classic',
    cat: 'turkish',
    name: 'قهوة تركية',
    note: 'طحن ناعم · للتحضير التقليدي',
    strength: 5,
    weights: W(35, 65, 120),
    addons: ADDONS_TURKISH,
    images: [],
  },
  {
    id: 'turkish-cardamom',
    cat: 'turkish',
    name: 'قهوة تركية بالهيل',
    note: 'طحن ناعم · رائحة زكية',
    strength: 5,
    weights: W(39, 72, 135),
    addons: [{ label: 'كما هي', price: 0 }],
    images: [],
  },
  {
    id: 'turkish-dark',
    cat: 'turkish',
    name: 'قهوة تركية — تحميص غامق',
    note: 'مذاق قوي · طحن ناعم جداً',
    strength: 5,
    weights: W(37, 69, 128),
    addons: ADDONS_TURKISH,
    images: [],
  },
  {
    id: 'almond-hijazi',
    cat: 'almond',
    name: 'قهوة اللوز الحجازية',
    note: 'نكهة اللوز · من التراث الحجازي',
    badge: 'جديد',
    strength: 2,
    weights: W(40, 75, 140),
    addons: [{ label: 'كما هي', price: 0 }],
    images: IMGS,
  },
  {
    id: 'almond-cardamom',
    cat: 'almond',
    name: 'قهوة اللوز الحجازية بالهيل',
    note: 'نكهة اللوز مع الهيل',
    strength: 2,
    weights: W(45, 84, 155),
    addons: [{ label: 'كما هي', price: 0 }],
    images: IMGS,
  },
];

// Home rails (merchant-editable in the Salla theme)
GHALIA.best = ['hareri', 'khawlani', 'turkish-classic', 'almond-hijazi', 'turkish-cardamom', 'almond-cardamom'];

// Demo coupons — in Salla, coupons are created from the merchant dashboard
GHALIA.coupons = {
  GHALIA10: { type: 'percent', value: 10, label: 'خصم 10% على السلة' },
  WELCOME15: { type: 'fixed', value: 15, min: 100, label: 'خصم 15 ر.س للطلبات فوق 100 ر.س' },
};

GHALIA.contact = {
  phoneDisplay: '055 716 9386',
  phoneIntl: '966557169386',
};
