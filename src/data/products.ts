import phone from "@/assets/p-phone1.jpg";
import laptop from "@/assets/p-laptop1.jpg";
import tablet from "@/assets/p-tablet1.jpg";
import etr from "@/assets/p-etr1.jpg";
import desktop from "@/assets/p-desktop1.jpg";
import pos from "@/assets/p-pos1.jpg";
import catPhones from "@/assets/cat-phones.jpg";
import catLaptops from "@/assets/cat-laptops.jpg";
import catTablets from "@/assets/cat-tablets.jpg";
import catEtr from "@/assets/cat-etr.jpg";
import catSoftware from "@/assets/cat-software.jpg";

export type Category = "Phones" | "Laptops" | "Tablets";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  specs: string;
  specsDetails?: {
    processor?: string;
    ram?: string;
    storage?: string;
    screenSize?: string;
    battery?: string;
    weight?: string;
    color?: string;
  };
  images: string[];
  /** @deprecated Legacy field — use `images`. Kept for older Firestore docs. */
  image?: string;
  badge?: "Best Seller" | "New" | "Deal";
  featured?: boolean;
  warranty?: string;
  stockStatus?: "In Stock" | "Out of Stock" | "Pre-order";
}

export const categories: { name: Category; description: string; image: string }[] = [
  { name: "Phones", description: "Flagship and mid-range smartphones", image: catPhones },
  { name: "Laptops", description: "Productivity and workstation builds", image: catLaptops },
  { name: "Tablets", description: "Portable productivity for any workflow", image: catTablets },
];

export const products: Product[] = [
  { id: "phn-01", slug: "prime-edge-x9-pro", name: "Prime Edge X9 Pro", category: "Phones", price: 89900, specs: "Processor: Snapdragon 8 Gen 3 · RAM: 12GB · Storage: 256GB · Screen Size: 6.7\" AMOLED", specsDetails: { processor: "Snapdragon 8 Gen 3", ram: "12GB", storage: "256GB", screenSize: "6.7\" AMOLED", battery: "5000mAh", weight: "195g", color: "Black" }, images: [phone], badge: "Best Seller", featured: true, warranty: "24 months", stockStatus: "In Stock" },
  { id: "lap-01", slug: "prime-studio-14-ultra", name: "Prime Studio 14 Ultra", category: "Laptops", price: 154900, specs: "Processor: Intel Core Ultra 7 · RAM: 16GB · Storage: 1TB SSD · Screen Size: 14\" QHD", specsDetails: { processor: "Intel Core Ultra 7", ram: "16GB", storage: "1TB SSD", screenSize: "14\" QHD", weight: "1.4kg", color: "Space Gray" }, images: [laptop], badge: "New", featured: true, warranty: "12 months", stockStatus: "In Stock" },
  { id: "tab-01", slug: "prime-slate-11", name: "Prime Slate 11", category: "Tablets", price: 64500, specs: "Processor: Apple M2 · RAM: 8GB · Storage: 128GB · Screen Size: 11\" 2.5K", specsDetails: { processor: "Apple M2", ram: "8GB", storage: "128GB", screenSize: "11\" 2.5K", battery: "28.65Wh", weight: "466g", color: "Space Gray" }, images: [tablet], featured: true, warranty: "18 months", stockStatus: "In Stock" },
  { id: "lap-02", slug: "prime-tower-w5", name: "Prime Tower W5", category: "Laptops", price: 119000, specs: "Processor: AMD Ryzen 7 · RAM: 32GB · Storage: 1TB · Screen Size: 27\" QHD", specsDetails: { processor: "AMD Ryzen 7", ram: "32GB", storage: "1TB", screenSize: "27\" QHD", weight: "5.2kg", color: "Black" }, images: [desktop], badge: "Deal", warranty: "12 months", stockStatus: "In Stock" },
  { id: "phn-02", slug: "prime-lite-6", name: "Prime Lite 6", category: "Phones", price: 32900, specs: "Processor: MediaTek Dimensity 7300 · RAM: 8GB · Storage: 128GB · Screen Size: 6.5\" 90Hz", specsDetails: { processor: "MediaTek Dimensity 7300", ram: "8GB", storage: "128GB", screenSize: "6.5\" 90Hz", battery: "5000mAh", weight: "189g", color: "Midnight Black" }, images: [phone], badge: "Deal", warranty: "12 months", stockStatus: "In Stock" },
  { id: "lap-03", slug: "prime-book-13-air", name: "Prime Book 13 Air", category: "Laptops", price: 84900, specs: "Processor: Intel Core i5 · RAM: 16GB · Storage: 512GB SSD · Screen Size: 13.3\" FHD", specsDetails: { processor: "Intel Core i5", ram: "16GB", storage: "512GB SSD", screenSize: "13.3\" FHD", battery: "52.5Wh", weight: "1.2kg", color: "Silver" }, images: [laptop], warranty: "12 months", stockStatus: "In Stock" },
];

export const formatKES = (n: number) =>
  new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES", maximumFractionDigits: 0 }).format(n);
