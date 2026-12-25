import type { Shot } from "@/types/story";
import { hasWhiteBackground, imageSize } from "@/lib/gallery-layout";

export type ShotLook = "render" | "chart" | "photo";

/** Renders sit whole on the light backdrop, charts sit whole on dark, photos fill the frame */
export function shotLook(shot: Shot): ShotLook {
  if (hasWhiteBackground(shot.src)) return "render";
  return shot.fit === "whole" ? "chart" : "photo";
}

export const toLightboxItem = (shot: Shot) => ({ ...shot, ...imageSize(shot.src) });
