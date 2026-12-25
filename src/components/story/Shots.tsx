"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Shot } from "@/types/story";
import { Lightbox } from "@/components/media/Lightbox";
import { ShotImage } from "@/components/story/ShotImage";
import { Stage } from "@/components/story/Stage";
import { partOf, type Drive } from "@/components/story/drive";
import { toLightboxItem } from "@/lib/shots";
import { cn } from "@/lib/utils";

interface ShotsProps {
  shots: Shot[];
  sizes: string;
  preload?: boolean;
  /** Swipe through them, or fade between them where the page itself is what you swipe */
  motion?: "swipe" | "fade";
  drive?: Drive;
}

/** A few pictures in one frame. Tap one to open it full screen. */
export function Shots({ shots, sizes, preload, motion = "swipe", drive }: ShotsProps) {
  const strip = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const swipe = motion === "swipe";
  const last = shots.length - 1;

  useEffect(
    () => drive?.follow((progress) => setActive(partOf(progress, shots.length))),
    [drive, shots.length],
  );

  const show = (index: number) => {
    const next = Math.min(last, Math.max(0, index));
    if (!swipe) return setActive(next);
    strip.current?.scrollTo({ left: next * strip.current.clientWidth, behavior: "smooth" });
  };

  const openButton = (shot: Shot, index: number) => (
    <button
      type="button"
      onClick={() => setOpen(index)}
      aria-label={`Open full size: ${shot.alt}`}
      className="absolute inset-0 h-full w-full cursor-zoom-in focus-visible:-outline-offset-3"
    >
      <ShotImage shot={shot} sizes={sizes} preload={preload && index === 0} decorative />
    </button>
  );

  return (
    <>
      <Stage
        bar={
          <>
            {/* All captions share one spot, so the page doesn't move when they change */}
            <p className="grid min-w-0 flex-1 self-start text-base leading-snug text-paper-muted">
              {shots.map((shot, index) => (
                <span
                  key={shot.src}
                  aria-hidden={index !== active}
                  className={cn(
                    "col-start-1 row-start-1 transition-opacity",
                    index !== active && "opacity-0",
                  )}
                >
                  {shot.caption ?? shot.alt}
                </span>
              ))}
            </p>
            {last > 0 && (
              <Pager
                active={active}
                count={shots.length}
                onShow={show}
                arrows={drive ? "never" : swipe ? "wide" : "always"}
              />
            )}
          </>
        }
      >
        {swipe ? (
          <ul
            ref={strip}
            onScroll={(event) => {
              const { scrollLeft, clientWidth } = event.currentTarget;
              setActive(Math.min(last, Math.max(0, Math.round(scrollLeft / clientWidth))));
            }}
            className={cn(
              "no-scrollbar flex h-full",
              last > 0 && "snap-x snap-mandatory overflow-x-auto overscroll-x-contain",
            )}
          >
            {shots.map((shot, index) => (
              <li key={shot.src} className="relative h-full w-full shrink-0 snap-center snap-always">
                {openButton(shot, index)}
              </li>
            ))}
          </ul>
        ) : (
          <ul className="h-full">
            {shots.map((shot, index) => (
              <li
                key={shot.src}
                inert={index !== active}
                className={cn(
                  "absolute inset-0 transition-opacity duration-300",
                  index !== active && "opacity-0",
                )}
              >
                {openButton(shot, index)}
              </li>
            ))}
          </ul>
        )}
      </Stage>

      {open !== null && (
        <Lightbox
          items={shots.map(toLightboxItem)}
          index={open}
          onChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}

const arrow =
  "grid h-11 w-9 place-items-center text-paper-muted transition-colors hover:text-paper disabled:opacity-30";

interface PagerProps {
  active: number;
  count: number;
  onShow: (index: number) => void;
  arrows: "always" | "wide" | "never";
}

function Pager({ active, count, onShow, arrows }: PagerProps) {
  return (
    <div className="flex shrink-0 items-center self-start">
      {arrows !== "always" && (
        <span aria-hidden className={cn("flex h-6 items-center gap-1.5", arrows === "wide" && "md:hidden")}>
          {Array.from({ length: count }, (_, index) => (
            <span
              key={index}
              className={cn(
                "h-2 rounded-full transition-all",
                index === active ? "w-5 bg-paper" : "w-2 bg-paper/30",
              )}
            />
          ))}
        </span>
      )}
      {arrows !== "never" && (
        <span className={cn("-my-2.5 -mr-2 flex items-center", arrows === "wide" && "max-md:hidden")}>
          <button
            type="button"
            onClick={() => onShow(active - 1)}
            disabled={active === 0}
            aria-label="Previous picture"
            className={arrow}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <span className="min-w-9 text-center text-base text-paper-muted tabular-nums">
            {active + 1}/{count}
          </span>
          <button
            type="button"
            onClick={() => onShow(active + 1)}
            disabled={active === count - 1}
            aria-label="Next picture"
            className={arrow}
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </span>
      )}
    </div>
  );
}
