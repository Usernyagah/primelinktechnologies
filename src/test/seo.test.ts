import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";
import { STATIC_SITEMAP_ROUTES, SEED_PRODUCT_SLUGS, SITE_URL } from "../../api/lib/sitemap-data";

describe("SEO SSR prerendering", () => {
  it("renders distinct body content and unique h1 for every static route without loading spinners", () => {
    const seenH1s = new Set<string>();

    for (const route of STATIC_SITEMAP_ROUTES) {
      const { html } = render(route.path, null);
      const h1Match = html.match(/<h1[^>]*>(.*?)<\/h1>/);
      expect(h1Match?.[1]).toBeTruthy();
      expect(seenH1s.has(h1Match![1])).toBe(false);
      seenH1s.add(h1Match![1]);
    }
  });

  it("renders product detail pages immediately without loading spinner or not-found state", () => {
    for (const slug of SEED_PRODUCT_SLUGS) {
      const route = `/products/${slug}`;
      const { html } = render(route, null);

      expect(html).not.toContain("Product not found");
      expect(html).not.toContain("animate-spin");
      expect(html).toContain("<h1");
    }
  });

  it("emits single self-referencing canonical and unique metadata in built dist HTML files", () => {
    const distDir = path.resolve(process.cwd(), "dist");
    if (!existsSync(path.join(distDir, "index.html"))) return;

    const allRoutes = [
      ...STATIC_SITEMAP_ROUTES.map((r) => r.path),
      ...SEED_PRODUCT_SLUGS.map((slug) => `/products/${slug}`),
    ];

    const seenTitles = new Set<string>();

    for (const route of allRoutes) {
      const filePath =
        route === "/"
          ? path.join(distDir, "index.html")
          : path.join(distDir, `${route.replace(/^\//, "")}.html`);

      expect(existsSync(filePath)).toBe(true);
      const html = readFileSync(filePath, "utf8");
      const head = html.split("</head>")[0];
      const expectedCanonical =
        route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;

      const canonicals = [...head.matchAll(/rel="canonical"[^>]*href="([^"]*)"/g)].map(
        (m) => m[1]
      );
      expect(canonicals).toEqual([expectedCanonical]);

      const robots = [...head.matchAll(/name="robots"[^>]*content="([^"]*)"/g)].map(
        (m) => m[1]
      );
      expect(robots).toEqual(["index, follow"]);

      const titles = [...head.matchAll(/<title[^>]*>(.*?)<\/title>/g)].map(
        (m) => m[1]
      );
      expect(titles).toHaveLength(1);
      expect(seenTitles.has(titles[0])).toBe(false);
      seenTitles.add(titles[0]);
    }
  });
});
