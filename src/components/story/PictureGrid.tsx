"use client";

import { useState } from "react";
import type { Shot } from "@/types/story";
import { Lightbox } from "@/components/media/Lightbox";
import { ShotImage } from "@/components/story/ShotImage";
import { toLightboxItem } from "@/lib/shots";
import { cn } from "@/lib/utils";

interface PictureGridProps {
  shots: Shot[];
  /**
   * "small": a row of small pictures, for "More".
   * "lead": one large picture with the others under it.
   * "even": all the same size, three across on larger screens.
   */
  layout?: "small" | "lead" | "even";
}

const sizes = {
  small: "(max-width: 1023px) 46vw, 380px",
  lead: "(max-width: 1023px) 46vw, 340px",
  even: "(max-width: 1023px) 46vw, 410px",
};

/** Pictures with their captions, all in view. Tap one to open it full screen. */
export function PictureGrid({ shots, layout = "small" }: PictureGridProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className={cn("pictures", `is-${layout}`)}>
        {shots.map((shot, index) => (
          <li key={shot.src}>
            <button
              type="button"
              onClick={() => setOpen(index)}
              aria-label={`Open full size: ${shot.alt}`}
              className="picture cursor-zoom-in"
            >
              <ShotImage
                shot={shot}
                sizes={layout === "lead" && index === 0 ? "(max-width: 1023px) 94vw, 700px" : sizes[layout]}
                decorative
              />
            </button>
            <p className="mt-2 text-[0.9375rem] leading-snug text-paper-muted">{shot.caption}</p>
          </li>
        ))}
      </ul>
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
