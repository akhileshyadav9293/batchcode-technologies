import { Building2, Eye, HeartHandshake, Sparkles } from "lucide-react";

const details = [
  {
    icon: Building2,
    code: "01 / IDENTITY",
    title: "Who we are",
    description:
      "We are an Indore-based digital product and engineering team working with businesses worldwide. We plan and build websites, e-commerce platforms, web apps, and software around real needs.",
    note: "Indore, India · Working worldwide",
  },
  {
    icon: Eye,
    code: "02 / DIRECTION",
    title: "Our vision",
    description:
      "We want useful, dependable technology to be a practical advantage for more businesses—reducing friction, serving people well, and growing alongside the teams who use it.",
    note: "Useful technology for everyone",
  },
  {
    icon: HeartHandshake,
    code: "03 / PARTNERSHIP",
    title: "Why work with us",
    description:
      "Work directly with the people shaping and building your solution. We keep communication clear, milestones visible, and focus on performance and maintainability from the start.",
    note: "Clear communication, end to end",
  },
];

export default function AboutDetails() {
  return (
    <section className="about-story-section section-padding">
      <div className="container-shell relative z-10">
        <div className="about-story-layout">
          <div className="about-story-intro">
            <div className="about-story-kicker">
              <Sparkles size={14} aria-hidden="true" />
              <span>A point of view, not a template</span>
            </div>
            <p className="eyebrow mt-7">OUR PURPOSE</p>
            <h2>People first. Technology with a purpose.</h2>
            <p className="about-story-lead">
              We focus on the outcome behind every brief: less friction, better
              experiences, and useful tools that grow with the people who use
              them.
            </p>
            <div className="about-story-principle">
              <span className="about-capabilities-indicator" aria-hidden="true" />
              <span>Practical thinking</span>
              <span aria-hidden="true">/</span>
              <span>Thoughtful engineering</span>
            </div>
          </div>

          <div className="about-story-list">
            {details.map(({ icon: Icon, code, title, description, note }, index) => (
              <article className="about-story-row" key={code}>
                <div className="about-story-index">
                  <span>0{index + 1}</span>
                  <span className="about-story-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                </div>
                <div className="about-story-copy">
                  <p className="about-story-code">{code}</p>
                  <h3>{title}</h3>
                  <p className="about-story-description">{description}</p>
                  <p className="about-story-note">{note}</p>
                </div>
                <span className="about-story-row-signal" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
