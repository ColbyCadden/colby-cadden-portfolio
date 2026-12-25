"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import type { Achievement } from "@/types";
import { cn } from "@/lib/utils";

interface AchievementItemProps {
  achievement: Achievement;
  startOpen?: boolean;
}

/** One award. Phones show the explanation after a tap, bigger screens always show it. */
export function AchievementItem({ achievement, startOpen = false }: AchievementItemProps) {
  const [open, setOpen] = useState(startOpen);
  const { title, subtitle, description, logo } = achievement;

  return (
    <li className="relative flex items-start gap-4 py-3.5 leading-snug first:pt-0 last:pb-0 md:py-5">
      <Image src={logo} alt="" width={56} height={56} className="h-12 w-12 shrink-0 md:h-14 md:w-14" />
      <div className="min-w-0 flex-1">
        <h5 className="font-bold">{title}</h5>
        {subtitle && <p className="mt-0.5 text-base text-paper-muted">{subtitle}</p>}
        {description && <p className={cn("mt-2 text-base", !open && "max-md:hidden")}>{description}</p>}
      </div>
      {description && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="shrink-0 text-paper-muted after:absolute after:inset-0 md:hidden"
        >
          <span className="sr-only">What the {title} is</span>
          <Plus className={cn("mt-0.5 h-5 w-5 transition-[rotate]", open && "rotate-45")} aria-hidden />
        </button>
      )}
    </li>
  );
}
