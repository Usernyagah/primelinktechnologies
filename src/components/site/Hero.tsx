import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const Hero = () => (
  <section id="home" className="bg-[#0B0F19]">
    <div className="container-px grid lg:grid-cols-12 gap-10 py-20 lg:py-28 items-center">
      <div className="lg:col-span-6 animate-fade-up">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white">
          Power your business with <span className="text-accent">trusted technology</span>.
        </h1>
        <p className="mt-6 text-base sm:text-lg text-gray-400 max-w-xl">
          Smartphones, laptops, ETR machines and business software — sourced, configured and supported by Prime Link Technologies. Built for productivity. Backed by warranty.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 border border-[#007BFF] bg-[#007BFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0056B3] transition-colors"
          >
            Shop products <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 border border-[#007BFF] bg-transparent px-6 py-3 text-sm font-semibold text-[#007BFF] hover:bg-[#007BFF] hover:text-white transition-colors"
          >
            Business solutions
          </Link>
        </div>
        <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md border-t border-gray-700 pt-6">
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
      <div className="lg:col-span-6 relative">
        <div className="relative overflow-hidden border border-gray-700">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80"
            alt="Smartphone, tablet and laptop — Prime Link Technologies product range"
            width={1920}
            height={1080}
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </div>
  </section>
);
