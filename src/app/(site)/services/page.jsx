import ServicesPage from "@/app/pages/ServicesPage";
import JsonLd from "@/components/seo/JsonLd";
import {
  createPageMetadata,
  getBreadcrumbStructuredData,
  getServicesStructuredData,
} from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Website, React.js & Custom Web Development Services",
  description:
    "Website development services, React.js frontend engineering, e-commerce websites, custom web applications, app development and SaaS software from Indore, India.",
  path: "/services",
  keywords: [
    "Website Development Services",
    "React.js Development",
    "E-commerce Website Development",
    "Custom Web Application Development",
    "Frontend Development Services",
    "App Development",
    "SaaS Software Development",
  ],
});

const breadcrumbSchema = getBreadcrumbStructuredData([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

export default function ServicesRoutePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={getServicesStructuredData()} />
      <ServicesPage />
    </>
  );
}
