import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingBag,
  Search,
  Menu as MenuIcon,
  X,
  Star,
  MapPin,
  Phone,
  Clock,
  ChefHat,
  Flame,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Truck,
  ShieldCheck,
  LayoutDashboard,
  UtensilsCrossed,
  ClipboardList,
  Users,
  Tag,
  Settings,
  LogOut,
  ArrowRight,
  MessageCircle,
  CreditCard,
  Banknote,
  Smartphone,
  Edit2,
  Database,
  Server,
  Copy,
  Check,
  AlertCircle,
  Sparkles,
  TrendingUp,
  Package,
  Award,
  Lock,
  ChevronRight,
  RefreshCw,
  FileCode2,
  FolderTree,
  Rocket,
  CheckSquare,
  XCircle,
  Upload,
  Calendar,
  Instagram,
  Facebook,
  Youtube,
  ExternalLink,
  History
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid
} from 'recharts';

// ============================================================================
// 1. INITIAL SEED DATA — FOOD HOME (GAJUWAKA, VISAKHAPATNAM)
// ============================================================================

const INITIAL_SETTINGS = {
  restaurantName: 'Food Home Pvt Ltd',
  legalName: 'Nagendra Foods Pvt Ltd',
  brandTagline: 'Authentic Andhra Biryani, Coastal Starters & Rooftop Dining',
  address: '6-60-9/2/1, Sramika Nagar, Chaitanya Nagar, Gajuwaka, Andhra Pradesh 530026',
  phone: '+91 891 251 8844',
  whatsapp: '919848012345',
  email: 'orders@foodhome.in',
  openingHours: '4:00 AM – 11:30 PM (Open Daily)',
  priceRange: '₹200–600 per person',
  googleRating: 4.8,
  googleReviewCount: 2040,
  deliveryCharge: 40,
  freeDeliveryThreshold: 499,
  gstPercent: 5,
  codEnabled: true,
  razorpayTestMode: true,
  promoBanner: '🎉 Rooftop Dining & All-You-Can-Eat Specials! Use code FOODHOME10 for 10% OFF on orders above ₹300.',
  features: ['All you can eat', 'Rooftop seating', 'Vegetarian options', 'Family-friendly'],
  socialLinks: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    swiggy: 'https://www.swiggy.com'
  }
};

const INITIAL_CATEGORIES = ['All', 'Starters', 'Biryani', 'Main Course', 'Snacks', 'Beverages', 'Desserts'];

const INITIAL_MENU = [
  {
    id: 'dish-1',
    name: 'Crispy Chicken Lollipop',
    category: 'Starters',
    price: 260,
    isVeg: false,
    available: true,
    featured: true,
    bestseller: true,
    rating: 4.9,
    prepTime: '15–20 mins',
    description: 'Golden-fried chicken winglets tossed in our signature spicy Gajuwaka garlic-chilli glaze, served with Schezwan dip.',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Mild', 'Medium', 'Andhra Spicy'],
      addons: [
        { name: 'Extra Schezwan Dip', price: 30 },
        { name: 'Mint Chutney', price: 20 }
      ]
    }
  },
  {
    id: 'dish-2',
    name: 'Karivepaku Kaju Chicken Vepudu',
    category: 'Starters',
    price: 295,
    isVeg: false,
    available: true,
    featured: true,
    bestseller: true,
    rating: 4.9,
    prepTime: '20 mins',
    description: 'Beloved South Indian dry fry tossed with aromatic fresh curry leaves (karivepaku), roasted whole cashews, and crushed black pepper.',
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Medium', 'Andhra Spicy', 'Extra Fiery'],
      addons: [
        { name: 'Extra Roasted Cashews', price: 45 },
        { name: 'Onion Lemon Salad', price: 20 }
      ]
    }
  },
  {
    id: 'dish-3',
    name: 'Gongura Chicken Biryani',
    category: 'Biryani',
    price: 320,
    isVeg: false,
    available: true,
    featured: true,
    bestseller: true,
    rating: 4.9,
    prepTime: '25 mins',
    description: 'Long-grain basmati rice dum-cooked with tangy Andhra sorrel leaves (gongura) and tender spiced chicken. Served with mirchi ka salan & raita.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Mild', 'Medium', 'Andhra Spicy'],
      addons: [
        { name: 'Boiled Egg (1 pc)', price: 25 },
        { name: 'Extra Raita & Salan', price: 35 },
        { name: 'Extra Gongura Paste', price: 30 }
      ]
    }
  },
  {
    id: 'dish-4',
    name: 'Tandoori Chicken (Full)',
    category: 'Starters',
    price: 480,
    isVeg: false,
    available: true,
    featured: true,
    bestseller: false,
    rating: 4.8,
    prepTime: '25 mins',
    description: 'Whole spring chicken marinated overnight in hung curd, Kashmiri chilli, and royal garam masala, roasted in a glowing charcoal clay oven.',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Mild', 'Medium', 'Spicy'],
      addons: [
        { name: 'Butter Basting', price: 35 },
        { name: 'Rumali Roti (2 pcs)', price: 60 }
      ]
    }
  },
  {
    id: 'dish-5',
    name: 'Cayenne Chicken with Herb Rice',
    category: 'Main Course',
    price: 340,
    isVeg: false,
    available: true,
    featured: true,
    bestseller: false,
    rating: 4.8,
    prepTime: '20 mins',
    description: 'Guest-favorite continental specialty: pan-seared chicken breast glazed in creamy cayenne pepper sauce served over buttery garlic herb rice.',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Mild', 'Medium', 'Spicy'],
      addons: [
        { name: 'Sautéed Exotic Veggies', price: 50 },
        { name: 'Extra Cayenne Sauce', price: 40 }
      ]
    }
  },
  {
    id: 'dish-6',
    name: 'Food Home Special Dum Biryani',
    category: 'Biryani',
    price: 295,
    isVeg: false,
    available: true,
    featured: false,
    bestseller: true,
    rating: 4.8,
    prepTime: '20 mins',
    description: 'Aromatic saffron-infused Hyderabadi & Coastal fusion dum biryani layered with caramelized onions, mint, and succulent chicken pieces.',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Mild', 'Medium', 'Andhra Spicy'],
      addons: [
        { name: 'Boiled Egg', price: 25 },
        { name: 'Double Masala', price: 35 }
      ]
    }
  },
  {
    id: 'dish-7',
    name: 'Royal Vegetable Pulao',
    category: 'Biryani',
    price: 230,
    isVeg: true,
    available: true,
    featured: false,
    bestseller: false,
    rating: 4.7,
    prepTime: '18 mins',
    description: 'Fragrant ghee-roasted basmati pulao studded with golden cashews, soft paneer cubes, green peas, and whole spices.',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Mild', 'Medium'],
      addons: [
        { name: 'Extra Paneer Cubes', price: 50 },
        { name: 'Boondi Raita', price: 30 }
      ]
    }
  },
  {
    id: 'dish-8',
    name: 'Hara Bhara Kabab',
    category: 'Starters',
    price: 210,
    isVeg: true,
    available: true,
    featured: false,
    bestseller: false,
    rating: 4.7,
    prepTime: '15 mins',
    description: 'Crisp, pan-griddled spinach, green pea, and spiced potato patties crowned with roasted cashew halves.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Mild', 'Medium'],
      addons: [{ name: 'Extra Mint Dip', price: 20 }]
    }
  },
  {
    id: 'dish-9',
    name: 'Veg Lollipop',
    category: 'Starters',
    price: 195,
    isVeg: true,
    available: true,
    featured: false,
    bestseller: false,
    rating: 4.6,
    prepTime: '15 mins',
    description: 'Crunchy Indo-Chinese vegetable drumsticks glazed with tangy ginger-garlic Manchurian reduction.',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Mild', 'Medium', 'Spicy'],
      addons: [{ name: 'Schezwan Sauce', price: 25 }]
    }
  },
  {
    id: 'dish-10',
    name: 'Bourbon Chicken',
    category: 'Main Course',
    price: 310,
    isVeg: false,
    available: true,
    featured: false,
    bestseller: false,
    rating: 4.8,
    prepTime: '20 mins',
    description: 'Tender wok-tossed chicken pieces simmered in a rich, glossy sweet-and-savory smoky glaze with toasted sesame.',
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Mild', 'Medium'],
      addons: [{ name: 'Steamed Jasmine Rice', price: 90 }]
    }
  },
  {
    id: 'dish-11',
    name: 'Paneer Butter Masala',
    category: 'Main Course',
    price: 265,
    isVeg: true,
    available: true,
    featured: false,
    bestseller: true,
    rating: 4.8,
    prepTime: '18 mins',
    description: 'Soft cottage cheese cubes simmered in velvety tomato-cashew makhani gravy finished with kasuri methi and cream.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Mild', 'Medium'],
      addons: [
        { name: 'Butter Naan (1 pc)', price: 55 },
        { name: 'Garlic Naan (1 pc)', price: 65 }
      ]
    }
  },
  {
    id: 'dish-12',
    name: 'Scotch Egg',
    category: 'Snacks',
    price: 160,
    isVeg: false,
    available: true,
    featured: false,
    bestseller: false,
    rating: 4.7,
    prepTime: '15 mins',
    description: 'Soft-centered boiled egg wrapped in spiced minced chicken, rolled in golden panko crumbs and fried crisp.',
    image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Mild', 'Medium'],
      addons: [{ name: 'Garlic Mayo', price: 25 }]
    }
  },
  {
    id: 'dish-13',
    name: 'Mint Mojito Mocktail',
    category: 'Beverages',
    price: 120,
    isVeg: true,
    available: true,
    featured: false,
    bestseller: true,
    rating: 4.8,
    prepTime: '5 mins',
    description: 'Refreshing muddled garden mint leaves, fresh Vizag lime juice, crushed ice, and sparkling soda.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Regular Sweet', 'Less Sugar'],
      addons: []
    }
  },
  {
    id: 'dish-14',
    name: 'Blue Berry Mocktail',
    category: 'Beverages',
    price: 135,
    isVeg: true,
    available: true,
    featured: false,
    bestseller: false,
    rating: 4.7,
    prepTime: '5 mins',
    description: 'Vibrant chilled blueberry crush layered with citrus zest, mint sprig, and sparkling tonic.',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Regular Sweet', 'Less Sugar'],
      addons: []
    }
  },
  {
    id: 'dish-15',
    name: 'Shahi Double Ka Meetha',
    category: 'Desserts',
    price: 140,
    isVeg: true,
    available: true,
    featured: false,
    bestseller: false,
    rating: 4.9,
    prepTime: '10 mins',
    description: 'Traditional royal Hyderabadi bread pudding soaked in saffron-cardamom rabri and garnished with slivered pistachios.',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
    customizations: {
      spiceLevels: ['Served Warm', 'Served Chilled'],
      addons: [{ name: 'Vanilla Ice Cream Scoop', price: 45 }]
    }
  }
];

const INITIAL_COUPONS = [
  {
    id: 'cpn-1',
    code: 'FOODHOME10',
    type: 'percent',
    value: 10,
    maxDiscount: 150,
    minOrder: 300,
    expiryDate: '2026-12-31',
    active: true,
    description: '10% off up to ₹150 on orders above ₹300'
  },
  {
    id: 'cpn-2',
    code: 'BIRYANI50',
    type: 'flat',
    value: 50,
    maxDiscount: 50,
    minOrder: 350,
    expiryDate: '2026-12-31',
    active: true,
    description: 'Flat ₹50 off on orders above ₹350'
  },
  {
    id: 'cpn-3',
    code: 'ROOFTOP15',
    type: 'percent',
    value: 15,
    maxDiscount: 220,
    minOrder: 700,
    expiryDate: '2026-12-31',
    active: true,
    description: '15% off up to ₹220 on family orders above ₹700'
  }
];

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    customerName: 'Sailaja Badnana',
    rating: 5,
    comment: 'Cayenne chicken with herb rice continental item is very tasty and nice service. Rooftop ambiance is wonderful for family dinners!',
    date: '2026-12-10',
    status: 'approved',
    dishTag: 'Cayenne Chicken with Herb Rice'
  },
  {
    id: 'rev-2',
    customerName: 'King Sivaranjan',
    rating: 5,
    comment: 'We ate South Indian starter Karivepaku Kaju Chicken Vepudu here. Authentic Andhra flavors, generous portions, and super friendly staff.',
    date: '2026-12-14',
    status: 'approved',
    dishTag: 'Karivepaku Kaju Chicken Vepudu'
  },
  {
    id: 'rev-3',
    customerName: 'Kotla Satyanarayana',
    rating: 5,
    comment: 'The Gongura Biryani and Crispy Lollipop were very yummy. Clean seating, quick service, and great value for money in Gajuwaka.',
    date: '2026-12-18',
    status: 'approved',
    dishTag: 'Gongura Chicken Biryani'
  },
  {
    id: 'rev-4',
    customerName: 'Manoj Kumar Gayen',
    rating: 4,
    comment: 'Homely food taste with restaurant-grade presentation. Loved the Mint Mojito and Tandoori Chicken Full.',
    date: '2026-12-20',
    status: 'approved',
    dishTag: 'Tandoori Chicken (Full)'
  },
  {
    id: 'rev-5',
    customerName: 'Priya Darshini',
    rating: 5,
    comment: 'Ordered Royal Veg Pulao and Hara Bhara Kabab online — delivered piping hot within 30 mins!',
    date: '2026-12-23',
    status: 'pending',
    dishTag: 'Royal Vegetable Pulao'
  }
];

