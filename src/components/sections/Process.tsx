"use client";

import { useEffect, useRef, useState } from "react";
import { Code2, Compass, PencilRuler, Rocket } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { processSteps } from "@/data/siteData";

const stepIcons = [Compass, PencilRuler, Code2, Rocket];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setProgress(1);
      return;
    }

    let animationFrame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;

        observer.disconnect();
        let startTime = 0;
        const animate = (time: number) => {
          if (startTime === 0) startTime = time;
          const nextProgress = Math.min((time - startTime) / 2400, 1);
          setProgress(nextProgress);
          if (nextProgress < 1) {
            animationFrame = requestAnimationFrame(animate);
          }
        };
        animationFrame = requestAnimationFrame(animate);
      },
      { threshold: 0.2 },
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section ref={sectionRef} id="process" className="section-padding bg-brand-surface">
      <div className="container-shell">
        <SectionHeading
          eyebrow="HOW WE WORK"
          title="A clear process. No unnecessary complexity."
          description="You stay in the loop at every stage, from the first conversation to launch day."
          centered
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => {
            const stepIndex = Number(step.number) - 1;
            const stepProgress = Math.min(
              1,
              Math.max(0, progress * processSteps.length - stepIndex),
            );
            const displayedNumber = Math.floor(
              stepProgress * (stepIndex + 1) + 0.0001,
            );
            const StepIcon = stepIcons[stepIndex] ?? Code2;

            return (
              <article
                key={step.number}
                className={`process-step${stepProgress > 0 ? " is-active" : ""}`}
              >
                <div className="process-step-track" aria-hidden="true" />
                <div
                  className="process-step-progress"
                  aria-hidden="true"
                  style={{ width: `${stepProgress * 100}%` }}
                />
                <div className="process-step-content">
                  <div className="flex items-center justify-between">
                    <span
                      className="font-display text-3xl font-bold tracking-tight text-sky-400"
                      style={{ opacity: 0.4 + stepProgress * 0.6 }}
                      aria-hidden="true"
                    >
                      {String(displayedNumber).padStart(2, "0")}
                    </span>
                    <span className="process-step-icon" aria-hidden="true">
                      <StepIcon size={21} strokeWidth={1.8} />
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-xl font-bold text-white">
                    <span className="sr-only">Step {step.number}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
