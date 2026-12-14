import SectionHeading from "../common/SectionHeading";

const faqs = [
  {
    question: "Are the prices fixed final quotes?",
    answer:
      "No. The amounts shown are starting prices in INR and USD. After we understand your requirements, we confirm the exact scope, timeline and final quote before work begins.",
  },
  {
    question: "Do you price in both INR and USD?",
    answer:
      "Yes. INR is our primary currency. USD starting prices are also listed for international clients. Final billing currency is confirmed during enquiry based on your location and project agreement.",
  },
  {
    question: "What is included in each package?",
    answer:
      "Each package lists its ideal customer, page count, responsive design coverage, SEO scope, revision policy, delivery estimate approach, support details and included features. Anything beyond that is quoted separately.",
  },
  {
    question: "What is not included in the starting price?",
    answer:
      "Domain, hosting, premium themes, paid plugins, payment gateway fees and other third-party services are not included by default. Additional pages and custom features are also scoped separately.",
  },
  {
    question: "How do revisions work?",
    answer:
      "Launch includes one revision round. Grow includes two revision rounds. Custom projects define revision rounds in the agreed scope. We do not offer unlimited revisions.",
  },
  {
    question: "When do I get a delivery estimate?",
    answer:
      "We share a delivery estimate after confirming project scope. Timelines depend on content readiness, feedback turnaround and the complexity of the work.",
  },
  {
    question: "Can I start with Launch or Grow and expand later?",
    answer:
      "Yes. Many clients begin with a clear starting package and add pages, features or a custom build later once priorities are clearer.",
  },
  {
    question: "How do I enquire about a package?",
    answer:
      "Use the package enquiry buttons to reach our contact form, or message us on WhatsApp. Share your goals and preferred package so we can respond with practical next steps.",
  },
];

export default function PricingFaqs() {
  return (
    <section className="section-padding border-t border-white/6">
      <div className="container-shell">
        <SectionHeading
          eyebrow="PRICING FAQs"
          title="Answers before you enquire."
          description="A few practical questions we hear most often about packages, scope and next steps."
          centered
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4 open:border-sky-400/30 open:bg-sky-400/[0.04]"
            >
              <summary className="cursor-pointer list-none font-display text-base font-bold text-white marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {faq.question}
                  <span
                    className="mt-0.5 shrink-0 text-sky-300 transition group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
