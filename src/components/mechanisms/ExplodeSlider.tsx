"use client";

import { useCallback, useEffect, useRef } from "react";
import { Stage } from "@/components/story/Stage";
import type { Drive } from "@/components/story/drive";
import { prefersStill } from "@/components/story/useInView";
import { assetUrl } from "@/lib/asset";

const FRAMES = 55;
const frameUrl = (index: number) =>
  assetUrl(`/images/projects/ssrt-claw/explode/${String(index).padStart(2, "0")}.webp`);

/** Area the parts take up in some of the frames: [frame, left, top, right, bottom] */
const REACH = [
  [0, 287, 305, 1021, 737],
  [7, 23, 305, 1021, 885],
  [15, 23, 170, 1021, 885],
  [25, 23, 150, 1267, 885],
  [32, 23, 22, 1307, 885],
  [54, 23, 22, 1307, 885],
];

/** Keeps the claw as large as it can be while the parts spread out */
function cameraAt(frame: number): number[] {
  const next = Math.max(
    1,
    REACH.findIndex(([at]) => at >= frame),
  );
  const [from, to] = [REACH[next - 1], REACH[next]];
  const t = (frame - from[0]) / (to[0] - from[0]);
  const eased = t * t * (3 - 2 * t);
  return from.slice(1).map((value, k) => value + (to[k + 1] - value) * eased);
}

/** The claw in its working colours. Dragging takes it apart one group of parts at a time. */
export function ExplodeSlider({ drive }: { drive?: Drive }) {
  const view = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const images = useRef<(HTMLImageElement | undefined)[]>([]);
  const target = useRef(0);
  const shown = useRef(0);
  const request = useRef(0);
  const demo = useRef(0);

  const draw = useCallback(() => {
    const element = canvas.current;
    const c = element?.getContext("2d");
    if (!element || !c || element.width === 0) return;
    const position = shown.current * (FRAMES - 1);
    // The closest frame that has arrived
    const wanted = Math.round(position);
    let image: HTMLImageElement | undefined;
    for (let gap = 0; gap < FRAMES && !image; gap++) {
      image = images.current[wanted - gap] ?? images.current[wanted + gap];
    }
    if (!image) return;

    const [left, top, right, bottom] = cameraAt(position);
    const { width, height } = element;
    const scale = Math.min(width / ((right - left) * 1.1), height / ((bottom - top) * 1.1));
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, width, height);
    c.imageSmoothingQuality = "high";
    c.setTransform(
      scale,
      0,
      0,
      scale,
      width / 2 - ((left + right) / 2) * scale,
      height / 2 - ((top + bottom) / 2) * scale,
    );
    c.drawImage(image, 0, 0);
  }, []);

  const move = useCallback(
    (value: number) => {
      target.current = value;
      track.current?.style.setProperty("--share", String(value));
      if (input.current) input.current.value = String(value);
      if (prefersStill()) shown.current = value;
      cancelAnimationFrame(request.current);
      const step = () => {
        const left = target.current - shown.current;
        shown.current = Math.abs(left) < 0.004 ? target.current : shown.current + left * 0.22;
        draw();
        if (shown.current !== target.current) request.current = requestAnimationFrame(step);
      };
      step();
    },
    [draw],
  );

  useEffect(() => {
    const element = view.current;
    const surface = canvas.current;
    if (!element || !surface) return;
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
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        // Coarse frames first, so the slider works straight away
        const order = [...Array(FRAMES).keys()];
        order.filter((i) => i % 6 === 0).forEach(load);
        order.filter((i) => i % 6 !== 0).forEach(load);
      },
      { rootMargin: "900px" },
    );
    near.observe(element);
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      surface.width = Math.round(surface.clientWidth * ratio);
      surface.height = Math.round(surface.clientHeight * ratio);
      draw();
    });
    resize.observe(surface);
    return () => {
      live = false;
      near.disconnect();
      resize.disconnect();
      cancelAnimationFrame(request.current);
      cancelAnimationFrame(demo.current);
    };
  }, [draw]);

  useEffect(() => drive?.follow((progress) => move(Math.min(1, progress * 1.25))), [drive, move]);

  // Comes apart once by itself, so people can see what the slider does
  useEffect(() => {
    const element = view.current;
    if (!element || drive || prefersStill()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let start = 0;
        const tick = (now: number) => {
          start ||= now;
          const t = Math.min(1, (now - start - 500) / 2800);
          if (t > 0) move(t * t * (3 - 2 * t));
          if (t < 1) demo.current = requestAnimationFrame(tick);
        };
        demo.current = requestAnimationFrame(tick);
      },
      { threshold: 0.7 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [drive, move]);

  return (
    <Stage
      backdrop="bay"
      viewRef={view}
      bar={
        <div className="flex w-full items-center gap-4 text-base font-semibold sm:gap-6">
          <span>Assembled</span>
          <div ref={track} className="explode-track">
            <span className="explode-handle" />
            <input
              ref={input}
              type="range"
              min={0}
              max={1}
              step={0.001}
              defaultValue={0}
              onPointerDown={() => cancelAnimationFrame(demo.current)}
              onChange={(event) => {
                cancelAnimationFrame(demo.current);
                move(Number(event.target.value));
              }}
              aria-label="Take the claw apart"
              className="timeline-input"
            />
          </div>
          <span>Exploded</span>
        </div>
      }
    >
      <canvas
        ref={canvas}
        role="img"
        aria-label="CAD model of the V4 claw in blue and grey, coming apart into its fingers, housing, motor, lead screw, moving jaw, carriage, rail and bolts"
        className="on-bay absolute inset-0 h-full w-full"
      />
    </Stage>
  );
}
