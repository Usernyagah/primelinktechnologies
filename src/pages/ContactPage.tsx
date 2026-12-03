import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { PageSEO } from "@/components/PageSEO";
import { Contact } from "@/components/site/Contact";
import { SITE_URL } from "@/lib/seo/site-config";
import type { PageMetadata } from "@/lib/seo/types";

interface ContactPageProps {
  metadata: PageMetadata;
}

export const ContactPage = ({ metadata }: ContactPageProps) => {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: metadata.title,
    description: metadata.description,
    url: `${SITE_URL}/contact`,
  };

  return (
    <>
      <PageSEO {...metadata} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(contactSchema)}</script>
      </Helmet>

      <section className="bg-[#0B0F19] py-16 lg:py-20">
        <div className="container-px">
          <div className="max-w-3xl">
            <span className="eyebrow">Contact Us</span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Contact Prime Link Technologies
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gray-400 leading-relaxed">
              Reach out for hardware quotes, bulk business laptop orders, KRA eTIMS ETR compliance setup, POS &amp; ERP software demos, or technical support. Call or WhatsApp +254 703 617 164 or visit us on Tom Mboya Street, Nairobi.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/50 px-4 py-2 font-medium hover:border-accent transition-colors"
              >
                Browse Products <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/business-laptops-nairobi"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/50 px-4 py-2 font-medium hover:border-accent transition-colors"
              >
                Business Laptops <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/kra-etr-machines-kenya"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/50 px-4 py-2 font-medium hover:border-accent transition-colors"
              >
                KRA ETR Machines <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
};

export default ContactPage;
