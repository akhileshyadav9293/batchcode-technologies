import WorkPage from "@/app/pages/WorkPage";
import JsonLd from "@/components/seo/JsonLd";
import { siteData } from "@/data/siteData";
import { createPageMetadata, getBreadcrumbStructuredData } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Client Work & Web Development Portfolio",
  description: `Explore client websites and labelled concept projects by ${siteData.brand} across corporate services, retail, healthcare, finance and real estate.`,
  path: "/work",
  keywords: [
    "Web Development Portfolio",
    "Client Websites Indore",
    "Frontend Development Examples",
    "React.js Projects",
  ],
});

const breadcrumbSchema = getBreadcrumbStructuredData([
  { name: "Home", path: "/" },
  { name: "Our Work", path: "/work" },
]);

export default function WorkRoutePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <WorkPage />
    </>
  );
}
