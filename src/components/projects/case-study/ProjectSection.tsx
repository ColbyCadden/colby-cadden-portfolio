import { cn } from "@/lib/utils";

interface ProjectSectionProps {
  id: string;
  title: string;
  intro?: string;
  /** Text sections sit beside their heading. Picture sections run full width below it. */
  layout?: "beside" | "below";
  children: React.ReactNode;
}

export function ProjectSection({ id, title, intro, layout = "below", children }: ProjectSectionProps) {
  const beside = layout === "beside";

  return (
    <section
      id={id}
      className={cn(
        "wrap py-10 lg:py-14",
        beside && "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-14",
      )}
    >
      <div className={cn("mb-6 lg:mb-8", beside && "lg:mb-0")}>
        <h2 className="display h-part">{title}</h2>
        {intro && <p className="mt-2 text-paper-muted">{intro}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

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
