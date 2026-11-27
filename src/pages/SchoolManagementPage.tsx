import { PageSEO } from "@/components/PageSEO";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { PageMetadata } from "@/lib/seo/types";

interface SchoolManagementPageProps {
  metadata: PageMetadata;
}

export const SchoolManagementPage = ({ metadata }: SchoolManagementPageProps) => {
  const features = [
    "Cloud-based ERP for schools",
    "Student enrollment and registration",
    "Fee tracking and payment management",
    "Academic records and transcripts",
    "Attendance monitoring system",
    "Timetable and class scheduling",
    "Parent portal and communication",
    "Staff management and payroll",
    "Examination management",
    "Report card generation",
  ];

  const benefits = [
    "Streamlined school administration",
    "Improved fee collection and tracking",
    "Better communication with parents",
    "Reduced administrative workload",
    "Enhanced academic performance tracking",
    "Data-driven decision making",
    "Secure cloud-based access",
    "Scalable for growing schools",
  ];

  return (
    <>
      <PageSEO {...metadata} />
      <section className="bg-[#0B0F19] py-20 lg:py-28">
        <div className="container-px">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              School Management System in Kenya
            </h1>
            <p className="mt-6 text-lg text-gray-400 leading-relaxed">
              Modernize your school operations with our comprehensive cloud-based management system. Handle enrollment, fees, academics, and administration all in one platform.
            </p>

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
                Request Demo <ArrowRight className="h-5 w-5" />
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

export default SchoolManagementPage;
