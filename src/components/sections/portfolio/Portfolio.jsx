"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { industrySlug, projects } from "@/data/siteData";
import Button from "@/components/ui/Button";
import PortfolioCategorySlider from "./PortfolioCategorySlider";
import ProjectCaseStudy from "./ProjectCaseStudy";
import ProjectDetailDialog from "./ProjectDetailDialog";
import ProjectVisual from "./ProjectVisual";

const categories = ["All", ...new Set(projects.map((project) => project.category))];
const categoryLabels = Object.fromEntries(
  projects
    .filter((project) => project.categoryLabel)
    .map((project) => [project.category, project.categoryLabel]),
);

const kindFilters = [
  { id: "All", label: "All work" },
  { id: "client", label: "Client Projects" },
  { id: "concept", label: "Concept & Demo Projects" },
];

function projectNumber(project) {
  const index = projects.findIndex((item) => item.title === project.title);
  return String(index + 1).padStart(2, "0");
}

function ProjectCard({ project, onView }) {
  const industry = project.industry || project.category;
  const isClient = project.kind === "client";
  const firstInCategory =
    projects.find((item) => item.category === project.category)?.title ===
    project.title;
  const cardId = firstInCategory
    ? `industry-${industrySlug(project.category)}`
    : `project-${industrySlug(project.title)}`;

  return (
    <article
      id={cardId}
      className="project-card group flex h-full scroll-mt-28 flex-col rounded-[28px] border border-white/10 bg-white/[0.03] p-3 sm:p-4"
    >
      <ProjectVisual project={project} />
      <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-4 sm:px-2">
        <div className="flex items-center justify-between gap-3">
          <span
            className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${isClient
                ? "border-lime-300/30 bg-lime-300/10 text-lime-200"
                : "border-sky-300/25 bg-sky-400/10 text-sky-200"
              }`}
          >
            {project.projectLabel}
          </span>
          <span className="text-xs text-slate-400">{projectNumber(project)}</span>
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-3 text-xs leading-5 text-slate-400">
          <span className="font-semibold text-slate-300">Industry:</span> {industry}
        </p>
        <p className="mt-1 text-xs leading-5 text-slate-400">
          <span className="font-semibold text-slate-300">Project type:</span>{" "}
          {project.type}
        </p>
        <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">
          {project.description}
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button type="button" className="w-full sm:w-auto" onClick={() => onView(project)}>
            View Project <ArrowUpRight size={16} />
          </Button>
          {project.link ? (
            <Button
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              className="w-full sm:w-auto"
              aria-label={`Visit ${project.title}`}
            >
              <ExternalLink size={15} />
              {isClient ? "Visit site" : "Visit demo"}
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function ProjectGroup({ id, title, note, items, onView }) {
  if (!items.length) return null;

  return (
    <div id={id} className="scroll-mt-28">
      <div className="max-w-2xl">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        <p className="mt-3 text-sm leading-7 text-slate-400">{note}</p>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((project) => (
          <ProjectCard key={project.title} project={project} onView={onView} />
        ))}
      </div>
    </div>
  );
}

function PortfolioEnquiry() {
  return (
    <div className="contact-followup-panel mt-16 rounded-[32px] border border-sky-300/15 p-6 sm:p-10 lg:p-12">
      <div className="grid gap-4 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
        <div>
          <p className="eyebrow">NEXT PROJECT</p>
          <h2 className="mt-4 max-w-xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Have a project like this in mind?
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Tell us what you want to build. We will look at the goal, suggest a
            practical approach, and confirm scope before any work starts.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-self-end">
          <Button href="/services" variant="secondary" className="w-full sm:w-auto">
            Explore Services <ArrowUpRight size={16} aria-hidden="true" />
          </Button>
          <Button href="/contact" className="w-full sm:w-auto">
            Discuss Your Project <ArrowUpRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio({
  showFilters = false,
  limit,
  featuredProject,
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeKind, setActiveKind] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    const orderedProjects = featuredProject
      ? [
          ...projects.filter((project) => project.title === featuredProject),
          ...projects.filter((project) => project.title !== featuredProject),
        ]
      : projects;

    return orderedProjects.filter((project) => {
      const kindMatches = activeKind === "All" || project.kind === activeKind;
      const categoryMatches =
        activeCategory === "All" || project.category === activeCategory;
      return kindMatches && categoryMatches;
    });
  }, [activeCategory, activeKind, featuredProject]);

  const visibleProjects =
    limit === undefined ? filteredProjects : filteredProjects.slice(0, limit);
  const clientProjects = visibleProjects.filter((project) => project.kind === "client");
  const conceptProjects = visibleProjects.filter((project) => project.kind === "concept");
  const caseStudies = showFilters
    ? filteredProjects.filter((project) => project.caseStudy)
    : [];

  function resetFilters() {
    setActiveCategory("All");
    setActiveKind("All");
  }

  function openProject(project) {
    if (showFilters && project.caseStudy) {
      const target = document.getElementById(`case-study-${industrySlug(project.title)}`);
      if (target) {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
        return;
      }
    }
    setSelectedProject(project);
  }

  return (
    <section id="work" className="section-padding">
      <div className="container-shell">
        {showFilters ? null : (
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="SELECTED WORK"
              title="Client work and concept projects."
              description="Rudranshi Enterprises and Coterie Systems are client projects. Every other preview is a concept project and is labelled that way."
            />
            <p className="max-w-xs text-xs leading-6 text-slate-400">
              Concept projects are illustrative samples for presentation. They are not client engagements.
            </p>
          </div>
        )}

        {caseStudies.length ? (
          <div className="space-y-8">
            {caseStudies.map((project) => (
              <div
                id={`case-study-${industrySlug(project.title)}`}
                className="scroll-mt-28"
                key={project.title}
              >
                <p className="eyebrow mb-3">CLIENT PROJECT</p>
                <ProjectCaseStudy
                  project={project}
                  labelledBy={`${industrySlug(project.title)}-case-title`}
                />
              </div>
            ))}
          </div>
        ) : null}

        <div className={caseStudies.length || !showFilters ? "mt-16" : ""}>
          {showFilters ? (
            <SectionHeading
              eyebrow="PORTFOLIO"
              title="Browse client work and concept projects."
              description="Use the project type and industry filters together. Concept and demo projects stay labelled, even when every industry is visible."
            />
          ) : null}

          {showFilters ? (
            <div className="mt-8">
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter by project type"
              >
                {kindFilters.map((filter) => (
                  <Button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveKind(filter.id)}
                    aria-pressed={activeKind === filter.id}
                    variant={activeKind === filter.id ? "primary" : "secondary"}
                    className="!min-h-10 !px-4 !py-2 !text-xs"
                  >
                    {filter.label}
                  </Button>
                ))}
              </div>
              <PortfolioCategorySlider
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                categoryLabels={categoryLabels}
              />
            </div>
          ) : null}

          {visibleProjects.length ? (
            showFilters ? (
              <div className="mt-12 space-y-14">
                <ProjectGroup
                  id="client-projects"
                  title="Client Projects"
                  note="Work prepared for a client. Public links appear only when a live address is on file."
                  items={clientProjects}
                  onView={openProject}
                />
                <ProjectGroup
                  id="concept-projects"
                  title="Concept & Demo Projects"
                  note="Illustrative concept projects for presentation. These are not client engagements."
                  items={conceptProjects}
                  onView={openProject}
                />
              </div>
            ) : (
              <>
                <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {visibleProjects.map((project) => (
                    <ProjectCard key={project.title} project={project} onView={openProject} />
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  <Button href="/work" variant="secondary">
                    View all projects <ArrowUpRight size={16} aria-hidden="true" />
                  </Button>
                  <Button href="/contact">
                    Start a project <ArrowUpRight size={16} aria-hidden="true" />
                  </Button>
                </div>
              </>
            )
          ) : (
            <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-white">
                No projects in this view
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                That project type and industry do not overlap. Reset the filters to see the full portfolio.
              </p>
              <Button type="button" className="mt-6" onClick={resetFilters}>
                Show all work
              </Button>
            </div>
          )}
        </div>

        {showFilters ? <PortfolioEnquiry /> : null}
      </div>
      <ProjectDetailDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
