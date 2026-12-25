"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { LayoutProps } from "@/components/projects/layouts/types";
import { createDrive } from "@/components/story/drive";
import { Facts, MyPart } from "@/components/story/parts";
import { StepMedia } from "@/components/story/StepMedia";
import type { StepMedia as Media } from "@/types/story";
import { cn } from "@/lib/utils";

/** How long a step stays on screen, in screen heights of scrolling */
function lengthOf(media: Media): number {
  switch (media.kind) {
    case "explode":
      return 2.1;
    case "versions":
      return 2.2;
    case "shots":
      return 0.75 + media.shots.length * 0.4;
    default:
      return 1.25;
  }
}

/** Layout 3. The picture stays put and changes as you scroll through the text. */
export function PinnedLayout({ story }: LayoutProps) {
  const { steps } = story;
  const sections = useRef<(HTMLElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const drives = useMemo(() => steps.map(() => createDrive()), [steps]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const pinned = stage.current?.getBoundingClientRect();
      if (!pinned) return;
      // Where the text column starts: under the picture on phones, level with it when beside it
      const beside =
        sections.current[0]!.getBoundingClientRect().left >= pinned.right - 1 ||
        sections.current[0]!.getBoundingClientRect().right <= pinned.left + 1;
      const line = beside ? pinned.top + pinned.height * 0.4 : pinned.bottom + 40;
      const view = window.innerHeight - line;
      sections.current.forEach((section, index) => {
        if (!section) return;
        const box = section.getBoundingClientRect();
        if (box.top <= line && box.bottom > line) setActive(index);
        // Runs from when the text settles until the next one starts coming in
        const length = Math.max(1, box.height - view * 0.55);
        drives[index].set(Math.min(1, Math.max(0, (line - box.top) / length)));
      });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [drives]);

  return (
    <>
      <header className="wrap pt-6 pb-7 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-14 lg:pt-14 lg:pb-16">
        <div>
          <p className="font-semibold text-gold">{story.context}</p>
          <h1 className="display mt-2 text-[clamp(3rem,7vw,6.75rem)]">{story.title}</h1>
          <p className="mt-4 text-xl leading-normal lg:mt-6 lg:max-w-[38rem] lg:text-[1.375rem]">
            {story.pitch}
          </p>
          <MyPart facts={story.facts} className="mt-4 lg:hidden" />
        </div>
        <Facts facts={story.facts} className="max-lg:hidden" />
      </header>

      <div className="pin wrap">
        <div ref={stage} className="pin-stage">
          <div className="relative h-full">
            {steps.map((step, index) => (
              <div
                key={step.id}
                inert={index !== active}
                // Only the next and previous ones stay ready, the rest don't need to run
                hidden={Math.abs(index - active) > 1}
                className={cn(
                  "absolute inset-0 transition-opacity duration-300",
                  index !== active && "invisible opacity-0 [transition:opacity_300ms,visibility_0s_300ms]",
                )}
              >
                <StepMedia media={step.media} sizes="(max-width: 1023px) 94vw, 58vw" drive={drives[index]} />
              </div>
            ))}
          </div>
        </div>

        <div className="pin-text">
          {steps.map((step, index) => (
            <section
              key={step.id}
              ref={(element) => {
                sections.current[index] = element;
              }}
              style={{ "--length": lengthOf(step.media) } as React.CSSProperties}
              className="pin-step"
            >
              <div
                className={cn("pin-words transition-opacity duration-300", index !== active && "opacity-50")}
              >
                <h2 className="display h-part">{step.title}</h2>
                <p className="mt-2.5 lg:mt-5">{step.text}</p>
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="wrap pt-6 lg:pt-10">
        <div className="border-t border-line pt-8 lg:grid lg:grid-cols-2 lg:gap-x-14 lg:pt-12">
          <h2 className="display h-part">{story.outcome.title}</h2>
          <p className="mt-3 text-xl leading-normal lg:mt-1">{story.outcome.text}</p>
        </div>
        <Facts facts={story.facts} className="mt-8 border-t border-line pt-6 lg:hidden" />
      </section>
    </>
  );
}
