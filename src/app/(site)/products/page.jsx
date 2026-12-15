import { Sparkles } from "lucide-react";
import PageIntro from "@/components/sections/common/PageIntro";
import JsonLd from "@/components/seo/JsonLd";
import { siteData } from "@/data/siteData";
import { createPageMetadata, getBreadcrumbStructuredData } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Digital Products & Software Solutions",
  description: `Discover upcoming digital products and web software tools in development at ${siteData.brand}.`,
  path: "/products",
});

const breadcrumbSchema = getBreadcrumbStructuredData([
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
]);

export default function ProductsPage() {
  return (
    <main id="main-content">
      <JsonLd data={breadcrumbSchema} />
      <PageIntro
        eyebrow="OUR PRODUCTS"
        title="New digital products are on the way."
        description="We are building focused products to help businesses work smarter and grow with confidence."
      />
      <section className="section-padding">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-gradient-to-br from-brand-panel/80 via-brand-surface to-brand-card-deep p-8 text-center shadow-2xl shadow-black/20 sm:p-12">
            <div className="icon-box mx-auto">
              <Sparkles size={22} aria-hidden="true" />
            </div>
            <p className="eyebrow mt-6">COMING SOON</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              Something useful is being built
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
              Our product lineup is currently in development. Check back soon
              for new tools and experiences from {siteData.brand}.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
