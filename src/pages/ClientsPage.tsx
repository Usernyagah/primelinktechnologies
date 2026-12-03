import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { PageSEO } from "@/components/PageSEO";
import { Clients } from "@/components/site/Clients";
import { Testimonials } from "@/components/site/Testimonials";
import { SITE_URL } from "@/lib/seo/site-config";
import type { PageMetadata } from "@/lib/seo/types";

interface ClientsPageProps {
  metadata: PageMetadata;
}

const industries = [
  "Real Estate & Property Management",
  "Retail Stores & Supermarkets",
  "Restaurants & Hospitality",
  "Schools & Training Institutions",
  "Consulting & Professional Services",
  "SMEs & Multi-Branch Enterprises",
];

export const ClientsPage = ({ metadata }: ClientsPageProps) => {
  const clientsSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: metadata.title,
    description: metadata.description,
    url: `${SITE_URL}/clients`,
  };

  return (
    <>
      <PageSEO {...metadata} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(clientsSchema)}</script>
      </Helmet>

      <section className="bg-[#0B0F19] py-16 lg:py-20 border-b border-border/60">
        <div className="container-px">
          <div className="max-w-3xl">
            <span className="eyebrow">Our Clients</span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Our Clients &amp; Technology Partners
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gray-400 leading-relaxed">
              Businesses and institutions across Kenya rely on Prime Link Technologies for digital platforms, KRA eTIMS compliance, POS &amp; ERP software, and warranty-backed hardware.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {industries.map((industry) => (
              <span
                key={industry}
                className="rounded-md border border-gray-700 bg-gray-800/50 px-3 py-1.5 text-xs font-medium text-gray-300"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Clients hideHeader />
      <Testimonials />

      <section className="py-16 border-t border-border/60 bg-surface/60">
        <div className="container-px flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold">Ready to work with Prime Link Technologies?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Explore our services or talk to our Nairobi team for a tailored quote.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-semibold hover:border-accent transition-colors"
            >
              View Services
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent/90 transition-colors"
            >
              Contact Our Team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ClientsPage;
