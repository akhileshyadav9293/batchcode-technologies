import Hero from "@/components/sections/hero/Hero";
import Services from "@/components/sections/services/Services";
import About from "@/components/sections/about/About";
import Portfolio from "@/components/sections/portfolio/Portfolio";
import Testimonials from "@/components/sections/testimonials/Testimonials";
import Process from "@/components/sections/process/Process";

export default function HomePageContent() {
  return (
    <main id="main-content">
      <Hero />
      <Services />
      <About />
      <Portfolio limit={6} featuredProject="Rudranshi Enterprises" />
      <Testimonials />
      <Process />
    </main>
  );
}