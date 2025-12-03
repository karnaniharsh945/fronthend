/**
 * Demo data for SHG Management System
 * Contains sample products, suppliers, transactions, members, and inventory
 * All data is India-centric with Hindi names and realistic values
 */

// Product categories common in SHGs
export const PRODUCT_CATEGORIES = [
  "हस्तशिल्प (Handicrafts)",
  "कपड़े (Textiles)",
  "खाद्य पदार्थ (Food Items)",
  "मसाले (Spices)",
  "अचार-पापड़ (Pickles & Papad)",
  "मिठाई (Sweets)",
  "सौंदर्य उत्पाद (Beauty Products)",
  "बांस उत्पाद (Bamboo Products)",
] as const

// Indian states for location
export const INDIAN_STATES = [
  "उत्तर प्रदेश",
  "बिहार",
  "मध्य प्रदेश",
  "राजस्थान",
  "महाराष्ट्र",
  "गुजरात",
  "ओडिशा",
  "झारखंड",
  "छत्तीसगढ़",
  "पश्चिम बंगाल",
] as const

// Sample SHG member data
export interface SHGMember {
  id: string
  name: string
  nameHindi: string
  phone: string
  shgName: string
  shgNameHindi: string
  village: string
  district: string
  state: string
  upiId: string
  isVerified: boolean
  joinedDate: string
  profileImage?: string
}

export const DEMO_MEMBERS: SHGMember[] = [
  {
    id: "M001",
    name: "Kamla Devi",
    nameHindi: "कमला देवी",
    phone: "9876543210",
    shgName: "Mahila Shakti SHG",
    shgNameHindi: "महिला शक्ति स्वयं सहायता समूह",
    village: "रामपुर",
    district: "वाराणसी",
    state: "उत्तर प्रदेश",
    upiId: "kamladevi@paytm",
    isVerified: true,
    joinedDate: "2022-03-15",
  },
  {
    id: "M002",
    name: "Sunita Kumari",
    nameHindi: "सुनीता कुमारी",
    phone: "9876543211",
    shgName: "Mahila Shakti SHG",
    shgNameHindi: "महिला शक्ति स्वयं सहायता समूह",
    village: "रामपुर",
    district: "वाराणसी",
    state: "उत्तर प्रदेश",
    upiId: "sunita@paytm",
    isVerified: true,
    joinedDate: "2022-04-20",
  },
  {
    id: "M003",
    name: "Geeta Bai",
    nameHindi: "गीता बाई",
    phone: "9876543212",
    shgName: "Jai Durga SHG",
    shgNameHindi: "जय दुर्गा स्वयं सहायता समूह",
    village: "सोनपुर",
    district: "पटना",
    state: "बिहार",
    upiId: "geetabai@paytm",
    isVerified: true,
    joinedDate: "2021-08-10",
  },
]

// Sample product data
export interface Product {
  id: string
  name: string
  nameHindi: string
  price: number
  description: string
  descriptionHindi: string
  category: string
  image: string
  makerStory: string
  makerStoryHindi: string
  makerId: string
  makerName: string
  stock: number
  soldCount: number
  qrCode?: string
  createdAt: string
}

