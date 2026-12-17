"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import TestimonialCard from "@/components/ui/TestimonialCard";
import Button from "@/components/ui/Button";
import clientProjects from "./testimonial.constant";

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const isPaused = isHovered || hasFocus || isDragging;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const updateSelectedIndex = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    updateSelectedIndex();
    emblaApi.on("select", updateSelectedIndex);
    emblaApi.on("reInit", updateSelectedIndex);
    return () => {
      emblaApi.off("select", updateSelectedIndex);
      emblaApi.off("reInit", updateSelectedIndex);
    };
  }, [emblaApi, updateSelectedIndex]);

  const goToSlide = useCallback((index) => {
    if (!emblaApi) return;

    const shouldJump = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    emblaApi.scrollTo(index, shouldJump);
  }, [emblaApi]);

  useEffect(() => {
    if (
      !emblaApi ||
      !isPlaying ||
      isPaused ||
      !isVisible ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);
    return () => window.clearInterval(timer);
  }, [emblaApi, isPaused, isPlaying, isVisible]);

  const scrollBy = (direction) => {
    if (!emblaApi) return;
    const shouldJump = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (direction === "previous") emblaApi.scrollPrev(shouldJump);
    else emblaApi.scrollNext(shouldJump);
  };

  const slideCount = emblaApi?.scrollSnapList().length ?? clientProjects.length;

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="section-padding border-y border-white/6 bg-brand-header"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setHasFocus(false);
        }
      }}
    >
      <div className="container-shell">
        <SectionHeading
          eyebrow="CLIENT PROJECTS"
          title="Websites shaped around real business needs."
          description="Explore work delivered for Rudranshi Enterprises and Coterie Systems. These cards summarize project scope; they are not client quotes or ratings."
          centered
        />
        {/* <ClientBrandMarquee /> */}
        <div className="testimonial-slider-controls mt-12">
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              className="!h-11 !min-h-11 !w-11 !rounded-full !p-0"
              type="button"
              aria-label="Previous client project"
              onClick={() => scrollBy("previous")}
            >
              <ArrowLeft size={17} />
            </Button>
            <Button
              variant="secondary"
              className="!h-11 !min-h-11 !w-11 !rounded-full !p-0"
              type="button"
              aria-label="Next client project"
              onClick={() => scrollBy("next")}
            >
              <ArrowRight size={17} />
            </Button>
            <Button
              variant="secondary"
              className="!h-11 !min-h-11 !rounded-full !px-4"
              type="button"
              aria-label={isPlaying ? "Pause automatic slide rotation" : "Play automatic slide rotation"}
              aria-pressed={isPlaying}
              onClick={() => {
                setIsPlaying((playing) => !playing);
                setHasFocus(false);
              }}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              <span className="text-xs font-bold">
                {isPlaying ? "Pause" : "Play"}
              </span>
            </Button>
          </div>
          <span className="font-display text-sm font-bold tracking-widest text-slate-400" aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")}
            <span className="mx-2 text-slate-600">/</span>
            {String(slideCount).padStart(2, "0")}
          </span>
        </div>

        <div
          ref={emblaRef}
          className="testimonial-slider-viewport"
          role="region"
          aria-label="Client project highlights"
          aria-roledescription="carousel"
          onPointerDownCapture={() => setIsDragging(true)}
          onPointerUpCapture={() => setIsDragging(false)}
          onPointerCancelCapture={() => setIsDragging(false)}
        >
          <div className="testimonial-slider">
            {clientProjects.map((project, index) => (
              <div
                className="testimonial-slide"
                key={project.authorName}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${clientProjects.length}`}
              >
                <TestimonialCard {...project} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 flex justify-center gap-2" role="group" aria-label="Choose a client project">
          {Array.from({ length: slideCount }, (_, index) => (
            <button
              className="testimonial-dot"
              key={index}
              type="button"
              aria-label={`Show client project ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
