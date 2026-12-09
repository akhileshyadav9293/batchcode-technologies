import { CheckCircle2, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteData } from "@/data/siteData";
import ContactForm from "@/components/sections/ContactForm";

type ContactProps = {
  pageLayout?: boolean;
};

function ContactDetails({
  whatsapp,
  showAction = true,
}: {
  whatsapp: string;
  showAction?: boolean;
}) {
  return (
    <aside className="rounded-2xl border border-white/10 bg-black/10 p-6 backdrop-blur">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
        LET&apos;S CONNECT
      </p>
      <h2 className="mt-4 font-display text-xl font-bold text-white">
        The right next step starts with a conversation.
      </h2>
      <p className="mt-3 text-sm leading-7 text-slate-400">
        Share your requirements and we can explore a practical way to bring
        your project to life.
      </p>
      <div className="mt-6 space-y-5">
        <div className="flex gap-3">
          <Mail className="mt-1 shrink-0 text-sky-300" size={18} />
          <div className="min-w-0">
            <p className="text-xs text-slate-500">Email</p>
            <a
              className="mt-1 block break-all text-sm text-white hover:text-sky-300"
              href={`mailto:${siteData.email}`}
            >
              {siteData.email}
            </a>
          </div>
        </div>
        <div className="flex gap-3">
          <MapPin className="mt-1 shrink-0 text-sky-300" size={18} />
          <div>
            <p className="text-xs text-slate-500">Based in</p>
            <p className="mt-1 text-sm text-white">
              Indore, India · Working worldwide
            </p>
          </div>
        </div>
      </div>

      {showAction && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="button-secondary mt-8 w-full !border-white/15 !text-white hover:!bg-white/10"
        >
          <MessageCircle size={17} /> Start a conversation
        </a>
      )}
    </aside>
  );
}

export default function Contact({ pageLayout = false }: ContactProps) {
  const whatsapp = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(siteData.whatsappMessage)}`;

  if (pageLayout) {
    const emailSubject = encodeURIComponent(`Project enquiry - ${siteData.brand}`);
    const emailBody = encodeURIComponent(
      `Hi ${siteData.brand},\n\nI would like to discuss a project.\n\nThank you.`,
    );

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
                Tell us a little about what you&apos;re building. We&apos;ll learn
                about your goals and suggest a practical next step.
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
            </div>
            <ContactForm />
          </div>

          <div className="contact-followup-panel mt-16 rounded-[32px] border border-sky-300/15 p-6 sm:p-10 lg:mt-20">
            <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
              <div>
                <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
                <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Let&apos;s engineer something that moves you forward.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
                  Tell us what you are building. We&apos;ll learn about your
                  goals and suggest a practical technical approach.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-primary"
                  >
                    Start on WhatsApp <MessageCircle size={17} />
                  </a>
                  <a
                    href={`mailto:${siteData.email}?subject=${emailSubject}&body=${emailBody}`}
                    className="button-secondary"
                  >
                    Send an email <Mail size={17} />
                  </a>
                </div>
              </div>
              <ContactDetails whatsapp={whatsapp} showAction={false} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="section-padding">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_.65fr] lg:items-start">
          <ContactForm />
          <ContactDetails whatsapp={whatsapp} />
        </div>
      </div>
    </section>
  );
}