const INITIAL_ORDERS = [
  {
    id: 'ORD-FH-8421',
    customerName: 'Ravi Teja Naidu',
    mobile: '9848123456',
    orderType: 'delivery',
    address: 'Flat 302, Sai Nilayam, Chaitanya Nagar, Gajuwaka, Visakhapatnam - 530026',
    notes: 'Make biryani medium spicy please.',
    items: [
      { id: 'dish-3', name: 'Gongura Chicken Biryani', price: 320, quantity: 2, spiceLevel: 'Medium', addons: [] },
      { id: 'dish-1', name: 'Crispy Chicken Lollipop', price: 260, quantity: 1, spiceLevel: 'Andhra Spicy', addons: [] }
    ],
    subtotal: 900,
    discount: 90,
    couponCode: 'FOODHOME10',
    gst: 41,
    deliveryCharge: 0,
    total: 851,
    paymentMethod: 'Razorpay UPI (Test)',
    paymentStatus: 'Paid',
    status: 'Preparing',
    createdAt: '2026-12-24 20:42'
  },
  {
    id: 'ORD-FH-8420',
    customerName: 'Lakshmi Narayana',
    mobile: '9177456789',
    orderType: 'delivery',
    address: 'D.No 12-4-18, Near IDBI Bank, Sramika Nagar, Gajuwaka - 530026',
    notes: 'Ring the bell twice.',
    items: [
      { id: 'dish-2', name: 'Karivepaku Kaju Chicken Vepudu', price: 295, quantity: 1, spiceLevel: 'Andhra Spicy', addons: [] },
      { id: 'dish-13', name: 'Mint Mojito Mocktail', price: 120, quantity: 2, spiceLevel: 'Regular Sweet', addons: [] }
    ],
    subtotal: 535,
    discount: 50,
    couponCode: 'BIRYANI50',
    gst: 24,
    deliveryCharge: 0,
    total: 509,
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending (COD)',
    status: 'Out for delivery',
    createdAt: '2026-12-24 20:15'
  },
  {
    id: 'ORD-FH-8419',
    customerName: 'Anusha Reddy',
    mobile: '9989654321',
    orderType: 'takeaway',
    address: 'Self Pickup at Food Home Counter',
    notes: 'Extra mint chutney.',
    items: [
      { id: 'dish-11', name: 'Paneer Butter Masala', price: 265, quantity: 1, spiceLevel: 'Mild', addons: [] },
      { id: 'dish-7', name: 'Royal Vegetable Pulao', price: 230, quantity: 1, spiceLevel: 'Mild', addons: [] }
    ],
    subtotal: 495,
    discount: 0,
    couponCode: '',
    gst: 25,
    deliveryCharge: 0,
    total: 520,
    paymentMethod: 'Razorpay UPI (Test)',
    paymentStatus: 'Paid',
    status: 'Delivered',
    createdAt: '2026-12-24 19:20'
  }
];

const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Preparing',
  'Ready',
  'Out for delivery',
  'Delivered',
  'Cancelled'
];

const WEEKLY_ANALYTICS = [
  { day: 'Mon', orders: 42, revenue: 18400 },
  { day: 'Tue', orders: 38, revenue: 16900 },
  { day: 'Wed', orders: 51, revenue: 23100 },
  { day: 'Thu', orders: 59, revenue: 26850 },
  { day: 'Fri', orders: 74, revenue: 35200 },
  { day: 'Sat', orders: 96, revenue: 46800 },
  { day: 'Sun', orders: 88, revenue: 42900 }
];

// ============================================================================
// 2. PRODUCTION FULL-STACK BLUEPRINT CODE (SQL, EXPRESS, ENV, DEPLOYMENT)
// ============================================================================

const BLUEPRINT_DOCS = {
  structure: `RestaurantPro/
├── client/                         # React + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/             # Navbar, Footer, Toast, VegBadge, ImageWithFallback
│   │   │   ├── customer/           # Hero, MenuCard, DishModal, CartDrawer, OrderTracker
│   │   │   └── admin/              # KPICards, RevenueChart, MenuManager, OrderBoard
│   │   ├── context/                # AuthContext, CartContext, RestaurantContext
│   │   ├── hooks/                  # useMenu, useOrders, useRazorpay
│   │   ├── services/               # api.ts, supabaseClient.ts
│   │   └── App.tsx
│   └── package.json
├── server/                         # Node.js + Express.js + TypeScript
│   ├── src/
│   │   ├── config/                 # supabaseAdmin.ts, razorpay.ts
│   │   ├── middleware/             # authMiddleware.ts, roleGuard.ts, rateLimiter.ts
│   │   ├── routes/                 # menu.routes.ts, orders.routes.ts, payments.routes.ts
│   │   ├── controllers/            # orderController.ts, paymentController.ts
│   │   ├── validators/             # zod schemas (Indian mobile, pincode, cart)
│   │   └── server.ts
│   └── package.json
├── supabase/
│   ├── schema.sql                  # Full PostgreSQL schema + RLS policies
│   └── seed.sql                    # Food Home initial data
└── .env.example`,

  sql: `-- ============================================================================
-- RestaurantPro — Supabase PostgreSQL Schema & Row Level Security (RLS)
-- ============================================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USERS (Extends Supabase auth.users with role-based access)
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'staff', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. RESTAURANTS
CREATE TABLE public.restaurants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  tagline TEXT,
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. RESTAURANT SETTINGS
CREATE TABLE public.restaurant_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID UNIQUE REFERENCES public.restaurants(id) ON DELETE CASCADE,
  opening_hours TEXT NOT NULL DEFAULT '4:00 AM - 11:30 PM',
  delivery_charge NUMERIC(10,2) NOT NULL DEFAULT 40.00,
  free_delivery_threshold NUMERIC(10,2) NOT NULL DEFAULT 499.00,
  gst_percent NUMERIC(5,2) NOT NULL DEFAULT 5.00,
  cod_enabled BOOLEAN DEFAULT TRUE,
  razorpay_enabled BOOLEAN DEFAULT TRUE,
  promo_banner TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. CATEGORIES
CREATE TABLE public.categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID REFERENCES public.restaurants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. FOOD ITEMS
CREATE TABLE public.food_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID REFERENCES public.restaurants(id) ON DELETE CASCADE,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
  image_url TEXT,
  is_veg BOOLEAN NOT NULL DEFAULT TRUE,
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  customizations JSONB DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. CUSTOMERS
CREATE TABLE public.customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  mobile TEXT UNIQUE NOT NULL CHECK (mobile ~ '^[6-9][0-9]{9}$'),
  default_address TEXT,
  total_orders INT DEFAULT 0,
  total_spent NUMERIC(12,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. COUPONS
CREATE TABLE public.coupons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID REFERENCES public.restaurants(id) ON DELETE CASCADE,
  code TEXT UNIQUE NOT NULL,
  discount_type TEXT NOT NULL CHECK (discount_type IN ('percent', 'flat')),
  discount_value NUMERIC(10,2) NOT NULL,
  max_discount NUMERIC(10,2),
  min_order_amount NUMERIC(10,2) DEFAULT 0,
  expires_at TIMESTAMPTZ NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. ORDERS
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_code TEXT UNIQUE NOT NULL,
  restaurant_id UUID REFERENCES public.restaurants(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  customer_mobile TEXT NOT NULL,
  order_type TEXT NOT NULL CHECK (order_type IN ('delivery', 'takeaway')),
  delivery_address TEXT,
  order_notes TEXT,
  subtotal NUMERIC(10,2) NOT NULL,
  discount_amount NUMERIC(10,2) DEFAULT 0,
  gst_amount NUMERIC(10,2) DEFAULT 0,
  delivery_charge NUMERIC(10,2) DEFAULT 0,
  total_amount NUMERIC(10,2) NOT NULL,
  coupon_code TEXT,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('razorpay', 'cod')),
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN (
    'Pending', 'Confirmed', 'Preparing', 'Ready', 'Out for delivery', 'Delivered', 'Cancelled'
  )),
  idempotency_key TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. ORDER ITEMS
CREATE TABLE public.order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
  food_item_id UUID REFERENCES public.food_items(id) ON DELETE SET NULL,
  item_name TEXT NOT NULL,
  unit_price NUMERIC(10,2) NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  customizations JSONB DEFAULT '{}'::JSONB
);

-- 10. REVIEWS
CREATE TABLE public.reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID REFERENCES public.restaurants(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NOT NULL,
  dish_tag TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================
ALTER TABLE public.food_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.restaurant_settings ENABLE ROW LEVEL SECURITY;

-- Public read access for menu & approved reviews
CREATE POLICY "Public can read menu" ON public.food_items FOR SELECT USING (true);
CREATE POLICY "Public can read approved reviews" ON public.reviews FOR SELECT USING (status = 'approved');
CREATE POLICY "Public can submit reviews" ON public.reviews FOR INSERT WITH CHECK (status = 'pending');

-- Helper function to verify admin role
CREATE OR REPLACE FUNCTION public.is_admin() RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE SQL SECURITY DEFINER;

-- Admin full management policies
CREATE POLICY "Admins manage food_items" ON public.food_items FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage orders" ON public.orders FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage reviews" ON public.reviews FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage coupons" ON public.coupons FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage settings" ON public.restaurant_settings FOR ALL USING (public.is_admin());`,

  backend: `// ============================================================================
// server/src/server.ts — Node.js + Express + Supabase + Razorpay Verification
// ============================================================================
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import crypto from 'crypto';
import Razorpay from 'razorpay';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(express.json());

// Server-side Supabase Admin client (NEVER expose SERVICE_ROLE_KEY to frontend)
const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!
});

// Indian Mobile & Order Validation Schema
const CreateOrderSchema = z.object({
  customerName: z.string().min(2),
  mobile: z.string().regex(/^[6-9]\\d{9}$/, 'Valid 10-digit Indian mobile required'),
  orderType: z.enum(['delivery', 'takeaway']),
  address: z.string().optional(),
  items: z.array(z.object({
    foodItemId: z.string().uuid(),
    quantity: z.number().int().min(1)
  })).min(1),
  couponCode: z.string().optional(),
  paymentMethod: z.enum(['razorpay', 'cod']),
  idempotencyKey: z.string().min(8)
});

// Auth Middleware for Admin Routes
async function requireAdmin(req: any, res: any, next: any) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Missing auth token' });

  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) return res.status(401).json({ error: 'Invalid token' });

  const { data: profile } = await supabase
    .from('users').select('role').eq('id', user.id).single();

  if (profile?.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  req.user = user;
  next();
}

// POST /api/orders — Server-side price calculation + duplicate protection
app.post('/api/orders', async (req, res) => {
  try {
    const parsed = CreateOrderSchema.parse(req.body);

    // 1. Check duplicate order submission via idempotency key
    const { data: existing } = await supabase
      .from('orders').select('*').eq('idempotency_key', parsed.idempotencyKey).single();
    if (existing) return res.status(200).json({ order: existing, duplicate: true });

    // 2. Fetch authoritative prices from DB (never trust client prices)
    const itemIds = parsed.items.map(i => i.foodItemId);
    const { data: dbItems } = await supabase
      .from('food_items').select('id, name, price, is_available').in('id', itemIds);

    let subtotal = 0;
    for (const reqItem of parsed.items) {
      const dbItem = dbItems?.find(d => d.id === reqItem.foodItemId);
      if (!dbItem || !dbItem.is_available) {
        return res.status(400).json({ error: 'One or more items are unavailable' });
      }
      subtotal += Number(dbItem.price) * reqItem.quantity;
    }

    const gst = Math.round(subtotal * 0.05);
    const deliveryCharge = parsed.orderType === 'delivery' && subtotal < 499 ? 40 : 0;
    const totalAmount = subtotal + gst + deliveryCharge;

    // 3. Create Razorpay Order if online payment
    let razorpayOrder = null;
    if (parsed.paymentMethod === 'razorpay') {
      razorpayOrder = await razorpay.orders.create({
        amount: Math.round(totalAmount * 100), // in paise
        currency: 'INR',
        receipt: \`rcpt_\${Date.now()}\`
      });
    }

    const orderCode = \`ORD-FH-\${Math.floor(1000 + Math.random() * 9000)}\`;
    const { data: createdOrder, error } = await supabase
      .from('orders')
      .insert({
        order_code: orderCode,
        customer_name: parsed.customerName,
        customer_mobile: parsed.mobile,
        order_type: parsed.orderType,
        delivery_address: parsed.address,
        subtotal,
        gst_amount: gst,
        delivery_charge: deliveryCharge,
        total_amount: totalAmount,
        payment_method: parsed.paymentMethod,
        razorpay_order_id: razorpayOrder?.id ?? null,
        idempotency_key: parsed.idempotencyKey
      })
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ order: createdOrder, razorpayOrder });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// POST /api/payments/verify — Cryptographic Razorpay signature check
app.post('/api/payments/verify', async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
    .update(\`\${razorpay_order_id}|\${razorpay_payment_id}\`)
    .digest('hex');

  if (expected !== razorpay_signature) {
    return res.status(400).json({ verified: false, error: 'Invalid payment signature' });
  }

  await supabase
    .from('orders')
    .update({ payment_status: 'paid', razorpay_payment_id, status: 'Confirmed' })
    .eq('razorpay_order_id', razorpay_order_id);

  res.json({ verified: true });
});

// PATCH /api/admin/orders/:id/status — Protected Admin Endpoint
app.patch('/api/admin/orders/:id/status', requireAdmin, async (req, res) => {
  const { status } = req.body;
  const { data, error } = await supabase
    .from('orders').update({ status, updated_at: new Date().toISOString() })
    .eq('id', req.params.id).select().single();

  if (error) return res.status(400).json({ error: error.message });
  res.json({ order: data });
});

app.listen(process.env.PORT || 5000, () => console.log('RestaurantPro API running'));`,

  envAndDeploy: `# ============================================================================
# .env.example (Place client keys in client/.env and secret keys in server/.env)
# ============================================================================

# --- FRONTEND (client/.env) ---
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
VITE_RAZORPAY_KEY_ID=rzp_test_XXXXXXXXXXXXXX

# --- BACKEND (server/.env — NEVER COMMIT OR EXPOSE TO BROWSER) ---
PORT=5000
FRONTEND_URL=http://localhost:5173
SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
RAZORPAY_KEY_ID=rzp_test_XXXXXXXXXXXXXX
RAZORPAY_KEY_SECRET=YOUR_RAZORPAY_TEST_SECRET

# ============================================================================
# LOCAL DEVELOPMENT & DEPLOYMENT INSTRUCTIONS
# ============================================================================
# 1. Database Setup:
#    - Create a free project at https://supabase.com
#    - Open SQL Editor -> paste and run supabase/schema.sql
#
# 2. Admin Account Setup:
#    - Create an admin user in Supabase Auth (e.g., admin@foodhome.in)
#    - Run in SQL Editor:
#      INSERT INTO public.users (id, full_name, email, role)
#      VALUES ('<AUTH_USER_UUID>', 'Food Home Admin', 'admin@foodhome.in', 'admin');
#
# 3. Local Run:
#    cd server && npm install && npm run dev
#    cd client && npm install && npm run dev
#
# 4. Production Deployment:
#    - Frontend: Deploy /client to Vercel (set VITE_* env vars)
#    - Backend: Deploy /server to Render or Railway (set server env vars)
#    - Switch RAZORPAY_KEY_ID/SECRET from Test Mode to Live Mode after KYC.`
};

