"use client";

import { useEffect, useRef, useState } from "react";
import { Code2, Compass, PencilRuler, Rocket, Sparkles } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { processSteps } from "@/data/siteData";

const stepIcons = [Compass, PencilRuler, Code2, Rocket];
const stepLabels = [
  "Project signal",
  "Experience design",
  "Product engineering",
  "Launch sequence",
];

export default function Process() {
  const sectionRef = useRef(null);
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
        const animate = (time) => {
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
    <section ref={sectionRef} id="process" className="process-section section-padding">
      <div className="container-shell relative z-10">
        <SectionHeading
          eyebrow="HOW WE WORK"
          title="A clear process. No unnecessary complexity."
          description="You stay in the loop at every stage, from the first conversation to launch day."
          centered
        />
        <div className="process-status mt-8">
          <span className="process-status-light" aria-hidden="true" />
          <Sparkles size={14} aria-hidden="true" />
          <span>AI-inspired workflow</span>
          <span className="process-status-divider" aria-hidden="true" />
          <span>{String(processSteps.length).padStart(2, "0")} connected stages</span>
        </div>
        <div className="process-step-grid mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="process-step-network" aria-hidden="true" />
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
                  <div className="process-step-meta">
                    <span
                      className="process-step-code"
                      style={{ opacity: 0.4 + stepProgress * 0.6 }}
                      aria-hidden="true"
                    >
                      NODE / {String(displayedNumber).padStart(2, "0")}
                    </span>
                    <span className="process-step-icon" aria-hidden="true">
                      <StepIcon size={21} strokeWidth={1.8} />
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-xl font-bold text-white">
                    <span className="sr-only">Step {step.number}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>
                  <div className="process-step-footer">
                    <span>{stepLabels[stepIndex]}</span>
                    <span className="process-step-signal" aria-hidden="true" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
