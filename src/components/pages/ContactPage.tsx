import PageIntro from "@/components/sections/PageIntro";
import Contact from "@/components/sections/Contact";
import ContactForm from "@/components/sections/ContactForm";

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow="CONTACT" title="Tell us what you’re looking to build." description="Share a little about your goals and we’ll help you find a practical next step." />
      <ContactForm />
      <Contact />
    </main>
  );
}