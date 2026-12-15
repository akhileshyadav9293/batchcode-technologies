import {
  CheckCircle2,
  Code2,
  Gauge,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const reasons = [
  {
    icon: CheckCircle2,
    title: "Founder-level delivery experience",
    text: "7+ years of founder-level software development experience, with a practical view of scope, quality and what a business actually needs.",
  },
  {
    icon: Code2,
    title: "Modern frontend expertise",
    text: "React.js and modern frontend work that keeps interfaces fast, maintainable and ready for future updates.",
  },
  {
    icon: Gauge,
    title: "Responsive and performance-focused",
    text: "Layouts and builds that work on the devices your customers already use, with attention to speed and clarity.",
  },
  {
    icon: MessageSquare,
    title: "Clear project communication",
    text: "You hear from us at meaningful checkpoints: requirements, reviews, launch and anything that changes scope.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable handover and support",
    text: "Completed work is handed over with the agreed files, access and support window so you can keep moving after launch.",
  },
];

export default function ServicesWhy() {
  return (
    <section className="section-padding border-t border-white/6">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-start lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="WHY CHOOSE BATCHCODE TECHNOLOGIES?"
              title="A clear build, with the technical judgement to match."
              description="We keep delivery grounded in what your business needs, how people will use it, and what we can stand behind after launch."
            />
          </div>
          <ul className="space-y-4">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li
                className="rounded-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-6"
                key={title}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-sky-300/20 bg-sky-400/10 text-sky-300">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">
                      {text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
