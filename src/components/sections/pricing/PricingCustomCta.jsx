import { ArrowUpRight, MessageCircle } from "lucide-react";
import { siteData } from "@/data/siteData";
import Button from "@/components/ui/Button";

export default function PricingCustomCta() {
  const whatsapp = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteData.brand}, I need a custom project quote and would like to discuss my requirements.`,
  )}`;

  return (
    <section className="section-padding border-t border-white/6">
      <div className="container-shell">
        <div className="contact-followup-panel rounded-[32px] border border-sky-300/15 p-6 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <div>
              <p className="eyebrow">CUSTOM PROJECT</p>
              <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Need something outside the standard packages?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
                If you need e-commerce, custom workflows, integrations or a
                broader digital product, we will review your requirements and
                share a scoped quote. No fixed custom price is listed because
                every build is different.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button href="/contact" className="w-full">
                Request a custom quote <ArrowUpRight size={16} />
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
