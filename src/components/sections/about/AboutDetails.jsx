import { Building2, Eye, HeartHandshake, Rocket, Sparkles } from "lucide-react";


const details = [
  {
    icon: Building2,
    code: "01 / IDENTITY",
    title: "Who we are",
    description:
      <>
        BatchCode Technologies is a technology-driven web development company based in Indore, Madhya Pradesh, India. <br /> <br /> With over 7 years of experience in the IT and software development industry, our founder brings a strong understanding of technology, digital solutions, and modern business requirements. His professional journey includes working on web development, user interface engineering, responsive applications, API integrations, and business-focused digital products. <br /><br />
        We believe every business deserves a professional digital presence, regardless of its size or budget.
      </>,
    note: "Indore, India · Working worldwide",
  },
  {
    icon: Rocket,
    code: "02 / DIRECTION",
    title: "Our mission",
    description: <>
      Our mission is to empower businesses with affordable, scalable, and result-oriented digital solutions.<br/><br/>

      We aim to simplify technology for businesses by delivering websites and applications that are visually appealing, easy to use, and built to support long-term growth.
    </>,
    note: "Useful technology for everyone",
  },
    {
    icon: Eye,
    code: "03 / DIRECTION",
    title: "Our vision",
    description: <>
      Our vision is to become a trusted technology partner for businesses worldwide by delivering innovative digital experiences, maintaining high development standards, and building long-term client relationships.
    </>,
    note: "Useful technology for everyone",
  },
  {
    icon: HeartHandshake,
    code: "04 / PARTNERSHIP",
    title: "Why work with us",
    description:
      "At BatchCode Technologies, we believe great technology should solve real business challenges. We combine modern technologies, creative thinking, and a customer-focused approach to deliver reliable digital solutions that help businesses grow and succeed online.",
    note: "Clear communication, end to end",
  },
];

export default function AboutDetails() {
  return (
    <section className="about-story-section section-padding">
      <div className="container-shell relative z-10">
        <div className="about-story-layout">
          <div className="about-story-intro">
            {/* <div className="about-story-kicker">
              <Sparkles size={14} aria-hidden="true" />
              <span>A point of view, not a template</span>
            </div> */}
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
