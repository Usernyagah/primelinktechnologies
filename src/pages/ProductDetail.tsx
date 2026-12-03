import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { productsApi } from "@/lib/db";
import { getProductImages, normalizeProduct } from "@/lib/product-utils";
import { formatKES, products as seedProducts } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronLeft, ChevronRight, Plus, ShoppingBag, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageSEO } from "@/components/PageSEO";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo/site-config";
import { Helmet } from "react-helmet-async";
import { ProductCard } from "@/components/site/ProductCard";

const ProductDetail = () => {
  const { id, slug } = useParams<{ id: string; slug: string }>();
  const { add } = useCart();
  const [imageIndex, setImageIndex] = useState(0);

  const productId = slug || id;
  const seedFallback = productId
    ? seedProducts.find((p) => p.id === productId || p.slug === productId)
    : undefined;

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => productsApi.get(productId!),
    enabled: !!productId,
    initialData: seedFallback ? normalizeProduct({ ...seedFallback }) : undefined,
    initialDataUpdatedAt: 0,
  });

  const { data: allProducts = seedProducts } = useQuery({
    queryKey: ["products", "All"],
    queryFn: () => productsApi.list("All"),
    initialData: seedProducts,
    initialDataUpdatedAt: 0,
  });

  if (isLoading) {
    return (
      <>
        <PageSEO
          title="Loading product… | Prime Link Technologies"
          description="View product details at Prime Link Technologies Kenya."
          path={`/products/${slug || id}`}
          noindex
        />
        <div className="container-px py-20 flex justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-accent" />
        </div>
      </>
    );
  }

  if (isError || !product) {
    return (
      <>
        <PageSEO
          title="Product Not Found | Prime Link Technologies"
          description="This product could not be found. Browse our shop for laptops, phones and tablets."
          path={`/products/${slug || id}`}
          noindex
        />
        <div className="container-px py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <p className="text-muted-foreground">This item may have been removed or the link is incorrect.</p>
        <Button asChild variant="outline">
          <Link to="/products">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to shop
          </Link>
        </Button>
      </div>
      </>
    );
  }

  const images = getProductImages(product);
  const hasGallery = images.length > 1;
  const primaryImage = images[0];
  const ogImage = primaryImage.startsWith("http")
    ? primaryImage
    : primaryImage.startsWith("/") && primaryImage !== "/placeholder.svg"
      ? `${SITE_URL}${primaryImage}`
      : DEFAULT_OG_IMAGE;
  const productTitle = `${product.name} | Prime Link Technologies Kenya`;
  const productDescription = `${product.name} — ${product.specs}. ${formatKES(product.price)}. Buy from Prime Link Technologies with warranty and business support.`;
  const canonicalProductUrl = `${SITE_URL}/products/${product.slug}`;
  const relatedProducts = allProducts
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category))
    .slice(0, 4);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": canonicalProductUrl,
    name: product.name,
    description: productDescription,
    image: images.map((img) => (img.startsWith("http") ? img : `${SITE_URL}${img}`)),
    brand: {
      "@type": "Brand",
      name: "Prime Link Technologies",
    },
    offers: {
      "@type": "Offer",
      url: canonicalProductUrl,
      priceCurrency: "KES",
      price: product.price,
      availability:
        product.stockStatus === "In Stock"
          ? "https://schema.org/InStock"
          : product.stockStatus === "Pre-order"
            ? "https://schema.org/PreOrder"
            : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Prime Link Technologies",
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
      { "@type": "ListItem", position: 3, name: product.name, item: canonicalProductUrl },
    ],
  };

  return (
    <>
      <PageSEO
        title={productTitle}
        description={productDescription}
        path={`/products/${product.slug}`}
        ogImage={ogImage}
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(productSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
    <div className="container-px py-10 lg:py-16">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-4">
        <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-foreground transition-colors">Products</Link>
        <span>/</span>
        <span className="text-foreground font-medium">{product.name}</span>
      </nav>
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to shop
      </Link>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
        <div className="space-y-4">
          <div className="relative aspect-square rounded-xl overflow-hidden border border-border bg-surface">
            <img
              src={images[imageIndex]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {hasGallery && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setImageIndex((i) => (i === 0 ? images.length - 1 : i - 1))
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setImageIndex((i) => (i === images.length - 1 ? 0 : i + 1))
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
            {product.badge && (
              <span className="absolute top-4 left-4 rounded-md bg-background/80 backdrop-blur px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent border border-accent/30">
                {product.badge}
              </span>
            )}
          </div>

          {hasGallery && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((url, i) => (
                <button
                  key={url + i}
                  type="button"
                  onClick={() => setImageIndex(i)}
                  className={cn(
                    "shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors",
                    i === imageIndex ? "border-accent" : "border-border opacity-70 hover:opacity-100"
                  )}
                >
                  <img src={url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <p className="text-sm uppercase tracking-wider text-muted-foreground">{product.category}</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">{product.name}</h1>
          <p className="mt-4 text-2xl font-semibold tabular-nums">{formatKES(product.price)}</p>

          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-2 text-sm">
              {product.stockStatus === "In Stock" ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-green-500 font-medium">In Stock</span>
                </>
              ) : product.stockStatus === "Out of Stock" ? (
                <>
                  <XCircle className="w-5 h-5 text-red-500" />
                  <span className="text-red-500 font-medium">Out of Stock</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5 text-yellow-500" />
                  <span className="text-yellow-500 font-medium">Pre-order</span>
                </>
              )}
            </div>

            {product.warranty && (
              <div className="flex items-center gap-2 text-sm">
                <ShoppingBag className="w-5 h-5 text-accent" />
                <span className="text-foreground">Warranty: {product.warranty}</span>
              </div>
            )}
          </div>

          <div className="mt-8 rounded-xl border border-border bg-card p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Technical Specifications
            </h2>
            <div className="mt-4 space-y-3">
              {product.specsDetails ? (
                Object.entries(product.specsDetails).map(([key, value]) => (
                  <div key={key} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                    <span className="text-sm font-medium text-muted-foreground min-w-[120px] capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}:
                    </span>
                    <span className="text-sm text-foreground">{value}</span>
                  </div>
                ))
              ) : (
                product.specs.split("·").map((spec, index) => {
                  const parts = spec.trim().split(":");
                  const label = parts.length > 1 ? parts[0].trim() : `Spec ${index + 1}`;
                  const value = parts.length > 1 ? parts[1].trim() : spec.trim();
                  return (
                    <div key={index} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                      <span className="text-sm font-medium text-muted-foreground min-w-[120px]">{label}:</span>
                      <span className="text-sm text-foreground">{value}</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {product.featured && (
            <p className="mt-4 text-sm text-accent font-medium">Featured product</p>
          )}

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button
              size="lg"
              className="flex-1 accent-gradient text-accent-foreground hover:brightness-110"
              onClick={() => add(product)}
              disabled={product.stockStatus === "Out of Stock"}
            >
              <Plus className="w-5 h-5 mr-2" />
              {product.stockStatus === "Out of Stock" ? "Out of Stock" : "Add to cart"}
            </Button>
            <Button size="lg" variant="outline" asChild className="flex-1">
              <Link to="/contact">Request a quote</Link>
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 shrink-0" />
            Warranty-backed devices with business support from Prime Link Technologies.
          </p>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-border/60">
          <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
            <h2 className="text-2xl font-bold tracking-tight">More Devices from Prime Link</h2>
            <Link to="/products" className="text-sm font-medium text-accent hover:underline">
              View all products
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </section>
      )}
    </div>
    </>
  );
};

export default ProductDetail;
