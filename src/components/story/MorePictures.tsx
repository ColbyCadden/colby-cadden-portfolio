"use client";

import { useState } from "react";
import type { Shot } from "@/types/story";
import { Lightbox } from "@/components/media/Lightbox";
import { ShotImage } from "@/components/story/ShotImage";
import { toLightboxItem } from "@/lib/shots";

/** Small pictures with captions. Tap one to open it full screen. */
export function MorePictures({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className="more-pictures">
        {shots.map((shot, index) => (
          <li key={shot.src}>
            <button
              type="button"
              onClick={() => setOpen(index)}
              aria-label={`Open full size: ${shot.alt}`}
              className="more-picture cursor-zoom-in"
            >
              <ShotImage shot={shot} sizes="(max-width: 1023px) 46vw, 380px" decorative />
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
