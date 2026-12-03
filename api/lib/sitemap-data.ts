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
export const DEFAULT_FIREBASE_PROJECT_ID = "primelink-bd151";

/** Mirrors the slug derivation in src/lib/product-utils.ts normalizeProduct. */
export function slugifyProductName(name: unknown, fallback: string): string {
  if (typeof name === "string" && name.trim()) {
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    if (slug) return slug;
  }
  return fallback;
}

type FirestoreRestValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  arrayValue?: { values?: FirestoreRestValue[] };
  mapValue?: { fields?: Record<string, FirestoreRestValue> };
};

function decodeFirestoreValue(val: FirestoreRestValue): unknown {
  if ("stringValue" in val) return val.stringValue;
  if ("integerValue" in val) return Number(val.integerValue);
  if ("doubleValue" in val) return val.doubleValue;
  if ("booleanValue" in val) return val.booleanValue;
  if ("arrayValue" in val) {
    return (val.arrayValue?.values ?? []).map(decodeFirestoreValue);
  }
  if ("mapValue" in val) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val.mapValue?.fields ?? {})) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  }
  return undefined;
}

/**
 * Fetches publicly readable products from Firestore REST API so prerendering
 * and sitemap generation reflect live catalog items without requiring Admin SDK credentials.
 */
export async function fetchFirestoreProductsPublic(
  projectId: string = DEFAULT_FIREBASE_PROJECT_ID
): Promise<Array<Record<string, unknown> & { id: string }> | null> {
  if (!projectId || projectId.includes("your_")) return null;

  try {
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      projectId
    )}/databases/(default)/documents/products?pageSize=200`;
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) return null;

    const json = (await response.json()) as {
      documents?: Array<{ name: string; fields?: Record<string, FirestoreRestValue> }>;
    };
    if (!json.documents || json.documents.length === 0) return null;

    return json.documents.map((doc) => {
      const id = doc.name.split("/").pop() ?? "";
      const decoded: Record<string, unknown> & { id: string } = { id };
      for (const [k, v] of Object.entries(doc.fields ?? {})) {
        const parsed = decodeFirestoreValue(v);
        if (parsed !== undefined) decoded[k] = parsed;
      }
      return decoded;
    });
  } catch {
    return null;
  }
}
