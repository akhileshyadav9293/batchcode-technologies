import { Ban, CircleAlert } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const clarityItems = [
  {
    title: "Domain and hosting charges",
    text: "Domain registration and hosting fees are billed by the provider you choose. They are not included in package starting prices unless we agree otherwise in writing.",
  },
  {
    title: "Premium themes and plugins",
    text: "Paid themes, premium plugins and licence renewals are separate costs when a project needs them. We will flag these before purchase.",
  },
  {
    title: "Third-party service subscriptions & gateways",
    text: "Payment gateway fees, SMS, email subscriptions, maps APIs and similar third-party services are billed by those providers and sit outside package pricing.",
  },
  {
    title: "Additional pages or custom features",
    text: "Extra pages, custom functionality, migrations and integrations beyond the selected package are quoted separately after scope review.",
  },
  {
    title: "Maintenance and ongoing support",
    text: "Post-launch support follows the package allowance or an agreed support plan. Ongoing maintenance, content updates and retainers are scoped separately when needed.",
  },
];

export default function PricingClarity() {
  return (
    <section className="section-padding border-t border-white/6">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-start lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="PRICING CLARITY"
              title="What is not included by default."
              description="We keep starting prices clear by separating package work from third-party and add-on costs."
            />
            <div className="mt-8 inline-flex items-start gap-3 rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] px-4 py-3 text-sm leading-6 text-slate-300">
              <CircleAlert
                size={18}
                className="mt-0.5 shrink-0 text-amber-300"
                aria-hidden="true"
              />
              <p>
                If something is required for your project, we confirm it up front
                so there are no surprises later.
              </p>
            </div>
          </div>

          <ul className="space-y-4">
            {clarityItems.map((item) => (
              <li
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-rose-300/20 bg-rose-300/10 text-rose-300">
                    <Ban size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">
                      {item.text}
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
