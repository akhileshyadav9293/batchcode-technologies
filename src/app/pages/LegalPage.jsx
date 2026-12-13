import Link from "next/link";
import PageIntro from "@/components/sections/common/PageIntro";
import { siteData } from "@/data/siteData";

const policyLinks = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms of Service", "/terms-of-service"],
  ["Cookie Policy", "/cookie-policy"],
];

export default function LegalPage({ eyebrow, title, description, sections }) {
  return (
    <main id="main-content">
      <PageIntro eyebrow={eyebrow} title={title} description={description} />
      <section className="container-shell py-12 sm:py-16 lg:py-20">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-brand-surface/70 px-5 py-4">
          <p className="text-sm text-slate-400">
            Last updated <time dateTime="2026-12-13">December 13, 2026</time>
          </p>
          <a
            href={`mailto:${siteData.email}`}
            className="text-sm font-semibold text-sky-300 transition hover:text-white"
          >
            Questions? Contact us
          </a>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
          <nav
            aria-label="On this page"
            className="rounded-2xl border border-white/[0.08] bg-brand-surface/60 p-5 lg:sticky lg:top-28"
          >
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              On this page
            </p>
            <ul className="mt-4 space-y-3">
              {sections.map((section, index) => (
                <li key={section.heading}>
                  <a
                    className="text-sm leading-6 text-slate-400 transition hover:text-sky-300"
                    href={`#section-${index + 1}`}
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 space-y-5">
            {sections.map((section, index) => (
              <article
                className="scroll-mt-28 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-brand-panel/70 to-brand-card-deep/80 p-6 sm:p-8"
                id={`section-${index + 1}`}
                key={section.heading}
              >
                <h2 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-7 text-slate-300">
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.items && (
                    <ul className="list-disc space-y-2 pl-5 marker:text-sky-300">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}

            <aside className="rounded-2xl border border-sky-300/15 bg-sky-300/[0.05] p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-300">
                Related policies
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {policyLinks.map(([label, href]) => (
                  <Link
                    className="text-sm font-semibold text-slate-200 transition hover:text-sky-300"
                    href={href}
                    key={href}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
