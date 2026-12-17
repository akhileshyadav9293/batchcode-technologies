import { ArrowUpRight } from "lucide-react";
import { industrySlug } from "@/data/siteData";
import Button from "@/components/ui/Button";
import ProjectVisual from "./ProjectVisual";

function StudyList({ title, items }) {
  if (!items?.length) return null;

  return (
    <div className="bg-brand-header p-5 sm:p-6">
      <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
        {title}
      </h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li className="flex gap-2.5 text-sm leading-6 text-slate-300" key={item}>
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300"
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ProjectCaseStudy({ project, labelledBy }) {
  const study = project.caseStudy;
  if (!study) return null;

  const headingId = labelledBy || `${industrySlug(project.title)}-case-title`;

  return (
    <article className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03]">
      <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]">
        <div className="p-5 sm:p-8 lg:p-10">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-lime-300/30 bg-lime-300/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-lime-200">
              {project.projectLabel}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-300">
              {study.industry}
            </span>
          </div>
          <h2
            id={headingId}
            className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {project.title}
          </h2>
          <p className="mt-3 text-sm font-semibold text-slate-300">{project.type}</p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">{study.overview}</p>
          <div className="mt-6">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
              Solution delivered
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{study.solution}</p>
          </div>
          {study.technologies?.length ? (
            <div className="mt-6">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
                Technologies used
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {study.technologies.map((tech) => (
                  <span
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300"
                    key={tech}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
        <div className="border-t border-white/10 p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
            Screenshot
          </p>
          <ProjectVisual project={project} className="mt-4" />
          <div className="mt-5 rounded-2xl border border-white/10 bg-brand-surface p-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
              Live website
            </h3>
            {project.link ? (
              <Button
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full sm:w-auto"
              >
                Visit live website <ArrowUpRight size={16} />
              </Button>
            ) : (
              <p className="mt-3 text-sm leading-7 text-slate-400">
                A public website address is not on file yet, so this case study
                does not include a live link.
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="grid gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
        <StudyList title="Business requirements" items={study.requirements} />
        <StudyList title="Challenges" items={study.challenges} />
        <StudyList title="Key website features" items={study.features} />
        <div className="bg-brand-header p-5 sm:p-6">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
            Project overview
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
          <p className="mt-4 text-xs leading-6 text-slate-500">
            Client industry: {study.industry}. This write-up stays with the
            project scope shown here and does not add results or testimonials.
          </p>
        </div>
      </div>
    </article>
  );
}
