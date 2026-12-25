import type { StepMedia as Media } from "@/types/story";
import { CarriageView } from "@/components/mechanisms/CarriageView";
import { ExplodeSlider } from "@/components/mechanisms/ExplodeSlider";
import { Chain } from "@/components/story/Chain";
import { Clip } from "@/components/story/Clip";
import { Coverage } from "@/components/story/Coverage";
import { Neighbours } from "@/components/story/Neighbours";
import { PictureGrid } from "@/components/story/PictureGrid";
import { Versions } from "@/components/story/Versions";
import { Shots } from "@/components/story/Shots";

interface StepMediaProps {
  media: Media;
  sizes: string;
}

/** The picture, animation or demo that goes with a part */
export function StepMedia({ media, sizes }: StepMediaProps) {
  switch (media.kind) {
    case "shots":
      return <Shots shots={media.shots} sizes={sizes} />;
    case "pictures":
      return <PictureGrid shots={media.shots} layout={media.layout} />;
    case "versions":
      return <Versions versions={media.versions} sizes={sizes} />;
    case "explode":
      return <ExplodeSlider />;
    case "carriage":
      return <CarriageView />;
    case "neighbours":
      return <Neighbours />;
    case "coverage":
      return <Coverage />;
    case "video":
      return <Clip src={media.src} poster={media.poster} alt={media.alt} />;
    case "chain":
      return <Chain items={media.items} />;
  }
}
