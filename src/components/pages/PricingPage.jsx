import PageIntro from "@/components/sections/PageIntro";
import Pricing from "@/components/sections/Pricing";

export default function PricingPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow="PRICING" title="Clear starting points. Scope shaped around you." description="Compare our starting packages, then talk with us about the right scope and final quote for your project." />
      <Pricing />
    </main>
  );
}