import type { Shot } from "@/types/story";
import { hasWhiteBackground, imageSize } from "@/lib/images";

export type ShotLook = "render" | "chart" | "photo";

/** Renders sit whole on the light backdrop, charts sit whole on dark, photos fill the frame */
export function shotLook(shot: Shot): ShotLook {
  if (shot.fit === "fill") return "photo";
  if (hasWhiteBackground(shot.src)) return "render";
  return shot.fit === "whole" ? "chart" : "photo";
}

export const toLightboxItem = (shot: Shot) => ({ ...shot, ...imageSize(shot.src) });
