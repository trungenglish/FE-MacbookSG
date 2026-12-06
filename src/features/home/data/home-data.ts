export type HomeCategory = {
  name: string;
  description: string;
  href: string;
  image: string;
  imagePosition?: string;
};

export type FeaturedProduct = {
  id: string;
  name: string;
  specs: string;
  price: number;
  originalPrice?: number;
  rating: string;
  reviewCount: string;
  image: string;
  badge?: string;
  availability: "Còn hàng" | "Liên hệ";
};

export const homeCategories: HomeCategory[] = [
  { name: "MacBook", description: "Hiệu năng vượt trội", href: "/products?category=apple-laptop", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=85", imagePosition: "center" },
  { name: "Laptop Windows", description: "Đa dạng lựa chọn", href: "/products?category=windows-laptop", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85", imagePosition: "center" },
  { name: "Màn hình", description: "Trải nghiệm đỉnh cao", href: "/products?category=monitors", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=700&q=85", imagePosition: "center" },
  { name: "Phụ kiện", description: "Hoàn thiện setup", href: "/products?category=accessories", image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=85", imagePosition: "center" }
];

// Illustrative fixtures only. Replace with live catalog data before launch.
export const featuredProducts: FeaturedProduct[] = [
  { id: "demo-macbook-pro", name: "MacBook Pro 14 inch M4 Pro", specs: "CPU 14-core · 24GB · 1TB SSD", price: 54990000, originalPrice: 62990000, rating: "4.9", reviewCount: "1.2k", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85", badge: "Bán chạy", availability: "Liên hệ" },
  { id: "demo-macbook-air", name: "MacBook Air 13 inch M4", specs: "CPU 10-core · 16GB · 512GB SSD", price: 27990000, originalPrice: 29990000, rating: "4.9", reviewCount: "856", image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=85", availability: "Liên hệ" },
  { id: "demo-zenbook", name: "ASUS Zenbook 14 OLED", specs: "Intel Core Ultra 7 · 16GB · 1TB SSD", price: 22990000, originalPrice: 26990000, rating: "4.8", reviewCount: "428", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85", availability: "Liên hệ" },
  { id: "demo-thinkpad", name: "Lenovo ThinkPad X1 Carbon", specs: "Intel Core Ultra 7 · 16GB · 1TB SSD", price: 36990000, originalPrice: 42990000, rating: "4.8", reviewCount: "320", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=85", availability: "Liên hệ" }
];

export const trustBenefits = [
  { icon: "shield", title: "Hàng chính hãng", detail: "100%" },
  { icon: "refresh", title: "Đổi trả trong", detail: "7 ngày" },
  { icon: "card", title: "Trả góp", detail: "0% lãi suất" },
  { icon: "truck", title: "Giao hàng", detail: "Nhanh chóng" },
  { icon: "headset", title: "Tư vấn tận tâm", detail: "24/7" }
] as const;
