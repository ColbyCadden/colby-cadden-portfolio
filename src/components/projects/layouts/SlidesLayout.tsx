"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { LayoutProps } from "@/components/projects/layouts/types";
import { Facts, MyPart } from "@/components/story/parts";
import { ShotImage } from "@/components/story/ShotImage";
import { StepMedia } from "@/components/story/StepMedia";
import { cn } from "@/lib/utils";

const arrow =
  "grid h-12 w-12 shrink-0 place-items-center text-paper transition-colors hover:bg-raised disabled:opacity-25";

/** Layout 2. A short deck you swipe through, one idea per slide. */
export function SlidesLayout({ story }: LayoutProps) {
  const strip = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const names = ["Start", ...story.steps.map((step) => step.label), story.outcome.title];
  const last = names.length - 1;

  const show = (index: number) => {
    const element = strip.current;
    element?.scrollTo({ left: Math.min(last, Math.max(0, index)) * element.clientWidth, behavior: "smooth" });
  };

  // Arrow keys turn the slides unless they are moving a slider or a picture viewer
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const by = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      const element = strip.current;
      if (!by || !element || event.defaultPrevented) return;
      if (event.target instanceof Element && event.target.closest("input, dialog")) return;
      const box = element.getBoundingClientRect();
      if (box.bottom < window.innerHeight / 3) return;
      element.scrollTo({
        left: (Math.round(element.scrollLeft / element.clientWidth) + by) * element.clientWidth,
        behavior: "smooth",
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const slide = (index: number) => ({
    inert: index !== active,
    "aria-label": `${index + 1} of ${names.length}`,
    className: "deck-slide",
  });

  return (
    <section aria-label={`${story.title} in slides`} aria-roledescription="carousel" className="deck">
      <ol
        ref={strip}
        tabIndex={0}
        aria-label="Slides"
        onScroll={(event) => {
          const { scrollLeft, clientWidth } = event.currentTarget;
          setActive(Math.min(last, Math.max(0, Math.round(scrollLeft / clientWidth))));
        }}
        className="no-scrollbar flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overscroll-x-contain focus-visible:-outline-offset-3"
      >
        <li {...slide(0)}>
          <div className="deck-media overflow-hidden rounded-lg">
            <ShotImage shot={story.cover} sizes="(max-width: 1023px) 94vw, 60vw" preload />
          </div>
          <div className="deck-text">
            <p className="font-semibold text-gold">{story.context}</p>
            <h1 className="display mt-1.5 text-[clamp(2.75rem,5vw,5rem)]">{story.title}</h1>
            <p className="mt-3 text-lg leading-normal lg:mt-5 lg:text-[1.375rem]">{story.pitch}</p>
            <MyPart facts={story.facts} className="mt-3 lg:mt-6" />
          </div>
        </li>

        {story.steps.map((step, index) => (
          <li key={step.id} {...slide(index + 1)}>
            <div className="deck-media">
              <StepMedia media={step.media} sizes="(max-width: 1023px) 94vw, 60vw" motion="fade" />
            </div>
            <div className="deck-text">
              <h2 className="display h-part">{step.title}</h2>
              <p className="mt-2.5 lg:mt-5">{step.text}</p>
            </div>
          </li>
        ))}

        <li {...slide(last)}>
          <div className="m-auto w-full max-w-[52rem] py-4">
            <h2 className="display h-section">{story.outcome.title}</h2>
            <p className="mt-4 text-xl leading-normal lg:text-[1.375rem]">{story.outcome.text}</p>
            <Facts facts={story.facts} className="mt-8 border-t border-line pt-6 lg:mt-12 lg:grid-cols-4" />
            <a href="#write-up" className="link mt-7 inline-flex min-h-11 items-center lg:mt-10">
              Full write-up below
            </a>
          </div>
        </li>
      </ol>

      <div className="wrap flex h-14 shrink-0 items-center gap-1 max-md:px-2 lg:h-16">
        <button
          type="button"
          onClick={() => show(active - 1)}
          disabled={active === 0}
          aria-label="Previous slide"
          className={arrow}
        >
          <ChevronLeft className="h-6 w-6" aria-hidden />
        </button>
        <div className="flex flex-1">
          {names.map((name, index) => (
            <button
              key={name}
              type="button"
              onClick={() => show(index)}
              aria-label={`Slide ${index + 1}, ${name}`}
              aria-current={index === active || undefined}
              className="group h-12 flex-1 px-[3px]"
            >
              <span
                className={cn(
                  "block h-1 rounded-full transition-colors",
                  index <= active ? "bg-paper" : "bg-paper/25 group-hover:bg-paper/50",
                )}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => show(active + 1)}
          disabled={active === last}
          aria-label="Next slide"
          className={arrow}
        >
          <ChevronRight className="h-6 w-6" aria-hidden />
        </button>
      </div>
    </section>
  );
}
