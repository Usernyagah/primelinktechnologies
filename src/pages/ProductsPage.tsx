import { Link, useOutletContext } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { PageSEO } from "@/components/PageSEO";
import { Categories } from "@/components/site/Categories";
import { Deals } from "@/components/site/Deals";
import { Shop } from "@/components/site/Shop";
import { SITE_URL } from "@/lib/seo/site-config";
import type { PageMetadata } from "@/lib/seo/types";

interface ProductsPageProps {
  metadata: PageMetadata;
}

export const ProductsPage = ({ metadata }: ProductsPageProps) => {
  const outletContext = useOutletContext<{ query?: string } | null>();
  const query = outletContext?.query ?? "";

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: metadata.title,
    description: metadata.description,
    url: `${SITE_URL}/products`,
  };

  return (
    <>
      <PageSEO {...metadata} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(collectionSchema)}</script>
      </Helmet>

      <section className="bg-[#0B0F19] py-16 lg:py-20 border-b border-border/60">
        <div className="container-px">
          <div className="max-w-3xl">
            <span className="eyebrow">Hardware &amp; Business Systems</span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Shop Laptops, Phones &amp; Tablets in Kenya
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gray-400 leading-relaxed">
              Explore warranty-backed laptops, smartphones, tablets, KRA eTIMS ETR machines, and business systems supplied and supported by Prime Link Technologies in Nairobi and across Kenya.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <Link
                to="/business-laptops-nairobi"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/50 px-4 py-2 font-medium hover:border-accent transition-colors"
              >
                Business Laptops Nairobi <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/kra-etr-machines-kenya"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/50 px-4 py-2 font-medium hover:border-accent transition-colors"
              >
                KRA ETR Machines <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/pos-inventory-software"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/50 px-4 py-2 font-medium hover:border-accent transition-colors"
              >
                POS &amp; Inventory Software <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Shop query={query} />
      <Deals />
      <Categories />
    </>
  );
};

export default ProductsPage;
