import PricingPage from "@/app/pages/PricingPage";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata, getBreadcrumbStructuredData } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Website Development Pricing & Packages",
  description:
    "Compare website development packages and starting prices in INR and USD. Explore what is included, compare scope and request a custom quote from BatchCode Technologies.",
  path: "/pricing",
  keywords: [
    "Website Development Pricing",
    "Website Development Packages India",
    "Web Design Pricing",
    "Custom Website Quote",
  ],
});

const breadcrumbSchema = getBreadcrumbStructuredData([
  { name: "Home", path: "/" },
  { name: "Pricing", path: "/pricing" },
]);

export default function PricingRoutePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PricingPage />
    </>
  );
}
