"use client";

import { useState } from "react";

export default function ProjectVisual({ project, className = "" }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.image) && !imageFailed;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${project.color} p-3 sm:p-4 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(var(--brand-rgb-white),.08) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--brand-rgb-white),.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative rounded-xl border border-white/20 bg-brand-panel/90 p-3 shadow-2xl">
        <div className="flex gap-1 border-b border-white/10 pb-2">
          <i className="h-1.5 w-1.5 rounded-full bg-rose-300" />
          <i className="h-1.5 w-1.5 rounded-full bg-amber-300" />
          <i className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
        </div>
        {showImage ? (
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            width={1200}
            height={750}
            className="mt-3 aspect-[16/10] w-full rounded-lg object-cover object-top"
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="grid min-h-40 grid-cols-[1fr_.55fr] gap-2 py-4">
            <div className="my-auto">
              <div className="h-2 w-4/5 rounded bg-white/80" />
              <div className="mt-2 h-1.5 w-full rounded bg-white/20" />
              <div className="mt-1 h-1.5 w-3/4 rounded bg-white/20" />
              <div className="mt-4 h-5 w-14 rounded bg-sky-400" />
            </div>
            <div className="flex items-center justify-center rounded-lg bg-white/10 font-display text-2xl font-bold text-white/70">
              {project.initials}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
