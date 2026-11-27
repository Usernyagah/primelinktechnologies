import type { Product } from "@/data/products";

type RawProduct = Record<string, unknown> & { id: string };

/** Normalize Firestore / legacy docs to always use `images[]`. */
export function normalizeProduct(raw: RawProduct): Product {
  const images =
    Array.isArray(raw.images) && raw.images.length > 0
      ? (raw.images as string[])
      : typeof raw.image === "string" && raw.image
        ? [raw.image]
        : [];

  const { image: _legacy, ...rest } = raw;
  
  // Ensure slug is set if missing
  const slug = (rest.slug as string) || (rest.name as string)?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || rest.id;
  
  // Parse specs into specsDetails if not present
  let specsDetails = rest.specsDetails as Product["specsDetails"];
  if (!specsDetails && rest.specs) {
    const specsStr = rest.specs as string;
    specsDetails = {};
    const parts = specsStr.split('·').map((s: string) => s.trim());
    parts.forEach((part: string) => {
      const colonParts = part.split(':');
      if (colonParts.length > 1) {
        const key = colonParts[0].trim().toLowerCase().replace(/\s+/g, '');
        const value = colonParts.slice(1).join(':').trim();
        if (key.includes('processor') || key.includes('cpu')) specsDetails!.processor = value;
        else if (key.includes('ram')) specsDetails!.ram = value;
        else if (key.includes('storage') || key.includes('ssd') || key.includes('memory')) specsDetails!.storage = value;
        else if (key.includes('screen') || key.includes('display')) specsDetails!.screenSize = value;
        else if (key.includes('battery')) specsDetails!.battery = value;
        else if (key.includes('weight')) specsDetails!.weight = value;
        else if (key.includes('color')) specsDetails!.color = value;
      }
    });
  }
  
  return { 
    ...rest, 
    images, 
    slug,
    specsDetails,
    warranty: rest.warranty as string || "12 months",
    stockStatus: rest.stockStatus as Product["stockStatus"] || "In Stock"
  } as Product;
}

export function getProductImages(product: Pick<Product, "images"> & { image?: string }): string[] {
  if (product.images?.length) return product.images;
  if (product.image) return [product.image];
  return ["/placeholder.svg"];
}

export function getProductPrimaryImage(
  product: Pick<Product, "images"> & { image?: string }
): string {
  return getProductImages(product)[0];
}
