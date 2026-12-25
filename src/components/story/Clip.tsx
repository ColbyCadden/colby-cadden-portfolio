"use client";

import { PlayButton } from "@/components/mechanisms/PlayButton";
import { Stage } from "@/components/story/Stage";
import { useClip } from "@/components/story/useClip";
import { assetUrl } from "@/lib/asset";

/** Short silent clip that loops while it's on screen */
export function Clip({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const { video, playing, toggle, props } = useClip();

  return (
    <Stage
      backdrop="dark"
      bar={
        <>
          <span className="-mr-2 -ml-3">
            <PlayButton playing={playing} onToggle={toggle} label="the clip" />
          </span>
          <p className="text-base leading-snug text-paper-muted">{alt}.</p>
        </>
      }
    >
      <video
        ref={video}
        src={assetUrl(src)}
        poster={assetUrl(poster)}
        aria-label={alt}
        className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
        {...props}
      />
    </Stage>
  );
}
