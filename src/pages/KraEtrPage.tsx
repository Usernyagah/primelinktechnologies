import { PageSEO } from "@/components/PageSEO";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { PageMetadata } from "@/lib/seo/types";

interface KraEtrPageProps {
  metadata: PageMetadata;
}

export const KraEtrPage = ({ metadata }: KraEtrPageProps) => {
  const features = [
    "KRA eTIMS compliant fiscal printers",
    "TIMS certified Electronic Tax Registers",
    "VAT, WHT and PAYE tax compliance",
    "Real-time transaction reporting to KRA",
    "Secure data transmission and storage",
    "Easy integration with POS systems",
    "On-site setup and training",
    "Ongoing technical support",
  ];

  const benefits = [
    "Avoid KRA penalties and fines",
    "Streamlined tax filing process",
    "Accurate and automatic tax calculations",
    "Reduced manual bookkeeping errors",
    "Enhanced business credibility",
    "Compliance with Kenyan tax laws",
  ];

  return (
    <>
      <PageSEO {...metadata} />
      <section className="bg-[#0B0F19] py-20 lg:py-28">
        <div className="container-px">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              KRA eTIMS & TIMS Compliant ETR Machines in Kenya
            </h1>
            <p className="mt-6 text-lg text-gray-400 leading-relaxed">
              Ensure full tax compliance with our certified Electronic Tax Registers (ETR). We provide KRA-approved fiscal printers and eTIMS solutions for businesses of all sizes across Kenya.
            </p>

            <div className="mt-12 grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>
                <ul className="space-y-4">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-[#007BFF] text-white flex-shrink-0">
                        <Check className="h-4 w-4" />
                      </span>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Benefits</h2>
                <ul className="space-y-4">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-[#007BFF] text-white flex-shrink-0">
                        <Check className="h-4 w-4" />
                      </span>
                      <span className="text-gray-300">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-16 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-[#007BFF] bg-[#007BFF] px-8 py-4 text-base font-semibold text-white hover:bg-[#0056B3] transition-colors"
              >
                Get a Quote <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 border border-[#007BFF] bg-transparent px-8 py-4 text-base font-semibold text-[#007BFF] hover:bg-[#007BFF] hover:text-white transition-colors"
              >
                View ETR Machines
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default KraEtrPage;
