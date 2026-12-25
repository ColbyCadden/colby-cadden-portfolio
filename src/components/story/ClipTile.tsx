"use client";

import { Play } from "lucide-react";
import type { Shot } from "@/types/story";
import { useClip } from "@/components/story/useClip";
import { assetUrl } from "@/lib/asset";

/** A small clip in a row of pictures. Press it to pause or play. */
export function ClipTile({ clip }: { clip: Shot & { video: string } }) {
  const { video, playing, toggle, props } = useClip();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`${playing ? "Pause" : "Play"} clip: ${clip.alt}`}
      className="picture is-clip"
    >
      <video
        ref={video}
        src={assetUrl(clip.video)}
        poster={assetUrl(clip.src)}
        className="absolute inset-0 h-full w-full object-cover"
        {...props}
      />
      {!playing && (
        <span className="absolute inset-0 m-auto grid h-12 w-12 place-items-center rounded-full bg-ground/75 text-paper">
          <Play className="h-5 w-5" aria-hidden />
        </span>
      )}
    </button>
  );
}
