"use client";

import { useEffect, useRef, useState } from "react";
import { Stage } from "@/components/story/Stage";
import type { Drive } from "@/components/story/drive";
import { useInView } from "@/components/story/useInView";
import { cn } from "@/lib/utils";

const TOTAL = 30;
const plans = [
  { label: "Oldest first", covered: 16 },
  { label: "Our scheduler", covered: 30 },
];

/** One square for each safety-critical ticket, filled in if a crew gets to it */
export function Coverage({ drive }: { drive?: Drive }) {
  const view = useRef<HTMLDivElement>(null);
  const inView = useInView(view, 0.6);
  const touched = useRef(false);
  const [plan, setPlan] = useState(0);
  const { covered } = plans[plan];

  // Show the old way first, then ours
  useEffect(() => {
    if (!inView || drive || touched.current) return;
    const timer = setTimeout(() => {
      touched.current = true;
      setPlan(1);
    }, 1400);
    return () => clearTimeout(timer);
  }, [inView, drive]);

  useEffect(() => drive?.follow((progress) => setPlan(progress > 0.4 ? 1 : 0)), [drive]);

  return (
    <Stage
      backdrop="dark"
      viewRef={view}
      bar={
        <div
          role="group"
          aria-label="Way of choosing jobs"
          className="grid w-full grid-cols-2 border border-line"
        >
          {plans.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={index === plan}
              onClick={() => {
                touched.current = true;
                setPlan(index);
              }}
              className={cn(
                "min-h-11 px-2 text-base font-semibold transition-colors",
                index === plan ? "bg-paper text-ground" : "text-paper-muted hover:text-paper",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      }
    >
      <div className="flex h-full flex-col justify-center gap-5 px-5 py-4 sm:px-8">
        <p aria-live="polite" className="leading-snug">
          <span className="display mr-2 text-5xl tabular-nums sm:text-6xl">{covered}</span>
          of {TOTAL} safety-critical jobs reached
        </p>
        <div aria-hidden className="grid grid-cols-10 gap-1.5 sm:gap-2">
          {Array.from({ length: TOTAL }, (_, index) => (
            <span
              key={index}
              className={cn(
                "aspect-square max-h-10 w-full rounded-[3px] border transition-colors duration-300",
                index < covered ? "border-load bg-load" : "border-paper/35",
              )}
              style={{ transitionDelay: plan === 1 && index >= 16 ? `${(index - 16) * 70}ms` : undefined }}
            />
          ))}
        </div>
      </div>
    </Stage>
  );
}
