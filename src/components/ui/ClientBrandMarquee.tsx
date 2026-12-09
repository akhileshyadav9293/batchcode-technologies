const conceptBrands = [
  { name: "LumaLearn", mark: "L", tone: "blue" },
  { name: "Morrow & Moss", mark: "M", tone: "mint" },
  { name: "Careloop", mark: "C", tone: "rose" },
  { name: "NimbleCart", mark: "N", tone: "amber" },
  { name: "Orbito", mark: "O", tone: "violet" },
  { name: "Studio Solis", mark: "S", tone: "cyan" },
];

function BrandConceptList({ copy = false }: { copy?: boolean }) {
  return (
    <div className="client-brand-list" role={copy ? undefined : "list"} aria-hidden={copy}>
      {conceptBrands.map((brand) => (
        <div
          className="client-brand-card"
          key={`${copy ? "copy" : "brand"}-${brand.name}`}
          role={copy ? undefined : "listitem"}
        >
          <span className="client-brand-mark" data-tone={brand.tone} aria-hidden="true">
            {brand.mark}
          </span>
          <span>
            <span className="client-brand-concept-label">Concept identity</span>
            <span className="client-brand-concept-name">{brand.name}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

export default function ClientBrandMarquee() {
  return (
    <div className="mt-12">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-slate-400">
          Fictional brand concepts
        </p>
        <p className="text-xs text-slate-500">
          Demo identities only — not real client brands
        </p>
      </div>
      <div
        className="client-brand-marquee"
        role="region"
        aria-label="Fictional brand concepts"
        tabIndex={0}
      >
        <div className="client-brand-track">
          <BrandConceptList />
          <BrandConceptList copy />
        </div>
      </div>
    </div>
  );
}
