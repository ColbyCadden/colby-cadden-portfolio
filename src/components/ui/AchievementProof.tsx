import Image from "next/image";
import type { Achievement } from "@/types";

function AchievementItem({ achievement }: { achievement: Achievement }) {
  return (
    <li className="flex items-start gap-4 py-5 leading-snug first:pt-0 last:pb-0">
      <Image
        src={achievement.logo}
        alt=""
        width={56}
        height={56}
        className="h-14 w-14 shrink-0"
      />
      <div className="min-w-0">
        <h5 className="font-bold">{achievement.title}</h5>
        {achievement.subtitle && (
          <p className="mt-0.5 text-base text-paper-muted">{achievement.subtitle}</p>
        )}
        {achievement.description && <p className="mt-2 text-base">{achievement.description}</p>}
      </div>
    </li>
  );
}

function AchievementGroup({ title, items }: { title: string; items: Achievement[] }) {
  return (
    <div>
      <h4 className="mb-5 font-semibold text-paper-muted">{title}</h4>
      <ul className="rule-list">
        {items.map((achievement) => (
          <AchievementItem key={achievement.id} achievement={achievement} />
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
      />
      <AchievementGroup
        title="Certifications & results"
        items={achievements.filter((a) => a.tier === "standard")}
      />
    </div>
  );
}
