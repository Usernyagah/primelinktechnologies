import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  DEFAULT_FIREBASE_PROJECT_ID,
  SEED_PRODUCT_SLUGS,
  SITE_URL,
  STATIC_SITEMAP_ROUTES,
  fetchFirestoreProductsPublic,
  slugifyProductName,
} from "../api/lib/sitemap-data";
import { getAdminFirestore } from "../api/lib/firebase-admin";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST_DIR = path.join(ROOT, "dist");
const SSR_DIR = path.join(ROOT, ".ssr-dist");

type RawProduct = Record<string, unknown> & { id: string };

async function readEnvProjectId(): Promise<string> {
  if (process.env.VITE_FIREBASE_PROJECT_ID) {
    return process.env.VITE_FIREBASE_PROJECT_ID;
  }

  const envPath = path.join(ROOT, ".env");
  if (existsSync(envPath)) {
    const content = await readFile(envPath, "utf8");
    const match = content.match(/^VITE_FIREBASE_PROJECT_ID=(.+)$/m);
    if (match?.[1]) {
      return match[1].trim().replace(/^["']|["']$/g, "");
    }
  }

  return DEFAULT_FIREBASE_PROJECT_ID;
}

async function fetchLiveProducts(): Promise<RawProduct[] | null> {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    try {
      const snapshot = await getAdminFirestore().collection("products").get();
      if (!snapshot.empty) {
        return snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
      }
    } catch (error) {
      console.warn("Prerender: Firestore Admin fetch failed, trying REST API:", error);
    }
  }

  const projectId = await readEnvProjectId();
  return fetchFirestoreProductsPublic(projectId);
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
  routes: readonly { path: string; changefreq: string; priority: number }[],
  productSlugs: string[]
): string {
  const lastmod = new Date().toISOString();
  const staticEntries = routes.map((route) => {
    const loc = route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
    return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
  </url>`;
  });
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

function injectIntoTemplate(
  template: string,
  route: string,
  head: string,
  appHtml: string,
  dehydratedState: string
): string {
  let output = template.replace(
    /<!--seo-head-start-->[\s\S]*?<!--seo-head-end-->/,
    head
  );
  output = output.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );
  const hydrationScript = `<script>window.__PRERENDERED_PATH__=${JSON.stringify(
    route
  )};window.__REACT_QUERY_STATE__=${dehydratedState};</script>`;
  output = output.replace("</body>", `    ${hydrationScript}\n  </body>`);
  return output;
}

async function writeRouteHtml(route: string, html: string): Promise<void> {
  if (route === "/") {
    await writeFile(path.join(DIST_DIR, "index.html"), html, "utf8");
    return;
  }

  const relative = route.replace(/^\//, "");
  const filePath = path.join(DIST_DIR, `${relative}.html`);
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, html, "utf8");
}

async function main() {
  const ssrEntryPath = path.join(SSR_DIR, "entry-server.js");
  if (!existsSync(ssrEntryPath)) {
    throw new Error(`SSR entry not found at ${ssrEntryPath}`);
  }

  const template = await readFile(path.join(DIST_DIR, "index.html"), "utf8");
  const { render } = (await import(pathToFileURL(ssrEntryPath).href)) as {
    render: (
      url: string,
      rawProducts: RawProduct[] | null
    ) => {
      html: string;
      head: string;
      dehydratedState: string;
      productSlugs: string[];
    };
  };

  const liveProducts = await fetchLiveProducts();
  const initialProductSlugs =
    liveProducts && liveProducts.length > 0
      ? liveProducts.map((p) =>
          (typeof p.slug === "string" && p.slug) || slugifyProductName(p.name, p.id)
        )
      : [...SEED_PRODUCT_SLUGS];

  const staticRoutes = STATIC_SITEMAP_ROUTES.map((r) => r.path);
  const productRoutes = initialProductSlugs.map((slug) => `/products/${slug}`);
  const allRoutes = [...staticRoutes, ...productRoutes];

  console.log(
    `Prerendering ${allRoutes.length} routes via Node SSR (${
      liveProducts ? "live Firestore" : "seed"
    } catalog)...`
  );

  let finalSlugs = initialProductSlugs;

  for (const route of allRoutes) {
    const { html, head, dehydratedState, productSlugs } = render(route, liveProducts);
    if (productSlugs.length > 0) {
      finalSlugs = productSlugs;
    }
    const pageHtml = injectIntoTemplate(template, route, head, html, dehydratedState);
    await writeRouteHtml(route, pageHtml);
    console.log(`  prerendered ${route}`);
  }

  const sitemapXml = buildSitemapXml(STATIC_SITEMAP_ROUTES, finalSlugs);
  await writeFile(path.join(DIST_DIR, "sitemap.xml"), sitemapXml, "utf8");
  console.log(`Wrote dist/sitemap.xml (${allRoutes.length} URLs)`);
}

main()
  .catch((error) => {
    console.error("Prerender failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await rm(SSR_DIR, { recursive: true, force: true }).catch(() => {});
  });
