// ============================================================
// STORE CONFIGURATION - Edit this file to customize your store
// All text content is bilingual: { ar: "Arabic", en: "English" }
// ============================================================

export type Locale = "ar" | "en"

export type Bilingual = {
  ar: string
  en: string
}

// Helper to get text for current locale
export function t(text: Bilingual, locale: Locale): string {
  return text[locale]
}

export const storeConfig = {
  // ---- Store Identity ----
  name: { ar: "الركن الطازج", en: "La Esquina" },
  tagline: { ar: "متجر الحي المفضل", en: "Your Neighborhood Store" },
  description: {
    ar: "منتجات طازجة، خدمة ودودة، وكل ما تحتاجه على بعد خطوات. نخدم مجتمعنا بحب منذ 2010.",
    en: "Fresh products, friendly service, and everything you need just around the corner. Serving our community since 2010.",
  },
  shortDescription: {
    ar: "بقالة عالية الجودة، وجبات جاهزة، ومستلزمات يومية في قلب الحي.",
    en: "Quality groceries, prepared meals, and daily essentials in the heart of the neighborhood.",
  },

  // ---- Contact Information ----
  phone: "+1 (555) 123-4567",
  email: "hello@laesquina.com",
  whatsapp: "15551234567",
  whatsappMessage: {
    ar: "مرحبا! أريد معرفة المزيد عن منتجاتكم.",
    en: "Hi! I'd like to know more about your products.",
  },

  // ---- Location ----
  address: {
    ar: "742 شارع إيفرغرين، سبرينغفيلد، IL 62704",
    en: "742 Evergreen Terrace, Springfield, IL 62704",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d-122.4!3d37.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzQ4LjAiTiAxMjLCsDI0JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1",

  // ---- Working Hours ----
  hours: [
    {
      day: { ar: "الإثنين - الجمعة", en: "Monday - Friday" },
      time: { ar: "٨:٠٠ ص - ٩:٠٠ م", en: "8:00 AM - 9:00 PM" },
    },
    {
      day: { ar: "السبت", en: "Saturday" },
      time: { ar: "٩:٠٠ ص - ٨:٠٠ م", en: "9:00 AM - 8:00 PM" },
    },
    {
      day: { ar: "الأحد", en: "Sunday" },
      time: { ar: "١٠:٠٠ ص - ٦:٠٠ م", en: "10:00 AM - 6:00 PM" },
    },
  ],

  // ---- Social Media (leave empty to hide) ----
  social: {
    instagram: "https://instagram.com/laesquina",
    facebook: "https://facebook.com/laesquina",
    tiktok: "",
  },

  // ---- Currency ----
  currency: { ar: "ر.س", en: "$" },

  // ---- Product Categories ----
  categories: [
    { id: "all", label: { ar: "الكل", en: "All" } },
    { id: "fresh-produce", label: { ar: "خضار وفواكه", en: "Fresh Produce" } },
    { id: "bakery", label: { ar: "مخبوزات", en: "Bakery" } },
    { id: "prepared-meals", label: { ar: "وجبات جاهزة", en: "Prepared Meals" } },
    { id: "beverages", label: { ar: "مشروبات", en: "Beverages" } },
  ],

  // ---- Products / Services ----
  products: [
    {
      name: { ar: "سلة فواكه عضوية", en: "Organic Fruit Basket" },
      description: {
        ar: "تشكيلة موسمية من الفواكه العضوية الطازجة",
        en: "Seasonal selection of fresh organic fruits",
      },
      price: 24.99,
      categoryId: "fresh-produce",
      badge: { ar: "الأكثر طلبًا", en: "Popular" },
    },
    {
      name: { ar: "بيض مزرعة طازج", en: "Farm Fresh Eggs" },
      description: {
        ar: "بيض طبيعي من مزارع محلية، دزينة",
        en: "Free-range eggs from local farms, dozen",
      },
      price: 6.49,
      categoryId: "fresh-produce",
      badge: { ar: "", en: "" },
    },
    {
      name: { ar: "خضروات سلطة مشكلة", en: "Mixed Salad Greens" },
      description: {
        ar: "خس طازج، جرجير، وسبانخ مقطوفة حديثًا",
        en: "Freshly picked lettuce, arugula, and spinach blend",
      },
      price: 4.99,
      categoryId: "fresh-produce",
      badge: { ar: "", en: "" },
    },
    {
      name: { ar: "خبز العجين المخمّر", en: "Sourdough Bread" },
      description: {
        ar: "خبز حرفي مخمر يدويًا، يخبز يوميًا",
        en: "Handcrafted artisan sourdough, baked daily",
      },
      price: 7.99,
      categoryId: "bakery",
      badge: { ar: "جديد", en: "New" },
    },
    {
      name: { ar: "لفائف القرفة", en: "Cinnamon Rolls" },
      description: {
        ar: "دافئة وطازجة مع صوص الجبن الكريمي",
        en: "Warm, freshly baked with cream cheese glaze",
      },
      price: 3.49,
      categoryId: "bakery",
      badge: { ar: "", en: "" },
    },
    {
      name: { ar: "باغيت قمح كامل", en: "Whole Wheat Baguette" },
      description: {
        ar: "باغيت فرنسي مقرمش من القمح الكامل",
        en: "Crusty French-style baguette, whole wheat",
      },
      price: 4.49,
      categoryId: "bakery",
      badge: { ar: "", en: "" },
    },
    {
      name: { ar: "طبق الدجاج بالبيستو", en: "Chicken Pesto Bowl" },
      description: {
        ar: "دجاج مشوي مع بيستو الريحان، أرز وخضار",
        en: "Grilled chicken with basil pesto, rice, and veggies",
      },
      price: 12.99,
      categoryId: "prepared-meals",
      badge: { ar: "الأكثر طلبًا", en: "Popular" },
    },
    {
      name: { ar: "لفائف الخضار", en: "Veggie Wrap" },
      description: {
        ar: "خضروات طازجة، حمص وجبنة فيتا في خبز السبانخ",
        en: "Fresh vegetables, hummus, and feta in a spinach wrap",
      },
      price: 9.99,
      categoryId: "prepared-meals",
      badge: { ar: "", en: "" },
    },
    {
      name: { ar: "شوربة اليوم", en: "Homemade Soup of the Day" },
      description: {
        ar: "تشكيلة يومية متنوعة، تقدم مع الخبز",
        en: "Rotating daily selection, served with bread",
      },
      price: 6.99,
      categoryId: "prepared-meals",
      badge: { ar: "", en: "" },
    },
    {
      name: { ar: "عصير برتقال طبيعي", en: "Cold Pressed Orange Juice" },
      description: {
        ar: "عصير طازج بدون إضافات، ١٦ أونصة",
        en: "Freshly squeezed, no additives, 16oz",
      },
      price: 5.99,
      categoryId: "beverages",
      badge: { ar: "جديد", en: "New" },
    },
    {
      name: { ar: "سموذي أخضر عضوي", en: "Organic Green Smoothie" },
      description: {
        ar: "سبانخ، موز، مانجو، وحليب اللوز",
        en: "Spinach, banana, mango, and almond milk",
      },
      price: 7.49,
      categoryId: "beverages",
      badge: { ar: "", en: "" },
    },
    {
      name: { ar: "شاي مثلج منزلي", en: "House-Brewed Iced Tea" },
      description: {
        ar: "شاي أسود منعش بلمسة ليمون",
        en: "Refreshing black tea with a hint of lemon",
      },
      price: 3.99,
      categoryId: "beverages",
      badge: { ar: "", en: "" },
    },
  ],

  // ---- Homepage Features ----
  features: [
    {
      title: { ar: "طازج يوميًا", en: "Fresh Daily" },
      description: {
        ar: "منتجات من موردين محليين كل صباح.",
        en: "Products sourced and stocked every morning from local suppliers.",
      },
    },
    {
      title: { ar: "ملك العائلة", en: "Family Owned" },
      description: {
        ar: "نخدم حينا بفخر وعناية منذ أكثر من ١٥ عامًا.",
        en: "Proudly serving our neighborhood with care for over 15 years.",
      },
    },
    {
      title: { ar: "توصيل سريع", en: "Fast Delivery" },
      description: {
        ar: "اطلب عبر واتساب واحصل على توصيل في نفس اليوم.",
        en: "Order via WhatsApp and get same-day delivery to your door.",
      },
    },
  ],

  // ---- UI Labels (used across components) ----
  ui: {
    browseProducts: { ar: "تصفح المنتجات", en: "Browse Products" },
    visitUs: { ar: "زورونا", en: "Visit Us" },
    favorites: { ar: "المفضلة", en: "Favorites" },
    popularPicks: { ar: "الأكثر طلبًا", en: "Popular Picks" },
    viewAll: { ar: "عرض جميع المنتجات", en: "View all products" },
    orderWhatsApp: { ar: "اطلب عبر واتساب", en: "Order via WhatsApp" },
    order: { ar: "اطلب", en: "Order" },
    readyToOrder: { ar: "جاهز للطلب؟", en: "Ready to order?" },
    readyToOrderDesc: {
      ar: "أرسل لنا رسالة على واتساب وسنحضر طلبك للاستلام أو التوصيل.",
      en: "Send us a message on WhatsApp and we will prepare your order for pickup or delivery.",
    },
    chatWhatsApp: { ar: "تواصل عبر واتساب", en: "Chat on WhatsApp" },
    seeLocation: { ar: "موقعنا", en: "See Our Location" },
    home: { ar: "الرئيسية", en: "Home" },
    products: { ar: "المنتجات", en: "Products" },
    contact: { ar: "تواصل معنا", en: "Contact" },
    quickLinks: { ar: "روابط سريعة", en: "Quick Links" },
    workingHours: { ar: "ساعات العمل", en: "Working Hours" },
    allRightsReserved: { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },
    whatWeOffer: { ar: "ما نقدمه", en: "What we offer" },
    ourProducts: { ar: "منتجاتنا", en: "Our Products" },
    noProducts: { ar: "لا توجد منتجات في هذه الفئة حاليًا.", en: "No products in this category yet." },
    getInTouch: { ar: "تواصل معنا", en: "Get in touch" },
    contactUs: { ar: "اتصل بنا", en: "Contact Us" },
    contactDesc: {
      ar: "نحب أن نسمع منكم. زورونا، اتصلوا بنا، أو أرسلوا رسالة عبر واتساب.",
      en: "We'd love to hear from you. Visit us, give us a call, or send a message on WhatsApp.",
    },
    address: { ar: "العنوان", en: "Address" },
    phone: { ar: "الهاتف", en: "Phone" },
    emailLabel: { ar: "البريد الإلكتروني", en: "Email" },
    whatsapp: { ar: "واتساب", en: "WhatsApp" },
    sendMessage: { ar: "أرسل لنا رسالة", en: "Send us a message" },
    getDirections: { ar: "احصل على الاتجاهات", en: "Get Directions" },
    interestedIn: { ar: "مرحبا! أنا مهتم بـ", en: "Hi! I'm interested in" },
    orderItem: { ar: "مرحبا! أريد طلب:", en: "Hi! I'd like to order:" },
    toggleMenu: { ar: "قائمة التنقل", en: "Toggle navigation menu" },
  },
} as const

export type StoreConfig = typeof storeConfig
export type Product = (typeof storeConfig.products)[number]
