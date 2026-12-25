"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface VersionTimelineProps {
  label: string;
  stops: { id: string; version: string; title: string; date?: string }[];
  /** One panel per stop, in the same order */
  panels: React.ReactNode[];
}

/** A line with one stop per version. Drag the handle, press a stop or use the arrow keys. */
export function VersionTimeline({ label, stops, panels }: VersionTimelineProps) {
  const last = stops.length - 1;
  const [active, setActive] = useState(last);
  const share = last > 0 ? active / last : 0;

  return (
    <div>
      <div className="timeline" style={{ "--stops": stops.length, "--share": share } as React.CSSProperties}>
        <div className="timeline-track">
          <span className="timeline-fill" />
          {stops.map((stop, index) => (
            <span
              key={stop.id}
              className={cn("timeline-dot", index <= active && "is-past")}
              style={{ left: `${last > 0 ? (index / last) * 100 : 0}%` }}
            />
          ))}
          <span className="timeline-handle" />
          <input
            type="range"
            min={0}
            max={last}
            step={1}
            value={active}
            onChange={(event) => setActive(Number(event.target.value))}
            aria-label={label}
            aria-valuetext={`${stops[active].version}, ${stops[active].title}`}
            className="timeline-input"
          />
        </div>

        <ol className="timeline-labels">
          {stops.map((stop, index) => (
            <li key={stop.id}>
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setActive(index)}
                className={cn("timeline-label", index === active && "is-active")}
              >
                <span className="display block text-[1.75rem] lg:text-4xl">{stop.version}</span>
                {stop.date && <span className="mt-1 block text-base leading-tight">{stop.date}</span>}
              </button>
            </li>
          ))}
        </ol>
      </div>

      {panels.map((panel, index) => (
        <div
          key={stops[index].id}
          role="group"
          aria-label={`${stops[index].version}, ${stops[index].title}`}
          hidden={index !== active}
          className="timeline-panel"
        >
          {panel}
        </div>
      ))}
    </div>
  );
}
