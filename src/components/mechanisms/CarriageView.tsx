"use client";

import { useCallback, useEffect, useRef } from "react";
import { PlayButton } from "@/components/mechanisms/PlayButton";
import { useGlide } from "@/components/mechanisms/useGlide";
import { Stage } from "@/components/story/Stage";
import { ballsAt, CARRIAGE } from "@/lib/ball-loop";

type Point = [number, number];

/* Fixed camera: 34 degrees round from the rail, looking 32 degrees down */
const TURNED = (34 * Math.PI) / 180;
const DOWN = (32 * Math.PI) / 180;
const [cosA, sinA, cosE, sinE] = [Math.cos(TURNED), Math.sin(TURNED), Math.cos(DOWN), Math.sin(DOWN)];

/** along the rail, out towards the viewer, and up, to a flat picture (all mm) */
const project = (l: number, x: number, z: number): Point => [
  l * cosA + x * sinA,
  -(l * sinA * sinE - x * cosA * sinE + z * cosE),
];
const depth = (l: number, x: number, z: number) => -l * sinA * cosE + x * cosA * cosE + z * sinE;

/* Cross-sections measured off the CAD, right half from the top down: [out, up] */
const RAIL_SIDE: Point[] = [
  [13.9, 0.3],
  [13.9, -10],
  [11.9, -12],
  [11.9, -19],
  [13.9, -21.5],
  [13.9, -25],
];
const SHELL: Point[] = [
  [-22, 10.3],
  [22, 10.3],
  [26, 6.3],
  [26, -16.6],
  [22, -20.6],
  [16, -20.6],
  [12.4, -17.5],
  [12.4, -10.5],
  [14.4, -9],
  [14.4, 0.8],
  [-14.4, 0.8],
  [-14.4, -9],
  [-12.4, -10.5],
  [-12.4, -17.5],
  [-16, -20.6],
  [-22, -20.6],
  [-26, -16.6],
  [-26, 6.3],
];
/** Which way each loop's return row sits from its loaded row: [side, up or down] */
const LOOPS: Point[] = [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
];
const RAIL_SHADES = ["#2b2e31", "#1f2123", "#17191a", "#202224", "#292c2f"];
const TRAVEL = 44;

function ballSprite(core: string, mid: string, edge: string) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 96;
  const c = sprite.getContext("2d")!;
  const fill = c.createRadialGradient(34, 30, 3, 48, 48, 47);
  fill.addColorStop(0, core);
  fill.addColorStop(0.42, mid);
  fill.addColorStop(1, edge);
  c.fillStyle = fill;
  c.beginPath();
  c.arc(48, 48, 47, 0, 7);
  c.fill();
  return sprite;
}

