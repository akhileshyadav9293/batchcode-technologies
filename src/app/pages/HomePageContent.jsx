import Hero from "@/components/sections/hero/Hero";
import Services from "@/components/sections/services/Services";
import About from "@/components/sections/about/About";
import Portfolio from "@/components/sections/portfolio/Portfolio";
import Testimonials from "@/components/sections/testimonials/Testimonials";
import Process from "@/components/sections/process/Process";
import Pricing from "@/components/sections/pricing/Pricing";
import Contact from "@/components/sections/contact/Contact";

export default function HomePageContent() {
  return (
    <main id="main-content">
      <Hero />
      <Services />
      <About />
      <Portfolio limit={6} />
      {/* <Testimonials /> */}
      <Process />
      <Pricing />
      <Contact />
    </main>
  );
}