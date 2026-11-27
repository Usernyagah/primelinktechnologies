import { PageSEO } from "@/components/PageSEO";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { PageMetadata } from "@/lib/seo/types";

interface PosInventoryPageProps {
  metadata: PageMetadata;
}

export const PosInventoryPage = ({ metadata }: PosInventoryPageProps) => {
  const industries = [
    "Retail Stores",
    "Supermarkets",
    "Restaurants & Hospitality",
    "Pharmacies",
    "Clothing & Fashion",
    "Electronics Stores",
  ];

  const features = [
    "Fast and intuitive point-of-sale interface",
    "Real-time inventory tracking and management",
    "Multi-store support and synchronization",
    "Barcode scanning and product lookup",
    "Sales reporting and analytics",
    "Customer management and loyalty programs",
    "Supplier management and purchase orders",
    "KRA eTIMS integration for tax compliance",
  ];

  const benefits = [
    "Increased sales efficiency and accuracy",
    "Reduced stockouts and overstocking",
    "Better visibility into business performance",
    "Streamlined checkout process",
    "Automated inventory reordering",
    "Enhanced customer experience",
  ];

  return (
    <>
      <PageSEO {...metadata} />
      <section className="bg-[#0B0F19] py-20 lg:py-28">
        <div className="container-px">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              POS & Inventory Management Software in Kenya
            </h1>
            <p className="mt-6 text-lg text-gray-400 leading-relaxed">
              Streamline your retail operations with our powerful POS and inventory management software. Perfect for supermarkets, restaurants, retail stores, and businesses of all sizes.
            </p>

            <div className="mt-12">
              <h2 className="text-2xl font-bold text-white mb-6">Industries We Serve</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {industries.map((industry) => (
                  <div
                    key={industry}
                    className="border border-gray-700 bg-gray-800/50 px-4 py-3 text-sm font-medium text-gray-300"
                  >
                    {industry}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 grid md:grid-cols-2 gap-12">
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
                Get a Demo <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 border border-[#007BFF] bg-transparent px-8 py-4 text-base font-semibold text-[#007BFF] hover:bg-[#007BFF] hover:text-white transition-colors"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PosInventoryPage;
