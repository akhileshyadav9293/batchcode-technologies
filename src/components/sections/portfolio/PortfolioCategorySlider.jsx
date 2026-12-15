"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function PortfolioCategorySlider({
  categories,
  activeCategory,
  onCategoryChange,
  categoryLabels = {},
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollControls = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    updateScrollControls();
    emblaApi.on("select", updateScrollControls);
    emblaApi.on("reInit", updateScrollControls);
    return () => {
      emblaApi.off("select", updateScrollControls);
      emblaApi.off("reInit", updateScrollControls);
    };
  }, [emblaApi, updateScrollControls]);

  return (
    <div className="mt-8">
      <div className="mb-3 flex justify-end gap-2">
        <Button
          variant="secondary"
          className="!h-9 !min-h-9 !w-9 !rounded-full !p-0 disabled:cursor-not-allowed disabled:opacity-40"
          type="button"
          aria-label="Scroll categories left"
          disabled={!canScrollPrev}
          onClick={() => emblaApi?.scrollPrev()}
        >
          <ArrowLeft size={15} aria-hidden="true" />
        </Button>
        <Button
          variant="secondary"
          className="!h-9 !min-h-9 !w-9 !rounded-full !p-0 disabled:cursor-not-allowed disabled:opacity-40"
          type="button"
          aria-label="Scroll categories right"
          disabled={!canScrollNext}
          onClick={() => emblaApi?.scrollNext()}
        >
          <ArrowRight size={15} aria-hidden="true" />
        </Button>
      </div>

      <div
        ref={emblaRef}
        className="overflow-hidden touch-pan-y py-1"
        role="region"
        aria-label="Filter portfolio by category"
        aria-roledescription="carousel"
      >
        <div className="-ml-2 flex">
          {categories.map((category, index) => (
            <div
              className="min-w-0 flex-[0_0_auto] pl-2"
              key={category}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${categories.length}`}
            >
              <Button
                type="button"
                onClick={() => onCategoryChange(category)}
                aria-pressed={activeCategory === category}
                variant={activeCategory === category ? "primary" : "secondary"}
                className="!min-h-10 !whitespace-nowrap !px-4 !py-2 !text-xs cursor-pointer"
              >
                {categoryLabels[category] || category}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
