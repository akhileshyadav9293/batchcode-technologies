import {
  ClipboardList,
  Code2,
  Compass,
  LifeBuoy,
  Sparkles,
  TestTube2,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Discover & Understand",
    description:
      "We understand your business, project requirements, target audience and objectives.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Plan & Strategize",
    description:
      "We define the project scope, features, technology approach and development roadmap.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Design & Develop",
    description:
      "We create modern, responsive and user-friendly digital solutions based on the agreed requirements.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Test & Refine",
    description:
      "We review functionality, responsiveness, usability and performance to ensure quality.",
    icon: TestTube2,
  },
  {
    number: "05",
    title: "Launch & Support",
    description:
      "We deploy the completed project and provide post-launch support according to the agreed scope.",
    icon: LifeBuoy,
  },
];

export default function AboutWorkingProcess() {
  return (
    <section
      className="about-process-section section-padding"
      aria-label="Our Working Process"
    >
      <div className="container-shell relative z-10">
        <div className="about-process-header">
          <SectionHeading
            eyebrow="OUR WORKING PROCESS"
            title="From first conversation to confident delivery."
            description="A clear five-step workflow that keeps your project moving with transparency, structure and care at every stage."
            centered
          />
          <div className="about-process-status">
            <span className="about-capabilities-indicator" aria-hidden="true" />
            <Sparkles size={14} aria-hidden="true" />
            <span>Project workflow</span>
            <span className="about-process-status-divider" aria-hidden="true" />
            <span>05 connected stages</span>
          </div>
        </div>

        <ol className="about-process-timeline">
          {steps.map(({ number, title, description, icon: Icon }, index) => (
            <li className="about-process-step" key={number}>
              {index < steps.length - 1 ? (
                <span className="about-process-connector" aria-hidden="true" />
              ) : null}
              <div className="about-process-node">
                <span className="about-process-number">{number}</span>
                <span className="about-process-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
              </div>
              <div className="about-process-copy">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
