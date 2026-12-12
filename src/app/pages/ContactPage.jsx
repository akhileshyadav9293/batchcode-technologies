import PageIntro from "@/components/sections/common/PageIntro";
import Contact from "@/components/sections/contact/Contact";
import ContactForm from "@/components/sections/contact/ContactForm";

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow="CONTACT" title="Tell us what you’re looking to build." description="Share a little about your goals and we’ll help you find a practical next step." />
      <Contact pageLayout />
    </main>
  );
}