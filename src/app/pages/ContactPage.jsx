import PageIntro from "@/components/sections/common/PageIntro";
import Contact from "@/components/sections/contact/Contact";

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageIntro
        eyebrow="CONTACT"
        title="Tell us what you’re looking to build."
        description="Share a few project details by form or WhatsApp. We’ll review your enquiry and suggest a practical next step."
      />
      <Contact pageLayout />
    </main>
  );
}
