"use client";

import { useState } from "react";
import type { Shot } from "@/types/story";
import { Lightbox } from "@/components/media/Lightbox";
import { ClipTile } from "@/components/story/ClipTile";
import { ShotImage } from "@/components/story/ShotImage";
import { toLightboxItem } from "@/lib/shots";
import { cn } from "@/lib/utils";

interface PictureGridProps {
  shots: Shot[];
  /**
   * "small": a row of small pictures, for "More".
   * "row": side by side on larger screens. On phones the first is large.
   */
  layout?: "small" | "row";
}

const sizes = {
  small: "(max-width: 1023px) 46vw, 380px",
  row: "(max-width: 1023px) 46vw, 410px",
};

/** Pictures with their captions, all in view. Tap one to open it full screen. */
export function PictureGrid({ shots, layout = "small" }: PictureGridProps) {
  const [open, setOpen] = useState<number | null>(null);
  const stills = shots.filter((shot) => !shot.video);

  return (
    <>
      <ul className={cn("pictures", `is-${layout}`)}>
        {shots.map((shot, index) => (
          <li key={shot.src}>
            {shot.video ? (
              <ClipTile clip={{ ...shot, video: shot.video }} />
            ) : (
              <button
                type="button"
                onClick={() => setOpen(stills.indexOf(shot))}
                aria-label={`Open full size: ${shot.alt}`}
                className="picture cursor-zoom-in"
              >
                <ShotImage
                  shot={shot}
                  sizes={layout === "row" && index === 0 ? "(max-width: 1023px) 94vw, 410px" : sizes[layout]}
                  decorative
                />
              </button>
            )}
            <p className="mt-2 text-[0.9375rem] leading-snug text-paper-muted">{shot.caption}</p>
          </li>
        ))}
      </ul>
      {open !== null && (
        <Lightbox
          items={stills.map(toLightboxItem)}
          index={open}
          onChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
