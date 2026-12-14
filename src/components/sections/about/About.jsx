import {
  ArrowUpRight,
  BadgeCheck,
  Gauge,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { siteData } from "@/data/siteData";
import Button from "@/components/ui/Button";
import ContactCard from "../contact/ContactCard";
const whatsapp = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(siteData.whatsappMessage)}`;

const values = [
  { icon: Gauge, title: "Performance by design", text: "Fast, responsive experiences built to work smoothly across devices.", signal: "Speed & usability" },
  { icon: BadgeCheck, title: "Engineering quality", text: "Maintainable code, careful testing and a reliable handover.", signal: "Built to last" },
  { icon: HeartHandshake, title: "Clear collaboration", text: "Practical communication and shared visibility from kickoff to launch.", signal: "In sync, end to end" },
  { icon: ShieldCheck, title: "Secure foundations", text: "Technology choices shaped around your workflows, users and growth.", signal: "Ready to scale" },
];

export default function About() {
  return (
    <section id="about" className="about-section section-padding">
      <div className="container-shell">

        <div className=" relative z-10 grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div className="about-copy">
            <SectionHeading
              eyebrow="A LITTLE ABOUT US"
              title="Technology that works as hard as your business."
              description={`${siteData.brand} builds reliable websites, e-commerce platforms and custom software that make complex work simpler and help businesses grow.`}
            />
            <div className="about-approach" aria-label="Our approach">
              <span>Discover</span>
              <span className="about-approach-line" aria-hidden="true" />
              <span>Engineer</span>
              <span className="about-approach-line" aria-hidden="true" />
              <span>Grow</span>
            </div>
            <Button href="/contact" variant="secondary" className="mt-8">
              Get in touch <ArrowUpRight size={17} aria-hidden="true" />
            </Button>
          </div>
          <div className="about-capabilities">
            <div className="about-capabilities-heading">
              <span className="about-capabilities-indicator" aria-hidden="true" />
              <Sparkles size={14} aria-hidden="true" />
              <span>Our core systems</span>
              <span className="about-capabilities-count">04 MODULES</span>
            </div>
            <div className="about-value-grid">
              {values.map(({ icon: Icon, title, text, signal }, index) => (
                <article className="about-value-card" key={title}>
                  <div className="about-value-meta">
                    <span>CAPABILITY / 0{index + 1}</span>
                    <div className="about-value-icon" aria-hidden="true">
                      <Icon size={21} strokeWidth={1.8} />
                    </div>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="about-value-signal">
                    <span>{signal}</span>
                    <span className="about-capabilities-indicator" aria-hidden="true" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <ContactCard whatsapp={whatsapp} />
      </div>
    </section>
  );
}
