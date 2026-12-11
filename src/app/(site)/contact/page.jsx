import ContactPage from "@/components/pages/ContactPage";
import { siteData } from "@/data/siteData";

export const metadata = {
  title: `Contact ${siteData.brand}`,
  description: `Contact ${siteData.brand} about web design, e-commerce or custom application services. Based in Indore, India and working worldwide.`,
  alternates: { canonical: "/contact" },
};

export default ContactPage;