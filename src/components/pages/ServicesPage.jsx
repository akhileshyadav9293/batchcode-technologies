import PageIntro from "@/components/sections/PageIntro";
import Services from "@/components/sections/Services";

export default function ServicesPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow="OUR SERVICES" title="Digital experiences, built for what comes next." description="Choose the right foundation for your business, from a clear first website to a custom digital product." />
      <Services />
    </main>
  );
}