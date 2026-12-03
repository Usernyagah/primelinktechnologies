import { ArrowUpRight } from "lucide-react";

const clients = [
  {
    name: "Nikas Realty",
    url: "https://nikasrealtors.com",
    description: "Real estate platform providing property listings and services",
  },
  {
    name: "Kote Kwema",
    url: "https://kotekwema.com",
    description: "Digital solutions and business services",
  },
];

export const Clients = ({ hideHeader = false }: { hideHeader?: boolean }) => (
  <section className="py-20 lg:py-28 bg-background">
    <div className="container-px">
      {!hideHeader && (
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="eyebrow">Our Clients</span>
          <h2 className="mt-3 text-4xl font-bold tracking-tight">Trusted by Leading Companies</h2>
          <p className="mt-4 text-muted-foreground">
            We're proud to partner with businesses across various industries, delivering technology solutions that drive their success.
          </p>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto">
        {clients.map((client) => (
          <a
            key={client.url}
            href={client.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-border bg-card p-8 hover:border-accent transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-semibold group-hover:text-accent transition-colors">
                {client.name}
              </h3>
              <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              {client.description}
            </p>
            <span className="text-xs text-accent font-medium">
              Visit website
            </span>
          </a>
        ))}
      </div>
    </div>
  </section>
);