export const DEMO_PRODUCTS: Product[] = [
  {
    id: "P001",
    name: "Handwoven Cotton Saree",
    nameHindi: "हाथ से बुनी सूती साड़ी",
    price: 1500,
    description: "Beautiful handwoven cotton saree with traditional design",
    descriptionHindi: "पारंपरिक डिज़ाइन वाली सुंदर हाथ से बुनी सूती साड़ी",
    category: "कपड़े (Textiles)",
    image: "/traditional-indian-cotton-saree-handwoven.jpg",
    makerStory: "Made by Kamla Devi who learned weaving from her grandmother",
    makerStoryHindi: "कमला देवी द्वारा बनाई गई जिन्होंने अपनी दादी से बुनाई सीखी",
    makerId: "M001",
    makerName: "कमला देवी",
    stock: 12,
    soldCount: 45,
    createdAt: "2024-01-15",
  },
  {
    id: "P002",
    name: "Organic Mango Pickle",
    nameHindi: "जैविक आम का अचार",
    price: 250,
    description: "Traditional homemade mango pickle with authentic spices",
    descriptionHindi: "असली मसालों के साथ पारंपरिक घर का बना आम का अचार",
    category: "अचार-पापड़ (Pickles & Papad)",
    image: "/indian-mango-pickle-jar-traditional.jpg",
    makerStory: "Recipe passed down through 4 generations",
    makerStoryHindi: "4 पीढ़ियों से चली आ रही रेसिपी",
    makerId: "M002",
    makerName: "सुनीता कुमारी",
    stock: 50,
    soldCount: 120,
    createdAt: "2024-02-10",
  },
  {
    id: "P003",
    name: "Bamboo Basket Set",
    nameHindi: "बांस की टोकरी सेट",
    price: 450,
    description: "Set of 3 handcrafted bamboo baskets",
    descriptionHindi: "3 हस्तनिर्मित बांस की टोकरियों का सेट",
    category: "बांस उत्पाद (Bamboo Products)",
    image: "/handcrafted-bamboo-baskets-indian-rural.jpg",
    makerStory: "Crafted by Geeta Bai, supporting her family for 15 years",
    makerStoryHindi: "गीता बाई द्वारा बनाया गया, 15 साल से परिवार का सहारा",
    makerId: "M003",
    makerName: "गीता बाई",
    stock: 8,
    soldCount: 67,
    createdAt: "2024-01-20",
  },
  {
    id: "P004",
    name: "Turmeric Powder (500g)",
    nameHindi: "हल्दी पाउडर (500 ग्राम)",
    price: 180,
    description: "Pure organic turmeric from local farms",
    descriptionHindi: "स्थानीय खेतों से शुद्ध जैविक हल्दी",
    category: "मसाले (Spices)",
    image: "/organic-turmeric-powder-indian-spice.jpg",
    makerStory: "Grown and processed by our SHG members",
    makerStoryHindi: "हमारे समूह की महिलाओं द्वारा उगाया और प्रोसेस किया गया",
    makerId: "M001",
    makerName: "कमला देवी",
    stock: 100,
    soldCount: 230,
    createdAt: "2024-03-01",
  },
  {
    id: "P005",
    name: "Madhubani Art Frame",
    nameHindi: "मधुबनी कला फ्रेम",
    price: 800,
    description: "Traditional Madhubani painting on handmade paper",
    descriptionHindi: "हस्तनिर्मित कागज पर पारंपरिक मधुबनी पेंटिंग",
    category: "हस्तशिल्प (Handicrafts)",
    image: "/madhubani-painting-traditional-bihar-art.jpg",
    makerStory: "Ancient art form preserved by our skilled artisan",
    makerStoryHindi: "हमारी कुशल कारीगर द्वारा संरक्षित प्राचीन कला",
    makerId: "M003",
    makerName: "गीता बाई",
    stock: 5,
    soldCount: 28,
    createdAt: "2024-02-15",
  },
  {
    id: "P006",
    name: "Besan Ladoo (12 pcs)",
    nameHindi: "बेसन के लड्डू (12 पीस)",
    price: 300,
    description: "Freshly made besan ladoo with pure ghee",
    descriptionHindi: "शुद्ध घी से बने ताजे बेसन के लड्डू",
    category: "मिठाई (Sweets)",
    image: "/besan-ladoo-indian-sweets-traditional.jpg",
    makerStory: "Made with love using traditional methods",
    makerStoryHindi: "पारंपरिक तरीकों से प्यार से बनाया गया",
    makerId: "M002",
    makerName: "सुनीता कुमारी",
    stock: 25,
    soldCount: 89,
    createdAt: "2024-03-10",
  },
]

// Sample supplier data
export interface Supplier {
  id: string
  name: string
  nameHindi: string
  phone: string
  materialType: string
  materialTypeHindi: string
  pricePerUnit: number
  unit: string
  village: string
  district: string
  state: string
  isVerified: boolean
  rating: number
  totalOrders: number
}

