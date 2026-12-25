"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import { Shuffle } from "lucide-react";
import { Stage } from "@/components/story/Stage";
import { prefersStill, useInView } from "@/components/story/useInView";
import { cars, neighboursOf, ORIGINS, vote } from "@/lib/cars";

/** Same colours and shapes as the project's own plots */
const COLOURS = ["#328ae8", "#00aa8a", "#e06424"];

function Mark({
  origin,
  x,
  y,
  r,
  ...rest
}: { origin: number; x: number; y: number; r: number } & React.SVGProps<SVGPathElement>) {
  const shape = [
    `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`,
    `M${x} ${y - r * 1.2}L${x + r * 1.15} ${y + r * 0.85}H${x - r * 1.15}Z`,
    `M${x - r * 0.88} ${y - r * 0.88}h${r * 1.76}v${r * 1.76}h${-r * 1.76}Z`,
  ][origin];
  return <path d={shape} fill={COLOURS[origin]} {...rest} />;
}

const place = (width: number, height: number) => {
  const box = { left: 30, right: width - 12, top: 14, bottom: height - 30 };
  return cars.map(({ measures: [mpg, , weight] }) => [
    box.left + ((weight - 1500) / 3750) * (box.right - box.left),
    box.bottom - ((mpg - 8) / 40) * (box.bottom - box.top),
  ]);
};

const AllCars = memo(function AllCars({ spots, r }: { spots: number[][]; r: number }) {
  return (
    <g opacity={0.42}>
      {spots.map(([x, y], index) => (
        <Mark key={index} origin={cars[index].origin} x={x} y={y} r={r} />
      ))}
    </g>
  );
});

// Cars to show before anyone touches it: three easy ones, a miss and a tie
const names = [
  "Ford Mustang",
  "Toyota Corolla 1200",
  "Volkswagen Rabbit",
  "Volvo 245",
  "Chevrolet Impala",
  "Saab 99E",
];
const tour = names.map((name) => cars.findIndex((car) => car.name === name)).filter((index) => index >= 0);

