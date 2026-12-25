import type { Shot, StepMedia as Media, StoryStep } from "@/types/story";
import { CarriageView } from "@/components/mechanisms/CarriageView";
import { ExplodeSlider } from "@/components/mechanisms/ExplodeSlider";
import { Chain } from "@/components/story/Chain";
import { Clip } from "@/components/story/Clip";
import { Coverage } from "@/components/story/Coverage";
import { Neighbours } from "@/components/story/Neighbours";
import { Shots } from "@/components/story/Shots";
import { Versions } from "@/components/story/Versions";
import type { Drive } from "@/components/story/drive";

interface StepMediaProps {
  media: Media;
  sizes: string;
  preload?: boolean;
  /** How people move between pictures, see Shots */
  motion?: "swipe" | "fade";
  /** Scrolling moves the picture along */
  drive?: Drive;
}

/** The picture, animation or demo that goes with a step */
export function StepMedia({ media, sizes, preload, motion, drive }: StepMediaProps) {
  switch (media.kind) {
    case "shots":
      return (
        <Shots
          shots={media.shots}
          sizes={sizes}
          preload={preload}
          motion={drive ? "fade" : motion}
          drive={drive}
        />
      );
    case "versions":
      return <Versions versions={media.versions} sizes={sizes} drive={drive} />;
    case "explode":
      return <ExplodeSlider drive={drive} />;
    case "carriage":
      return <CarriageView />;
    case "neighbours":
      return <Neighbours />;
    case "coverage":
      return <Coverage drive={drive} />;
    case "video":
      return <Clip src={media.src} poster={media.poster} alt={media.alt} />;
    case "chain":
      return <Chain items={media.items} />;
  }
}

/** One still that stands for a step on a tile or a small button */
export function stepStill(step: StoryStep): Shot | undefined {
  return step.still ?? (step.media.kind === "shots" ? step.media.shots[0] : undefined);
}
