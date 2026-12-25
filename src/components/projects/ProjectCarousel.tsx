"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PlayButton } from "@/components/mechanisms/PlayButton";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

const SPEED = 75; // pixels per second
const HOVER_SPEED = 30;
const COPIES = [0, 1, 2];

const arrow =
  "grid h-11 w-11 place-items-center text-paper-muted transition-colors hover:text-paper";

/** Row of projects that keeps drifting sideways. It slows down under the mouse, and holds still for swiping and tabbing in. */
export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLUListElement>(null);
  const held = useRef(false);
  const hovered = useRef(false);
  const resumeAt = useRef(0);
  const [playing, setPlaying] = useState(true);

  // Width of one full set of projects, after which the row repeats
  const lap = () => {
    const items = track.current?.children;
    if (!items) return 0;
    return (items[projects.length] as HTMLElement).offsetLeft - (items[0] as HTMLElement).offsetLeft;
  };

  useEffect(() => {
    const element = track.current;
    if (!element || !playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = 0;
    let position = element.scrollLeft;
    let speed = SPEED;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(element);

    const tick = (now: number) => {
      const elapsed = last ? Math.min(now - last, 50) : 0;
      last = now;
      if (!visible || held.current || now < resumeAt.current) {
        position = element.scrollLeft;
      } else {
        // Ease between the two speeds, so it never jumps
        speed += ((hovered.current ? HOVER_SPEED : SPEED) - speed) * Math.min(1, elapsed / 220);
        position += (speed * elapsed) / 1000;
        const width = lap();
        if (width > 0 && position >= width) position -= width;
        element.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
    // lap only reads the page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  const wait = (ms: number) => {
    resumeAt.current = performance.now() + ms;
  };

  const step = (direction: number) => {
    const element = track.current;
    if (!element) return;
    wait(2500);
    const width = lap();
    // Jump to the matching spot in another copy first, so there is always room to move
    if (direction < 0 && element.scrollLeft < width / projects.length) element.scrollLeft += width;
    if (direction > 0 && element.scrollLeft >= width) element.scrollLeft -= width;
    element.scrollBy({ left: (direction * width) / projects.length, behavior: "smooth" });
  };

  return (
    <div role="region" aria-label="More projects">
      <div className="wrap mb-6 flex items-center justify-between gap-6">
        <h3 className="display h-part">More projects</h3>
        <div className="flex">
          <PlayButton playing={playing} onToggle={() => setPlaying(!playing)} label="the scrolling row" />
          <button type="button" onClick={() => step(-1)} aria-label="Previous project" className={arrow}>
            <ChevronLeft className="h-6 w-6" aria-hidden />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next project" className={arrow}>
            <ChevronRight className="h-6 w-6" aria-hidden />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") hovered.current = true;
        }}
        onPointerLeave={() => {
          hovered.current = false;
        }}
        onTouchStart={() => wait(60000)}
        onTouchEnd={() => wait(2500)}
        onTouchCancel={() => wait(2500)}
        onFocus={(event) => {
          held.current = event.target.matches(":focus-visible");
        }}
        onBlur={() => {
          held.current = false;
        }}
        className="no-scrollbar relative flex overflow-x-auto"
      >
        {COPIES.flatMap((copy) =>
          projects.map((project) => (
            <li
              key={`${copy}-${project.slug}`}
              aria-hidden={copy > 0 || undefined}
              className="w-[76vw] shrink-0 pr-4 sm:w-[24rem] lg:w-[29rem] lg:pr-6"
            >
              <CarouselCard project={project} hiddenCopy={copy > 0} />
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

function CarouselCard({ project, hiddenCopy }: { project: Project; hiddenCopy: boolean }) {
  const { card } = project;
  const bay = card.backdrop === "bay";
  const chart = card.objectFit === "contain";

  return (
    <Link
      href={`/projects/${project.slug}`}
      tabIndex={hiddenCopy ? -1 : undefined}
      draggable={false}
      className="group block border-2 border-line transition-colors duration-200 hover:border-paper focus-visible:border-paper"
    >
      <span
        className={cn(
          "relative block aspect-[4/3] overflow-hidden",
          bay ? "bay" : "bg-raised",
          chart && "bg-ground",
        )}
      >
        <Image
          src={card.image}
          alt={hiddenCopy ? "" : card.alt}
          fill
          draggable={false}
          sizes="(max-width: 639px) 76vw, 464px"
          className={cn(chart ? "object-contain p-[4%]" : "object-cover", bay && "on-bay")}
          style={{ objectPosition: card.position }}
        />
      </span>
      <span className="display h-item flex min-h-[2.6em] items-center border-t-2 border-line px-5 py-4">
        {project.title}
      </span>
    </Link>
  );
}
