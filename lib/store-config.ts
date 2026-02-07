// ============================================================
// STORE CONFIGURATION - Edit this file to customize your store
// ============================================================

export const storeConfig = {
  // ---- Store Identity ----
  name: "La Esquina",
  tagline: "Your Neighborhood Store",
  description:
    "Fresh products, friendly service, and everything you need just around the corner. Serving our community since 2010.",
  shortDescription:
    "Quality groceries, prepared meals, and daily essentials in the heart of the neighborhood.",

  // ---- Contact Information ----
  phone: "+1 (555) 123-4567",
  email: "hello@laesquina.com",
  whatsapp: "15551234567", // Numbers only, with country code
  whatsappMessage: "Hi! I'd like to know more about your products.",

  // ---- Location ----
  address: "742 Evergreen Terrace, Springfield, IL 62704",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d-122.4!3d37.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzQ4LjAiTiAxMjLCsDI0JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1",

  // ---- Working Hours ----
  hours: [
    { day: "Monday - Friday", time: "8:00 AM - 9:00 PM" },
    { day: "Saturday", time: "9:00 AM - 8:00 PM" },
    { day: "Sunday", time: "10:00 AM - 6:00 PM" },
  ],

  // ---- Social Media (leave empty to hide) ----
  social: {
    instagram: "https://instagram.com/laesquina",
    facebook: "https://facebook.com/laesquina",
    tiktok: "",
  },

  // ---- Products / Services ----
  // Categories will appear as filter tabs on the Products page
  categories: ["All", "Fresh Produce", "Bakery", "Prepared Meals", "Beverages"],

  products: [
    {
      name: "Organic Fruit Basket",
      description: "Seasonal selection of fresh organic fruits",
      price: 24.99,
      category: "Fresh Produce",
      badge: "Popular",
    },
    {
      name: "Farm Fresh Eggs",
      description: "Free-range eggs from local farms, dozen",
      price: 6.49,
      category: "Fresh Produce",
      badge: "",
    },
    {
      name: "Mixed Salad Greens",
      description: "Freshly picked lettuce, arugula, and spinach blend",
      price: 4.99,
      category: "Fresh Produce",
      badge: "",
    },
    {
      name: "Sourdough Bread",
      description: "Handcrafted artisan sourdough, baked daily",
      price: 7.99,
      category: "Bakery",
      badge: "New",
    },
    {
      name: "Cinnamon Rolls",
      description: "Warm, freshly baked with cream cheese glaze",
      price: 3.49,
      category: "Bakery",
      badge: "",
    },
    {
      name: "Whole Wheat Baguette",
      description: "Crusty French-style baguette, whole wheat",
      price: 4.49,
      category: "Bakery",
      badge: "",
    },
    {
      name: "Chicken Pesto Bowl",
      description: "Grilled chicken with basil pesto, rice, and veggies",
      price: 12.99,
      category: "Prepared Meals",
      badge: "Popular",
    },
    {
      name: "Veggie Wrap",
      description: "Fresh vegetables, hummus, and feta in a spinach wrap",
      price: 9.99,
      category: "Prepared Meals",
      badge: "",
    },
    {
      name: "Homemade Soup of the Day",
      description: "Rotating daily selection, served with bread",
      price: 6.99,
      category: "Prepared Meals",
      badge: "",
    },
    {
      name: "Cold Pressed Orange Juice",
      description: "Freshly squeezed, no additives, 16oz",
      price: 5.99,
      category: "Beverages",
      badge: "New",
    },
    {
      name: "Organic Green Smoothie",
      description: "Spinach, banana, mango, and almond milk",
      price: 7.49,
      category: "Beverages",
      badge: "",
    },
    {
      name: "House-Brewed Iced Tea",
      description: "Refreshing black tea with a hint of lemon",
      price: 3.99,
      category: "Beverages",
      badge: "",
    },
  ],

  // ---- Homepage Features ----
  features: [
    {
      title: "Fresh Daily",
      description: "Products sourced and stocked every morning from local suppliers.",
    },
    {
      title: "Family Owned",
      description: "Proudly serving our neighborhood with care for over 15 years.",
    },
    {
      title: "Fast Delivery",
      description: "Order via WhatsApp and get same-day delivery to your door.",
    },
  ],
} as const

export type Product = (typeof storeConfig.products)[number]
