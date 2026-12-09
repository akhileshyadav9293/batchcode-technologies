import { Quote, Star, UserRound } from "lucide-react";

type TestimonialCardProps = {
  quote: string;
  projectType: string;
  authorName: string;
  authorRole: string;
};

export default function TestimonialCard({
  quote,
  projectType,
  authorName,
  authorRole,
}: TestimonialCardProps) {
  return (
    <article className="testimonial-card flex min-h-72 flex-col rounded-3xl p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full border border-sky-300/20 bg-sky-300/[.06] px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-sky-200">
          Sample review
        </span>
        <Quote className="text-sky-300/70" size={24} aria-hidden="true" />
      </div>

      <div className="mt-6 flex gap-1 text-amber-300" role="img" aria-label="Sample rating: 5 out of 5">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} size={15} fill="currentColor" aria-hidden="true" />
        ))}
      </div>

      <p className="mt-7 flex-1 font-display text-lg font-semibold leading-8 text-slate-200">
        {quote}
      </p>

      <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
        <span className="icon-box !h-11 !w-11 !rounded-xl">
          <UserRound size={19} aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-bold text-white">{authorName}</p>
          <p className="mt-1 text-xs text-slate-400">{authorRole}</p>
          <p className="mt-1 text-[11px] text-slate-500">{projectType}</p>
        </div>
      </div>
    </article>
  );
}
