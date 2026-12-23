"use client";

import { motion } from "framer-motion";
import { heroContent } from "@/data/content";
import { animationConfig } from "@/config/animation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { HeroPortraitFrame } from "@/components/sections/HeroPortraitFrame";

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const motionEnabled =
    animationConfig.scrollReveals &&
    !(animationConfig.reducedMotionFallback && reducedMotion);

  const fade = (delay: number) =>
    motionEnabled
      ? {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.55,
            ease: [0.25, 0.1, 0.25, 1] as const,
            delay,
          },
        }
      : // Keep the end state: the server renders the hero hidden, so it must still be shown
        { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } };

  const programsLine = heroContent.programs.join(" + ");

  return (
    <section id="home" className="border-b border-border-subtle pt-28 pb-12 lg:pt-32 lg:pb-14">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-row items-start justify-between gap-5 sm:items-center sm:gap-12">
          <motion.div {...fade(0)} className="min-w-0 flex-1">
            <h1 className="font-display text-[2rem] font-normal leading-[1.05] uppercase tracking-[0.03em] text-text-primary sm:text-[2.65rem] lg:text-[3.6rem]">
              {heroContent.name}
            </h1>

            <div className="mt-5 h-px w-12 bg-border-strong lg:mt-6 lg:w-24" />

            <p className="mt-5 text-[15px] leading-relaxed text-text-muted lg:mt-6 lg:text-[17px]">
              {programsLine}
              <span className="mx-2 text-text-subtle">·</span>
              {heroContent.school}
            </p>

            <p className="mt-3 font-display text-lg leading-snug text-text-primary sm:text-xl lg:text-2xl">
              {heroContent.distinction}
            </p>
          </motion.div>

          <motion.div
            {...fade(0.08)}
            className="flex shrink-0 justify-end"
          >
            <HeroPortraitFrame
              src={heroContent.portrait}
              alt="Portrait of Colby Cadden"
            />
          </motion.div>
        </div>

        <motion.div
          {...fade(0.14)}
          className="mt-8 border-t border-border-subtle pt-7 lg:mt-10 lg:pt-8"
        >
          <p className="text-[16px] leading-relaxed text-text-muted sm:text-[17px]">
            {heroContent.intro}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
