"use client";

import type { CSSProperties, ReactNode } from "react";
import { useMore } from "@/components/story/MoreButton";
import { cn } from "@/lib/utils";

interface PartProps {
  id: string;
  title: string;
  text: string;
  /** Shape of the picture on phones and on larger screens */
  shape: CSSProperties;
  /** Pictures across the full width, under the title and text */
  wide?: boolean;
  children: ReactNode;
  more?: ReactNode;
}

/** One part of a project: a title, one thing to look at, a few lines, and "More" */
export function Part({ id, title, text, shape, wide, children, more }: PartProps) {
  const { place, button, wrap } = useMore(id);

  const picture = (
    <div className="part-media min-w-0" style={shape}>
      {children}
    </div>
  );

  return (
    <section ref={place} className={cn("part", wide && "is-wide")}>
      <h2 className="part-title display h-part">{title}</h2>
      {!wide && picture}
      <div className="part-text">
        <p>{text}</p>
        {more && !wide && <div className="mt-4 lg:mt-6">{button}</div>}
      </div>
      {wide && picture}
      {more && wide && <div className="part-button">{button}</div>}
      {more && wrap(more)}
    </section>
  );
}
