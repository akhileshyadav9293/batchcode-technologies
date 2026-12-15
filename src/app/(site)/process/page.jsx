import ProcessPage from "@/app/pages/ProcessPage";
import JsonLd from "@/components/seo/JsonLd";
import { siteData } from "@/data/siteData";
import { createPageMetadata, getBreadcrumbStructuredData } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Our Web & Software Development Process",
  description: `See how ${siteData.brand} delivers websites and custom web applications through discovery, UI design, engineering, testing and launch handover.`,
  path: "/process",
  keywords: [
    "Software Development Process",
    "Website Delivery Workflow",
    "Custom Web Application Process",
  ],
});

const breadcrumbSchema = getBreadcrumbStructuredData([
  { name: "Home", path: "/" },
  { name: "Process", path: "/process" },
]);

export default function ProcessRoutePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <ProcessPage />
    </>
  );
}
