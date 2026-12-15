import PricingPage from "@/app/pages/PricingPage";
import JsonLd from "@/components/seo/JsonLd";
import { siteData } from "@/data/siteData";
import { createPageMetadata, getBreadcrumbStructuredData } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Website Design Packages & Pricing",
  description: `Compare Launch, Grow and Custom website development packages in INR and USD from ${siteData.brand}, with clear scope before work begins.`,
  path: "/pricing",
  keywords: [
    "Website Design Packages India",
    "Website Development Pricing Indore",
    "E-commerce Website Cost",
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
