import { PortfolioPage } from "@/components/portfolio-page";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("pt");

export default function Page() {
  return <PortfolioPage locale="pt" />;
}
