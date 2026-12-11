"use client";

import { useEffect } from "react";

export default function ScrollEffects() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let observer = null;
    if (!reducedMotion && "IntersectionObserver" in window) {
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
    }

    const enhancePage = () => {
      const main = document.querySelector("main");
      if (!main) return;

      main.querySelectorAll(
        "section > .container-shell, .page-intro > .container-shell, article, .service-card, .project-card",
      ).forEach((element, index) => {
        if (!element.classList.contains("scroll-reveal")) {
          element.classList.add("scroll-reveal");
          element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 80}ms`);
        }
        if (reducedMotion || !observer) {
          element.classList.add("is-revealed");
        } else if (!element.classList.contains("is-revealed")) {
          observer.observe(element);
        }
      });
    };

    enhancePage();

    const mutationObserver = new MutationObserver(enhancePage);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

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
      mutationObserver.disconnect();
      observer?.disconnect();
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