export const DEMO_SUPPLIERS: Supplier[] = [
  {
    id: "S001",
    name: "Ramesh Textile Supplier",
    nameHindi: "रमेश कपड़ा सप्लायर",
    phone: "9988776655",
    materialType: "Cotton Fabric",
    materialTypeHindi: "सूती कपड़ा",
    pricePerUnit: 150,
    unit: "मीटर",
    village: "भदोही",
    district: "वाराणसी",
    state: "उत्तर प्रदेश",
    isVerified: true,
    rating: 4.5,
    totalOrders: 45,
  },
  {
    id: "S002",
    name: "Sharma Spices",
    nameHindi: "शर्मा मसाले",
    phone: "9988776656",
    materialType: "Raw Spices",
    materialTypeHindi: "कच्चे मसाले",
    pricePerUnit: 200,
    unit: "किलो",
    village: "देवरिया",
    district: "देवरिया",
    state: "उत्तर प्रदेश",
    isVerified: true,
    rating: 4.8,
    totalOrders: 78,
  },
  {
    id: "S003",
    name: "Bihar Bamboo Works",
    nameHindi: "बिहार बांस वर्क्स",
    phone: "9988776657",
    materialType: "Raw Bamboo",
    materialTypeHindi: "कच्चा बांस",
    pricePerUnit: 50,
    unit: "पीस",
    village: "मुजफ्फरपुर",
    district: "मुजफ्फरपुर",
    state: "बिहार",
    isVerified: true,
    rating: 4.2,
    totalOrders: 32,
  },
  {
    id: "S004",
    name: "Organic Ghee Supplier",
    nameHindi: "जैविक घी सप्लायर",
    phone: "9988776658",
    materialType: "Pure Ghee",
    materialTypeHindi: "शुद्ध देसी घी",
    pricePerUnit: 600,
    unit: "लीटर",
    village: "आनंद",
    district: "आनंद",
    state: "गुजरात",
    isVerified: false,
    rating: 4.0,
    totalOrders: 15,
  },
]

// Sample UPI transaction data
export interface UPITransaction {
  id: string
  payerName: string
  payerUPI: string
  amount: number
  productId?: string
  productName?: string
  timestamp: string
  status: "success" | "pending" | "failed"
}

export const DEMO_TRANSACTIONS: UPITransaction[] = [
  {
    id: "TXN001",
    payerName: "Rahul Sharma",
    payerUPI: "rahul@upi",
    amount: 1500,
    productId: "P001",
    productName: "हाथ से बुनी सूती साड़ी",
    timestamp: "2024-11-30T10:30:00",
    status: "success",
  },
  {
    id: "TXN002",
    payerName: "Priya Singh",
    payerUPI: "priya@paytm",
    amount: 500,
    productId: "P002",
    productName: "जैविक आम का अचार",
    timestamp: "2024-11-30T11:45:00",
    status: "success",
  },
  {
    id: "TXN003",
    payerName: "Amit Kumar",
    payerUPI: "amit@gpay",
    amount: 800,
    productId: "P005",
    productName: "मधुबनी कला फ्रेम",
    timestamp: "2024-11-30T14:20:00",
    status: "success",
  },
  {
    id: "TXN004",
    payerName: "Sneha Patel",
    payerUPI: "sneha@phonepe",
    amount: 450,
    productId: "P003",
    productName: "बांस की टोकरी सेट",
    timestamp: "2024-11-29T09:15:00",
    status: "success",
  },
  {
    id: "TXN005",
    payerName: "Vikram Reddy",
    payerUPI: "vikram@upi",
    amount: 360,
    productId: "P004",
    productName: "हल्दी पाउडर",
    timestamp: "2024-11-29T16:30:00",
    status: "success",
  },
  {
    id: "TXN006",
    payerName: "Meera Joshi",
    payerUPI: "meera@paytm",
    amount: 600,
    productId: "P006",
    productName: "बेसन के लड्डू",
    timestamp: "2024-11-28T12:00:00",
    status: "success",
  },
  {
    id: "TXN007",
    payerName: "Ravi Verma",
    payerUPI: "ravi@gpay",
    amount: 1500,
    productId: "P001",
    productName: "हाथ से बुनी सूती साड़ी",
    timestamp: "2024-11-28T15:45:00",
    status: "success",
  },
  {
    id: "TXN008",
    payerName: "Anita Gupta",
    payerUPI: "anita@phonepe",
    amount: 250,
    productId: "P002",
    productName: "जैविक आम का अचार",
    timestamp: "2024-11-27T10:20:00",
    status: "success",
  },
]