/** Tap a car, and the four most similar ones vote on where it's from */
export function Neighbours() {
  const view = useRef<HTMLDivElement>(null);
  const inView = useInView(view, 0.5);
  const [size, setSize] = useState({ width: 360, height: 270 });
  const [chosen, setChosen] = useState(tour[0]);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const element = view.current;
    if (!element) return;
    const observer = new ResizeObserver(() =>
      setSize({ width: Math.max(200, element.clientWidth), height: Math.max(140, element.clientHeight) }),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Goes through a few cars until someone picks their own
  useEffect(() => {
    if (!inView || touched || prefersStill()) return;
    const timer = setInterval(
      () => setChosen((current) => tour[(tour.indexOf(current) + 1) % tour.length]),
      4200,
    );
    return () => clearInterval(timer);
  }, [inView, touched]);

  const { width, height } = size;
  const wide = width > 560;
  const spots = useMemo(() => place(width, height), [width, height]);
  const nearest = useMemo(() => neighboursOf(chosen), [chosen]);
  const { origin, votes } = vote(nearest);
  const car = cars[chosen];
  const right = origin === car.origin;
  const [cx, cy] = spots[chosen];

  const pick = (event: React.PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    let best = 0;
    let away = Infinity;
    spots.forEach(([px, py], index) => {
      const distance = (px - x) ** 2 + (py - y) ** 2;
      if (distance < away) [best, away] = [index, distance];
    });
    setTouched(true);
    setChosen(best);
  };

  return (
    <Stage
      backdrop="dark"
      viewRef={view}
      bar={
        <div className="w-full">
          <ul
            aria-label="The four most similar cars"
            className="grid grid-cols-4 gap-x-2.5 text-[0.9375rem] leading-tight"
          >
            {nearest.map((index) => (
              <li key={index} className="flex min-h-[4.4rem] flex-col gap-1 border-t border-line pt-2">
                <span className="flex items-center gap-1.5 font-semibold">
                  <svg viewBox="0 0 14 14" className="h-3 w-3 shrink-0" aria-hidden>
                    <Mark origin={cars[index].origin} x={7} y={7} r={5.5} />
                  </svg>
                  {ORIGINS[cars[index].origin]}
                </span>
                <span className="line-clamp-2 text-paper-muted [overflow-wrap:anywhere]">
                  {cars[index].name}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between gap-4">
            <p aria-live={touched ? "polite" : "off"} className="min-h-[2.75em] leading-snug">
              <span className="block font-bold">
                {origin === null ? "Split vote. It can't tell." : `${votes} of 4 say ${ORIGINS[origin]}.`}
              </span>
              <span className="text-paper-muted">
                {origin === null
                  ? `It's from ${fromPlace(car.origin)}.`
                  : right
                    ? "Correct."
                    : `Wrong, it's from ${fromPlace(car.origin)}.`}
              </span>
            </p>
            <button
              type="button"
              onClick={() => {
                setTouched(true);
                setChosen(Math.floor(Math.random() * cars.length));
              }}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-line px-3.5 text-base font-semibold transition-colors hover:border-paper"
            >
              <Shuffle className="h-4 w-4" aria-hidden />
              Another car
            </button>
          </div>
        </div>
      }
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        onPointerUp={pick}
        role="img"
        aria-label="392 cars plotted by weight and fuel efficiency. Heavy cars are nearly all American. Light, efficient ones are a mix."
        className="absolute inset-0 h-full w-full cursor-pointer select-none"
      >
        <path d={`M30 10V${height - 30}H${width - 12}`} fill="none" stroke="var(--line)" />
        <g fill="var(--paper-muted)" fontSize={wide ? 15 : 13}>
          <text x={width - 12} y={height - 10} textAnchor="end">
            Heavier
          </text>
          <text x={30} y={height - 10}>
            Lighter
          </text>
          <text transform={`translate(20 ${height - 32}) rotate(-90)`}>Burns fuel</text>
          <text transform="translate(20 14) rotate(-90)" textAnchor="end">
            Saves fuel
          </text>
        </g>
        <AllCars spots={spots} r={wide ? 4 : 2.9} />
        <g stroke="var(--paper)" strokeWidth={1.5} opacity={0.85}>
          {nearest.map((index) => (
            <line key={index} x1={cx} y1={cy} x2={spots[index][0]} y2={spots[index][1]} />
          ))}
        </g>
        {nearest.map((index) => (
          <Mark
            key={index}
            origin={cars[index].origin}
            x={spots[index][0]}
            y={spots[index][1]}
            r={wide ? 6.5 : 5.5}
            stroke="var(--paper)"
            strokeWidth={1.5}
          />
        ))}
        <circle
          key={chosen}
          cx={cx}
          cy={cy}
          r={wide ? 10 : 8.5}
          fill="var(--paper)"
          stroke="#161514"
          strokeWidth={2}
          className="pop"
        />
        <g textAnchor="end">
          <text
            x={width - 14}
            y={wide ? 40 : 30}
            fill="var(--paper)"
            fontSize={wide ? 28 : 21}
            fontFamily="var(--font-heading)"
          >
            {car.year} {car.name}
          </text>
          <text x={width - 14} y={wide ? 64 : 49} fill="var(--paper-muted)" fontSize={wide ? 16 : 13.5}>
            Where is it from?
          </text>
          <Legend x={width - 14} y={wide ? 104 : 78} step={wide ? 26 : 20} size={wide ? 16 : 13.5} />
        </g>
      </svg>
    </Stage>
  );
}

const fromPlace = (origin: number) => (origin === 0 ? "the USA" : ORIGINS[origin]);

function Legend({ x, y, step, size }: { x: number; y: number; step: number; size: number }) {
  return ORIGINS.map((name, origin) => (
    <g key={name}>
      <Mark origin={origin} x={x - 5} y={y + origin * step - size * 0.35} r={size * 0.34} />
      <text x={x - 17} y={y + origin * step} fill="var(--paper)" fontSize={size}>
        {name}
      </text>
    </g>
  ));
}
