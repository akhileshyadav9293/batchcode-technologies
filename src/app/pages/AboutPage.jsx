import PageIntro from "@/components/sections/common/PageIntro";
import About from "@/components/sections/about/About";
import AboutDetails from "@/components/sections/about/AboutDetails";
import AboutWorkingProcess from "@/components/sections/about/AboutWorkingProcess";
import { siteData } from "@/data/siteData";

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow={`ABOUT ${siteData.brand.toUpperCase()}`} title="Building Digital Experiences That Drive Business Growth." description="BatchCode Technologies is a web development company focused on building modern, responsive, and user-friendly digital solutions. We help startups, small businesses, and growing brands establish a strong online presence through innovative website development, e-commerce solutions, and custom web applications.

Our goal is simple: transform your ideas into powerful digital experiences that help your business grow." />
      <AboutDetails />
      <AboutWorkingProcess />
      <About />
    </main>
  );
}