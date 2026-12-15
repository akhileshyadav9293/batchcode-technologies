import { Check, Minus } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { packages } from "@/data/siteData";

const rows = [
  {
    label: "Starting price (INR)",
    values: packages.map((item) => item.price),
  },
  {
    label: "Starting price (USD)",
    values: packages.map((item) =>
      item.priceUsd === "Contact for Quote"
        ? "Contact for Quote"
        : `${item.priceUsd} USD`,
    ),
  },
  {
    label: "Number of pages",
    values: packages.map((item) => item.pages),
  },
  {
    label: "Design customization",
    values: packages.map((item) => item.designCustomization),
  },
  {
    label: "Responsive design",
    values: packages.map((item) => item.responsive),
  },
  {
    label: "SEO",
    values: packages.map((item) => item.seo),
  },
  {
    label: "Forms and integrations",
    values: packages.map((item) => item.formsIntegrations),
  },
  {
    label: "Content support",
    values: packages.map((item) => item.contentSupport),
  },
  {
    label: "Revisions",
    values: packages.map((item) => item.revisions),
  },
  {
    label: "Delivery timeline",
    values: packages.map((item) => item.delivery),
  },
  {
    label: "Deployment and handover",
    values: packages.map((item) => item.handover),
  },
  {
    label: "Support and maintenance",
    values: packages.map((item) => item.support),
  },
];

function CellValue({ value }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-2 text-sky-300">
        <Check size={16} aria-hidden="true" /> Included
      </span>
    );
  }

  if (value === false) {
    return (
      <span className="inline-flex items-center gap-2 text-slate-400">
        <Minus size={16} aria-hidden="true" /> Not included
      </span>
    );
  }

  return <span className="text-slate-300">{value}</span>;
}

export default function PricingComparison() {
  return (
    <section className="section-padding border-t border-white/6">
      <div className="container-shell">
        <SectionHeading
          eyebrow="PACKAGE COMPARISON"
          title="See the differences side by side."
          description="Use this table to compare starting prices and detailed scope differences across pages, design, SEO, integrations, revisions and support."
          centered
        />

        <div className="pricing-compare-shell mt-12 overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02]">
          <table className="pricing-compare-table min-w-[760px] w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-black/25">
                <th className="px-5 py-4 font-semibold text-slate-400">
                  Compare
                </th>
                {packages.map((item) => (
                  <th
                    key={item.name}
                    className={`px-5 py-4 font-display text-base font-bold text-white ${
                      item.featured ? "bg-sky-400/[0.08]" : ""
                    }`}
                  >
                    {item.name}
                    {item.featured ? (
                      <span className="mt-1 block text-[10px] font-extrabold uppercase tracking-[0.14em] text-sky-300">
                        Popular
                      </span>
                    ) : null}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-white/8 align-top">
                  <th className="px-5 py-4 font-semibold text-slate-400">
                    {row.label}
                  </th>
                  {row.values.map((value, index) => (
                    <td
                      key={`${row.label}-${packages[index].name}`}
                      className={`px-5 py-4 leading-6 ${
                        packages[index].featured ? "bg-sky-400/[0.04]" : ""
                      }`}
                    >
                      <CellValue value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
