import PageIntro from "@/components/sections/common/PageIntro";
import About from "@/components/sections/about/About";
import AboutDetails from "@/components/sections/about/AboutDetails";
import { siteData } from "@/data/siteData";

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow={`ABOUT ${siteData.brand.toUpperCase()}`} title="Engineering practical solutions for ambitious businesses." description="We combine clear thinking, thoughtful design and dependable software engineering to turn business challenges into useful digital products." />
      <About />
      <AboutDetails />
    </main>
  );
}