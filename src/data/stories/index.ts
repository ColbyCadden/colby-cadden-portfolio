import type { Story } from "@/types/story";
import { bearSprayQuickRelease } from "@/data/stories/bear-spray-quick-release";
import { carOriginClassifier } from "@/data/stories/car-origin-classifier";
import { hackathons } from "@/data/stories/hackathons";
import { roboticArm } from "@/data/stories/robotic-arm";
import { ssrtClaw } from "@/data/stories/ssrt-claw";
import { waterborneRescueVessel } from "@/data/stories/waterborne-rescue-vessel";

/** What each project page says and shows. Every project has its own file in this folder. */
export const stories: Story[] = [
  ssrtClaw,
  hackathons,
  roboticArm,
  carOriginClassifier,
  waterborneRescueVessel,
  bearSprayQuickRelease,
];

export function getStory(slug: string): Story | undefined {
  return stories.find((story) => story.slug === slug);
}
