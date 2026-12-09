const clientBrandPlaceholders = [
  "Client Brand 01",
  "Client Brand 02",
  "Client Brand 03",
  "Client Brand 04",
  "Client Brand 05",
  "Client Brand 06",
];

function BrandPlaceholderList({ copy = false }: { copy?: boolean }) {
  return (
    <div className="client-brand-list" role={copy ? undefined : "list"} aria-hidden={copy}>
      {clientBrandPlaceholders.map((brand, index) => (
        <div
          className="client-brand-card"
          key={`${copy ? "copy" : "brand"}-${brand}`}
          role={copy ? undefined : "listitem"}
        >
          <span className="client-brand-placeholder-mark" aria-hidden="true">
            <span />
          </span>
          <span>
            <span className="client-brand-placeholder-label">Logo placeholder</span>
            <span className="client-brand-placeholder-name">
              {brand}
            </span>
          </span>
          <span className="sr-only">Placeholder {index + 1}</span>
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
          Client brand placeholders
        </p>
        <p className="text-xs text-slate-500">
          Replace with approved client logos before publishing
        </p>
      </div>
      <div
        className="client-brand-marquee"
        role="region"
        aria-label="Client brand logo placeholders"
        tabIndex={0}
      >
        <div className="client-brand-track">
          <BrandPlaceholderList />
          <BrandPlaceholderList copy />
        </div>
      </div>
    </div>
  );
}
