import { ArrowUpRight, BadgeCheck, Gauge, HeartHandshake, ShieldCheck } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { siteData } from "@/data/siteData";
import Button from "@/components/ui/Button";

const values = [
  { icon: Gauge, title: "Performance by design", text: "Fast, responsive experiences built to work smoothly across devices." },
  { icon: BadgeCheck, title: "Engineering quality", text: "Maintainable code, careful testing and a reliable handover." },
  { icon: HeartHandshake, title: "Clear collaboration", text: "Practical communication and shared visibility from kickoff to launch." },
  { icon: ShieldCheck, title: "Secure foundations", text: "Technology choices shaped around your workflows, users and growth." },
];

export default function About() {
  return (
    <section id="about" className="section-padding border-y border-white/[0.06] bg-brand-surface">
      <div className="container-shell grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="A LITTLE ABOUT US"
            title="Technology that works as hard as your business."
            description={`${siteData.brand} builds reliable websites, e-commerce platforms and custom software that make complex work simpler and help businesses grow.`}
          />
          <Button href="/contact" variant="secondary" className="mt-8">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6">
              <div className="icon-box"><Icon size={21} /></div>
              <h3 className="mt-5 font-display text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
