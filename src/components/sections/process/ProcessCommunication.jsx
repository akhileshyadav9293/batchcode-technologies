import {
  CalendarClock,
  MessagesSquare,
  ShieldCheck,
  Users,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const points = [
  {
    icon: MessagesSquare,
    title: "Clear communication channels",
    text: "We keep project updates practical and easy to follow through agreed channels such as email, WhatsApp or scheduled calls.",
  },
  {
    icon: CalendarClock,
    title: "Updates at meaningful checkpoints",
    text: "You hear from us when decisions are needed, when a stage is ready for review, or when scope needs clarification.",
  },
  {
    icon: Users,
    title: "Your role stays clear",
    text: "We ask for goals, content, brand assets and timely feedback so progress stays aligned with the approved plan.",
  },
  {
    icon: ShieldCheck,
    title: "Scope stays visible",
    text: "If a request sits outside the agreed package or brief, we discuss impact before extra work begins.",
  },
];

export default function ProcessCommunication() {
  return (
    <section className="section-padding border-t border-white/6">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="PROJECT COMMUNICATION"
              title="Stay informed without the noise."
              description="Good delivery depends on clear updates, timely decisions and shared visibility from discovery through handover."
            />
            <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
              We keep communication focused on progress, decisions and next
              steps so you always know where the project stands.
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {points.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="rounded-3xl border border-white/10 bg-white/[0.025] p-5"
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
      </div>
    </section>
  );
}
