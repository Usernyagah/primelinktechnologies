import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { PageSEO } from "@/components/PageSEO";
import { ServicesList } from "@/components/site/ServicesList";
import { Business } from "@/components/site/Business";
import { SITE_URL } from "@/lib/seo/site-config";
import type { PageMetadata } from "@/lib/seo/types";

interface ServicesPageProps {
  metadata: PageMetadata;
}

export const ServicesPage = ({ metadata }: ServicesPageProps) => {
  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: metadata.title,
    description: metadata.description,
    url: `${SITE_URL}/services`,
  };

  return (
    <>
      <PageSEO {...metadata} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(servicesSchema)}</script>
      </Helmet>

      <section className="bg-[#0B0F19] py-16 lg:py-20 border-b border-border/60">
        <div className="container-px">
          <div className="max-w-3xl">
            <span className="eyebrow">IT &amp; Digital Solutions</span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-white">
              IT Services, Networking &amp; Cloud Solutions
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gray-400 leading-relaxed">
              From office networking and cloud infrastructure to custom ERP, POS software, school management platforms, and KRA eTIMS compliance — we design, deploy, and support technology built for Kenyan organizations.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <Link
                to="/school-management-system"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/50 px-4 py-2 font-medium hover:border-accent transition-colors"
              >
                School Management System <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/pos-inventory-software"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/50 px-4 py-2 font-medium hover:border-accent transition-colors"
              >
                POS &amp; Inventory Software <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/kra-etr-machines-kenya"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/50 px-4 py-2 font-medium hover:border-accent transition-colors"
              >
                KRA eTIMS ETR Setup <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServicesList />
      <Business />
    </>
  );
};

export default ServicesPage;
