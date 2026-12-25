import type { Story, StoryStep } from "@/types/story";
import { Fold } from "@/components/story/Fold";
import { BulletList } from "@/components/projects/write-up/lists";
import { cn } from "@/lib/utils";

/** Role, team, dates and tools */
export function Facts({ facts, className }: { facts: Story["facts"]; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-2 gap-x-6 gap-y-5 leading-snug", className)}>
      {facts.map(({ label, value }) => (
        <div key={label}>
          <dt className="text-base text-paper-muted">{label}</dt>
          <dd className="mt-0.5">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The one fact people look for first, where there is no room for all of them */
export function MyPart({ facts, className }: { facts: Story["facts"]; className?: string }) {
  return (
    <p className={cn("leading-snug", className)}>
      <span className="text-paper-muted">{facts[0].label}: </span>
      {facts[0].value}
    </p>
  );
}

/** Numbers and part names, folded away */
export function TechnicalDetails({ step, className }: { step: StoryStep; className?: string }) {
  if (!step.detail) return null;
  return (
    <div className={className}>
      <Fold title="Technical details">
        <BulletList items={step.detail} />
      </Fold>
    </div>
  );
}