/** The claw's see-through ball carriage riding its rail. "bare" is only the moving picture. */
export function CarriageView({ bare }: { bare?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const sprites = useRef<HTMLCanvasElement[]>([]);
  const position = useRef(0.5);

  const draw = useCallback((next: number) => {
    position.current = next;
    const element = canvas.current;
    const c = element?.getContext("2d");
    if (!element || !c || element.width === 0) return;
    if (sprites.current.length === 0) {
      sprites.current = [
        ballSprite("#fff3d6", "#f0a030", "#6d3f05"),
        ballSprite("#ffffff", "#b4bbc2", "#3d444b"),
      ];
    }

    const { width, height } = element;
    // Show about 124 mm across, less when the space is short
    const scale = Math.min(width / 124, height / 92);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, width, height);
    c.setTransform(scale, 0, 0, scale, width / 2, height * 0.47);
    c.lineJoin = "round";

    const trace = (points: Point[]) => {
      c.beginPath();
      points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.closePath();
    };

    const middle = (next - 0.5) * TRAVEL;
    const balls = ballsAt(next * TRAVEL);
    const drawBalls = (side: number) => {
      LOOPS.filter(([s]) => s === side)
        .flatMap(([s, up]) =>
          balls.map((ball) => {
            const l = middle + ball.x;
            const x = s * (14 + ball.y * 0.956);
            const z = (up > 0 ? 0 : -8.5) + up * ball.y * 0.28;
            return { at: project(l, x, z), depth: depth(l, x, z), loaded: ball.loaded };
          }),
        )
        .sort((a, b) => a.depth - b.depth)
        .forEach(({ at, loaded }) =>
          c.drawImage(sprites.current[loaded ? 0 : 1], at[0] - 2, at[1] - 2, 4, 4),
        );
    };

    // Far balls, then the rail over them, then near balls, then the glass shell
    drawBalls(-1);

    const reach = 260;
    const face = (a: Point, b: Point, shade: string) => {
      trace([project(-reach, ...a), project(reach, ...a), project(reach, ...b), project(-reach, ...b)]);
      c.fillStyle = shade;
      c.fill();
    };
    face([-13.9, 0.3], [13.9, 0.3], "#3d4145");
    RAIL_SIDE.slice(1).forEach((point, i) => face(RAIL_SIDE[i], point, RAIL_SHADES[i]));
    c.lineWidth = 0.22;
    c.strokeStyle = "#6b7177";
    for (const [x, z] of [[-13.9, 0.3], ...RAIL_SIDE]) {
      c.beginPath();
      c.moveTo(...project(-reach, x, z));
      c.lineTo(...project(reach, x, z));
      c.stroke();
    }

    drawBalls(1);

    const front = middle - CARRIAGE / 2;
    const back = middle + CARRIAGE / 2;
    const shell = (from: number, to: number, i: number) => {
      const a = SHELL[i];
      const b = SHELL[(i + 1) % SHELL.length];
      trace([project(from, ...a), project(to, ...a), project(to, ...b), project(from, ...b)]);
    };
    c.fillStyle = "rgba(142,163,185,0.13)";
    for (const i of [0, 1, 2]) {
      shell(front, back, i);
      c.fill();
    }
    trace(SHELL.map((p) => project(front, ...p)));
    c.fillStyle = "rgba(142,163,185,0.2)";
    c.fill();

    c.lineWidth = 0.2;
    c.strokeStyle = "rgba(200,214,228,0.4)";
    for (const l of [front + 9, back - 9, back]) {
      trace(SHELL.map((p) => project(l, ...p)));
      c.stroke();
    }
    SHELL.forEach((p) => {
      c.beginPath();
      c.moveTo(...project(front, ...p));
      c.lineTo(...project(back, ...p));
      c.stroke();
    });
    c.lineWidth = 0.36;
    c.strokeStyle = "rgba(222,232,242,0.95)";
    trace(SHELL.map((p) => project(front, ...p)));
    c.stroke();
  }, []);

  const { figure, input, playing, setPlaying, drag } = useGlide(draw, 13);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(element.clientWidth * ratio);
      element.height = Math.round(element.clientHeight * ratio);
      draw(position.current);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [draw]);

  const surface = (
    <canvas
      ref={canvas}
      aria-hidden
      className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_right,transparent,#000_16%,#000_84%,transparent)]"
    />
  );

  if (bare) {
    return (
      <div ref={figure} className="stage-dark absolute inset-0">
        {surface}
      </div>
    );
  }

  return (
    <Stage
      backdrop="dark"
      viewRef={figure}
      bar={
        <>
          <span className="-mr-2 -ml-3">
            <PlayButton playing={playing} onToggle={() => setPlaying(!playing)} label="the carriage" />
          </span>
          <p className="text-base leading-snug text-paper-muted">
            Orange balls carry the load, silver ones roll back around. Drag to slide it.
          </p>
        </>
      }
    >
      {surface}
      <input
        ref={input}
        type="range"
        min={0}
        max={100}
        step={0.5}
        defaultValue={50}
        onChange={(event) => drag(Number(event.target.value) / 100)}
        aria-label="Slide the ball carriage along its rail"
        className="scrubber absolute inset-0 h-full w-full focus-visible:-outline-offset-3"
      />
    </Stage>
  );
}
