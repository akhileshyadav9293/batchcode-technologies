export default function PageIntro({ eyebrow, title, description, actions }) {
  return (
    <section className="page-intro" aria-labelledby="page-title">
      <div className="container-shell">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="page-title" className="mt-5 max-w-4xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">{description}</p>
        ) : null}
        {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </section>
  );
}
