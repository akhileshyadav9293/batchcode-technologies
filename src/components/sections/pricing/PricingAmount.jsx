export default function PricingAmount({
  priceInr,
  priceUsd,
  size = "lg",
  showBoth = true,
}) {
  const isCustom =
    priceInr === "Contact for Quote" || priceUsd === "Contact for Quote";
  const titleClass =
    size === "lg"
      ? "font-display text-4xl font-bold tracking-tight text-white"
      : "font-display text-2xl font-bold tracking-tight text-white";

  if (isCustom) {
    return (
      <div>
        <p className={titleClass}>Contact for Quote</p>
        <p className="mt-2 text-sm font-semibold text-sky-300">
          Available in INR or USD
        </p>
      </div>
    );
  }

  if (!showBoth) {
    return <p className={titleClass}>{priceInr}</p>;
  }

  return (
    <div>
      <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
        <p className={titleClass}>{priceInr}</p>
        <p className="pb-1 text-sm font-bold uppercase tracking-[0.14em] text-slate-400">
          INR
        </p>
      </div>
      <div className="mt-3 flex flex-wrap items-end gap-x-3 gap-y-1">
        <p className="font-display text-2xl font-bold tracking-tight text-sky-300">
          {priceUsd}
        </p>
        <p className="pb-0.5 text-sm font-bold uppercase tracking-[0.14em] text-sky-300/70">
          USD
        </p>
      </div>
    </div>
  );
}
