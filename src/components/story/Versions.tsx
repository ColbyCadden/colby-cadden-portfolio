"use client";

import { useState, type CSSProperties } from "react";
import type { StoryVersion } from "@/types/story";
import { ShotImage } from "@/components/story/ShotImage";
import { Stage } from "@/components/story/Stage";
import { cn } from "@/lib/utils";

interface VersionsProps {
  versions: StoryVersion[];
  sizes: string;
}

/** Drag along the line, or press a version, to see how the design changed */
export function Versions({ versions, sizes }: VersionsProps) {
  const last = versions.length - 1;
  const [active, setActive] = useState(last);

  return (
    <Stage
      backdrop="bay"
      bar={
        <div
          className="timeline w-full"
          style={{ "--stops": versions.length, "--share": active / last } as CSSProperties}
        >
          <div className="timeline-track">
            <span className="timeline-fill" />
            {versions.map((version, index) => (
              <span
                key={version.label}
                className={cn("timeline-dot", index <= active && "is-past")}
                style={{ left: `${(index / last) * 100}%` }}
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
              aria-label="Version"
              aria-valuetext={`${versions[active].label}. ${versions[active].line}`}
              className="timeline-input"
            />
          </div>
          <ol className="timeline-labels">
            {versions.map((version, index) => (
              <li key={version.label}>
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setActive(index)}
                  className={cn("timeline-label min-h-11", index === active && "is-active")}
                >
                  <span className="display block text-[1.75rem]">{version.label}</span>
                </button>
              </li>
            ))}
          </ol>
          {/* All lines share one spot, so the page doesn't move when they change */}
          <div className="mt-2 grid leading-snug">
            {versions.map((version, index) => (
              <p
                key={version.label}
                aria-hidden={index !== active}
                className={cn(
                  "col-start-1 row-start-1 transition-opacity duration-300",
                  index !== active && "opacity-0",
                )}
              >
                {version.line}
              </p>
            ))}
          </div>
        </div>
      }
    >
      {versions.map((version, index) => (
        <div
          key={version.label}
          aria-hidden={index !== active}
          className={cn("absolute inset-0 transition-opacity duration-300", index !== active && "opacity-0")}
        >
          <ShotImage shot={version.shot} sizes={sizes} />
        </div>
      ))}
    </Stage>
  );
}
