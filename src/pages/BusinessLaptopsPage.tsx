import { PageSEO } from "@/components/PageSEO";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { PageMetadata } from "@/lib/seo/types";

interface BusinessLaptopsPageProps {
  metadata: PageMetadata;
}

export const BusinessLaptopsPage = ({ metadata }: BusinessLaptopsPageProps) => {
  const brands = [
    "HP EliteBook Series",
    "Dell Latitude Series",
    "Lenovo ThinkPad Series",
    "Apple MacBook Pro",
    "Microsoft Surface",
  ];

  const features = [
    "New and certified refurbished laptops",
    "Business-grade performance and reliability",
    "Extended warranty options available",
    "Free setup and configuration",
    "Bulk pricing for businesses",
    "Same-day delivery in Nairobi",
    "Professional support and maintenance",
    "Enterprise software pre-installed",
  ];

  const benefits = [
    "Cost-effective business computing",
    "Reliable performance for daily tasks",
    "Warranty-backed quality assurance",
    "Faster ROI for your business",
    "Reduced IT support costs",
    "Scalable solutions for growing teams",
  ];

  return (
    <>
      <PageSEO {...metadata} />
      <section className="bg-[#0B0F19] py-20 lg:py-28">
        <div className="container-px">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Business Laptops in Nairobi
            </h1>
            <p className="mt-6 text-lg text-gray-400 leading-relaxed">
              Get high-quality business laptops from top brands including HP EliteBook, Dell Latitude, Lenovo ThinkPad, and more. New and certified refurbished options with warranty and professional support.
            </p>

            <div className="mt-12">
              <h2 className="text-2xl font-bold text-white mb-6">Available Brands</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {brands.map((brand) => (
                  <div
                    key={brand}
                    className="border border-gray-700 bg-gray-800/50 px-4 py-3 text-sm font-medium text-gray-300"
                  >
                    {brand}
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
                Get a Quote <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 border border-[#007BFF] bg-transparent px-8 py-4 text-base font-semibold text-[#007BFF] hover:bg-[#007BFF] hover:text-white transition-colors"
              >
                View All Laptops
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BusinessLaptopsPage;
