import { createServer, type Server } from "node:http";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";
import {
  SEED_PRODUCT_SLUGS,
  SITE_URL,
  STATIC_SITEMAP_ROUTES,
  slugifyProductName,
} from "../api/lib/sitemap-data";
import { getAdminFirestore } from "../api/lib/firebase-admin";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST_DIR = path.join(ROOT, "dist");
const PORT = 4173;
const SETTLE_DELAY_MS = 4000;

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

async function getProductSlugs(): Promise<string[]> {
  if (!process.env.FIREBASE_SERVICE_ACCOUNT) {
    return [...SEED_PRODUCT_SLUGS];
  }

  try {
    const snapshot = await getAdminFirestore().collection("products").get();
    if (snapshot.empty) return [...SEED_PRODUCT_SLUGS];

    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return (
        (typeof data.slug === "string" && data.slug) ||
        slugifyProductName(data.name, doc.id)
      );
    });
  } catch (error) {
    console.warn("Prerender: failed to fetch product slugs from Firestore, using seed slugs", error);
    return [...SEED_PRODUCT_SLUGS];
  }
}

function startStaticServer(): Promise<{ server: Server; baseUrl: string }> {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", `http://localhost:${PORT}`);
      const pathname = decodeURIComponent(url.pathname);

      let filePath = path.join(DIST_DIR, pathname);
      if (!filePath.startsWith(DIST_DIR)) {
        res.writeHead(403).end("Forbidden");
        return;
      }

      // Directory -> index.html; missing file -> SPA fallback shell
      let target = filePath;
      if (existsSync(target) && !target.endsWith(".html") && !path.extname(target)) {
        target = path.join(target, "index.html");
      }
      if (!existsSync(target) || !path.extname(target)) {
        target = path.join(DIST_DIR, "index.html");
      }

      const body = await readFile(target);
      const ext = path.extname(target).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME_TYPES[ext] ?? "application/octet-stream",
        "Cache-Control": "no-store",
      });
      res.end(body);
    } catch {
      res.writeHead(500).end("Internal Server Error");
    }
  });

  return new Promise((resolve) => {
    server.listen(PORT, () => {
      resolve({ server, baseUrl: `http://localhost:${PORT}` });
    });
  });
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildSitemapXml(
  routes: { path: string; changefreq: string; priority: number }[],
  productSlugs: string[]
): string {
  const lastmod = new Date().toISOString();
  const staticEntries = routes.map(
    (route) => `  <url>
    <loc>${escapeXml(`${SITE_URL}${route.path === "/" ? "" : route.path}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
  </url>`
  );
  const productEntries = productSlugs.map(
    (slug) => `  <url>
    <loc>${escapeXml(`${SITE_URL}/products/${slug}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticEntries, ...productEntries].join("\n")}
</urlset>
`;
}

async function writeStaticSitemap(productSlugs: string[]): Promise<void> {
  const xml = buildSitemapXml([...STATIC_SITEMAP_ROUTES], productSlugs);
  await writeFile(path.join(DIST_DIR, "sitemap.xml"), xml, "utf8");
  console.log("Wrote dist/sitemap.xml");
}

const PRODUCT_LINK_PATTERN = /\/products\/([a-zA-Z0-9][a-zA-Z0-9-]*)/g;
const MAX_PAGES = 400;

async function main() {
  const productSlugs = await getProductSlugs();
  const staticRoutes = STATIC_SITEMAP_ROUTES.map((route) => route.path);

  console.log(`Prerendering ${staticRoutes.length} static routes, then crawling product links...`);

  // Write an initial sitemap.xml before launching the browser so it exists
  // even if prerendering fails — it is overwritten after the crawl below.
  await writeStaticSitemap(productSlugs).catch((error) => {
    console.error("Failed to write static sitemap.xml:", error);
  });

  const { server, baseUrl } = await startStaticServer();

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
    });
  } catch (error) {
    console.warn(
      "Prerender: could not launch headless Chrome; skipping prerender. Build output remains a client-rendered SPA.",
      error
    );
    server.close();
    return;
  }

  const rendered = new Map<string, string>();
  const discoveredSlugs = new Set<string>();
  const queue = [...staticRoutes];
  const seen = new Set(queue);
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  try {
    while (queue.length > 0 && seen.size <= MAX_PAGES) {
      const route = queue.shift()!;
      try {
        await page.goto(`${baseUrl}${route}`, {
          waitUntil: "domcontentloaded",
          timeout: 30_000,
        });
        await page.waitForSelector("#root", { timeout: 15_000 }).catch(() => {});
        // Allow React Query/Firestore fetches and render to settle
        await new Promise((resolve) => setTimeout(resolve, SETTLE_DELAY_MS));
        const html = await page.content();
        rendered.set(route, html);
        console.log(`  prerendered ${route}`);

        // Discover product detail links rendered on the page (shop grid,
        // deals, related products) so every live product gets static HTML.
        for (const match of html.matchAll(PRODUCT_LINK_PATTERN)) {
          const slug = match[1];
          discoveredSlugs.add(slug);
          const productRoute = `/products/${slug}`;
          if (!seen.has(productRoute) && seen.size < MAX_PAGES) {
            seen.add(productRoute);
            queue.push(productRoute);
          }
        }
      } catch (error) {
        console.error(`  failed to prerender ${route}:`, error);
      }
    }
  } finally {
    await browser.close();
    server.close();
  }

  for (const [route, html] of rendered) {
    const dir = route === "/" ? DIST_DIR : path.join(DIST_DIR, route);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), html, "utf8");
  }

  // Rewrite the sitemap with every product slug discovered during the crawl
  // so it reflects the live Firestore catalog rather than only seed data.
  const finalSlugs = discoveredSlugs.size > 0 ? [...discoveredSlugs] : productSlugs;
  await writeStaticSitemap(finalSlugs).catch((error) => {
    console.error("Failed to write final sitemap.xml:", error);
  });

  console.log(
    `Prerender complete: ${rendered.size} pages written to dist/ (${finalSlugs.length} product URLs in sitemap)`
  );
}

main().catch((error) => {
  console.error("Prerender failed:", error);
  process.exitCode = 1;
});
