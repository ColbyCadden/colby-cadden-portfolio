"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Minus, Plus } from "lucide-react";

const style =
  "inline-flex min-h-11 items-center gap-2 border border-paper/35 px-4 font-semibold transition-colors hover:border-paper";

/** Keeps track of whether a "More" panel is open, and brings it into view when it opens */
export function useMore(id: string) {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const place = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open || !panel.current) return;
    const { top } = panel.current.getBoundingClientRect();
    if (top > window.innerHeight * 0.6) {
      window.scrollBy({ top: top - window.innerHeight * 0.45, behavior: "smooth" });
    }
  }, [open]);

  const close = () => {
    setOpen(false);
    // The panel can be long, so go back to where it was opened
    requestAnimationFrame(() => place.current?.scrollIntoView({ block: "start" }));
  };

  return {
    place,
    button: (
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`more-${id}`}
        onClick={() => setOpen(!open)}
        className={style}
      >
        {open ? "Less" : "More"}
        {open ? <Minus className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
      </button>
    ),
    wrap: (content: ReactNode) => (
      <div ref={panel} id={`more-${id}`} hidden={!open} className="more">
        {content}
        <button
          type="button"
          onClick={close}
          className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-paper-muted transition-colors hover:text-paper"
        >
          Less
          <Minus className="h-4 w-4" aria-hidden />
        </button>
      </div>
    ),
  };
}
