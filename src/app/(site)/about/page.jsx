import AboutPage from "@/app/pages/AboutPage";
import { siteData } from "@/data/siteData";

export const metadata = {
  title: `About ${siteData.brand}`,
  description: `Learn how ${siteData.brand} helps businesses build a stronger digital presence with thoughtful web design and technology services.`,
  alternates: { canonical: "/about" },
};

export default AboutPage;