import { AboutBlock } from "@/components/sections/AboutBlock";
import { achievementOptions } from "@/components/achievements";

export function AchievementBlock({ option = 0 }: { option?: number }) {
  const { Section, wide } = achievementOptions[option];
  return (
    <AboutBlock title="Achievements" wide={wide}>
      <Section />
    </AboutBlock>
  );
}
