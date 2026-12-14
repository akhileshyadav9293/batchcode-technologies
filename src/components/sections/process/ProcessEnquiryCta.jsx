import { ArrowUpRight, MessageCircle } from "lucide-react";
import { siteData } from "@/data/siteData";
import Button from "@/components/ui/Button";

export default function ProcessEnquiryCta() {
  const whatsapp = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteData.brand}, I would like to discuss a project and understand the next steps in your process.`,
  )}`;

  return (
    <section className="section-padding border-t border-white/6">
      <div className="container-shell">
        <div className="contact-followup-panel rounded-[32px] border border-sky-300/15 p-6 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
            <div>
              <p className="eyebrow">START A PROJECT</p>
              <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to begin with a clear next step?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
                Tell us what you want to build. We will review your goals,
                suggest a practical approach and confirm scope before work
                begins. You can also explore our services and pricing first.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/services" variant="secondary">
                  View services <ArrowUpRight size={16} />
                </Button>
                <Button href="/pricing" variant="secondary">
                  View pricing <ArrowUpRight size={16} />
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button href="/contact" className="w-full">
                Send a project enquiry <ArrowUpRight size={16} />
              </Button>
              <Button
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="w-full"
              >
                Talk on WhatsApp <MessageCircle size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
