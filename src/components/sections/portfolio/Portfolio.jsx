"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { projects } from "@/data/siteData";
import Link from "next/link";
import Button from "@/components/ui/Button";

const categories = ["All", ...new Set(projects.map((project) => project.category))];

export default function Portfolio({ showFilters = false, limit }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);
  const visibleProjects =
    limit === undefined ? filteredProjects : filteredProjects.slice(0, limit);

  return (
    <section id="work" className="section-padding">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="SELECTED CONCEPTS"
            title="Digital ideas for every kind of business."
            description="Explore concept websites and apps shaped around the needs of different industries."
          />
          <p className="max-w-xs text-xs leading-6 text-slate-500">These are illustrative concept projects for presentation. Replace them with completed client work before launch.</p>
        </div>
        {showFilters ? (
          <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter portfolio by category">
            {categories.map((category) => (
              <Button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                variant={activeCategory === category ? "primary" : "secondary"}
                className="!min-h-10 !px-4 !py-2 !text-xs cursor-pointer"
              >
                {category}
              </Button>
            ))}
          </div>
        ) : null}
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <article key={project.title} className="project-card group">
              <div className={`relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${project.color} p-5`}>
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(var(--brand-rgb-white),.08) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--brand-rgb-white),.08) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
                <div className="relative flex items-center justify-between mb-4">
                  <span className="rounded-full border border-white/20 bg-black/10 px-3 py-1 text-[9px] font-bold tracking-[0.16em] text-white/80">{project.category}</span>
                  <span className="text-xs text-white/60">0{index + 1}</span>
                </div>
                <div className="relative mx-auto w-full rounded-t-xl border border-white/20 bg-brand-panel/90 p-3 shadow-2xl transition duration-500 group-hover:-translate-y-2 ">
                  {project.image ? (<>
                    <div className="flex gap-1 border-b border-white/10 pb-2 ">
                      <i className="h-1.5 w-1.5 rounded-full bg-rose-300" /><i className="h-1.5 w-1.5 rounded-full bg-amber-300" /><i className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    </div>
                    <div className="grid grid-cols-1 gap-2 pt-4 relative md:min-h-50">
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        className="w-full max-w-full h-full rounded-lg object-cover"
                        loading="lazy"
                      />

                    </div>
                  </>
                  ) : (
                    <>
                      <div className="flex gap-1 border-b border-white/10 pb-2">
                        <i className="h-1.5 w-1.5 rounded-full bg-rose-300" /><i className="h-1.5 w-1.5 rounded-full bg-amber-300" /><i className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                      </div>
                      <div className="grid grid-cols-[1fr_.55fr] gap-2 py-4 md:min-h-50">
                        <div className= "my-auto">
                          <div className="h-2 w-4/5 rounded bg-white/80" />
                          <div className="mt-2 h-1.5 w-full rounded bg-white/20" />
                          <div className="mt-1 h-1.5 w-3/4 rounded bg-white/20" />
                          <div className="mt-4 h-5 w-14 rounded bg-sky-400" />
                        </div>
                        <div className="flex items-center justify-center rounded-lg bg-white/10 font-display text-2xl font-bold text-white/70">{project.initials}</div>
                      </div>
                    </>
                  )}
                </div>
              </div>
              <div className="flex items-start justify-between gap-4 pt-5">
                <div>
                  <h3 className="service-title text-xl font-bold text-white">{project.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{project.type}</p>
                  <p className="mt-3 text-xs leading-5 text-slate-400">{project.description}</p>
                </div>
                {project.link ? (
                  <Link href={project.link} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/10 p-2 text-slate-400 cursor-pointer" aria-label={`Visit ${project.title}`}>
                    <ExternalLink size={15} />
                  </Link>
                ) : (
                  <span className="rounded-full border border-white/10 p-2 text-slate-400 cursor-pointer" aria-hidden="true">
                    <ExternalLink  size={15} />
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
