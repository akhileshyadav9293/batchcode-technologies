import {
  Code2,
  Compass,
  MessageSquareText,
  PencilRuler,
  Rocket,
  Sparkles,
  TestTube2,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const stages = [
  {
    number: "01",
    title: "Discover & Understand",
    description:
      "We understand your business goals, requirements, target audience and project scope before any design or development begins.",
    clientExpect:
      "A focused discovery conversation, clarifying questions and a shared summary of what the project needs to achieve.",
    feedback:
      "Your input here shapes the brief. We confirm understanding with you before moving into planning.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Plan & Design",
    description:
      "We define features, structure, timelines and visual direction based on the agreed requirements and priorities.",
    clientExpect:
      "A clear plan for pages or features, proposed structure and a visual direction aligned to your brand and audience.",
    feedback:
      "You review the plan and design direction, then approve the approach before development starts.",
    icon: PencilRuler,
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We build the website or application using the agreed technology stack, structure and requirements.",
    clientExpect:
      "Steady progress updates as the solution takes shape, with work tracked against the approved scope.",
    feedback:
      "We share progress at agreed checkpoints so you can review direction without disrupting focused build work.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Test & Review",
    description:
      "We check responsiveness, functionality and usability, then resolve the feedback agreed in your revision rounds.",
    clientExpect:
      "A review-ready version of the project, tested across key flows and common device sizes before launch.",
    feedback:
      "You review the build and share feedback within the agreed revision policy so we can refine what matters most.",
    icon: TestTube2,
  },
  {
    number: "05",
    title: "Launch & Handover",
    description:
      "We deploy the completed project, provide access details and explain the handover process for day-to-day use.",
    clientExpect:
      "A live launch when approved, plus practical handover guidance for access, content updates and next steps.",
    feedback:
      "Final launch goes ahead after your approval on the agreed scope. Support then follows the plan confirmed for your project.",
    icon: Rocket,
  },
];

export default function ProcessDeliveryStages() {
  return (
    <section
      className="process-delivery-section section-padding"
      aria-label="Project delivery process"
    >
      <div className="container-shell relative z-10">
        <div className="process-delivery-header">
          <SectionHeading
            eyebrow="PROJECT DELIVERY"
            title="What happens after you contact us."
            description="A clear five-stage workflow from first conversation to launch and handover. Timelines are confirmed after we understand your project scope."
            centered
          />
          <div className="process-status mt-8">
            <span className="process-status-light" aria-hidden="true" />
            <Sparkles size={14} aria-hidden="true" />
            <span>Connected delivery stages</span>
            <span className="process-status-divider" aria-hidden="true" />
            <span>05 stages · feedback at key points</span>
          </div>
        </div>

        <ol className="process-delivery-timeline">
          {stages.map((stage, index) => {
            const Icon = stage.icon;

            return (
              <li className="process-delivery-step" key={stage.number}>
                {index < stages.length - 1 ? (
                  <span className="process-delivery-connector" aria-hidden="true" />
                ) : null}

                <div className="process-delivery-node">
                  <span className="process-delivery-number">{stage.number}</span>
                  <span className="process-delivery-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                </div>

                <article className="process-delivery-card">
                  <div className="process-delivery-card-top">
                    <p className="process-delivery-code">STAGE / {stage.number}</p>
                    <h3>{stage.title}</h3>
                    <p className="process-delivery-description">{stage.description}</p>
                  </div>

                  <div className="process-delivery-details">
                    <div className="process-delivery-detail">
                      <p className="process-delivery-detail-label">
                        What you can expect
                      </p>
                      <p>{stage.clientExpect}</p>
                    </div>
                    <div className="process-delivery-detail process-delivery-detail-feedback">
                      <p className="process-delivery-detail-label">
                        <MessageSquareText size={13} aria-hidden="true" />
                        Client feedback / approval
                      </p>
                      <p>{stage.feedback}</p>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        <p className="process-delivery-note">
          Delivery estimates are shared after project scope is confirmed. We do
          not promise fixed timelines before understanding requirements, content
          readiness and feedback turnaround.
        </p>
      </div>
    </section>
  );
}
