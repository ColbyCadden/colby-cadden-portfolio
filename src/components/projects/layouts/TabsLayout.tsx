"use client";

import { useRef, useState } from "react";
import type { LayoutProps } from "@/components/projects/layouts/types";
import { Facts, MyPart, TechnicalDetails } from "@/components/story/parts";
import { StepMedia } from "@/components/story/StepMedia";
import { cn } from "@/lib/utils";

/** Layout 4. Everything on one screen: pick a part, and the picture and text change in place. */
export function TabsLayout({ story }: LayoutProps) {
  const { steps } = story;
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const choose = (index: number) => {
    setActive(index);
    const tab = tabs.current[index];
    const row = tab?.parentElement;
    if (tab && row)
      row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.clientWidth) / 2, behavior: "smooth" });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const by = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!by) return;
    event.preventDefault();
    const next = (active + by + steps.length) % steps.length;
    choose(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <>
      <div className="wrap one-screen">
        <header className="one-screen-head">
          <h1 className="display text-[clamp(2.75rem,4.6vw,4.5rem)]">{story.title}</h1>
          <p className="mt-3 leading-normal lg:mt-4 lg:text-xl">{story.pitch}</p>
          <MyPart facts={story.facts} className="mt-2 text-base max-lg:hidden lg:mt-4" />
        </header>

        <div
          role="tablist"
          aria-label="Parts of the project"
          onKeyDown={onKeyDown}
          className="one-screen-tabs no-scrollbar"
        >
          {steps.map((step, index) => (
            <button
              key={step.id}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`tab-${step.id}`}
              aria-selected={index === active}
              aria-controls={`panel-${step.id}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => choose(index)}
              className={cn(
                "min-h-11 shrink-0 border px-4 font-semibold whitespace-nowrap transition-colors",
                index === active
                  ? "border-paper bg-paper text-ground"
                  : "border-line text-paper-muted hover:border-paper hover:text-paper",
              )}
            >
              {step.label}
            </button>
          ))}
        </div>

        <div className="one-screen-stage">
          <StepMedia
            key={steps[active].id}
            media={steps[active].media}
            sizes="(max-width: 1023px) 94vw, 58vw"
            preload
          />
        </div>

        <div className="one-screen-text grid">
          {steps.map((step, index) => (
            <div
              key={step.id}
              role="tabpanel"
              id={`panel-${step.id}`}
              aria-labelledby={`tab-${step.id}`}
              inert={index !== active}
              className={cn(
                "col-start-1 row-start-1 transition-opacity duration-200",
                index !== active && "opacity-0",
              )}
            >
              <h2 className="display h-part">{step.title}</h2>
              <p className="mt-2.5 lg:mt-4">{step.text}</p>
              {index === active && <TechnicalDetails step={step} className="mt-2" />}
            </div>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="mt-8 grid gap-x-14 gap-y-8 border-t border-line pt-8 lg:grid-cols-2 lg:pt-12">
          <Facts facts={story.facts} />
          <div>
            <h2 className="display h-item">{story.outcome.title}</h2>
            <p className="mt-2">{story.outcome.text}</p>
          </div>
        </div>
      </div>
    </>
  );
}
