// ===================================
// SHARNAM MART — STORE DATA (BRAIN)
// ===================================

// --- STORE CONFIG ---
export const STORE_CONFIG = {
  name: "Sharnam Mart",
  location: "Shajapur, MP",
  address: "Near Tanki Chouraha, Shajapur",
  whatsappNumber: "919999999999", // ← owner ka real number daalna
  adminPassword: "sharnam123",
  timing: "Mon-Sun: 8AM - 10PM",
};

// --- BULK RATES ---
export const BULK_RATES = [
  { name: "Sugar (Shakkar)", price: "₹42/kg", trend: "down" },
  { name: "Fortune Soyabean Oil 15L", price: "₹1,450/tin", trend: "up" },
  { name: "Aashirvaad Atta 10kg", price: "₹385/bag", trend: "same" },
  { name: "Toor Dal (Premium)", price: "₹160/kg", trend: "up" },
  { name: "Basmati Rice 5kg", price: "₹480/bag", trend: "same" },
  { name: "Mustard Oil 1L", price: "₹165/L", trend: "down" },
];

// --- DEALS (SUPER SAVERS) ---
export const INITIAL_DEALS = [
  {
    id: 1,
    name: "India Gate Basmati Rice 5kg",
    mrp: 550,
    price: 480,
    badge: "FESTIVE",
    type: "deal",
    img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Premium Cashews 500g",
    mrp: 450,
    price: 399,
    badge: "FRESH",
    type: "deal",
    img: "https://images.unsplash.com/photo-1536591375315-bb8bd9ed3c68?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Surf Excel Matic Liquid 1L",
    mrp: 220,
    price: 195,
    badge: "SALE",
    type: "deal",
    img: "https://images.unsplash.com/photo-1584820927498-cafe4c107873?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Tropicana Juice (Expiring soon)",
    mrp: 120,
    price: 50,
    badge: "CLEARANCE",
    type: "clearance",
    img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80",
  },
];

