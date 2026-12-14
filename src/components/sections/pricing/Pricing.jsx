import { ArrowUpRight, Check } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { packages } from "@/data/siteData";
import Button from "@/components/ui/Button";
import PricingAmount from "./PricingAmount";

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding">
      <div className="container-shell">
        <SectionHeading
          eyebrow="SIMPLE STARTING POINTS"
          title="An investment that starts with clarity."
          description="Choose a starting package. We will confirm the exact scope, timeline and final quote after understanding your requirements."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {packages.map((item) => {
            return (
              <article key={item.name} className={`relative rounded-3xl border p-7 ${item.featured ? "border-sky-400/50 bg-gradient-to-b from-sky-400/[0.10] to-brand-panel" : "border-white/10 bg-white/[0.025]"}`}>
                {item.featured ? <span className="absolute -top-3 left-7 rounded-full bg-sky-400 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-950">Popular choice</span> : null}
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">{item.name}</p>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">{item.description}</p>
                <div className="mt-7">
                  <PricingAmount
                    priceInr={item.price}
                    priceUsd={item.priceUsd}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">Starting prices · INR primary · USD also available · final quote after scope</p>
                <Button href="/contact" variant={item.featured ? "primary" : "secondary"} className="mt-7 w-full">
                  {item.ctaLabel || "Discuss this plan"} <ArrowUpRight size={16} />
                </Button>
                <div className="my-7 h-px bg-white/10" />
                <p className="text-xs font-bold uppercase tracking-wider text-slate-300">What&apos;s included</p>
                <ul className="mt-5 space-y-4">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-slate-400">
                      <Check size={16} className="mt-0.5 shrink-0 text-sky-400" /> {feature}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-xs leading-6 text-slate-500">Prices are indicative starting rates in INR and USD. INR is primary; USD is shown for international clients. Domain, hosting, paid themes, premium plugins, payment gateway fees and third-party services are not included unless agreed in writing.</p>
      </div>
    </section>
  );
}
