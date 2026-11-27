/** Seed product IDs used when Firestore is unavailable at build/runtime. */
export const SEED_PRODUCT_SLUGS = [
  "prime-edge-x9-pro",
  "prime-studio-14-ultra",
  "prime-slate-11",
  "prime-tower-w5",
  "prime-lite-6",
  "prime-book-13-air",
] as const;

export const STATIC_SITEMAP_ROUTES = [
  { path: "/", changefreq: "weekly", priority: 1.0 },
  { path: "/products", changefreq: "weekly", priority: 0.9 },
  { path: "/services", changefreq: "monthly", priority: 0.8 },
  { path: "/about", changefreq: "monthly", priority: 0.7 },
  { path: "/clients", changefreq: "monthly", priority: 0.7 },
  { path: "/kra-etr-machines-kenya", changefreq: "monthly", priority: 0.8 },
  { path: "/business-laptops-nairobi", changefreq: "monthly", priority: 0.8 },
  { path: "/pos-inventory-software", changefreq: "monthly", priority: 0.8 },
  { path: "/school-management-system", changefreq: "monthly", priority: 0.8 },
  { path: "/contact", changefreq: "monthly", priority: 0.8 },
] as const;

export const SITE_URL = "https://primelinktechnologies.co.ke";
