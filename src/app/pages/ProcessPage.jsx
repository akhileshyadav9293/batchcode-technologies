import PageIntro from "@/components/sections/common/PageIntro";
import ProcessDeliveryStages from "@/components/sections/process/ProcessDeliveryStages";
import ProcessCommunication from "@/components/sections/process/ProcessCommunication";
import ProcessEnquiryCta from "@/components/sections/process/ProcessEnquiryCta";

export default function ProcessPage() {
  return (
    <main id="main-content">
      <PageIntro
        eyebrow="HOW WE WORK"
        title="A clear path from first contact to launch."
        description="See what happens after you enquire: discovery, planning, development, review and handover — with feedback points at every key stage."
      />
      <ProcessDeliveryStages />
      <ProcessCommunication />
      <ProcessEnquiryCta />
    </main>
  );
}
