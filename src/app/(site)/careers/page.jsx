import { Briefcase } from "lucide-react";
import PageIntro from "@/components/sections/common/PageIntro";
import JsonLd from "@/components/seo/JsonLd";
import { siteData } from "@/data/siteData";
import { createPageMetadata, getBreadcrumbStructuredData } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Careers in Web & Software Development",
  description: `Explore web development and software engineering career updates at ${siteData.brand} in Indore, India.`,
  path: "/careers",
});

const breadcrumbSchema = getBreadcrumbStructuredData([
  { name: "Home", path: "/" },
  { name: "Careers", path: "/careers" },
]);

export default function CareersPage() {
  return (
    <main id="main-content">
      <JsonLd data={breadcrumbSchema} />
      <PageIntro
        eyebrow="CAREERS"
        title="Build thoughtful technology with us."
        description={`At ${siteData.brand}, we create digital experiences that help businesses work smarter. Find current opportunities here.`}
      />
      <section className="section-padding">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-gradient-to-br from-brand-panel/80 via-brand-surface to-brand-card-deep p-8 text-center shadow-2xl shadow-black/20 sm:p-12">
            <div className="icon-box mx-auto">
              <Briefcase size={22} aria-hidden="true" />
            </div>
            <p className="eyebrow mt-6">CURRENT STATUS</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              No current openings
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
              We don&apos;t have any open positions right now. Please check back
              later for updates on future opportunities.
            </p>
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-brand-surface px-4 py-2 text-xs font-semibold text-slate-400">
              <span className="h-2 w-2 rounded-full bg-slate-500" aria-hidden="true" />
              0 open roles
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
