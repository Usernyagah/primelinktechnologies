import type { VercelRequest, VercelResponse } from "@vercel/node";
import {
  DEFAULT_FIREBASE_PROJECT_ID,
  SEED_PRODUCT_SLUGS,
  SITE_URL,
  STATIC_SITEMAP_ROUTES,
  fetchFirestoreProductsPublic,
  slugifyProductName,
} from "./lib/sitemap-data";
import { getAdminFirestore } from "./lib/firebase-admin";

async function getProductSlugs(): Promise<string[]> {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    try {
      const snapshot = await getAdminFirestore().collection("products").get();
      if (!snapshot.empty) {
        return snapshot.docs.map((doc) => {
          const data = doc.data();
          return (
            (typeof data.slug === "string" && data.slug) ||
            slugifyProductName(data.name, doc.id)
          );
        });
      }
    } catch (error) {
      console.error("Sitemap: failed to fetch products from Firestore Admin", error);
    }
  }

  const projectId =
    process.env.VITE_FIREBASE_PROJECT_ID || DEFAULT_FIREBASE_PROJECT_ID;
  const publicDocs = await fetchFirestoreProductsPublic(projectId);
  if (publicDocs && publicDocs.length > 0) {
    return publicDocs.map(
      (data) =>
        (typeof data.slug === "string" && data.slug) ||
        slugifyProductName(data.name, data.id)
    );
  }

  return [...SEED_PRODUCT_SLUGS];
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildSitemapXml(urls: { loc: string; changefreq: string; priority: number }[]): string {
  const lastmod = new Date().toISOString();
  const urlEntries = urls
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;
}

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  const productSlugs = await getProductSlugs();

  const urls = [
    ...STATIC_SITEMAP_ROUTES.map((route) => ({
      loc: route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`,
      changefreq: route.changefreq,
      priority: route.priority,
    })),
    ...productSlugs.map((slug) => ({
      loc: `${SITE_URL}/products/${slug}`,
      changefreq: "weekly",
      priority: 0.8,
    })),
  ];

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
  return res.status(200).send(buildSitemapXml(urls));
}
