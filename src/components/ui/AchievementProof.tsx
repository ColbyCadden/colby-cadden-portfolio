import { AchievementItem } from "@/components/ui/AchievementItem";
import type { Achievement } from "@/types";

interface GroupProps {
  title: string;
  items: Achievement[];
  firstOpen?: string;
}

function AchievementGroup({ title, items, firstOpen }: GroupProps) {
  return (
    <div>
      <h4 className="mb-4 font-semibold md:mb-5 text-paper-muted">{title}</h4>
      <ul className="rule-list">
        {items.map((achievement) => (
          <AchievementItem
            key={achievement.id}
            achievement={achievement}
            startOpen={achievement.id === firstOpen}
          />
        ))}
      </ul>
    </div>
  );
}

export function AchievementList({ achievements }: { achievements: Achievement[] }) {
  return (
    <div className="grid gap-12 md:grid-cols-2 md:gap-10">
      <AchievementGroup
        title="Major awards"
        items={achievements.filter((a) => a.tier === "premier")}
        firstOpen={achievements[0].id}
      />
      <AchievementGroup
        title="Certifications & results"
        items={achievements.filter((a) => a.tier === "standard")}
      />
    </div>
  );
}
