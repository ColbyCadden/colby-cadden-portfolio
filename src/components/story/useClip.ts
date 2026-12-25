"use client";

import { useEffect, useRef, useState } from "react";
import { prefersStill, useInView } from "@/components/story/useInView";

/** Plays a silent clip while it's on screen, until someone pauses it */
export function useClip() {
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

  const toggle = () => {
    setStopped(playing);
    if (!playing) video.current?.play();
  };

  const props = {
    muted: true,
    loop: true,
    playsInline: true,
    preload: "none",
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
  };

  return { video, playing, toggle, props };
}