// Inventory data with low stock alerts
export interface InventoryItem {
  productId: string
  productName: string
  productNameHindi: string
  currentStock: number
  minStock: number
  lastRestocked: string
  category: string
}

export const DEMO_INVENTORY: InventoryItem[] = [
  {
    productId: "P001",
    productName: "Handwoven Cotton Saree",
    productNameHindi: "हाथ से बुनी सूती साड़ी",
    currentStock: 12,
    minStock: 10,
    lastRestocked: "2024-11-25",
    category: "कपड़े (Textiles)",
  },
  {
    productId: "P002",
    productName: "Organic Mango Pickle",
    productNameHindi: "जैविक आम का अचार",
    currentStock: 50,
    minStock: 20,
    lastRestocked: "2024-11-28",
    category: "अचार-पापड़ (Pickles & Papad)",
  },
  {
    productId: "P003",
    productName: "Bamboo Basket Set",
    productNameHindi: "बांस की टोकरी सेट",
    currentStock: 3,
    minStock: 10,
    lastRestocked: "2024-11-20",
    category: "बांस उत्पाद (Bamboo Products)",
  },
  {
    productId: "P004",
    productName: "Turmeric Powder",
    productNameHindi: "हल्दी पाउडर",
    currentStock: 100,
    minStock: 30,
    lastRestocked: "2024-11-30",
    category: "मसाले (Spices)",
  },
  {
    productId: "P005",
    productName: "Madhubani Art Frame",
    productNameHindi: "मधुबनी कला फ्रेम",
    currentStock: 2,
    minStock: 5,
    lastRestocked: "2024-11-15",
    category: "हस्तशिल्प (Handicrafts)",
  },
  {
    productId: "P006",
    productName: "Besan Ladoo",
    productNameHindi: "बेसन के लड्डू",
    currentStock: 25,
    minStock: 15,
    lastRestocked: "2024-11-29",
    category: "मिठाई (Sweets)",
  },
]

// Helper function to calculate today's sales
export function getTodaySales(): number {
  const today = new Date().toISOString().split("T")[0]
  return DEMO_TRANSACTIONS.filter((t) => t.timestamp.startsWith(today) && t.status === "success").reduce(
    (sum, t) => sum + t.amount,
    0,
  )
}

// Helper function to get weekly sales
export function getWeeklySales(): number {
  const weekAgo = new Date()
  weekAgo.setDate(weekAgo.getDate() - 7)
  return DEMO_TRANSACTIONS.filter((t) => new Date(t.timestamp) >= weekAgo && t.status === "success").reduce(
    (sum, t) => sum + t.amount,
    0,
  )
}

// Helper function to get low stock items
export function getLowStockItems(): InventoryItem[] {
  return DEMO_INVENTORY.filter((item) => item.currentStock <= item.minStock)
}

// Sales data for charts (last 7 days)
export const WEEKLY_SALES_DATA = [
  { day: "सोम", sales: 2500, orders: 4 },
  { day: "मंगल", sales: 1800, orders: 3 },
  { day: "बुध", sales: 3200, orders: 5 },
  { day: "गुरु", sales: 2100, orders: 3 },
  { day: "शुक्र", sales: 4500, orders: 7 },
  { day: "शनि", sales: 5200, orders: 8 },
  { day: "रवि", sales: 3800, orders: 6 },
]

// Monthly collection data
export const MONTHLY_COLLECTION_DATA = [
  { month: "जन", amount: 45000 },
  { month: "फर", amount: 52000 },
  { month: "मार्च", amount: 48000 },
  { month: "अप्रैल", amount: 61000 },
  { month: "मई", amount: 55000 },
  { month: "जून", amount: 67000 },
]
