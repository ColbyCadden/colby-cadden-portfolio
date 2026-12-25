"use client";

import { useEffect, useRef, useState } from "react";
import { PlayButton } from "@/components/mechanisms/PlayButton";
import { Stage } from "@/components/story/Stage";
import { assetUrl } from "@/lib/asset";
import { prefersStill, useInView } from "@/components/story/useInView";

/** Short silent clip that loops while it's on screen */
export function Clip({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(video, 0.4);
  const [stopped, setStopped] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    // Browsers may refuse to start a clip on their own, on low battery for example
    if (inView && !stopped && !prefersStill()) element.play().catch(() => {});
    else element.pause();
  }, [inView, stopped]);

  return (
    <Stage
      backdrop="dark"
      bar={
        <>
          <span className="-mr-2 -ml-3">
            <PlayButton
              playing={playing}
              onToggle={() => {
                setStopped(playing);
                if (!playing) video.current?.play();
              }}
              label="the clip"
            />
          </span>
          <p className="text-base leading-snug text-paper-muted">{alt}.</p>
        </>
      }
    >
      <video
        ref={video}
        src={assetUrl(src)}
        poster={assetUrl(poster)}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
      />
    </Stage>
  );
}
