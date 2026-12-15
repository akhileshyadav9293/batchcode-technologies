import { Building2, Handshake, Rocket, Store } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const audiences = [
  {
    icon: Rocket,
    title: "Startups",
    text: "Early teams that need a credible website or product presence without a large internal development team.",
  },
  {
    icon: Store,
    title: "Small businesses",
    text: "Independent and local businesses that want a clear site to explain services and take enquiries.",
  },
  {
    icon: Building2,
    title: "Growing companies",
    text: "Organisations that need a stronger website, store or internal tool as they expand.",
  },
  {
    icon: Handshake,
    title: "Digital agencies",
    text: "Agencies that need extra web and frontend capacity delivered under their own brand.",
  },
];

export default function ServicesAudience() {
  return (
    <section className="section-padding border-t border-white/6">
      <div className="container-shell">
        <SectionHeading
          eyebrow="WHO WE WORK WITH"
          title="Built for teams that need a practical technology partner."
          description="We work with founders, operators and agencies who want a clear build, not a generic template."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {audiences.map(({ icon: Icon, title, text }) => (
            <li
              className="rounded-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-6"
              key={title}
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-sky-300/20 bg-sky-400/10 text-sky-300">
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
