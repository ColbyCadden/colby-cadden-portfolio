import Image from "next/image";
import type { Shot } from "@/types/story";
import { shotLook } from "@/lib/shots";
import { cn } from "@/lib/utils";

interface ShotImageProps {
  shot: Shot;
  sizes: string;
  preload?: boolean;
  /** Leave the words to a caption or label next to it */
  decorative?: boolean;
  className?: string;
}

/** One picture filling its box in the way that suits it */
export function ShotImage({ shot, sizes, preload, decorative, className }: ShotImageProps) {
  const look = shotLook(shot);
  return (
    <span
      className={cn(
        "absolute inset-0",
        look === "render" && "bay",
        look === "chart" && "stage-dark",
        className,
      )}
    >
      <Image
        src={shot.src}
        alt={decorative ? "" : shot.alt}
        fill
        preload={preload}
        draggable={false}
        sizes={sizes}
        className={cn(
          look === "photo" ? "object-cover" : "object-contain",
          look === "render" && "on-bay p-[5%]",
          look === "chart" && "p-[2.5%]",
        )}
        style={{ objectPosition: shot.position }}
      />
    </span>
  );
}
