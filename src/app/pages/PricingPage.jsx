import PageIntro from "@/components/sections/common/PageIntro";
import PricingPackages from "@/components/sections/pricing/PricingPackages";
import PricingClarity from "@/components/sections/pricing/PricingClarity";
import PricingComparison from "@/components/sections/pricing/PricingComparison";
import PricingFaqs from "@/components/sections/pricing/PricingFaqs";
import PricingCustomCta from "@/components/sections/pricing/PricingCustomCta";

export default function PricingPage() {
  return (
    <main id="main-content">
      <PageIntro
        eyebrow="PRICING"
        title="Clear starting prices. Exact scope before we begin."
        description="Compare Launch, Grow and Custom packages in INR and USD, understand what is included and excluded, then enquire with confidence."
      />
      <PricingPackages />
      <PricingClarity />
      <PricingComparison />
      <PricingFaqs />
      <PricingCustomCta />
    </main>
  );
}
