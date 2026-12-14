import { Mail, MessageCircle } from "lucide-react";
import { siteData } from "@/data/siteData";
import Button from "@/components/ui/Button";
import ContactDetails from "./ContactDetails";

export default function ContactCard({ whatsapp }) {
  const emailSubject = encodeURIComponent(`Project enquiry - ${siteData.brand}`);
  const emailBody = encodeURIComponent(
    `Hi ${siteData.brand},\n\nI would like to discuss a project.\n\nThank you.`,
  );

  return (
    <div className="contact-followup-panel mt-16 rounded-[32px] border border-sky-300/15 p-6 sm:p-10 lg:mt-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
        <div>
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s engineer something that moves you forward.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Tell us what you are building. We&apos;ll learn about your goals and
            suggest a practical technical approach.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start on WhatsApp <MessageCircle size={17} />
            </Button>
            <Button
              href={`mailto:${siteData.email}?subject=${emailSubject}&body=${emailBody}`}
              variant="secondary"
            >
              Send an email <Mail size={17} />
            </Button>
          </div>
        </div>
        <ContactDetails whatsapp={whatsapp} showAction={false} />
      </div>
    </div>
  );
}
