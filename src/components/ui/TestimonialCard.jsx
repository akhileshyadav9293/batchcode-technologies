import { Building2, ExternalLink } from "lucide-react";

export default function TestimonialCard({
  summary,
  projectType,
  authorName,
  authorRole,
  websiteUrl,
}) {
  return (
    <article className="testimonial-card flex min-h-72 flex-col rounded-3xl p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/[.06] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.14em] text-sky-200">
          <Building2 size={13} aria-hidden="true" />
          Client project
        </span>
        <span
          className="icon-box !h-11 !w-11 !rounded-xl font-display text-sm font-bold"
          aria-hidden="true"
        >
          {authorName.slice(0, 1)}
        </span>
      </div>

      <p className="mt-6 text-[10px] font-bold uppercase tracking-[.16em] text-sky-300">
        {projectType}
      </p>
      <p className="mt-3 flex-1 font-display text-lg font-semibold leading-8 text-slate-200">
        {summary}
      </p>

      <div className="mt-7 border-t border-white/10 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-white">{authorName}</p>
            <p className="mt-1 text-xs text-slate-400">{authorRole}</p>
          </div>
          {websiteUrl ? (
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 transition-colors hover:text-sky-200"
              aria-label={`Visit ${authorName} website`}
            >
              Visit website <ExternalLink size={13} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