// --- CATEGORIES ---
export const CATEGORIES = [
  {
    label: "Grocery & Staples",
    products: [
      { name: "India Gate Basmati Rice 5kg", price: 480 },
      { name: "Aashirvaad Atta 10kg", price: 385 },
      { name: "Toor Dal 1kg", price: 160 },
      { name: "Chana Dal 1kg", price: 95 },
      { name: "Moong Dal 1kg", price: 110 },
    ],
  },
  {
    label: "Masala & Spices",
    products: [
      { name: "MDH Garam Masala 100g", price: 72 },
      { name: "Everest Turmeric 200g", price: 55 },
      { name: "Everest Red Chilli 200g", price: 80 },
      { name: "Coriander Powder 200g", price: 45 },
      { name: "Cumin Seeds 100g", price: 38 },
    ],
  },
  {
    label: "Dry Fruits & Nuts",
    products: [
      { name: "Premium Cashews 500g", price: 399 },
      { name: "California Almonds 500g", price: 420 },
      { name: "Raisins 250g", price: 150 },
      { name: "Pistachios 250g", price: 380 },
      { name: "Walnuts 250g", price: 320 },
    ],
  },
  {
    label: "Snacks & Farsan",
    products: [
      { name: "Haldiram Bhujia 400g", price: 110 },
      { name: "Kurkure Masala 90g", price: 20 },
      { name: "Lays Classic 78g", price: 20 },
      { name: "Bingo Mad Angles 75g", price: 20 },
      { name: "Haldiram Mixture 400g", price: 120 },
    ],
  },
  {
    label: "Biscuits & Cookies",
    products: [
      { name: "Parle-G 800g", price: 99 },
      { name: "Britannia Good Day 200g", price: 30 },
      { name: "Oreo Original 300g", price: 40 },
      { name: "Hide & Seek 300g", price: 45 },
      { name: "Marie Gold 250g", price: 25 },
    ],
  },
  {
    label: "Chocolates & Sweets",
    products: [
      { name: "Dairy Milk Silk 60g", price: 50 },
      { name: "Snickers 50g", price: 45 },
      { name: "KitKat 4 Finger", price: 25 },
      { name: "5 Star 40g", price: 20 },
      { name: "Ferrero Rocher 16pc", price: 360 },
    ],
  },
  {
    label: "Packaged Food",
    products: [
      { name: "Maggi Noodles 12pack", price: 150 },
      { name: "Knorr Pasta 400g", price: 65 },
      { name: "Kissan Ketchup 500g", price: 120 },
      { name: "Heinz Baked Beans 400g", price: 135 },
      { name: "MTR Ready Meals", price: 95 },
    ],
  },
  {
    label: "Beverages & Tea",
    products: [
      { name: "Tata Tea Premium 500g", price: 175 },
      { name: "Nescafe Classic 50g", price: 150 },
      { name: "Lipton Green Tea 25bags", price: 140 },
      { name: "Bru Coffee 200g", price: 195 },
      { name: "Red Bull 250ml", price: 115 },
    ],
  },
  {
    label: "Health Drinks",
    products: [
      { name: "Bournvita 500g", price: 220 },
      { name: "Horlicks 500g", price: 245 },
      { name: "Complan 500g", price: 260 },
      { name: "Ensure 400g", price: 680 },
      { name: "Protinex 250g", price: 380 },
    ],
  },
  {
    label: "Cooking Oil",
    products: [
      { name: "Fortune Mustard Oil 1L", price: 165 },
      { name: "Saffola Gold 1L", price: 210 },
      { name: "Fortune Refined Oil 1L", price: 140 },
      { name: "Olive Oil 500ml", price: 650 },
      { name: "Coconut Oil 500ml", price: 185 },
    ],
  },
  {
    label: "Personal Care",
    products: [
      { name: "Dove Soap 3pc", price: 165 },
      { name: "Dettol Body Wash 250ml", price: 199 },
      { name: "Nivea Face Wash 100ml", price: 145 },
      { name: "Vaseline Body Lotion 400ml", price: 220 },
      { name: "Dettol Soap 4pc", price: 120 },
    ],
  },
  {
    label: "Hair Care",
    products: [
      { name: "Head & Shoulders 340ml", price: 280 },
      { name: "Parachute Coconut Oil 500ml", price: 110 },
      { name: "Garnier Hair Color", price: 160 },
      { name: "TRESemme Shampoo 580ml", price: 380 },
      { name: "Dove Conditioner 180ml", price: 225 },
    ],
  },
  {
    label: "Home Cleaning",
    products: [
      { name: "Surf Excel Matic 1kg", price: 195 },
      { name: "Harpic Power Plus 500ml", price: 145 },
      { name: "Vim Liquid 500ml", price: 99 },
      { name: "Colin Glass Cleaner 500ml", price: 110 },
      { name: "Lizol Floor Cleaner 500ml", price: 135 },
    ],
  },
  {
    label: "Baby Care",
    products: [
      { name: "Pampers Diapers Medium 56pc", price: 450 },
      { name: "Johnsons Baby Wipes 72pc", price: 99 },
      { name: "Johnsons Baby Soap", price: 65 },
      { name: "Cerelac Stage 1 400g", price: 280 },
      { name: "Johnsons Baby Powder 200g", price: 145 },
    ],
  },
  {
    label: "Pooja Needs",
    products: [
      { name: "Cycle Agarbatti", price: 50 },
      { name: "Camphor Tablets", price: 40 },
      { name: "Cotton Wicks 100pc", price: 25 },
      { name: "Kumkum Pack", price: 30 },
      { name: "Dhoop Sticks", price: 35 },
    ],
  },
];

// --- GALLERY IMAGES ---
export const STORE_GALLERY = [
  "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=600&q=80",
];

// --- IMAGE PRESETS FOR ADMIN ---
export const IMAGE_PRESETS = [
  { label: "Rice", url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&fit=crop&auto=format" },
  { label: "Atta/Flour", url: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&fit=crop&auto=format" },
  { label: "Dal", url: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&fit=crop&auto=format" },
  { label: "Oil", url: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&fit=crop&auto=format" },
  { label: "Tea", url: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&fit=crop&auto=format" },
  { label: "Spices", url: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=400&fit=crop&auto=format" },
  { label: "Cashews", url: "https://images.unsplash.com/photo-1576181256399-834e3b3a49bf?w=400&fit=crop&auto=format" },
  { label: "Biscuits", url: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&fit=crop&auto=format" },
  { label: "Snacks", url: "https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=400&fit=crop&auto=format" },
  { label: "Juice", url: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&fit=crop&auto=format" },
  { label: "Soap", url: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&fit=crop&auto=format" },
  { label: "Shampoo", url: "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?w=400&fit=crop&auto=format" },
];