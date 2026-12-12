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
import ClientBrandMarquee from "@/components/ui/ClientBrandMarquee";
import TestimonialCard from "@/components/ui/TestimonialCard";
import Button from "@/components/ui/Button";

const sampleTestimonials = [
  {
    projectType: "Website project",
    authorName: "Aanya Mehta",
    authorRole: "Founder, LumaLearn",
    quote:
      "The team turned our early ideas into a clear, welcoming website. The whole process felt thoughtful, collaborative, and easy to follow.",
  },
  {
    projectType: "E-commerce project",
    authorName: "Rohan Sethi",
    authorRole: "Co-founder, NimbleCart",
    quote:
      "Our store feels much easier to explore, and the checkout journey is simple from start to finish. The details really made a difference.",
  },
  {
    projectType: "Healthcare website",
    authorName: "Ira Kapoor",
    authorRole: "Director, Careloop",
    quote:
      "We needed a calm, clear way to explain our services. The new experience feels reassuring and works beautifully on mobile.",
  },
  {
    projectType: "Landing page",
    authorName: "Dev Malhotra",
    authorRole: "Owner, Morrow & Moss",
    quote:
      "The page tells our story without feeling crowded. We especially appreciate how the design keeps the focus on what matters.",
  },
  {
    projectType: "Web application",
    authorName: "Sana Qureshi",
    authorRole: "Product lead, Orbito",
    quote:
      "The dashboard makes a complicated workflow feel manageable. Communication was clear, and each milestone felt well considered.",
  },
  {
    projectType: "Custom software",
    authorName: "Kabir Rao",
    authorRole: "Creative director, Studio Solis",
    quote:
      "The finished experience feels distinctive to our studio. It gave us a stronger way to present our work and connect with new people.",
  },
];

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

  const slideCount = emblaApi?.scrollSnapList().length ?? sampleTestimonials.length;

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="section-padding border-y border-white/[.06] bg-brand-header"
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
          eyebrow="SAMPLE REVIEWS"
          title="A glimpse of what great collaboration can feel like."
          description="The names, brands, ratings, and reviews below are fictional examples for design preview only — they are not real client endorsements."
          centered
        />
        <ClientBrandMarquee />
        <div className="testimonial-slider-controls mt-12">
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              className="!h-11 !min-h-11 !w-11 !rounded-full !p-0"
              type="button"
              aria-label="Previous testimonial"
              onClick={() => scrollBy("previous")}
            >
              <ArrowLeft size={17} />
            </Button>
            <Button
              variant="secondary"
              className="!h-11 !min-h-11 !w-11 !rounded-full !p-0"
              type="button"
              aria-label="Next testimonial"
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
          aria-label="Client testimonials"
          aria-roledescription="carousel"
          onPointerDownCapture={() => setIsDragging(true)}
          onPointerUpCapture={() => setIsDragging(false)}
          onPointerCancelCapture={() => setIsDragging(false)}
        >
          <div className="testimonial-slider">
            {sampleTestimonials.map((testimonial, index) => (
              <div
                className="testimonial-slide"
                key={testimonial.projectType}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${sampleTestimonials.length}`}
              >
                <TestimonialCard {...testimonial} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 flex justify-center gap-2" aria-label="Choose testimonial">
          {Array.from({ length: slideCount }, (_, index) => (
            <button
              className="testimonial-dot"
              key={index}
              type="button"
              aria-label={`Show testimonial ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
