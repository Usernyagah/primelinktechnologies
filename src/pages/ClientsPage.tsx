import { PageSEO } from "@/components/PageSEO";
import { Clients } from "@/components/site/Clients";
import type { PageMetadata } from "@/lib/seo/types";

interface ClientsPageProps {
  metadata: PageMetadata;
}

export const ClientsPage = ({ metadata }: ClientsPageProps) => {
  return (
    <>
      <PageSEO {...metadata} />
      <Clients />
    </>
  );
};

export default ClientsPage;