// ============================================================================
// 3. REUSABLE UI HELPER COMPONENTS
// ============================================================================

function VegBadge({ isVeg }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center w-4 h-4 rounded-sm border-2 shrink-0 ${
        isVeg ? 'border-emerald-600' : 'border-red-600'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${isVeg ? 'bg-emerald-600' : 'bg-red-600'}`}
      />
    </span>
  );
}

function FoodImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-amber-100 to-orange-200 text-amber-900 ${className}`}
      >
        <UtensilsCrossed className="w-8 h-8 opacity-60 mb-1" />
        <span className="text-xs font-medium opacity-70 px-2 text-center line-clamp-1">{alt}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function StatusBadge({ status }) {
  const styles = {
    Pending: 'bg-amber-100 text-amber-800 border-amber-200',
    Confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
    Preparing: 'bg-orange-100 text-orange-800 border-orange-200',
    Ready: 'bg-purple-100 text-purple-800 border-purple-200',
    'Out for delivery': 'bg-indigo-100 text-indigo-800 border-indigo-200',
    Delivered: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Cancelled: 'bg-red-100 text-red-800 border-red-200'
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${
        styles[status] || 'bg-stone-100 text-stone-700 border-stone-200'
      }`}
    >
      {status}
    </span>
  );
}

// ============================================================================
// 4. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Persistent state helpers
  const loadState = (key, fallback) => {
    try {
      const saved = localStorage.getItem(`foodhome_${key}`);
      return saved ? JSON.parse(saved) : fallback;
    } catch {
      return fallback;
    }
  };

  // Core Application State
  const [settings, setSettings] = useState(() => loadState('settings', INITIAL_SETTINGS));
  const [categories, setCategories] = useState(() => loadState('categories', INITIAL_CATEGORIES));
  const [menu, setMenu] = useState(() => loadState('menu', INITIAL_MENU));
  const [orders, setOrders] = useState(() => loadState('orders', INITIAL_ORDERS));
  const [coupons, setCoupons] = useState(() => loadState('coupons', INITIAL_COUPONS));
  const [reviews, setReviews] = useState(() => loadState('reviews', INITIAL_REVIEWS));
  const [cart, setCart] = useState(() => loadState('cart', []));

  // Navigation & UI State
  const [activePage, setActivePage] = useState('home'); // home | menu | checkout | tracking | reviews | contact | admin
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponInput, setCouponInput] = useState('');
  const [trackedOrderId, setTrackedOrderId] = useState('ORD-FH-8421');
  const [toast, setToast] = useState(null);

  // Menu Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dietFilter, setDietFilter] = useState('all'); // all | veg | nonveg
  const [sortBy, setSortBy] = useState('popular');

  // Admin Auth & Navigation State
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [adminTab, setAdminTab] = useState('overview'); // overview | menu | orders | customers | offers | settings | blueprint
  const [adminEmail, setAdminEmail] = useState('admin@foodhome.in');
  const [adminPassword, setAdminPassword] = useState('Admin@2026');
  const [adminLoginError, setAdminLoginError] = useState('');

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('foodhome_settings', JSON.stringify(settings));
      localStorage.setItem('foodhome_categories', JSON.stringify(categories));
      localStorage.setItem('foodhome_menu', JSON.stringify(menu));
      localStorage.setItem('foodhome_orders', JSON.stringify(orders));
      localStorage.setItem('foodhome_coupons', JSON.stringify(coupons));
      localStorage.setItem('foodhome_reviews', JSON.stringify(reviews));
      localStorage.setItem('foodhome_cart', JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [settings, categories, menu, orders, coupons, reviews, cart]);
  // Toast helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Cart Calculations
  const cartItemCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const addonsTotal = (item.addons || []).reduce((a, b) => a + b.price, 0);
        return sum + (item.price + addonsTotal) * item.quantity;
      }, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (cartSubtotal < appliedCoupon.minOrder) return 0;
    if (appliedCoupon.type === 'percent') {
      const calc = Math.round((cartSubtotal * appliedCoupon.value) / 100);
      return appliedCoupon.maxDiscount ? Math.min(calc, appliedCoupon.maxDiscount) : calc;
    }
    return Math.min(appliedCoupon.value, cartSubtotal);
  }, [appliedCoupon, cartSubtotal]);

  const computeTotals = (orderType = 'delivery') => {
    const taxable = Math.max(0, cartSubtotal - discountAmount);
    const gst = Math.round((taxable * settings.gstPercent) / 100);
    const deliveryFee =
      orderType === 'takeaway' || cartSubtotal === 0 || cartSubtotal >= settings.freeDeliveryThreshold
        ? 0
        : settings.deliveryCharge;
    const grandTotal = taxable + gst + deliveryFee;
    return { taxable, gst, deliveryFee, grandTotal };
  };

  // Cart Actions
  const addToCart = (dish, quantity = 1, spiceLevel = 'Medium', addons = []) => {
    if (!dish.available) {
      showToast('This dish is currently sold out.', 'error');
      return;
    }
    const addonKey = addons.map((a) => a.name).sort().join(',');
    const cartKey = `${dish.id}__${spiceLevel}__${addonKey}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: dish.id,
          name: dish.name,
          price: dish.price,
          image: dish.image,
          isVeg: dish.isVeg,
          quantity,
          spiceLevel,
          addons
        }
      ];
    });
    showToast(`Added ${dish.name} to cart`);
  };

  const updateCartQty = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleApplyCoupon = (codeOverride) => {
    const code = (codeOverride || couponInput).trim().toUpperCase();
    if (!code) return;
    const found = coupons.find((c) => c.code.toUpperCase() === code && c.active);
    if (!found) {
      showToast('Invalid or expired coupon code.', 'error');
      return;
    }
    if (cartSubtotal < found.minOrder) {
      showToast(`Minimum order ₹${found.minOrder} required for ${found.code}.`, 'error');
      return;
    }
    setAppliedCoupon(found);
    setCouponInput(found.code);
    showToast(`Coupon ${found.code} applied!`);
  };

  // Derived Customers Directory from Orders
  const customersList = useMemo(() => {
    const map = new Map();
    orders.forEach((o) => {
      const existing = map.get(o.mobile) || {
        name: o.customerName,
        mobile: o.mobile,
        address: o.address,
        orderCount: 0,
        totalSpent: 0,
        lastOrder: o.createdAt,
        orders: []
      };
      existing.orderCount += 1;
      if (o.status !== 'Cancelled') existing.totalSpent += o.total;
      existing.orders.push(o);
      map.set(o.mobile, existing);
    });
    return Array.from(map.values());
  }, [orders]);

  // Filtered Menu
  const filteredMenu = useMemo(() => {
    return menu
      .filter((item) => {
        if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
        if (dietFilter === 'veg' && !item.isVeg) return false;
        if (dietFilter === 'nonveg' && item.isVeg) return false;
        if (
          searchQuery.trim() &&
          !`${item.name} ${item.description} ${item.category}`
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        return (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0) || b.rating - a.rating;
      });
  }, [menu, selectedCategory, dietFilter, searchQuery, sortBy]);

  const approvedReviews = useMemo(
    () => reviews.filter((r) => r.status === 'approved'),
    [reviews]
  );

  const navigateTo = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ============================================================================
  // 5. SUB-VIEWS: CUSTOMER PAGES
  // ============================================================================

  const renderHomePage = () => {
    const featuredDishes = menu.filter((d) => d.featured && d.available).slice(0, 6);

    return (
      <div className="space-y-16 pb-16">
        {/* Promo Strip */}
        {settings.promoBanner && (
          <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-600 text-white text-center py-2.5 px-4 text-xs sm:text-sm font-medium">
            {settings.promoBanner}
          </div>
        )}

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8">
          <div className="relative rounded-3xl overflow-hidden bg-[#291C15] text-white shadow-2xl">
            <div className="absolute inset-0">
              <FoodImage
                src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1600&q=80"
                alt="Food Home Signature Biryani"
                className="w-full h-full object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1E120C] via-[#291C15]/90 to-transparent" />
            </div>

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center p-6 sm:p-12 lg:p-16">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 bg-orange-500/20 border border-orange-400/40 text-orange-200 px-3 py-1 rounded-full text-xs font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {settings.googleRating} Rated ({settings.googleReviewCount.toLocaleString()}+ Reviews)
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 px-3 py-1 rounded-full text-xs font-semibold">
                    <Clock className="w-3.5 h-3.5" /> Open Now · Closes 11:30 PM
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                  {settings.restaurantName}
                </h1>
                <p className="text-base sm:text-lg text-amber-100/90 max-w-xl leading-relaxed">
                  {settings.brandTagline}. Experience royal Gongura Biryani, sizzling Karivepaku Kaju
                  Chicken Vepudu, and chilled mocktails in the heart of Gajuwaka.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => navigateTo('menu')}
                    className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-orange-900/40 transition-all cursor-pointer"
                  >
                    Order Now <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => navigateTo('menu')}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-semibold px-7 py-3.5 rounded-xl transition-all cursor-pointer"
                  >
                    Explore Menu
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-amber-200/80">
                  {settings.features.map((feat) => (
                    <span key={feat} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-orange-400" /> {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Highlight Card */}
              <div className="lg:col-span-5 hidden lg:block">
                <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-4">
                  <div className="relative rounded-xl overflow-hidden h-52">
                    <FoodImage
                      src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
                      alt="Gongura Chicken Biryani"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                      Chef&apos;s Signature
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-lg text-white">Gongura Chicken Biryani</h3>
                      <p className="text-xs text-amber-200/80">Served with Mirchi Ka Salan & Raita</p>
                    </div>
                    <span className="text-xl font-extrabold text-orange-400">₹320</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Info Cards */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Clock,
                title: 'Opening Hours',
                value: settings.openingHours,
                sub: 'Breakfast, Lunch & Dinner'
              },
              {
                icon: MapPin,
                title: 'Gajuwaka Location',
                value: 'Sramika Nagar, Chaitanya Nagar',
                sub: 'Visakhapatnam, AP 530026'
              },
              {
                icon: Truck,
                title: 'Fast Local Delivery',
                value: `Free above ₹${settings.freeDeliveryThreshold}`,
                sub: `Flat ₹${settings.deliveryCharge} under threshold`
              },
              {
                icon: Award,
                title: 'Dining Experience',
                value: settings.priceRange,
                sub: 'Rooftop Seating · All You Can Eat'
              }
            ].map((info, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-orange-100 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4"
              >
                <div className="p-3 rounded-xl bg-orange-50 text-orange-600 shrink-0">
                  <info.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                    {info.title}
                  </p>
                  <p className="font-bold text-[#291C15] mt-0.5 text-sm">{info.value}</p>
                  <p className="text-xs text-stone-500 mt-0.5">{info.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Signature Dishes */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-orange-600 font-bold text-xs uppercase tracking-widest">
                Crowd Favorites
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#291C15] mt-1">
                Signature Dishes of {settings.restaurantName}
              </h2>
            </div>
            <button
              onClick={() => navigateTo('menu')}
              className="inline-flex items-center gap-1.5 text-orange-600 hover:text-orange-700 font-semibold text-sm cursor-pointer"
            >
              View Full Menu <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDishes.map((dish) => (
              <div
                key={dish.id}
                className="group bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div
                  onClick={() => setSelectedDish(dish)}
                  className="relative h-52 overflow-hidden cursor-pointer"
                >
                  <FoodImage
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xs font-bold text-[#291C15] flex items-center gap-1.5 shadow-sm">
                      <VegBadge isVeg={dish.isVeg} />
                      {dish.category}
                    </span>
                    {dish.bestseller && (
                      <span className="bg-orange-600 text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm">
                        <Flame className="w-3 h-3" /> Bestseller
                      </span>
                    )}
                  </div>
                  <span className="absolute bottom-3 right-3 bg-[#291C15]/90 text-amber-300 px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {dish.rating}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3
                      onClick={() => setSelectedDish(dish)}
                      className="font-bold text-lg text-[#291C15] group-hover:text-orange-600 transition-colors cursor-pointer"
                    >
                      {dish.name}
                    </h3>
                    <p className="text-sm text-stone-500 mt-1.5 line-clamp-2">{dish.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                    <div>
                      <span className="text-xl font-extrabold text-[#291C15]">₹{dish.price}</span>
                      <span className="block text-[11px] text-stone-400">{dish.prepTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedDish(dish)}
                        className="px-3 py-2 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
                      >
                        Customize
                      </button>
                      <button
                        onClick={() => addToCart(dish)}
                        className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Customer Reviews Preview */}
        <section className="bg-[#F7EDE2] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-orange-600 font-bold text-xs uppercase tracking-widest">
                  Loved by Gajuwaka Foodies
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#291C15] mt-1">
                  What Our Guests Say ({settings.googleRating}★)
                </h2>
              </div>
              <button
                onClick={() => navigateTo('reviews')}
                className="inline-flex items-center gap-2 bg-[#291C15] hover:bg-stone-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl cursor-pointer"
              >
                Read & Write Reviews <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {approvedReviews.slice(0, 3).map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-orange-100 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-200'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-stone-700 leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
                  </div>
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-sm text-[#291C15]">{rev.customerName}</p>
                      {rev.dishTag && (
                        <p className="text-xs text-orange-600 font-medium">Tried: {rev.dishTag}</p>
                      )}
                    </div>
                    <span className="text-xs text-stone-400">{rev.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location & Contact CTA Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#291C15] rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Visit Our Rooftop Restaurant or Order Online
              </h2>
              <p className="text-amber-100/80 text-sm sm:text-base">{settings.address}</p>
              <p className="text-orange-400 font-semibold text-sm">
                Call: {settings.phone} · {settings.openingHours}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
                  `Hello ${settings.restaurantName}, I would like to inquire about dining / ordering.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
              <button
                onClick={() => navigateTo('contact')}
                className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4" /> Get Directions
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  };

  // ============================================================================
  // MENU PAGE
  // ============================================================================
  const renderMenuPage = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-orange-600 font-bold text-xs uppercase tracking-widest">
            Freshly Prepared Daily
          </span>
          <h1 className="text-3xl font-extrabold text-[#291C15] mt-1">Our Menu</h1>
          <p className="text-sm text-stone-500 mt-1">
            All prices in Indian Rupees (₹ INR). Click any dish to customize spice level &amp; add-ons.
          </p>
        </div>

        {/* Search & Sort */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search biryani, lollipop, mojito..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-stone-200 bg-white text-sm font-medium text-stone-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="popular">Sort: Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category & Diet Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#291C15] text-white shadow-sm'
                  : 'bg-stone-100 text-stone-600 hover:bg-orange-50 hover:text-orange-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {[
            { id: 'all', label: 'All Items' },
            { id: 'veg', label: 'Veg Only' },
            { id: 'nonveg', label: 'Non-Veg' }
          ].map((d) => (
            <button
              key={d.id}
              onClick={() => setDietFilter(d.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                dietFilter === d.id
                  ? 'border-orange-600 bg-orange-50 text-orange-700'
                  : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
              }`}
            >
              {d.id === 'veg' && <VegBadge isVeg={true} />}
              {d.id === 'nonveg' && <VegBadge isVeg={false} />}
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      {filteredMenu.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-stone-300">
          <UtensilsCrossed className="w-12 h-12 text-stone-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-[#291C15]">No dishes match your filter</h3>
          <p className="text-sm text-stone-500 mt-1">Try clearing your search or selecting another category.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setDietFilter('all');
            }}
            className="mt-4 px-5 py-2.5 bg-orange-600 text-white rounded-xl text-sm font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMenu.map((dish) => (
            <div
              key={dish.id}
              className={`bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col ${
                !dish.available ? 'opacity-65 grayscale-[30%]' : ''
              }`}
            >
              <div
                onClick={() => dish.available && setSelectedDish(dish)}
                className="relative h-48 overflow-hidden cursor-pointer"
              >
                <FoodImage src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-white/95 px-2.5 py-1 rounded-lg text-xs font-bold text-[#291C15] flex items-center gap-1.5">
                    <VegBadge isVeg={dish.isVeg} /> {dish.isVeg ? 'Veg' : 'Non-Veg'}
                  </span>
                  {dish.bestseller && (
                    <span className="bg-orange-600 text-white px-2.5 py-1 rounded-lg text-xs font-bold">
                      Bestseller
                    </span>
                  )}
                </div>
                {!dish.available && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="bg-red-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                      Currently Unavailable
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      onClick={() => dish.available && setSelectedDish(dish)}
                      className="font-bold text-lg text-[#291C15] hover:text-orange-600 cursor-pointer"
                    >
                      {dish.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md shrink-0">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {dish.rating}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-orange-600 mt-0.5">{dish.category}</p>
                  <p className="text-sm text-stone-500 mt-2 line-clamp-2">{dish.description}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                  <span className="text-xl font-extrabold text-[#291C15]">₹{dish.price}</span>
                  <div className="flex items-center gap-2">
                    <button
                      disabled={!dish.available}
                      onClick={() => setSelectedDish(dish)}
                      className="px-3 py-2 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-40 cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      disabled={!dish.available}
                      onClick={() => addToCart(dish)}
                      className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold disabled:bg-stone-300 cursor-pointer"
                    >
                      + Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // ============================================================================
  // CHECKOUT PAGE (Indian Mobile Validation + Razorpay Test Mode + COD)
  // ============================================================================
  const CheckoutView = () => {
    const [customerName, setCustomerName] = useState('');
    const [mobile, setMobile] = useState('');
    const [orderType, setOrderType] = useState('delivery');
    const [address, setAddress] = useState('');
    const [pincode, setPincode] = useState('530026');
    const [notes, setNotes] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('razorpay');
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showRazorpayModal, setShowRazorpayModal] = useState(false);
    const [upiId, setUpiId] = useState('success@razorpay');

    const { gst, deliveryFee, grandTotal } = computeTotals(orderType);

    if (cart.length === 0) {
      return (
        <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
          <ShoppingBag className="w-16 h-16 text-stone-300 mx-auto" />
          <h2 className="text-2xl font-bold text-[#291C15]">Your cart is empty</h2>
          <p className="text-sm text-stone-500">Add delicious dishes from our menu to proceed to checkout.</p>
          <button
            onClick={() => navigateTo('menu')}
            className="px-6 py-3 bg-orange-600 text-white rounded-xl font-semibold cursor-pointer"
          >
            Browse Menu
          </button>
        </div>
      );
    }

    const validate = () => {
      const nextErrors = {};
      if (customerName.trim().length < 2) nextErrors.customerName = 'Please enter your full name.';
      if (!/^[6-9]\d{9}$/.test(mobile.trim()))
        nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number (starts with 6-9).';
      if (orderType === 'delivery') {
        if (address.trim().length < 8) nextErrors.address = 'Please enter complete delivery address.';
        if (!/^\d{6}$/.test(pincode.trim())) nextErrors.pincode = 'Enter a valid 6-digit Indian pincode.';
      }
      setErrors(nextErrors);
      return Object.keys(nextErrors).length === 0;
    };

    const finalizeOrder = (paidViaOnline = false) => {
      setIsSubmitting(true);
      setTimeout(() => {
        const newOrderId = `ORD-FH-${Math.floor(1000 + Math.random() * 9000)}`;
        const now = new Date();
        const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
          now.getDate()
        ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(
          now.getMinutes()
        ).padStart(2, '0')}`;

        const newOrder = {
          id: newOrderId,
          customerName: customerName.trim(),
          mobile: mobile.trim(),
          orderType,
          address:
            orderType === 'delivery'
              ? `${address.trim()}, Visakhapatnam - ${pincode.trim()}`
              : `Self Pickup at ${settings.restaurantName}`,
          notes: notes.trim(),
          items: cart.map((c) => ({
            id: c.id,
            name: c.name,
            price: c.price + (c.addons || []).reduce((s, a) => s + a.price, 0),
            quantity: c.quantity,
            spiceLevel: c.spiceLevel,
            addons: c.addons
          })),
          subtotal: cartSubtotal,
          discount: discountAmount,
          couponCode: appliedCoupon?.code || '',
          gst,
          deliveryCharge: deliveryFee,
          total: grandTotal,
          paymentMethod: paidViaOnline ? 'Razorpay UPI (Test)' : 'Cash on Delivery',
          paymentStatus: paidViaOnline ? 'Paid' : 'Pending (COD)',
          status: paidViaOnline ? 'Confirmed' : 'Pending',
          createdAt: timestamp
        };

        setOrders((prev) => [newOrder, ...prev]);
        setCart([]);
        setAppliedCoupon(null);
        setCouponInput('');
        setTrackedOrderId(newOrderId);
        setIsSubmitting(false);
        setShowRazorpayModal(false);
        showToast(`Order ${newOrderId} placed successfully!`);
        navigateTo('tracking');
      }, 700);
    };

    const handlePlaceOrder = (e) => {
      e.preventDefault();
      if (isSubmitting) return;
      if (!validate()) return;

      if (paymentMethod === 'razorpay') {
        setShowRazorpayModal(true);
      } else {
        finalizeOrder(false);
      }
    };

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-extrabold text-[#291C15] mb-6">Checkout</h1>

        <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-12 gap-8">
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Delivery vs Takeaway */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
              <h2 className="font-bold text-lg text-[#291C15]">1. Fulfillment Method</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'delivery', label: 'Home Delivery', sub: '30–40 mins', icon: Truck },
                  { id: 'takeaway', label: 'Takeaway / Pickup', sub: 'No delivery fee', icon: ShoppingBag }
                ].map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setOrderType(opt.id)}
                    className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer flex items-start gap-3 ${
                      orderType === opt.id
                        ? 'border-orange-600 bg-orange-50/70'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <opt.icon
                      className={`w-5 h-5 mt-0.5 ${
                        orderType === opt.id ? 'text-orange-600' : 'text-stone-400'
                      }`}
                    />
                    <div>
                      <p className="font-bold text-sm text-[#291C15]">{opt.label}</p>
                      <p className="text-xs text-stone-500">{opt.sub}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Customer Details */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
              <h2 className="font-bold text-lg text-[#291C15]">2. Customer &amp; Address Details</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Srinivas Rao"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                  {errors.customerName && (
                    <p className="text-xs text-red-600 mt-1">{errors.customerName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    Indian Mobile Number (+91) *
                  </label>
                  <input
                    type="tel"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                    placeholder="9848012345"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                  {errors.mobile && <p className="text-xs text-red-600 mt-1">{errors.mobile}</p>}
                </div>
              </div>

              {orderType === 'delivery' && (
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-stone-600 mb-1">
                      Complete Delivery Address *
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Flat / Door No, Street, Landmark, Gajuwaka"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                    {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">Pincode *</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                      placeholder="530026"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                    {errors.pincode && <p className="text-xs text-red-600 mt-1">{errors.pincode}</p>}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Cooking / Delivery Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Less spicy, call upon arrival, extra raita..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-lg text-[#291C15]">3. Payment Method</h2>
                {settings.razorpayTestMode && (
                  <span className="text-[11px] font-bold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
                    Razorpay Test Mode Active
                  </span>
                )}
              </div>

              <div className="space-y-3">
                <label
                  className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer ${
                    paymentMethod === 'razorpay'
                      ? 'border-orange-600 bg-orange-50/70'
                      : 'border-stone-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'razorpay'}
                      onChange={() => setPaymentMethod('razorpay')}
                      className="accent-orange-600"
                    />
                    <Smartphone className="w-5 h-5 text-orange-600" />
                    <div>
                      <p className="font-bold text-sm text-[#291C15]">
                        UPI / Cards / Netbanking (Razorpay)
                      </p>
                      <p className="text-xs text-stone-500">
                        GPay, PhonePe, Paytm, RuPay &amp; Credit/Debit Cards
                      </p>
                    </div>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                </label>

                {settings.codEnabled && (
                  <label
                    className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-orange-600 bg-orange-50/70'
                        : 'border-stone-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="accent-orange-600"
                      />
                      <Banknote className="w-5 h-5 text-emerald-600" />
                      <div>
                        <p className="font-bold text-sm text-[#291C15]">Cash on Delivery (COD)</p>
                        <p className="text-xs text-stone-500">Pay via Cash or UPI at your doorstep</p>
                      </div>
                    </div>
                  </label>
                )}
              </div>
            </div>
          </div>

          {/* Right Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm sticky top-24 space-y-5">
              <h2 className="font-bold text-lg text-[#291C15]">Order Summary</h2>
              <div className="divide-y divide-stone-100 max-h-64 overflow-y-auto pr-1">
                {cart.map((item) => {
                  const unitPrice = item.price + (item.addons || []).reduce((s, a) => s + a.price, 0);
                  return (
                    <div key={item.cartKey} className="py-3 flex justify-between gap-3 text-sm">
                      <div>
                        <p className="font-semibold text-[#291C15] flex items-center gap-1.5">
                          <VegBadge isVeg={item.isVeg} />
                          {item.name} × {item.quantity}
                        </p>
                        <p className="text-xs text-stone-400">
                          {item.spiceLevel}
                          {item.addons?.length ? ` · +${item.addons.map((a) => a.name).join(', ')}` : ''}
                        </p>
                      </div>
                      <span className="font-bold text-[#291C15]">₹{unitPrice * item.quantity}</span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-stone-100 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>Item Subtotal</span>
                  <span>₹{cartSubtotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Coupon ({appliedCoupon?.code})</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-600">
                  <span>GST ({settings.gstPercent}%)</span>
                  <span>₹{gst}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Delivery Charge</span>
                  <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                </div>
                <div className="flex justify-between text-lg font-extrabold text-[#291C15] pt-3 border-t border-stone-200">
                  <span>Grand Total</span>
                  <span>₹{grandTotal}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-base shadow-lg shadow-orange-600/20 transition-all disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? 'Placing Order...' : `Place Order · ₹${grandTotal}`}
              </button>
              <p className="text-[11px] text-center text-stone-400">
                Card details are never stored. Protected with server-side payment verification.
              </p>
            </div>
          </div>
        </form>

        {/* Simulated Razorpay Test Mode Modal */}
        {showRazorpayModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
              <div className="bg-[#1B2559] text-white p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
                    Razorpay Secure · Test Mode
                  </p>
                  <h3 className="font-bold text-lg">{settings.restaurantName}</h3>
                </div>
                <span className="text-xl font-extrabold">₹{grandTotal}</span>
              </div>
              <div className="p-6 space-y-4">
                <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs p-3 rounded-xl">
                  Sandbox test mode active. Configure live <code>RAZORPAY_KEY_ID</code> in your backend{' '}
                  <code>.env</code> for production settlements.
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    Test UPI ID (GPay / PhonePe / Paytm)
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowRazorpayModal(false)}
                    className="flex-1 py-2.5 rounded-xl border border-stone-200 text-sm font-semibold text-stone-600 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => finalizeOrder(true)}
                    disabled={isSubmitting}
                    className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer"
                  >
                    {isSubmitting ? 'Verifying...' : `Pay ₹${grandTotal} (Test)`}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ============================================================================
  // ORDER TRACKING PAGE
  // ============================================================================
  const renderTrackingPage = () => {
    const order = orders.find((o) => o.id.toLowerCase() === trackedOrderId.trim().toLowerCase());
    const steps = ['Pending', 'Confirmed', 'Preparing', 'Ready', 'Out for delivery', 'Delivered'];
    const currentIdx = order ? steps.indexOf(order.status) : -1;

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div>
          <span className="text-orange-600 font-bold text-xs uppercase tracking-widest">
            Live Order Status
          </span>
          <h1 className="text-3xl font-extrabold text-[#291C15] mt-1">Track Your Order</h1>
        </div>

        {/* Search Bar + Recent Order Pills */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={trackedOrderId}
              onChange={(e) => setTrackedOrderId(e.target.value)}
              placeholder="Enter Order ID (e.g., ORD-FH-8421)"
              className="flex-1 px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-stone-400 font-semibold">Recent Orders:</span>
            {orders.slice(0, 4).map((o) => (
              <button
                key={o.id}
                onClick={() => setTrackedOrderId(o.id)}
                className={`px-3 py-1 rounded-full font-semibold border cursor-pointer ${
                  trackedOrderId === o.id
                    ? 'bg-orange-600 text-white border-orange-600'
                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-orange-50'
                }`}
              >
                {o.id}
              </button>
            ))}
          </div>
        </div>

        {!order ? (
          <div className="bg-white p-12 rounded-2xl border border-dashed border-stone-300 text-center">
            <Package className="w-12 h-12 text-stone-300 mx-auto mb-2" />
            <p className="font-bold text-[#291C15]">Order not found</p>
            <p className="text-sm text-stone-500">Please double-check your Order ID.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
            <div className="bg-[#291C15] text-white p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-amber-300 font-semibold uppercase">Order Confirmed</p>
                <h2 className="text-2xl font-extrabold">{order.id}</h2>
                <p className="text-xs text-stone-300 mt-0.5">Placed on {order.createdAt}</p>
              </div>
              <div className="text-right">
                <StatusBadge status={order.status} />
                <p className="text-lg font-extrabold text-orange-400 mt-1">₹{order.total}</p>
              </div>
            </div>

            <div className="p-6 space-y-8">
              {/* Progress Stepper */}
              {order.status === 'Cancelled' ? (
                <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center gap-3">
                  <XCircle className="w-6 h-6 shrink-0" />
                  <div>
                    <p className="font-bold">This order was cancelled.</p>
                    <p className="text-xs">If you paid online, refunds are processed within 3–5 business days.</p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
                  {steps.map((step, index) => {
                    const completed = index <= currentIdx;
                    return (
                      <div
                        key={step}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          completed
                            ? 'bg-orange-50 border-orange-300 text-orange-800'
                            : 'bg-stone-50 border-stone-200 text-stone-400'
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded-full mx-auto mb-1.5 flex items-center justify-center text-xs font-bold ${
                            completed ? 'bg-orange-600 text-white' : 'bg-stone-200 text-stone-500'
                          }`}
                        >
                          {completed ? <Check className="w-4 h-4" /> : index + 1}
                        </div>
                        <p className="text-[11px] font-bold leading-tight">{step}</p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Order Details */}
              <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-stone-100">
                <div className="space-y-2 text-sm">
                  <h3 className="font-bold text-[#291C15]">Delivery Information</h3>
                  <p className="text-stone-700 font-medium">{order.customerName}</p>
                  <p className="text-stone-500">+91 {order.mobile}</p>
                  <p className="text-stone-500">{order.address}</p>
                  <p className="text-xs text-stone-500 pt-1">
                    Payment: <span className="font-semibold text-[#291C15]">{order.paymentMethod}</span> ({order.paymentStatus})
                  </p>
                </div>

                <div className="space-y-2 text-sm">
                  <h3 className="font-bold text-[#291C15]">Items Ordered</h3>
                  <div className="space-y-1.5">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-stone-600">
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <span className="font-semibold text-[#291C15]">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-stone-100 flex justify-between font-bold text-[#291C15]">
                    <span>Total Paid / Payable</span>
                    <span>₹{order.total}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-between items-center gap-3 pt-4 border-t border-stone-100">
                <p className="text-xs text-stone-500">
                  Tip: Update this order&apos;s status inside the <strong>Admin Panel</strong> to see live updates here!
                </p>
                <a
                  href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
                    `Hi ${settings.restaurantName}, I need an update on my order ${order.id}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Support
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ============================================================================
  // CUSTOMER REVIEWS PAGE
  // ============================================================================
  const ReviewsView = () => {
    const [revName, setRevName] = useState('');
    const [revRating, setRevRating] = useState(5);
    const [revDish, setRevDish] = useState('');
    const [revComment, setRevComment] = useState('');

    const handleSubmitReview = (e) => {
      e.preventDefault();
      if (!revName.trim() || !revComment.trim()) {
        showToast('Please enter your name and review comment.', 'error');
        return;
      }
      const newRev = {
        id: `rev-${Date.now()}`,
        customerName: revName.trim(),
        rating: revRating,
        dishTag: revDish.trim(),
        comment: revComment.trim(),
        date: new Date().toISOString().slice(0, 10),
        status: 'pending'
      };
      setReviews((prev) => [newRev, ...prev]);
      setRevName('');
      setRevDish('');
      setRevComment('');
      showToast('Thank you! Your review has been submitted for admin approval.');
    };

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Rating Summary + Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#291C15] text-white p-6 rounded-2xl space-y-3">
              <p className="text-xs uppercase tracking-widest text-orange-400 font-bold">
                Google &amp; Diner Rating
              </p>
              <div className="flex items-end gap-3">
                <span className="text-5xl font-extrabold">{settings.googleRating}</span>
                <div className="pb-1">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-amber-100/80 mt-1">
                    Based on {settings.googleReviewCount.toLocaleString()}+ reviews
                  </p>
                </div>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed">
                Diners highlight our delicious Gongura Biryani, Karivepaku Kaju Chicken Vepudu,
                pleasant rooftop atmosphere, and friendly staff.
              </p>
            </div>

            <form
              onSubmit={handleSubmitReview}
              className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4"
            >
              <h2 className="font-bold text-lg text-[#291C15]">Share Your Experience</h2>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Your Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRevRating(star)}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= revRating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Your Name *</label>
                <input
                  type="text"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Favorite Dish (Optional)
                </label>
                <input
                  type="text"
                  value={revDish}
                  onChange={(e) => setRevDish(e.target.value)}
                  placeholder="e.g., Crispy Chicken Lollipop"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Review *</label>
                <textarea
                  rows={3}
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="Tell us about the food, service, and ambiance..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </div>

          {/* Right Approved Reviews List */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-extrabold text-[#291C15]">
              Verified Diner Reviews ({approvedReviews.length})
            </h2>
            {approvedReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-700 font-bold flex items-center justify-center">
                      {rev.customerName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[#291C15]">{rev.customerName}</p>
                      <p className="text-xs text-stone-400">{rev.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-lg">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold text-amber-800">{rev.rating}.0</span>
                  </div>
                </div>
                <p className="text-sm text-stone-700 leading-relaxed">{rev.comment}</p>
                {rev.dishTag && (
                  <span className="inline-block text-xs font-semibold bg-stone-100 text-stone-600 px-3 py-1 rounded-full">
                    Ordered: {rev.dishTag}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // CONTACT & GOOGLE MAPS PAGE
  // ============================================================================
  const renderContactPage = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <span className="text-orange-600 font-bold text-xs uppercase tracking-widest">
          Visit or Reach Us
        </span>
        <h1 className="text-3xl font-extrabold text-[#291C15] mt-1">Contact {settings.restaurantName}</h1>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-5">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-[#291C15]">Restaurant Address</h3>
                <p className="text-sm text-stone-600 mt-1">{settings.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-[#291C15]">Opening Hours</h3>
                <p className="text-sm text-stone-600 mt-1">{settings.openingHours}</p>
                <p className="text-xs text-emerald-600 font-semibold mt-0.5">
                  All You Can Eat · Rooftop Seating Available
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Phone className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-[#291C15]">Phone &amp; Reservations</h3>
                <p className="text-sm text-stone-600 mt-1">{settings.phone}</p>
                <p className="text-xs text-stone-400">{settings.email}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-100 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
                  `Hello ${settings.restaurantName}, I'd like to book a rooftop table / place an order.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 px-4 rounded-xl"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#291C15] hover:bg-stone-800 text-white font-bold text-sm py-3 px-4 rounded-xl"
              >
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </div>

            {/* Live Popular Times & Wait Info */}
            <div className="bg-orange-50/70 border border-orange-100 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-700">
                  Live Dining Status
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  Less busy than usual
                </span>
              </div>
              <p className="text-xs text-stone-600">
                Usually up to <strong>15 mins wait</strong> · Guests typically spend 30 min to 2 hr here.
              </p>
            </div>

            {/* Social Media & Partner Links */}
            <div className="pt-2 border-t border-stone-100 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                Follow &amp; Connect
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={settings.socialLinks?.instagram || 'https://instagram.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 hover:bg-orange-50 hover:text-orange-700 text-xs font-bold text-stone-700 transition-colors"
                >
                  <Instagram className="w-4 h-4" /> Instagram
                </a>
                <a
                  href={settings.socialLinks?.facebook || 'https://facebook.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 hover:bg-orange-50 hover:text-orange-700 text-xs font-bold text-stone-700 transition-colors"
                >
                  <Facebook className="w-4 h-4" /> Facebook
                </a>
                <a
                  href={settings.socialLinks?.youtube || 'https://youtube.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 hover:bg-orange-50 hover:text-orange-700 text-xs font-bold text-stone-700 transition-colors"
                >
                  <Youtube className="w-4 h-4" /> YouTube
                </a>
                <a
                  href={settings.socialLinks?.swiggy || 'https://www.swiggy.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-orange-100 hover:bg-orange-200 text-xs font-bold text-orange-800 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Swiggy
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="lg:col-span-7">
          <div className="bg-white p-2 rounded-2xl border border-stone-200 shadow-sm h-[400px] overflow-hidden">
            <iframe
              title="Food Home Gajuwaka Map"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '0.75rem' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=NAGENDRA+FOODS+PVT+LTD+Sramika+Nagar+Chaitanya+Nagar+Gajuwaka+Andhra+Pradesh+530026&output=embed"
            />
          </div>
        </div>
      </div>
    </div>
  );

  // ============================================================================
  // 6. ADMIN DASHBOARD (PROTECTED ROUTE + FULL CRUD + BLUEPRINT)
  // ============================================================================
  const AdminDashboardView = () => {
    const [editingDish, setEditingDish] = useState(null);
    const [showDishForm, setShowDishForm] = useState(false);
    const [orderStatusFilter, setOrderStatusFilter] = useState('All');
    const [orderDateFilter, setOrderDateFilter] = useState('');
    const [newCategoryName, setNewCategoryName] = useState('');
    const [expandedCustomer, setExpandedCustomer] = useState(null);
    const [newCouponCode, setNewCouponCode] = useState('');
    const [newCouponValue, setNewCouponValue] = useState(15);
    const [newCouponType, setNewCouponType] = useState('percent');
    const [newCouponMin, setNewCouponMin] = useState(400);
    const [newCouponExpiry, setNewCouponExpiry] = useState('2026-12-31');
    const [promoBannerDraft, setPromoBannerDraft] = useState(settings.promoBanner);
    const [settingsDraft, setSettingsDraft] = useState(settings);
    const [blueprintTab, setBlueprintTab] = useState('sql');
    const [copiedKey, setCopiedKey] = useState(null);

    // Dish Form State
    const [dishForm, setDishForm] = useState({
      name: '',
      category: 'Starters',
      price: '',
      isVeg: false,
      available: true,
      featured: false,
      description: '',
      image: ''
    });

    // Hooks MUST run unconditionally before any early return
    const popularDishesChart = useMemo(() => {
      const counts = {};
      orders.forEach((o) => {
        o.items.forEach((it) => {
          counts[it.name] = (counts[it.name] || 0) + it.quantity;
        });
      });
      return Object.entries(counts)
        .map(([name, qty]) => ({ name: name.slice(0, 18), orders: qty }))
        .sort((a, b) => b.orders - a.orders)
        .slice(0, 5);
    }, [orders]);

    const handleAdminLogin = (e) => {
      e.preventDefault();
      if (adminEmail === 'admin@foodhome.in' && adminPassword === 'Admin@2026') {
        setIsAdminAuth(true);
        setAdminLoginError('');
        showToast('Welcome back, Admin!');
      } else {
        setAdminLoginError('Invalid credentials. Use demo credentials shown below.');
      }
    };

    if (!isAdminAuth) {
      return (
        <div className="max-w-md mx-auto px-4 py-16">
          <div className="bg-white rounded-3xl border border-stone-200 shadow-xl overflow-hidden">
            <div className="bg-[#291C15] text-white p-7 text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-orange-600 mx-auto flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-extrabold">RestaurantPro Admin</h1>
              <p className="text-xs text-amber-200/80">Role-Based Secure Dashboard Access</p>
            </div>
            <form onSubmit={handleAdminLogin} className="p-7 space-y-4">
              {adminLoginError && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" /> {adminLoginError}
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Admin Email</label>
                <input
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Password</label>
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm cursor-pointer"
              >
                Sign In to Dashboard
              </button>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 space-y-1">
                <p className="font-bold">Demo Admin Credentials:</p>
                <p>Email: <code>admin@foodhome.in</code></p>
                <p>Password: <code>Admin@2026</code></p>
              </div>
            </form>
          </div>
        </div>
      );
    }

    // KPI Calculations
    const todayStr = new Date().toISOString().slice(0, 10);
    const todaysOrdersCount = orders.filter((o) => o.createdAt.startsWith(todayStr)).length;
    const totalRevenue = orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + o.total, 0);
    const pendingOrdersCount = orders.filter((o) =>
      ['Pending', 'Confirmed', 'Preparing'].includes(o.status)
    ).length;

    const handleImageUpload = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) {
        showToast('Please select an image smaller than 2 MB.', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        setDishForm((prev) => ({ ...prev, image: String(reader.result) }));
        showToast('Food image uploaded!');
      };
      reader.readAsDataURL(file);
    };

    const handleAddCategory = (e) => {
      e.preventDefault();
      const trimmed = newCategoryName.trim();
      if (!trimmed) return;
      if (categories.some((c) => c.toLowerCase() === trimmed.toLowerCase())) {
        showToast('Category already exists.', 'error');
        return;
      }
      setCategories((prev) => [...prev, trimmed]);
      setNewCategoryName('');
      showToast(`Category "${trimmed}" added!`);
    };

    const handleDeleteCategory = (cat) => {
      if (cat === 'All') return;
      setCategories((prev) => prev.filter((c) => c !== cat));
      showToast(`Category "${cat}" removed.`);
    };

    const openAddDish = () => {
      setEditingDish(null);
      setDishForm({
        name: '',
        category: 'Starters',
        price: '',
        isVeg: false,
        available: true,
        featured: false,
        description: '',
        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80'
      });
      setShowDishForm(true);
    };

    const openEditDish = (dish) => {
      setEditingDish(dish);
      setDishForm({
        name: dish.name,
        category: dish.category,
        price: String(dish.price),
        isVeg: dish.isVeg,
        available: dish.available,
        featured: dish.featured,
        description: dish.description,
        image: dish.image
      });
      setShowDishForm(true);
    };

    const saveDish = (e) => {
      e.preventDefault();
      if (!dishForm.name.trim() || !dishForm.price) {
        showToast('Dish name and price are required.', 'error');
        return;
      }
      const payload = {
        id: editingDish ? editingDish.id : `dish-${Date.now()}`,
        name: dishForm.name.trim(),
        category: dishForm.category,
        price: Number(dishForm.price),
        isVeg: dishForm.isVeg,
        available: dishForm.available,
        featured: dishForm.featured,
        bestseller: editingDish?.bestseller || false,
        rating: editingDish?.rating || 4.8,
        prepTime: editingDish?.prepTime || '20 mins',
        description: dishForm.description.trim() || 'Freshly prepared chef special.',
        image: dishForm.image.trim(),
        customizations: editingDish?.customizations || {
          spiceLevels: ['Mild', 'Medium', 'Andhra Spicy'],
          addons: []
        }
      };

      if (editingDish) {
        setMenu((prev) => prev.map((d) => (d.id === editingDish.id ? payload : d)));
        showToast(`Updated ${payload.name}`);
      } else {
        setMenu((prev) => [payload, ...prev]);
        showToast(`Added ${payload.name} to live menu`);
      }
      setShowDishForm(false);
    };

    const deleteDish = (id) => {
      setMenu((prev) => prev.filter((d) => d.id !== id));
      showToast('Dish removed from menu');
    };

    const toggleAvailability = (id) => {
      setMenu((prev) =>
        prev.map((d) => (d.id === id ? { ...d, available: !d.available } : d))
      );
    };

    const updateOrderStatus = (orderId, nextStatus) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status: nextStatus,
                paymentStatus: nextStatus === 'Delivered' ? 'Paid' : o.paymentStatus
              }
            : o
        )
      );
      showToast(`Order ${orderId} updated to ${nextStatus}`);
    };

    const handleCreateCoupon = (e) => {
      e.preventDefault();
      if (!newCouponCode.trim()) return;
      const coupon = {
        id: `cpn-${Date.now()}`,
        code: newCouponCode.trim().toUpperCase(),
        type: newCouponType,
        value: Number(newCouponValue),
        maxDiscount: newCouponType === 'percent' ? 200 : Number(newCouponValue),
        minOrder: Number(newCouponMin),
        expiryDate: newCouponExpiry,
        active: true,
        description:
          newCouponType === 'percent'
            ? `${newCouponValue}% off on orders above ₹${newCouponMin}`
            : `Flat ₹${newCouponValue} off on orders above ₹${newCouponMin}`
      };
      setCoupons((prev) => [coupon, ...prev]);
      setNewCouponCode('');
      showToast(`Coupon ${coupon.code} created!`);
    };

    const handleCopy = (key, text) => {
      navigator.clipboard?.writeText(text);
      setCopiedKey(key);
      showToast('Copied to clipboard!');
      setTimeout(() => setCopiedKey(null), 2000);
    };

    const adminNavItems = [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'orders', label: 'Orders', icon: ClipboardList, badge: pendingOrdersCount },
      { id: 'menu', label: 'Menu Items', icon: UtensilsCrossed },
      { id: 'customers', label: 'Customers', icon: Users },
      { id: 'offers', label: 'Offers & Reviews', icon: Tag },
      { id: 'settings', label: 'Settings', icon: Settings },
      { id: 'blueprint', label: 'Full-Stack Code', icon: Database }
    ];

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Admin Sidebar */}
          <aside className="lg:col-span-3 space-y-2">
            <div className="bg-[#291C15] text-white p-4 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-[11px] text-orange-400 font-bold uppercase">Admin Console</p>
                <p className="font-bold text-sm truncate max-w-[160px]">{settings.restaurantName}</p>
              </div>
              <button
                onClick={() => setIsAdminAuth(false)}
                title="Logout"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

            <nav className="bg-white rounded-2xl border border-stone-200 p-2 space-y-1 shadow-sm">
              {adminNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setAdminTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    adminTab === item.id
                      ? 'bg-orange-600 text-white shadow-sm'
                      : 'text-stone-600 hover:bg-orange-50 hover:text-orange-700'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  {item.badge > 0 && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                        adminTab === item.id ? 'bg-white text-orange-600' : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </aside>

          {/* Admin Content Area */}
          <div className="lg:col-span-9 space-y-6">
            {/* 1. OVERVIEW TAB */}
            {adminTab === 'overview' && (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                  {[
                    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString('en-IN')}`, icon: TrendingUp, color: 'text-emerald-600 bg-emerald-50' },
                    { label: 'Total Orders', value: orders.length, icon: ClipboardList, color: 'text-orange-600 bg-orange-50' },
                    { label: "Today's Orders", value: todaysOrdersCount, icon: Calendar, color: 'text-purple-600 bg-purple-50' },
                    { label: 'Pending / Active', value: pendingOrdersCount, icon: Clock, color: 'text-amber-600 bg-amber-50' },
                    { label: 'Customers', value: customersList.length, icon: Users, color: 'text-blue-600 bg-blue-50' }
                  ].map((kpi, i) => (
                    <div key={i} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${kpi.color}`}>
                        <kpi.icon className="w-5 h-5" />
                      </div>
                      <p className="text-xs font-semibold text-stone-400 uppercase">{kpi.label}</p>
                      <p className="text-2xl font-extrabold text-[#291C15] mt-1">{kpi.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                  <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                    <h3 className="font-bold text-sm text-[#291C15] mb-4">Weekly Revenue Trend (₹ INR)</h3>
                    <div className="h-60">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={WEEKLY_ANALYTICS}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f0ebe6" />
                          <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip formatter={(val) => [`₹${val}`, 'Revenue']} />
                          <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#EA580C"
                            fill="#FFEDD5"
                            strokeWidth={2.5}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                    <h3 className="font-bold text-sm text-[#291C15] mb-4">Popular Food Items (Orders)</h3>
                    <div className="h-60">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={popularDishesChart}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f0ebe6" />
                          <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip />
                          <Bar dataKey="orders" fill="#291C15" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* 2. ORDER MANAGEMENT TAB */}
            {adminTab === 'orders' && (
              <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-extrabold text-[#291C15]">Order Management</h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="date"
                      value={orderDateFilter}
                      onChange={(e) => setOrderDateFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-stone-200 text-xs font-medium bg-white"
                    />
                    {orderDateFilter && (
                      <button
                        onClick={() => setOrderDateFilter('')}
                        className="px-2.5 py-2 rounded-xl bg-stone-100 text-xs font-semibold text-stone-600 cursor-pointer"
                      >
                        Clear Date
                      </button>
                    )}
                    <select
                      value={orderStatusFilter}
                      onChange={(e) => setOrderStatusFilter(e.target.value)}
                      className="px-3.5 py-2 rounded-xl border border-stone-200 text-sm font-medium"
                    >
                      <option value="All">All Statuses</option>
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  {orders
                    .filter((o) => orderStatusFilter === 'All' || o.status === orderStatusFilter)
                    .filter((o) => !orderDateFilter || o.createdAt.startsWith(orderDateFilter))
                    .map((order) => (
                      <div
                        key={order.id}
                        className="border border-stone-200 rounded-2xl p-4 space-y-3 hover:border-orange-200 transition-colors"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span className="font-extrabold text-[#291C15]">{order.id}</span>
                            <StatusBadge status={order.status} />
                            <span className="text-xs font-semibold bg-stone-100 px-2.5 py-0.5 rounded-full text-stone-600">
                              {order.paymentMethod} · {order.paymentStatus}
                            </span>
                          </div>
                          <span className="font-extrabold text-lg text-orange-600">₹{order.total}</span>
                        </div>

                        <div className="grid md:grid-cols-2 gap-3 text-xs text-stone-600">
                          <div>
                            <p className="font-bold text-[#291C15]">
                              {order.customerName} (+91 {order.mobile})
                            </p>
                            <p>{order.address}</p>
                            {order.notes && <p className="text-orange-700 mt-1">Note: {order.notes}</p>}
                          </div>
                          <div className="space-y-1">
                            {order.items.map((it, i) => (
                              <p key={i}>
                                • {it.name} × {it.quantity} (₹{it.price * it.quantity})
                              </p>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-100">
                          <span className="text-xs text-stone-400">Placed: {order.createdAt}</span>
                          <div className="flex flex-wrap items-center gap-2">
                            {order.status === 'Pending' && (
                              <>
                                <button
                                  onClick={() => updateOrderStatus(order.id, 'Confirmed')}
                                  className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                                >
                                  Accept Order
                                </button>
                                <button
                                  onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                                  className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold cursor-pointer"
                                >
                                  Reject
                                </button>
                              </>
                            )}
                            <select
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                              className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-semibold bg-stone-50"
                            >
                              {ORDER_STATUSES.map((st) => (
                                <option key={st} value={st}>Set: {st}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* 3. MENU MANAGEMENT TAB */}
            {adminTab === 'menu' && (
              <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#291C15]">Menu Management ({menu.length})</h2>
                    <p className="text-xs text-stone-500">Changes reflect immediately on the customer website.</p>
                  </div>
                  <button
                    onClick={openAddDish}
                    className="inline-flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add New Dish
                  </button>
                </div>

                {/* Category Manager */}
                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      Manage Food Categories
                    </p>
                    <form onSubmit={handleAddCategory} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="New category..."
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        className="px-3 py-1.5 rounded-lg border border-stone-200 bg-white text-xs"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-lg bg-[#291C15] text-white text-xs font-bold cursor-pointer"
                      >
                        + Add
                      </button>
                    </form>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {categories
                      .filter((c) => c !== 'All')
                      .map((cat) => (
                        <span
                          key={cat}
                          className="inline-flex items-center gap-1.5 bg-white border border-stone-200 px-3 py-1 rounded-full text-xs font-semibold text-stone-700"
                        >
                          {cat}
                          <button
                            type="button"
                            onClick={() => handleDeleteCategory(cat)}
                            className="text-stone-400 hover:text-red-600 cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                  </div>
                </div>

                {showDishForm && (
                  <form onSubmit={saveDish} className="bg-orange-50/60 border border-orange-200 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-[#291C15]">
                        {editingDish ? `Edit: ${editingDish.name}` : 'Add New Food Item'}
                      </h3>
                      <button type="button" onClick={() => setShowDishForm(false)} className="text-stone-500 cursor-pointer">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Dish Name *"
                        value={dishForm.name}
                        onChange={(e) => setDishForm({ ...dishForm, name: e.target.value })}
                        className="px-3 py-2 rounded-xl border border-stone-200 bg-white text-sm"
                      />
                      <select
                        value={dishForm.category}
                        onChange={(e) => setDishForm({ ...dishForm, category: e.target.value })}
                        className="px-3 py-2 rounded-xl border border-stone-200 bg-white text-sm"
                      >
                        {categories.filter((c) => c !== 'All').map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                      <input
                        type="number"
                        placeholder="Price (₹ INR) *"
                        value={dishForm.price}
                        onChange={(e) => setDishForm({ ...dishForm, price: e.target.value })}
                        className="px-3 py-2 rounded-xl border border-stone-200 bg-white text-sm"
                      />
                    </div>
                    <div className="grid sm:grid-cols-12 gap-3 items-center">
                      <input
                        type="text"
                        placeholder="Image URL (Unsplash / Supabase Storage URL)"
                        value={dishForm.image}
                        onChange={(e) => setDishForm({ ...dishForm, image: e.target.value })}
                        className="sm:col-span-8 px-3 py-2 rounded-xl border border-stone-200 bg-white text-sm"
                      />
                      <label className="sm:col-span-4 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-orange-300 bg-white hover:bg-orange-50 text-xs font-bold text-orange-700 cursor-pointer">
                        <Upload className="w-4 h-4" /> Upload Image
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                    <textarea
                      rows={2}
                      placeholder="Description"
                      value={dishForm.description}
                      onChange={(e) => setDishForm({ ...dishForm, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white text-sm"
                    />
                    <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-stone-700">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={dishForm.isVeg}
                          onChange={(e) => setDishForm({ ...dishForm, isVeg: e.target.checked })}
                        />
                        Vegetarian
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={dishForm.available}
                          onChange={(e) => setDishForm({ ...dishForm, available: e.target.checked })}
                        />
                        In Stock / Available
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={dishForm.featured}
                          onChange={(e) => setDishForm({ ...dishForm, featured: e.target.checked })}
                        />
                        Featured on Home Page
                      </label>
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-orange-600 text-white rounded-xl text-xs font-bold cursor-pointer"
                    >
                      {editingDish ? 'Save Changes' : 'Create Dish'}
                    </button>
                  </form>
                )}

                <div className="divide-y divide-stone-100">
                  {menu.map((dish) => (
                    <div key={dish.id} className="py-3.5 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <FoodImage
                          src={dish.image}
                          alt={dish.name}
                          className="w-12 h-12 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <p className="font-bold text-sm text-[#291C15] flex items-center gap-1.5">
                            <VegBadge isVeg={dish.isVeg} /> {dish.name}
                          </p>
                          <p className="text-xs text-stone-500">
                            {dish.category} · <span className="font-bold text-[#291C15]">₹{dish.price}</span>
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleAvailability(dish.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                            dish.available
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {dish.available ? 'Available' : 'Sold Out'}
                        </button>
                        <button
                          onClick={() => openEditDish(dish)}
                          className="p-2 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-600 cursor-pointer"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteDish(dish.id)}
                          className="p-2 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. CUSTOMERS TAB */}
            {adminTab === 'customers' && (
              <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 space-y-4">
                <h2 className="text-xl font-extrabold text-[#291C15]">Customer Directory &amp; Order History</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-stone-200 text-xs text-stone-400 uppercase">
                      <tr>
                        <th className="py-2.5 pr-4">Customer</th>
                        <th className="py-2.5 pr-4">Mobile</th>
                        <th className="py-2.5 pr-4">Orders</th>
                        <th className="py-2.5 pr-4">Total Spent</th>
                        <th className="py-2.5 pr-4">Last Order</th>
                        <th className="py-2.5 text-right">History</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {customersList.map((c) => (
                        <React.Fragment key={c.mobile}>
                          <tr>
                            <td className="py-3 pr-4">
                              <p className="font-bold text-[#291C15]">{c.name}</p>
                              <p className="text-xs text-stone-400 truncate max-w-[200px]">{c.address}</p>
                            </td>
                            <td className="py-3 pr-4 text-stone-600">+91 {c.mobile}</td>
                            <td className="py-3 pr-4 font-semibold">{c.orderCount}</td>
                            <td className="py-3 pr-4 font-bold text-emerald-700">₹{c.totalSpent}</td>
                            <td className="py-3 pr-4 text-xs text-stone-500">{c.lastOrder}</td>
                            <td className="py-3 text-right">
                              <button
                                onClick={() =>
                                  setExpandedCustomer(expandedCustomer === c.mobile ? null : c.mobile)
                                }
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-orange-50 hover:text-orange-700 text-xs font-bold text-stone-700 cursor-pointer"
                              >
                                <History className="w-3.5 h-3.5" />
                                {expandedCustomer === c.mobile ? 'Hide' : 'View'}
                              </button>
                            </td>
                          </tr>
                          {expandedCustomer === c.mobile && (
                            <tr className="bg-orange-50/40">
                              <td colSpan={6} className="p-4 space-y-2">
                                <p className="text-xs font-bold text-[#291C15] uppercase">
                                  Order History for {c.name}
                                </p>
                                {c.orders.map((ord) => (
                                  <div
                                    key={ord.id}
                                    className="flex flex-wrap items-center justify-between gap-2 bg-white p-3 rounded-xl border border-stone-200 text-xs"
                                  >
                                    <span className="font-bold text-[#291C15]">{ord.id}</span>
                                    <span className="text-stone-500">{ord.createdAt}</span>
                                    <StatusBadge status={ord.status} />
                                    <span className="font-extrabold text-orange-600">₹{ord.total}</span>
                                  </div>
                                ))}
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 5. OFFERS & REVIEW MODERATION TAB */}
            {adminTab === 'offers' && (
              <div className="space-y-6">
                {/* Promotional Banner Manager */}
                <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 space-y-3">
                  <h2 className="text-lg font-extrabold text-[#291C15]">Promotional Top Banner</h2>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={promoBannerDraft}
                      onChange={(e) => setPromoBannerDraft(e.target.value)}
                      placeholder="Enter promotional announcement shown on home page..."
                      className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setSettings((prev) => ({ ...prev, promoBanner: promoBannerDraft }));
                        showToast('Promotional banner updated!');
                      }}
                      className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold cursor-pointer"
                    >
                      Publish Banner
                    </button>
                  </div>
                </div>

                {/* Coupons */}
                <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 space-y-5">
                  <h2 className="text-xl font-extrabold text-[#291C15]">Discount Coupons</h2>
                  <form onSubmit={handleCreateCoupon} className="grid sm:grid-cols-6 gap-3 bg-stone-50 p-4 rounded-xl">
                    <input
                      type="text"
                      placeholder="Code (e.g. VIZAG20)"
                      value={newCouponCode}
                      onChange={(e) => setNewCouponCode(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-stone-200 bg-white text-xs uppercase"
                    />
                    <select
                      value={newCouponType}
                      onChange={(e) => setNewCouponType(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-stone-200 bg-white text-xs"
                    >
                      <option value="percent">% Discount</option>
                      <option value="flat">Flat ₹ Off</option>
                    </select>
                    <input
                      type="number"
                      placeholder="Value"
                      value={newCouponValue}
                      onChange={(e) => setNewCouponValue(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-stone-200 bg-white text-xs"
                    />
                    <input
                      type="number"
                      placeholder="Min Order ₹"
                      value={newCouponMin}
                      onChange={(e) => setNewCouponMin(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-stone-200 bg-white text-xs"
                    />
                    <input
                      type="date"
                      value={newCouponExpiry}
                      onChange={(e) => setNewCouponExpiry(e.target.value)}
                      title="Coupon Expiry Date"
                      className="px-3 py-2 rounded-lg border border-stone-200 bg-white text-xs"
                    />
                    <button
                      type="submit"
                      className="bg-orange-600 text-white rounded-lg text-xs font-bold px-3 py-2 cursor-pointer"
                    >
                      + Create
                    </button>
                  </form>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {coupons.map((c) => (
                      <div key={c.id} className="border border-stone-200 rounded-xl p-4 flex justify-between items-center">
                        <div>
                          <p className="font-extrabold text-orange-600">{c.code}</p>
                          <p className="text-xs text-stone-600">{c.description}</p>
                          <p className="text-[11px] text-stone-400">Expires: {c.expiryDate}</p>
                        </div>
                        <button
                          onClick={() =>
                            setCoupons((prev) =>
                              prev.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x))
                            )
                          }
                          className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                            c.active ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-200 text-stone-600'
                          }`}
                        >
                          {c.active ? 'Active' : 'Paused'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Review Moderation */}
                <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 space-y-4">
                  <h2 className="text-xl font-extrabold text-[#291C15]">Customer Review Moderation</h2>
                  {reviews.map((rev) => (
                    <div key={rev.id} className="border border-stone-200 rounded-xl p-4 flex flex-wrap justify-between gap-3 items-center">
                      <div className="max-w-xl">
                        <p className="font-bold text-sm text-[#291C15]">
                          {rev.customerName} · {rev.rating}★{' '}
                          <span className="text-xs font-semibold uppercase ml-2 text-orange-600">
                            [{rev.status}]
                          </span>
                        </p>
                        <p className="text-xs text-stone-600 mt-1">{rev.comment}</p>
                      </div>
                      <div className="flex gap-2">
                        {rev.status !== 'approved' && (
                          <button
                            onClick={() => {
                              setReviews((prev) =>
                                prev.map((r) => (r.id === rev.id ? { ...r, status: 'approved' } : r))
                              );
                              showToast('Review approved & published!');
                            }}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                          >
                            Approve
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setReviews((prev) => prev.filter((r) => r.id !== rev.id));
                            showToast('Review removed');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-bold cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. RESTAURANT SETTINGS TAB */}
            {adminTab === 'settings' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSettings(settingsDraft);
                  showToast('Restaurant settings saved & published!');
                }}
                className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 space-y-4"
              >
                <h2 className="text-xl font-extrabold text-[#291C15]">Restaurant Settings</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">Restaurant Name</label>
                    <input
                      type="text"
                      value={settingsDraft.restaurantName}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, restaurantName: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={settingsDraft.phone}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, phone: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-stone-600 mb-1">Address</label>
                    <input
                      type="text"
                      value={settingsDraft.address}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, address: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">Opening Hours</label>
                    <input
                      type="text"
                      value={settingsDraft.openingHours}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, openingHours: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">Delivery Charge (₹)</label>
                    <input
                      type="number"
                      value={settingsDraft.deliveryCharge}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, deliveryCharge: Number(e.target.value) })}
                      className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-stone-600 mb-1">Home Promotional Banner</label>
                    <input
                      type="text"
                      value={settingsDraft.promoBanner}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, promoBanner: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm"
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-sm font-semibold text-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settingsDraft.codEnabled}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, codEnabled: e.target.checked })}
                  />
                  Enable Cash on Delivery (COD)
                </label>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold text-sm cursor-pointer"
                >
                  Save Settings
                </button>
              </form>
            )}

            {/* 7. FULL-STACK ARCHITECTURE & SUPABASE/EXPRESS BLUEPRINT TAB */}
            {adminTab === 'blueprint' && (
              <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 space-y-5">
                <div>
                  <h2 className="text-xl font-extrabold text-[#291C15]">
                    Production Full-Stack Code &amp; Deployment Blueprint
                  </h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Copy-ready Supabase PostgreSQL schema (with RLS), Node.js/Express API with Razorpay
                    signature verification, folder structure, and deployment instructions.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'structure', label: 'Folder Structure', icon: FolderTree },
                    { id: 'sql', label: 'Supabase SQL + RLS', icon: Database },
                    { id: 'backend', label: 'Express + Razorpay API', icon: Server },
                    { id: 'envAndDeploy', label: '.env & Deployment Guide', icon: Rocket }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setBlueprintTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                        blueprintTab === tab.id
                          ? 'bg-[#291C15] text-white'
                          : 'bg-stone-100 text-stone-700 hover:bg-orange-50'
                      }`}
                    >
                      <tab.icon className="w-3.5 h-3.5" /> {tab.label}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <button
                    onClick={() => handleCopy(blueprintTab, BLUEPRINT_DOCS[blueprintTab])}
                    className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs font-semibold px-3 py-1.5 rounded-lg backdrop-blur-sm cursor-pointer"
                  >
                    {copiedKey === blueprintTab ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedKey === blueprintTab ? 'Copied' : 'Copy Code'}
                  </button>
                  <pre className="bg-[#1C1410] text-amber-100 p-5 rounded-2xl text-xs overflow-x-auto max-h-[480px] leading-relaxed font-mono">
                    {BLUEPRINT_DOCS[blueprintTab]}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 7. MODALS & DRAWERS (FOOD DETAILS MODAL + SLIDE-OVER CART DRAWER)
  // ============================================================================
  const DishDetailsModal = () => {
    const [qty, setQty] = useState(1);
    const [spice, setSpice] = useState(selectedDish?.customizations?.spiceLevels?.[1] || 'Medium');
    const [selectedAddons, setSelectedAddons] = useState([]);

    if (!selectedDish) return null;

    const toggleAddon = (addon) => {
      setSelectedAddons((prev) =>
        prev.some((a) => a.name === addon.name)
          ? prev.filter((a) => a.name !== addon.name)
          : [...prev, addon]
      );
    };

    const addonsSum = selectedAddons.reduce((s, a) => s + a.price, 0);
    const totalPrice = (selectedDish.price + addonsSum) * qty;

    return (
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
          <div className="relative h-56 shrink-0">
            <FoodImage src={selectedDish.image} alt={selectedDish.name} className="w-full h-full object-cover" />
            <button
              onClick={() => setSelectedDish(null)}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#291C15] flex items-center justify-center shadow cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto space-y-5">
            <div>
              <div className="flex items-center gap-2">
                <VegBadge isVeg={selectedDish.isVeg} />
                <span className="text-xs font-bold text-orange-600 uppercase">{selectedDish.category}</span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#291C15] mt-1">{selectedDish.name}</h2>
              <p className="text-sm text-stone-500 mt-1.5">{selectedDish.description}</p>
            </div>

            {selectedDish.customizations?.spiceLevels?.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase text-stone-500 mb-2">Preference / Spice Level</p>
                <div className="flex flex-wrap gap-2">
                  {selectedDish.customizations.spiceLevels.map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setSpice(lvl)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                        spice === lvl
                          ? 'bg-orange-600 text-white border-orange-600'
                          : 'bg-stone-50 text-stone-700 border-stone-200'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedDish.customizations?.addons?.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase text-stone-500 mb-2">Optional Add-ons</p>
                <div className="space-y-2">
                  {selectedDish.customizations.addons.map((addon) => {
                    const checked = selectedAddons.some((a) => a.name === addon.name);
                    return (
                      <label
                        key={addon.name}
                        className="flex items-center justify-between p-3 rounded-xl border border-stone-200 cursor-pointer hover:bg-stone-50"
                      >
                        <span className="flex items-center gap-2.5 text-sm font-medium text-[#291C15]">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon)}
                            className="accent-orange-600"
                          />
                          {addon.name}
                        </span>
                        <span className="text-xs font-bold text-stone-600">+₹{addon.price}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="p-5 border-t border-stone-100 bg-stone-50 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 bg-white border border-stone-200 rounded-xl px-3 py-1.5">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-1 text-stone-600 cursor-pointer">
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-extrabold text-sm w-5 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="p-1 text-stone-600 cursor-pointer">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => {
                addToCart(selectedDish, qty, spice, selectedAddons);
                setSelectedDish(null);
              }}
              className="flex-1 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md cursor-pointer"
            >
              Add to Cart · ₹{totalPrice}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 8. MAIN LAYOUT SHELL (HEADER + ROUTER + CART DRAWER + FOOTER)
  // ============================================================================
  const { gst, deliveryFee, grandTotal } = computeTotals('delivery');

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF8F3] text-[#291C15] font-sans">
      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-600 to-amber-600 text-white flex items-center justify-center shadow-md">
              <ChefHat className="w-5 h-5" />
            </div>
            <div>
              <p className="font-extrabold text-sm sm:text-base tracking-tight text-[#291C15] leading-none">
                {settings.restaurantName}
              </p>
              <p className="text-[10px] font-semibold text-orange-600 uppercase tracking-wider mt-0.5">
                Powered by RestaurantPro
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { id: 'home', label: 'Home' },
              { id: 'menu', label: 'Menu' },
              { id: 'tracking', label: 'Track Order' },
              { id: 'reviews', label: 'Reviews' },
              { id: 'contact', label: 'Contact' }
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => navigateTo(nav.id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  activePage === nav.id
                    ? 'bg-orange-50 text-orange-700'
                    : 'text-stone-600 hover:text-[#291C15] hover:bg-stone-100'
                }`}
              >
                {nav.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigateTo('admin')}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                activePage === 'admin'
                  ? 'bg-[#291C15] text-white border-[#291C15]'
                  : 'border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-orange-500" /> Admin
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {cartItemCount > 0 && (
                <span className="bg-white text-orange-600 text-xs font-extrabold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl border border-stone-200 text-stone-700 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 px-4 py-3 space-y-1">
            {[
              { id: 'home', label: 'Home' },
              { id: 'menu', label: 'Menu' },
              { id: 'tracking', label: 'Track Order' },
              { id: 'reviews', label: 'Reviews' },
              { id: 'contact', label: 'Contact & Maps' },
              { id: 'admin', label: 'Admin Dashboard' }
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => navigateTo(nav.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  activePage === nav.id ? 'bg-orange-50 text-orange-700' : 'text-stone-700'
                }`}
              >
                {nav.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content Switcher */}
      <main className="flex-1">
        {(() => {
          switch (activePage) {
            case 'menu':
              return renderMenuPage();
            case 'checkout':
              return <CheckoutView />;
            case 'tracking':
              return renderTrackingPage();
            case 'reviews':
              return <ReviewsView />;
            case 'contact':
              return renderContactPage();
            case 'admin':
              return <AdminDashboardView />;
            case 'home':
            default:
              return renderHomePage();
          }
        })()}
      </main>

      {/* Footer */}
      <footer className="bg-[#1F140E] text-stone-300 border-t border-stone-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div className="space-y-2">
            <h3 className="font-extrabold text-white text-base">{settings.restaurantName}</h3>
            <p className="text-xs text-stone-400 leading-relaxed">{settings.brandTagline}</p>
            <p className="text-xs text-orange-400 font-semibold">{settings.openingHours}</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Quick Links</h4>
            <div className="flex flex-col gap-1.5 text-xs">
              <button onClick={() => navigateTo('menu')} className="text-left hover:text-orange-400 cursor-pointer">Full Menu</button>
              <button onClick={() => navigateTo('tracking')} className="text-left hover:text-orange-400 cursor-pointer">Track Order</button>
              <button onClick={() => navigateTo('reviews')} className="text-left hover:text-orange-400 cursor-pointer">Customer Reviews</button>
              <button onClick={() => navigateTo('admin')} className="text-left hover:text-orange-400 cursor-pointer">Admin Portal</button>
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Location</h4>
            <p className="text-xs text-stone-400">{settings.address}</p>
            <p className="text-xs text-stone-400">{settings.phone}</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Order Support</h4>
            <p className="text-xs text-stone-400">UPI, Razorpay &amp; Cash on Delivery supported.</p>
            <a
              href={`https://wa.me/${settings.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 text-xs font-bold pt-1"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Ordering
            </a>
          </div>
        </div>
        <div className="border-t border-stone-800 py-4 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} {settings.restaurantName} · Built on RestaurantPro Platform
        </div>
      </footer>

      {/* Slide-Over Shopping Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
            <div className="p-5 border-b border-stone-100 flex items-center justify-between">
              <h2 className="font-extrabold text-lg text-[#291C15] flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-orange-600" /> Your Cart ({cartItemCount})
              </h2>
              <button onClick={() => setCartOpen(false)} className="p-2 rounded-xl hover:bg-stone-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3">
                <ShoppingBag className="w-14 h-14 text-stone-200" />
                <p className="font-bold text-[#291C15]">Your cart is empty</p>
                <p className="text-xs text-stone-500">Add your favorite biryani or starters to get started!</p>
                <button
                  onClick={() => {
                    setCartOpen(false);
                    navigateTo('menu');
                  }}
                  className="px-5 py-2.5 bg-orange-600 text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {cart.map((item) => {
                    const unitPrice = item.price + (item.addons || []).reduce((s, a) => s + a.price, 0);
                    return (
                      <div key={item.cartKey} className="flex gap-3 border-b border-stone-100 pb-4">
                        <FoodImage src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-bold text-sm text-[#291C15] truncate">{item.name}</p>
                            <button
                              onClick={() => removeFromCart(item.cartKey)}
                              className="text-stone-400 hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-[11px] text-stone-400">
                            {item.spiceLevel}
                            {item.addons?.length ? ` · +${item.addons.map((a) => a.name).join(', ')}` : ''}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="font-extrabold text-sm text-[#291C15]">
                              ₹{unitPrice * item.quantity}
                            </span>
                            <div className="flex items-center gap-2 bg-stone-100 rounded-lg px-2 py-1">
                              <button onClick={() => updateCartQty(item.cartKey, -1)} className="cursor-pointer">
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                              <button onClick={() => updateCartQty(item.cartKey, 1)} className="cursor-pointer">
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Coupon Section */}
                  <div className="bg-orange-50/70 border border-orange-100 p-3.5 rounded-xl space-y-2.5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Enter coupon (e.g., FOODHOME10)"
                        className="flex-1 px-3 py-2 rounded-lg border border-stone-200 bg-white text-xs uppercase"
                      />
                      <button
                        onClick={() => handleApplyCoupon()}
                        className="px-4 py-2 bg-[#291C15] text-white rounded-lg text-xs font-bold cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {coupons
                        .filter((c) => c.active)
                        .map((c) => (
                          <button
                            key={c.id}
                            onClick={() => handleApplyCoupon(c.code)}
                            className="text-[10px] font-bold bg-white border border-orange-200 text-orange-700 px-2 py-1 rounded-md hover:bg-orange-100 cursor-pointer"
                          >
                            {c.code}
                          </button>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Cart Totals & Checkout CTA */}
                <div className="p-5 border-t border-stone-200 bg-stone-50 space-y-3">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-stone-600">
                      <span>Subtotal</span>
                      <span>₹{cartSubtotal}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-600 font-semibold">
                        <span>Discount ({appliedCoupon?.code})</span>
                        <span>-₹{discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-stone-600">
                      <span>GST ({settings.gstPercent}%)</span>
                      <span>₹{gst}</span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>Delivery Charge</span>
                      <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                    </div>
                    <div className="flex justify-between text-base font-extrabold text-[#291C15] pt-2 border-t border-stone-200">
                      <span>Total</span>
                      <span>₹{grandTotal}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setCartOpen(false);
                        navigateTo('menu');
                      }}
                      className="px-4 py-3 rounded-xl border border-stone-300 text-xs font-bold text-stone-700 cursor-pointer"
                    >
                      Add More
                    </button>
                    <button
                      onClick={() => {
                        setCartOpen(false);
                        navigateTo('checkout');
                      }}
                      className="flex-1 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold shadow-md cursor-pointer"
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Dish Customization Modal */}
      {selectedDish && <DishDetailsModal />}

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-xl text-sm font-semibold text-white flex items-center gap-2 ${
            toast.type === 'error' ? 'bg-red-600' : 'bg-[#291C15]'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-red-200" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          )}
          {toast.message}
        </div>
      )}
    </div>
  );
}