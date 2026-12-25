"use client";

import type { ReactNode } from "react";
import type { Story } from "@/types/story";
import { useMore } from "@/components/story/MoreButton";
import { ShotImage } from "@/components/story/ShotImage";

/** Top of a project page: the main picture, what it is, and "More" */
export function Intro({ story, more }: { story: Story; more?: ReactNode }) {
  const { place, button, wrap } = useMore("intro");

  return (
    <header ref={place}>
      <div className="hero">
        <div className="hero-picture">
          <ShotImage shot={story.cover} sizes="100vw" preload />
        </div>
        <div className="hero-words">
          <p className="font-semibold text-gold">{story.context}</p>
          <h1 className="display mt-2 text-[clamp(3rem,5.6vw,5.5rem)]">{story.title}</h1>
          <p className="mt-3.5 text-lg leading-[1.45] lg:mt-6 lg:text-[1.375rem] lg:leading-normal">
            {story.intro}
          </p>
          {more && <div className="mt-5 lg:mt-7">{button}</div>}
        </div>
      </div>
      {more && <div className="wrap">{wrap(more)}</div>}
    </header>
  );
}
