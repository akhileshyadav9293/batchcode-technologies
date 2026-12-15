import { ArrowUpRight } from "lucide-react";
import PageIntro from "@/components/sections/common/PageIntro";
import Services from "@/components/sections/services/Services";
import ServicesAudience from "@/components/sections/services/ServicesAudience";
import ServicesWhy from "@/components/sections/services/ServicesWhy";
import ServicesNextSteps from "@/components/sections/services/ServicesNextSteps";
import Button from "@/components/ui/Button";

export default function ServicesPage() {
  return (
    <main id="main-content">
      <PageIntro
        eyebrow="OUR SERVICES"
        title="Technology Services Built Around Your Business Goals."
        description="Choose the right website, store, landing page or web application for your next step. Each offering below includes what we deliver and a direct enquiry path."
        actions={
          <>
            <Button href="/services#services">
              Browse services <ArrowUpRight size={16} />
            </Button>
            <Button href="/work" variant="secondary">
              View portfolio <ArrowUpRight size={16} />
            </Button>
            <Button href="/contact" variant="secondary">
              Start an enquiry <ArrowUpRight size={16} />
            </Button>
          </>
        }
      />
      <Services detailed showHeading={false} />
      <ServicesAudience />
      <ServicesWhy />
      <ServicesNextSteps />
    </main>
  );
}
