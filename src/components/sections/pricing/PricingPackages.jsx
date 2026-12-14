import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { packages, siteData } from "@/data/siteData";
import Button from "@/components/ui/Button";
import PricingAmount from "./PricingAmount";

const detailRows = [
  { key: "idealFor", label: "Ideal for" },
  { key: "pages", label: "Pages" },
  { key: "responsive", label: "Responsive design" },
  { key: "seo", label: "SEO scope" },
  { key: "revisions", label: "Revision policy" },
  { key: "delivery", label: "Delivery estimate" },
  { key: "support", label: "Support" },
];

export default function PricingPackages() {
  return (
    <section id="pricing" className="section-padding">
      <div className="container-shell">
        <SectionHeading
          eyebrow="SIMPLE STARTING POINTS"
          title="Transparent packages. Scope confirmed before we start."
          description="Compare what each package includes in INR and USD, then enquire with confidence. Final quotes are confirmed after we understand your requirements."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {packages.map((item) => {
            const whatsapp = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(
              `Hi ${siteData.brand}, I am interested in the ${item.name} package and would like to discuss my project.`,
            )}`;

            return (
              <article
                key={item.name}
                className={`relative flex flex-col rounded-3xl border p-7 ${
                  item.featured
                    ? "border-sky-400/50 bg-gradient-to-b from-sky-400/[0.10] to-brand-panel"
                    : "border-white/10 bg-white/[0.025]"
                }`}
              >
                {item.featured ? (
                  <span className="absolute -top-3 left-7 rounded-full bg-sky-400 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-950">
                    Popular choice
                  </span>
                ) : null}

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
                  {item.name}
                </p>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
                  {item.description}
                </p>
                <div className="mt-7">
                  <PricingAmount
                    priceInr={item.price}
                    priceUsd={item.priceUsd}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Starting prices · INR primary · USD also available · final quote
                  after scope
                </p>

                <div className="mt-7 space-y-3">
                  {detailRows.map(({ key, label }) => (
                    <div key={key} className="rounded-2xl border border-white/8 bg-black/20 px-4 py-3">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-sky-300/90">
                        {label}
                      </p>
                      <p className="mt-1.5 text-sm leading-6 text-slate-300">
                        {item[key]}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="my-7 h-px bg-white/10" />

                <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Included features
                </p>
                <ul className="mt-5 space-y-4">
                  {item.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-slate-400"
                    >
                      <Check size={16} className="mt-0.5 shrink-0 text-sky-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col gap-3 pt-8">
                  <Button
                    href="/contact"
                    variant={item.featured ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {item.ctaLabel} <ArrowUpRight size={16} />
                  </Button>
                  <Button
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    className="w-full"
                  >
                    WhatsApp enquiry <MessageCircle size={16} />
                  </Button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-xs leading-6 text-slate-500">
          Prices shown are indicative starting rates in INR and USD. INR is the
          primary currency. USD amounts are reference starting prices for
          international clients. Domain, hosting, paid themes, premium plugins,
          payment gateway fees and third-party services are not included unless
          agreed in writing.
        </p>
      </div>
    </section>
  );
}
