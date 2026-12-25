import type { ComponentType } from "react";
import { AchievementCards } from "@/components/achievements/AchievementCards";
import { AchievementLines } from "@/components/achievements/AchievementLines";
import { AchievementList } from "@/components/achievements/AchievementList";
import { AchievementSpotlight } from "@/components/achievements/AchievementSpotlight";

/** Versions to choose from. The site uses the first one until Colby picks. */
export const achievementOptions: { name: string; Section: ComponentType; wide?: boolean }[] = [
  { name: "Spotlight", Section: AchievementSpotlight },
  { name: "List", Section: AchievementList },
  { name: "Cards", Section: AchievementCards, wide: true },
  { name: "Names", Section: AchievementLines },
];
