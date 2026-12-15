import AboutPage from "@/app/pages/AboutPage";
import JsonLd from "@/components/seo/JsonLd";
import { siteData } from "@/data/siteData";
import { createPageMetadata, getBreadcrumbStructuredData } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Our Web Development Company in Indore",
  description: `Learn about ${siteData.brand}, a web and frontend development company in Indore, India with 7+ years of founder-led software engineering.`,
  path: "/about",
  keywords: [
    "Web Development Company in Indore",
    "About BatchCode Technologies",
    "Frontend Engineering India",
  ],
});

const breadcrumbSchema = getBreadcrumbStructuredData([
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
]);

export default function AboutRoutePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <AboutPage />
    </>
  );
}
