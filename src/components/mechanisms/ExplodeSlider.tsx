"use client";

import { useCallback, useEffect, useRef } from "react";
import { assetUrl } from "@/lib/asset";

const FRAMES = 55;
const WIDTH = 1330;
const HEIGHT = 908;
const frameUrl = (index: number) =>
  assetUrl(`/images/projects/ssrt-claw/explode/${String(index).padStart(2, "0")}.webp`);

/** The claw in its working colours. Dragging takes it apart one group of parts at a time. */
export function ExplodeSlider() {
  const figure = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const images = useRef<(HTMLImageElement | undefined)[]>([]);
  const target = useRef(0);
  const shown = useRef(0);
  const request = useRef(0);

  const draw = useCallback(() => {
    const c = canvas.current?.getContext("2d");
    if (!c) return;
    // The closest frame that has arrived
    const wanted = Math.round(shown.current * (FRAMES - 1));
    for (let gap = 0; gap < FRAMES; gap++) {
      const image = [wanted - gap, wanted + gap].map((i) => images.current[i]).find(Boolean);
      if (!image) continue;
      c.drawImage(image, 0, 0, WIDTH, HEIGHT);
      return;
    }
  }, []);

  const glide = useCallback(() => {
    cancelAnimationFrame(request.current);
    const step = () => {
      const left = target.current - shown.current;
      shown.current = Math.abs(left) < 0.004 ? target.current : shown.current + left * 0.22;
      draw();
      if (shown.current !== target.current) request.current = requestAnimationFrame(step);
    };
    step();
  }, [draw]);

  useEffect(() => {
    const element = figure.current;
    if (!element) return;
    let live = true;
    const load = (index: number) => {
      const image = new Image();
      image.onload = () => {
        if (!live) return;
        images.current[index] = image;
        draw();
      };
      image.src = frameUrl(index);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Coarse frames first, so the slider works straight away
        const order = [...Array(FRAMES).keys()];
        order.filter((i) => i % 6 === 0).forEach(load);
        order.filter((i) => i % 6 !== 0).forEach(load);
      },
      { rootMargin: "900px" },
    );
    observer.observe(element);
    return () => {
      live = false;
      observer.disconnect();
      cancelAnimationFrame(request.current);
    };
  }, [draw]);

  const move = (value: number) => {
    target.current = value;
    figure.current?.style.setProperty("--share", String(value));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) shown.current = value;
    glide();
  };

  return (
    <figure ref={figure} className="bay explode">
      <div className="mx-auto max-w-[62rem] px-4 pt-6 lg:pt-10">
        <canvas
          ref={canvas}
          width={WIDTH}
          height={HEIGHT}
          role="img"
          aria-label="CAD model of the V4 claw in blue and grey, coming apart into its fingers, housing, motor, lead screw, moving jaw, carriage, rail and bolts"
          className="on-bay h-auto w-full"
        />
      </div>
      <div className="mx-auto flex max-w-3xl items-center gap-4 px-5 pt-2 pb-6 font-semibold sm:gap-6 lg:pb-9">
        <span>Assembled</span>
        <div className="explode-track">
          <span className="explode-handle" />
          <input
            type="range"
            min={0}
            max={1}
            step={0.001}
            defaultValue={0}
            onChange={(event) => move(Number(event.target.value))}
            aria-label="Take the claw apart"
            className="timeline-input"
          />
        </div>
        <span>Exploded</span>
      </div>
    </figure>
  );
}
