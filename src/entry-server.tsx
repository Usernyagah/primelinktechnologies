import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import {
  QueryClientProvider,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { AppRoutes, createAppQueryClient } from "./App";
import { products as seedProducts, type Product } from "./data/products";
import { normalizeProduct } from "./lib/product-utils";

export interface SsrRenderResult {
  html: string;
  head: string;
  dehydratedState: string;
  productSlugs: string[];
}

export function resolveProducts(
  rawProducts: Array<Record<string, unknown> & { id: string }> | null
): Product[] {
  if (rawProducts && rawProducts.length > 0) {
    return rawProducts.map((item) => normalizeProduct(item));
  }
  return seedProducts.map((item) => normalizeProduct({ ...item }));
}

export function render(
  url: string,
  rawProducts: Array<Record<string, unknown> & { id: string }> | null = null
): SsrRenderResult {
  const products = resolveProducts(rawProducts);
  const queryClient = createAppQueryClient();

  queryClient.setQueryData(["products", "All"], products);
  queryClient.setQueryData(["products", "deals"], products);
  queryClient.setQueryData(
    ["products", "Featured"],
    products.filter((p) => p.featured)
  );
  for (const category of ["Phones", "Laptops", "Tablets"] as const) {
    queryClient.setQueryData(
      ["products", category],
      products.filter((p) => p.category === category)
    );
  }
  for (const product of products) {
    queryClient.setQueryData(["product", product.slug], product);
    queryClient.setQueryData(["product", product.id], product);
  }

  const dehydrated = dehydrate(queryClient);
  const helmetContext: { helmet?: HelmetServerState } = {};

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <QueryClientProvider client={queryClient}>
        <HydrationBoundary state={dehydrated}>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <AuthProvider>
              <CartProvider>
                <StaticRouter location={url}>
                  <AppRoutes />
                </StaticRouter>
              </CartProvider>
            </AuthProvider>
          </TooltipProvider>
        </HydrationBoundary>
      </QueryClientProvider>
    </HelmetProvider>
  );

  const { helmet } = helmetContext;
  const head = helmet
    ? [
        helmet.title.toString(),
        helmet.meta.toString(),
        helmet.link.toString(),
        helmet.script.toString(),
      ]
        .filter(Boolean)
        .join("\n    ")
    : "";

  const dehydratedState = JSON.stringify(dehydrated).replace(/</g, "\\u003c");
  const productSlugs = products.map((p) => p.slug).filter(Boolean);

  return { html, head, dehydratedState, productSlugs };
}
