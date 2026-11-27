import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import softwareImg from "@/assets/cat-software.jpg";

const points = [
  "Websites, E-commerce, and Digital Storefronts",
  "Custom ERPs tailored to your business workflow",
  "Advanced Analytics Dashboards for real-time reporting",
  "KRA-compliant ETR machines with on-site setup and training",
  "POS, accounting, and inventory management software",
  "Local technical support with same-day response in major towns",
];

export const Business = () => (
  <section id="business" className="py-20 lg:py-28 border-t-2 border-border bg-surface/60">
    <div className="container-px grid lg:grid-cols-2 gap-12 items-center">
      <div className="order-2 lg:order-1">
        <span className="eyebrow">Business solutions</span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
          Run a tighter business with the right tools.
        </h2>
        <p className="mt-4 text-muted-foreground max-w-xl">
          We supply, install and support fiscal devices and business software for retail, hospitality, services and SMEs. One partner for hardware, software and ongoing maintenance.
        </p>
        <ul className="mt-8 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-sm">
              <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-accent text-white">
                <Check className="h-3 w-3" />
              </span>
              <span className="text-foreground">{p}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-foreground transition-colors">
            Request a quote <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/kra-etr-machines-kenya" className="inline-flex items-center gap-2 rounded-md border-2 border-border px-5 py-3 text-sm font-semibold hover:border-accent transition-colors">
            View ETR machines
          </Link>
        </div>
      </div>
      <div className="order-1 lg:order-2 relative rounded-2xl overflow-hidden border-2 border-border">
        <img src={softwareImg} alt="Business software dashboard" loading="lazy" width={800} height={800} className="w-full h-full object-cover" />
      </div>
    </div>
  </section>
);
