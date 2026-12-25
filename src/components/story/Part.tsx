"use client";

import type { CSSProperties, ReactNode } from "react";
import { useMore } from "@/components/story/MoreButton";

interface PartProps {
  id: string;
  title: string;
  text: string | string[];
  /** Shape of the picture on phones and on larger screens */
  shape: CSSProperties;
  children: ReactNode;
  more?: ReactNode;
  /** Always in view, under the rest */
  below?: ReactNode;
}

/** One part of a project: a title, one thing to look at, a few lines, and "More" */
export function Part({ id, title, text, shape, children, more, below }: PartProps) {
  const { place, button, wrap } = useMore(id);

  return (
    <section ref={place} className="part">
      <h2 className="part-title display h-part">{title}</h2>
      <div className="part-media min-w-0" style={shape}>
        {children}
      </div>
      <div className="part-text">
        <div className="space-y-4">
          {[text].flat().map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {more && <div className="mt-4 lg:mt-6">{button}</div>}
      </div>
      {more && wrap(more)}
      {below && <div className="part-below">{below}</div>}
    </section>
  );
}
