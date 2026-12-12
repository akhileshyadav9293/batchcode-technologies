export default function PageIntro({ eyebrow, title, description }) {
  return (
    <section className="page-intro" aria-labelledby="page-title">
      <div className="container-shell">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="page-title" className="mt-5 max-w-4xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">{description}</p>
      </div>
    </section>
  );
}
