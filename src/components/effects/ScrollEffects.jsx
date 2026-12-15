"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) return;

    let observer = null;
    const rafId = requestAnimationFrame(() => {
      const main = document.querySelector("main");
      if (!main) return;

      const elements = Array.from(
        main.querySelectorAll(
          "section:not(.page-intro) > .container-shell, article, .service-card, .project-card",
        ),
      );
      const viewportThreshold = window.innerHeight * 1.1;
      const targets = elements.filter(
        (element) =>
          !element.classList.contains("is-revealed") &&
          element.getBoundingClientRect().top >= viewportThreshold,
      );

      if (!targets.length) return;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );

      targets.forEach((element, index) => {
        if (!element.classList.contains("scroll-reveal")) {
          element.classList.add("scroll-reveal");
          element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 80}ms`);
        }
        observer.observe(element);
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reducedMotion || !finePointer) return;

    let frame = 0;
    const handlePointerMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
        document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="ai-page-effects" aria-hidden="true">
      <span className="ai-page-glow" />
      <span className="ai-grid-beam" />
    </div>
  );
}
