import { cn } from "@/lib/utils";

export function BulletList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("list-outside list-disc space-y-2 pl-5 marker:text-gold", className)}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

interface SpecListProps {
  items: { label: string; value: string }[];
  /** Side by side on wide screens instead of stacked */
  columns?: boolean;
}

export function SpecList({ items, columns }: SpecListProps) {
  if (columns) {
    return (
      <dl className="grid gap-x-8 gap-y-5 border-t border-line pt-5 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
        {items.map((item) => (
          <div key={item.label}>
            <dt className="text-base text-paper-muted">{item.label}</dt>
            <dd className="mt-0.5 leading-snug">{item.value}</dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className="rule-list">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid gap-x-6 py-3 first:pt-0 last:pb-0 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
        >
          <dt className="text-paper-muted">{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
