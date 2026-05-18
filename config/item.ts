import {
  BookOpen,
  CookingPot,
  Dumbbell,
  Gamepad2,
  Monitor,
  Shirt,
  Sofa,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/* =========================================================
   CATEGORY ICONS
========================================================= */

export const categoryIcons = {
  monitor: Monitor,
  shirt: Shirt,
  sofa: Sofa,
  sparkles: Sparkles,
  "gamepad-2": Gamepad2,
  "book-open": BookOpen,
  dumbbell: Dumbbell,
  "cooking-pot": CookingPot,
} satisfies Record<string, LucideIcon>;

export type CategoryIcon = keyof typeof categoryIcons;

/* =========================================================
   TYPES
========================================================= */

export interface Category {
  id: number;
  title: string;
  slug: string;
  icon: CategoryIcon;
}

export interface Item {
  id: number;
  slug: string;
  category: Category;
  title: string;
  subtitle: string;
  rating: number;
  totalRatings: number;
  price: number;
  discount: number;
  imageUrl: string;
}

/* =========================================================
   CATEGORIES
========================================================= */

export const categories = {
  electronics: {
    id: 1,
    title: "Electronics",
    slug: "electronics",
    icon: "monitor",
  },

  fashion: {
    id: 2,
    title: "Fashion",
    slug: "fashion",
    icon: "shirt",
  },

  home: {
    id: 3,
    title: "Home",
    slug: "home",
    icon: "sofa",
  },

  beauty: {
    id: 4,
    title: "Beauty",
    slug: "beauty",
    icon: "sparkles",
  },

  gaming: {
    id: 5,
    title: "Gaming",
    slug: "gaming",
    icon: "gamepad-2",
  },

  books: {
    id: 6,
    title: "Books",
    slug: "books",
    icon: "book-open",
  },

  fitness: {
    id: 7,
    title: "Fitness",
    slug: "fitness",
    icon: "dumbbell",
  },

  kitchen: {
    id: 8,
    title: "Kitchen",
    slug: "kitchen",
    icon: "cooking-pot",
  },
} satisfies Record<string, Category>;

/* =========================================================
   PRODUCTS
========================================================= */

export const products: Item[] = [
  {
    id: 1,
    slug: "iphone-15-pro",
    category: categories.electronics,
    title: "iPhone 15 Pro",
    subtitle: "256GB Natural Titanium",
    rating: 4.8,
    totalRatings: 12540,
    price: 134999,
    discount: 10,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 2,
    slug: "samsung-galaxy-s24",
    category: categories.electronics,
    title: "Samsung Galaxy S24",
    subtitle: "512GB Phantom Black",
    rating: 4.7,
    totalRatings: 9840,
    price: 99999,
    discount: 12,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 3,
    slug: "nike-air-max",
    category: categories.fashion,
    title: "Nike Air Max",
    subtitle: "Men Running Shoes",
    rating: 4.6,
    totalRatings: 7450,
    price: 5999,
    discount: 25,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 4,
    slug: "levis-denim-jacket",
    category: categories.fashion,
    title: "Levi's Denim Jacket",
    subtitle: "Slim Fit Blue Jacket",
    rating: 4.5,
    totalRatings: 4320,
    price: 3499,
    discount: 18,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 5,
    slug: "wooden-study-table",
    category: categories.home,
    title: "Wooden Study Table",
    subtitle: "Modern Office Desk",
    rating: 4.4,
    totalRatings: 2870,
    price: 8999,
    discount: 30,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 6,
    slug: "sony-wh-1000xm5",
    category: categories.electronics,
    title: "Sony WH-1000XM5",
    subtitle: "Noise Cancelling Headphones",
    rating: 4.9,
    totalRatings: 15400,
    price: 24999,
    discount: 15,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 7,
    slug: "minimalist-skin-care-kit",
    category: categories.beauty,
    title: "Minimalist Skin Care Kit",
    subtitle: "Daily Hydration Combo",
    rating: 4.3,
    totalRatings: 3560,
    price: 1299,
    discount: 20,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 8,
    slug: "puma-hoodie",
    category: categories.fashion,
    title: "Puma Hoodie",
    subtitle: "Oversized Cotton Hoodie",
    rating: 4.4,
    totalRatings: 5210,
    price: 2199,
    discount: 35,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 9,
    slug: "apple-watch-series-9",
    category: categories.electronics,
    title: "Apple Watch Series 9",
    subtitle: "GPS Smartwatch",
    rating: 4.8,
    totalRatings: 8940,
    price: 42999,
    discount: 8,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 10,
    slug: "playstation-5",
    category: categories.gaming,
    title: "PlayStation 5",
    subtitle: "Digital Edition Console",
    rating: 4.9,
    totalRatings: 22100,
    price: 54990,
    discount: 5,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 11,
    slug: "dyson-vacuum-cleaner",
    category: categories.home,
    title: "Dyson Vacuum Cleaner",
    subtitle: "Cordless Smart Vacuum",
    rating: 4.7,
    totalRatings: 2740,
    price: 31999,
    discount: 22,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 12,
    slug: "atomic-habits",
    category: categories.books,
    title: "Atomic Habits",
    subtitle: "Self Improvement Book",
    rating: 4.9,
    totalRatings: 45200,
    price: 499,
    discount: 40,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 13,
    slug: "dell-xps-15",
    category: categories.electronics,
    title: "Dell XPS 15",
    subtitle: "Intel i7 Laptop",
    rating: 4.7,
    totalRatings: 3670,
    price: 164999,
    discount: 14,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 14,
    slug: "ray-ban-sunglasses",
    category: categories.fashion,
    title: "Ray-Ban Sunglasses",
    subtitle: "UV Protected Aviators",
    rating: 4.5,
    totalRatings: 6820,
    price: 7499,
    discount: 28,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 15,
    slug: "adjustable-dumbbells",
    category: categories.fitness,
    title: "Adjustable Dumbbells",
    subtitle: "20kg Home Gym Set",
    rating: 4.6,
    totalRatings: 2150,
    price: 5999,
    discount: 17,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 16,
    slug: "logitech-mx-master-3s",
    category: categories.electronics,
    title: "Logitech MX Master 3S",
    subtitle: "Wireless Productivity Mouse",
    rating: 4.8,
    totalRatings: 5930,
    price: 8995,
    discount: 10,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 17,
    slug: "air-fryer",
    category: categories.kitchen,
    title: "Air Fryer",
    subtitle: "5L Oil Free Fryer",
    rating: 4.4,
    totalRatings: 4890,
    price: 6499,
    discount: 24,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 18,
    slug: "mechanical-keyboard",
    category: categories.gaming,
    title: "Mechanical Keyboard",
    subtitle: "RGB Gaming Keyboard",
    rating: 4.7,
    totalRatings: 7420,
    price: 3999,
    discount: 32,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 19,
    slug: "casio-vintage-watch",
    category: categories.fashion,
    title: "Casio Vintage Watch",
    subtitle: "Retro Digital Watch",
    rating: 4.5,
    totalRatings: 8100,
    price: 2499,
    discount: 12,
    imageUrl: "https://placehold.co/600x400",
  },

  {
    id: 20,
    slug: "canon-eos-r50",
    category: categories.electronics,
    title: "Canon EOS R50",
    subtitle: "Mirrorless Camera",
    rating: 4.8,
    totalRatings: 1980,
    price: 78999,
    discount: 11,
    imageUrl: "https://placehold.co/600x400",
  },
];

/* =========================================================
   UTILITY FUNCTION
========================================================= */

export const getCategoryIcon = (icon: CategoryIcon) => {
  return categoryIcons[icon];
};
