"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Slides a mechanism slowly back and forth until someone drags it or pauses it.
 * It only runs while on screen, and stays still for people who prefer less motion.
 */
export function useGlide(draw: (position: number) => void, seconds: number) {
  const figure = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const phase = useRef(0.3);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = figure.current;
    if (!element) return;
    draw((1 - Math.cos(phase.current * 2 * Math.PI)) / 2);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, [draw]);

  useEffect(() => {
    if (!playing || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      if (last) phase.current += Math.min(now - last, 50) / 1000 / seconds;
      last = now;
      const position = (1 - Math.cos(phase.current * 2 * Math.PI)) / 2;
      draw(position);
      if (input.current) input.current.value = String(position * 100);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [draw, playing, seconds, visible]);

  /** Follow the person's hand, and carry on from there if they press play again */
  const drag = useCallback(
    (position: number) => {
      setPlaying(false);
      phase.current = Math.acos(1 - 2 * position) / (2 * Math.PI);
      draw(position);
    },
    [draw],
  );

  return { figure, input, playing, setPlaying, drag };
}
