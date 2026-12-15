"use client";

import { useEffect, useId, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import Button from "@/components/ui/Button";
import ProjectCaseStudy from "./ProjectCaseStudy";
import ProjectVisual from "./ProjectVisual";

export default function ProjectDetailDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const isClient = project?.kind === "client";

  return (
    <dialog
      ref={dialogRef}
      className={`site-dialog ${project?.caseStudy ? "site-dialog-wide" : ""}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {project ? (
        <div className="max-h-[calc(100dvh-32px)] overflow-y-auto rounded-3xl border border-white/10 bg-brand-header text-left shadow-2xl shadow-black/40">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-brand-header/95 px-5 py-4 backdrop-blur sm:px-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
              {project.projectLabel}
            </p>
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-white/25 hover:text-white"
              type="button"
              aria-label="Close project"
              autoFocus
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
          <div className="p-5 sm:p-6">
            {project.caseStudy ? (
              <>
                <p id={descriptionId} className="sr-only">
                  {project.caseStudy.overview}
                </p>
                <ProjectCaseStudy project={project} labelledBy={titleId} />
              </>
            ) : (
              <div>
                <ProjectVisual project={project} />
                <div className="mt-5 flex flex-wrap gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${
                      isClient
                        ? "border-lime-300/30 bg-lime-300/10 text-lime-200"
                        : "border-sky-300/30 bg-sky-400/10 text-sky-200"
                    }`}
                  >
                    {project.projectLabel}
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-300">
                    {project.industry || project.category}
                  </span>
                </div>
                <h2
                  id={titleId}
                  className="mt-4 font-display text-3xl font-bold text-white"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-slate-400">{project.type}</p>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {project.description}
                </p>
                <p id={descriptionId} className="mt-4 text-sm leading-7 text-slate-400">
                  {isClient
                    ? "This is a completed client project."
                    : `This is a ${project.projectLabel.toLowerCase()} for presentation. It is not client work.`}
                </p>
                {project.link ? (
                  <Button
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 w-full sm:w-auto"
                  >
                    {isClient
                      ? "Visit live site"
                      : `Visit ${project.projectLabel === "Demo Project" ? "demo" : "concept"} site`}{" "}
                    <ArrowUpRight size={16} />
                  </Button>
                ) : null}
              </div>
            )}
          </div>
        </div>
      ) : (
        <h2 id={titleId} className="sr-only">
          Project details
        </h2>
      )}
    </dialog>
  );
}
