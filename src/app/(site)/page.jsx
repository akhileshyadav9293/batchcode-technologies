import HomePageContent from "@/app/pages/HomePageContent";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Web Development Company in Indore | BatchCode Technologies",
  absoluteTitle: true,
  description:
    "Web development company in Indore, India offering website development services, React.js frontend, e-commerce stores and custom web applications.",
  path: "/",
  keywords: [
    "Web Development Company in Indore",
    "Website Development Services",
    "React.js Development",
    "E-commerce Website Development",
    "Custom Web Application Development",
    "Frontend Development Services",
  ],
});

export default function HomePage() {
  return <HomePageContent />;
}
