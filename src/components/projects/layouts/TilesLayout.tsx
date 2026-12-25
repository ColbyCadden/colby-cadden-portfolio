"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import type { LayoutProps } from "@/components/projects/layouts/types";
import { CarriageView } from "@/components/mechanisms/CarriageView";
import { ChainIcons } from "@/components/story/Chain";
import { Facts, MyPart, TechnicalDetails } from "@/components/story/parts";
import { ShotImage } from "@/components/story/ShotImage";
import { StepMedia, stepStill } from "@/components/story/StepMedia";
import type { StoryStep } from "@/types/story";

/** Layout 5. A board of pictures. Tap one to open it with its short explanation. */
export function TilesLayout({ story }: LayoutProps) {
  const { steps } = story;
  const [open, setOpen] = useState<number | null>(null);

  // The phone's back button closes the open picture instead of leaving the page
  useEffect(() => {
    const onPop = () => setOpen(null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const openStep = (index: number) => {
    window.history.pushState(null, "");
    setOpen(index);
  };
  const close = useCallback(() => window.history.back(), []);

  return (
    <div className="wrap pt-6 lg:pt-14">
      <header className="lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-14">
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

      <ul className="board" data-count={steps.length}>
        {steps.map((step, index) => (
          <li key={step.id}>
            <button
              type="button"
              onClick={() => openStep(index)}
              className="group flex h-full w-full flex-col text-left"
            >
              <span className="board-picture">
                <TilePicture step={step} large={index === 0} />
              </span>
              <span className="flex items-center justify-between gap-2 pt-2.5">
                <span className="display text-[1.6rem] decoration-1 underline-offset-[0.15em] group-hover:underline lg:text-3xl">
                  {step.label}
                </span>
                <Plus
                  className="h-5 w-5 shrink-0 text-paper-muted transition-colors group-hover:text-paper"
                  aria-hidden
                />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <section className="mt-10 border-t border-line pt-8 lg:mt-14 lg:grid lg:grid-cols-2 lg:gap-x-14 lg:pt-12">
        <h2 className="display h-part">{story.outcome.title}</h2>
        <p className="mt-3 text-xl leading-normal lg:mt-1">{story.outcome.text}</p>
      </section>
      <Facts facts={story.facts} className="mt-8 border-t border-line pt-6 lg:hidden" />

      {open !== null && <Sheet steps={steps} index={open} onChange={setOpen} onClose={close} />}
    </div>
  );
}

function TilePicture({ step, large }: { step: StoryStep; large: boolean }) {
  if (step.media.kind === "carriage") return <CarriageView bare />;
  if (step.media.kind === "chain") return <ChainIcons />;
  const still = stepStill(step);
  return (
    still && (
      <ShotImage
        shot={still}
        decorative
        preload={large}
        sizes={large ? "(max-width: 1023px) 94vw, 620px" : "(max-width: 1023px) 46vw, 310px"}
      />
    )
  );
}

interface SheetProps {
  steps: StoryStep[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const control =
  "inline-flex min-h-12 min-w-0 flex-1 items-center gap-2 px-3 font-semibold transition-colors hover:bg-raised disabled:opacity-30";

function Sheet({ steps, index, onChange, onClose }: SheetProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const step = steps[index];

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    const root = document.documentElement;
    const { overflow } = root.style;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [index]);

  return (
    <dialog
      ref={dialog}
      aria-label={step.label}
      onCancel={(event) => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="sheet"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-line py-1 pr-1 pl-5">
          <p className="font-semibold">
            {step.label}
            <span className="ml-3 font-normal text-paper-muted tabular-nums">
              {index + 1} of {steps.length}
            </span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-12 w-12 place-items-center hover:bg-raised"
          >
            <X className="h-6 w-6" aria-hidden />
          </button>
        </div>

        <div ref={body} key={step.id} className="sheet-body">
          <div className="sheet-media">
            <StepMedia media={step.media} sizes="(max-width: 1023px) 94vw, 60vw" />
          </div>
          <div className="sheet-text">
            <h2 className="display h-part">{step.title}</h2>
            <p className="mt-2.5 lg:mt-5">{step.text}</p>
            <TechnicalDetails step={step} className="mt-3" />
          </div>
        </div>

        <div className="flex border-t border-line">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onChange(index - 1)}
            className={control}
          >
            <ChevronLeft className="h-5 w-5 shrink-0" aria-hidden />
            <span className="truncate">{steps[index - 1]?.label ?? "Back"}</span>
          </button>
          <button
            type="button"
            disabled={index === steps.length - 1}
            onClick={() => onChange(index + 1)}
            className={`${control} justify-end border-l border-line`}
          >
            <span className="truncate">{steps[index + 1]?.label ?? "Next"}</span>
            <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
          </button>
        </div>
      </div>
    </dialog>
  );
}
