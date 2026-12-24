"use client";

import Image from "next/image";
import {
  Award,
  ChartLine,
  GraduationCap,
  Languages,
  Medal,
  Star,
  TrendingUp,
  Trophy,
  University,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Achievement, AchievementIcon } from "@/types";
import { cn } from "@/lib/utils";

const icons: Record<AchievementIcon, LucideIcon> = {
  graduation: GraduationCap,
  medal: Medal,
  university: University,
  award: Award,
  trophy: Trophy,
  chart: ChartLine,
  star: Star,
  languages: Languages,
  economics: TrendingUp,
  leadership: Users,
};

interface AchievementProofProps {
  achievement: Achievement;
}

export function AchievementProof({ achievement }: AchievementProofProps) {
  const isPremier = achievement.tier === "premier";
  const Icon = icons[achievement.icon];

  return (
    <article
      className={cn(
        "flex items-start gap-4 py-4",
        isPremier && "border-l-2 border-accent-blue/30 pl-4",
      )}
    >
      {achievement.logo ? (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white/95 p-1.5">
          <Image
            src={achievement.logo}
            alt=""
            width={48}
            height={48}
            className="max-h-full w-full object-contain"
          />
        </div>
      ) : (
        <div
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-border-strong bg-surface-elevated",
            isPremier ? "text-accent-gold" : "text-accent-cyan",
          )}
        >
          <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
        </div>
      )}
      <div className="min-w-0">
        <h4
          className={cn(
            "font-medium text-text-primary",
            isPremier ? "text-[15px]" : "text-sm",
          )}
        >
          {achievement.title}
        </h4>
        {achievement.subtitle && (
          <p className="mt-1 text-[13px] text-text-muted">{achievement.subtitle}</p>
        )}
        {achievement.description && (
          <p className="mt-2 text-[13px] leading-relaxed text-text-subtle">
            {achievement.description}
          </p>
        )}
        {achievement.proofImage && (
          <div className="mt-3 overflow-hidden rounded-md ring-1 ring-border-subtle">
            <Image
              src={achievement.proofImage}
              alt={`${achievement.title} certificate`}
              width={480}
              height={320}
              className="h-auto w-full max-w-[220px] object-cover"
            />
          </div>
        )}
      </div>
    </article>
  );
}

interface AchievementListProps {
  achievements: Achievement[];
}

export function AchievementList({ achievements }: AchievementListProps) {
  const premier = achievements.filter((a) => a.tier === "premier");
  const standard = achievements.filter((a) => a.tier === "standard");

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div className="space-y-1 divide-y divide-border-subtle">
        <p className="pb-3 text-[13px] font-medium text-text-muted">
          Major awards
        </p>
        {premier.map((achievement) => (
          <AchievementProof key={achievement.id} achievement={achievement} />
        ))}
      </div>
      <div className="space-y-1 divide-y divide-border-subtle">
        <p className="pb-3 text-[13px] font-medium text-text-muted">
          Certifications &amp; results
        </p>
        {standard.map((achievement) => (
          <AchievementProof key={achievement.id} achievement={achievement} />
        ))}
      </div>
    </div>
  );
}
