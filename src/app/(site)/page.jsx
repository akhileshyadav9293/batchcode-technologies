import HomePageContent from "@/app/pages/HomePageContent";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "BatchCode Technologies | Web Development Company in Indore",
  absoluteTitle: true,
  description:
    "BatchCode Technologies is an Indore-based web development company building business websites, e-commerce stores, React.js applications and custom software for clients in India and worldwide.",
  path: "/",
  keywords: [
    "BatchCode Technologies",
    "Batchcode Technologies Indore",
    "Batch Code Technologies",
    "BatchCode",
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
