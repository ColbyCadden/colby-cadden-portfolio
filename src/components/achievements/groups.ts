import { achievements } from "@/data/achievements";
import type { AchievementGroup } from "@/types";

const titles: Record<AchievementGroup, string> = {
  awards: "Scholarships and awards",
  academics: "Academics",
  certificates: "Certificates",
};

export const achievementGroups = (Object.keys(titles) as AchievementGroup[]).map((group) => ({
  id: group,
  title: titles[group],
  items: achievements.filter((achievement) => achievement.group === group),
}));
