import {
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  Headset,
  LayoutTemplate,
  MonitorSmartphone,
  ShoppingBag,
  Smartphone,
  Users,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { services } from "@/data/siteData";

const icons = [
  MonitorSmartphone,
  LayoutTemplate,
  ShoppingBag,
  Code2,
  Smartphone,
  Cloud,
  Headset,
  BrainCircuit,
  Users,
];

export default function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="container-shell">
        <SectionHeading
          eyebrow="WHAT WE DO"
          title="Digital solutions built around your next big move."
          description="The right digital foundation helps your business look credible, reach more people and work smarter."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[index];
            return (
              <article key={service.number} className="service-card group">
                <div className="flex items-start justify-between">
                  <div className="icon-box"><Icon size={23} /></div>
                  <span className="font-display text-sm font-semibold text-slate-600">{service.number}</span>
                </div>
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-sky-400">{service.tag}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">{service.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">{service.description}</p>
                <a href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-sky-300">
                  Discuss your project <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
