"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import useFestival from "@/hooks/useFestival";
import FestivalBanner from "./FestivalBanner";

const festivalComponents = {
  diwali: dynamic(() => import("./festivals/Diwali"), { ssr: false }),
  holi: dynamic(() => import("./festivals/Holi"), { ssr: false }),
  "ganesh-chaturthi": dynamic(() => import("./festivals/GaneshChaturthi"), { ssr: false }),
  janmashtami: dynamic(() => import("./festivals/Janmashtami"), { ssr: false }),
  navratri: dynamic(() => import("./festivals/Navratri"), { ssr: false }),
  dussehra: dynamic(() => import("./festivals/Dussehra"), { ssr: false }),
  "raksha-bandhan": dynamic(() => import("./festivals/RakshaBandhan"), { ssr: false }),
  "makar-sankranti": dynamic(() => import("./festivals/MakarSankranti"), { ssr: false }),
  "maha-shivratri": dynamic(() => import("./festivals/MahaShivratri"), { ssr: false }),
  eid: dynamic(() => import("./festivals/Eid"), { ssr: false }),
  christmas: dynamic(() => import("./festivals/Christmas"), { ssr: false }),
  "new-year": dynamic(() => import("./festivals/NewYear"), { ssr: false }),
  "independence-day": dynamic(() => import("./festivals/IndependenceDay"), { ssr: false }),
  "republic-day": dynamic(() => import("./festivals/RepublicDay"), { ssr: false }),
  default: dynamic(() => import("./festivals/Default"), { ssr: false }),
};

export default function FestivalManager({ location = "hero" }) {
  const festivalState = useFestival();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (!festivalState.enabled || prefersReducedMotion) return null;
  if (festivalState.festivalId === "default") return null;

  const FestivalComponent =
    festivalComponents[festivalState.festivalId] || festivalComponents.default;

  if (location === "header") {
    return (
      <div className="festival-header-decoration" aria-hidden="true">
        <FestivalComponent
          festivalId={festivalState.festivalId}
          intensity={festivalState.intensity}
          compact
        />
      </div>
    );
  }

  return (
    <div className="festival-hero-layer">
      <FestivalBanner festival={festivalState.festival} />
      <FestivalComponent
        festivalId={festivalState.festivalId}
        intensity={festivalState.intensity}
      />
    </div>
  );
}
