import { ArrowUpRight, MessageCircle } from "lucide-react";
import { siteData } from "@/data/siteData";
import Button from "@/components/ui/Button";

export default function ServicesNextSteps() {
  const whatsapp = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteData.brand}, I would like to discuss which service is the right fit for my project.`,
  )}`;

  return (
    <section className="section-padding border-t border-white/6">
      <div className="container-shell">
        <div className="contact-followup-panel rounded-[32px] border border-sky-300/15 p-6 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
            <div>
              <p className="eyebrow">NEXT STEP</p>
              <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Not sure which service to choose?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
                Review recent work, compare starting prices, or tell us what you
                want to build. We will help you pick a practical path before
                work begins.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/work" variant="secondary">
                  View portfolio <ArrowUpRight size={16} />
                </Button>
                <Button href="/pricing" variant="secondary">
                  View pricing <ArrowUpRight size={16} />
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button href="/contact" className="w-full">
                Start a project enquiry <ArrowUpRight size={16} />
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
