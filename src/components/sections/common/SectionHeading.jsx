export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-4">{title}</h2>
      {description ? (
        <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">
          {description}
        </p>
      ) : null}
    </div>
  );
}
