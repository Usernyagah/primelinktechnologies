import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Check, MapPin, ShieldCheck, Wrench } from "lucide-react";
import { PageSEO } from "@/components/PageSEO";
import { SITE_URL } from "@/lib/seo/site-config";
import type { PageMetadata } from "@/lib/seo/types";

interface AboutPageProps {
  metadata: PageMetadata;
}

const pillars = [
  {
    icon: ShieldCheck,
    title: "Warranty-Backed Hardware",
    description:
      "Every laptop, smartphone, tablet, and fiscal ETR device we supply is tested, genuine, and backed by transparent local warranty support.",
  },
  {
    icon: Wrench,
    title: "End-to-End Implementation",
    description:
      "We go beyond box-moving: on-site KRA eTIMS configuration, POS and inventory rollout, office networking, and staff training.",
  },
  {
    icon: MapPin,
    title: "Nairobi CBD Presence",
    description:
      "Visit our team at Tom Mboya Street, F&F Building, Shop U12 in Nairobi for walk-in support, consultations, and fast dispatch across Kenya.",
  },
];

const capabilities = [
  "New and certified refurbished business laptops (HP EliteBook, Dell Latitude, Lenovo ThinkPad)",
  "KRA eTIMS & TIMS compliant Electronic Tax Registers (ETR) and fiscal printers",
  "Retail and hospitality POS, accounting, and real-time inventory management software",
  "Cloud-based School Management ERP for admissions, fees, academics, and parent portals",
  "Structured office networking, cloud migration, custom web/mobile apps, and IT support",
];

export const AboutPage = ({ metadata }: AboutPageProps) => {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: metadata.title,
    description: metadata.description,
    url: `${SITE_URL}/about`,
  };

  return (
    <>
      <PageSEO {...metadata} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(aboutSchema)}</script>
      </Helmet>

      <section className="bg-[#0B0F19] py-20 lg:py-24 border-b border-border/60">
        <div className="container-px">
          <div className="max-w-3xl">
            <span className="eyebrow">About Us</span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Driving Innovation with Reliable Technology in Kenya
            </h1>
            <p className="mt-6 text-lg text-gray-400 leading-relaxed">
              Prime Link Technologies is a Kenyan IT solutions and hardware partner serving businesses, schools, and professionals from our Nairobi CBD hub. We bridge the gap between complex technology challenges and practical, dependable tools that help teams work faster.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-6 max-w-lg border-t border-gray-700 pt-6">
              <div>
                <dt className="text-2xl font-bold text-white">5K+</dt>
                <dd className="text-xs text-gray-400 mt-1">Devices delivered</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold text-white">24 mo</dt>
                <dd className="text-xs text-gray-400 mt-1">Warranty cover</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold text-white">98%</dt>
                <dd className="text-xs text-gray-400 mt-1">Client retention</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="container-px">
          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-border bg-card p-7"
                >
                  <div className="h-10 w-10 rounded-lg bg-accent/15 text-accent flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-semibold">{pillar.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">What We Deliver</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Whether you are equipping a growing office with business laptops, complying with KRA eTIMS regulations, or rolling out POS and ERP software across multiple branches, Prime Link Technologies acts as your single accountable technology partner.
              </p>
              <ul className="mt-6 space-y-3">
                {capabilities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-accent text-white shrink-0">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-8 space-y-5">
              <h2 className="text-2xl font-bold">Explore Our Solutions</h2>
              <p className="text-sm text-muted-foreground">
                Browse our hardware catalog, specialized business solutions, and client partnerships.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                <Link
                  to="/products"
                  className="rounded-lg border border-border px-4 py-3 text-sm font-medium hover:border-accent transition-colors flex items-center justify-between"
                >
                  Shop Products <ArrowRight className="h-4 w-4 text-accent" />
                </Link>
                <Link
                  to="/business-laptops-nairobi"
                  className="rounded-lg border border-border px-4 py-3 text-sm font-medium hover:border-accent transition-colors flex items-center justify-between"
                >
                  Business Laptops <ArrowRight className="h-4 w-4 text-accent" />
                </Link>
                <Link
                  to="/kra-etr-machines-kenya"
                  className="rounded-lg border border-border px-4 py-3 text-sm font-medium hover:border-accent transition-colors flex items-center justify-between"
                >
                  KRA ETR Machines <ArrowRight className="h-4 w-4 text-accent" />
                </Link>
                <Link
                  to="/pos-inventory-software"
                  className="rounded-lg border border-border px-4 py-3 text-sm font-medium hover:border-accent transition-colors flex items-center justify-between"
                >
                  POS &amp; Inventory <ArrowRight className="h-4 w-4 text-accent" />
                </Link>
                <Link
                  to="/clients"
                  className="rounded-lg border border-border px-4 py-3 text-sm font-medium hover:border-accent transition-colors flex items-center justify-between"
                >
                  Our Clients <ArrowRight className="h-4 w-4 text-accent" />
                </Link>
                <Link
                  to="/contact"
                  className="rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white hover:bg-accent/90 transition-colors flex items-center justify-between"
                >
                  Contact Us <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
