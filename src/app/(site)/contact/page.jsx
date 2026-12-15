import ContactPage from "@/app/pages/ContactPage";
import JsonLd from "@/components/seo/JsonLd";
import { siteData } from "@/data/siteData";
import { createPageMetadata, getBreadcrumbStructuredData } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Our Web Development Team in Indore",
  description: `Start a website, e-commerce, React.js frontend or custom web application enquiry with ${siteData.brand} in Indore, India or via WhatsApp.`,
  path: "/contact",
  keywords: [
    "Contact Web Development Company Indore",
    "Hire React.js Developer India",
    "Website Development Enquiry",
  ],
});

const breadcrumbSchema = getBreadcrumbStructuredData([
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
]);

export default function ContactRoutePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <ContactPage />
    </>
  );
}
