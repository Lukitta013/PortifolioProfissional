import { PortfolioPage } from "@/components/portfolio-page";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("en");

export default function Page() {
  return <PortfolioPage locale="en" />;
}
