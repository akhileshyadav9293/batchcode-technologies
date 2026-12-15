import { Suspense } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { siteData } from "@/data/siteData";
import ContactForm from "./ContactForm";
import ContactCard from "./ContactCard";
import ContactDetails from "./ContactDetails";
import Button from "@/components/ui/Button";

export default function Contact({ pageLayout = false }) {
  const whatsapp = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(siteData.whatsappMessage)}`;

  if (pageLayout) {
    return (
      <section id="contact" className="section-padding">
        <div className="container-shell">
          <div className="grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
            <div>
              <p className="eyebrow">PROJECT ENQUIRY</p>
              <h2 className="mt-4 max-w-lg font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                Send us a <span className="gradient-text">message.</span>
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-slate-400">
                Tell us a little about what you&apos;re building. We&apos;ll
                learn about your goals and suggest a practical next step.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  "Clear project scope before work begins",
                  "Open communication at every stage",
                  "Solutions shaped around your goals",
                ].map((benefit) => (
                  <li
                    className="flex items-center gap-3 text-sm text-slate-300"
                    key={benefit}
                  >
                    <CheckCircle2
                      className="shrink-0 text-sky-300"
                      size={17}
                      aria-hidden="true"
                    />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <ContactDetails whatsapp={whatsapp} showAction={false} />
                <Button
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  className="mt-4 w-full"
                >
                  <MessageCircle size={17} /> Prefer WhatsApp? Start here
                </Button>
              </div>
            </div>
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </div>

          {/* <ContactCard whatsapp={whatsapp} /> */}
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="section-padding">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_.80fr] lg:items-start">
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
          <ContactDetails whatsapp={whatsapp} />
        </div>
      </div>
    </section>
  );
}
