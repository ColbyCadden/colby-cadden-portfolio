import type { ReactNode } from "react";

/** One part of the About section, with its title beside the content on larger screens */
export function AboutBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-14 border-t border-line pt-8 lg:mt-16 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-x-12 lg:pt-10">
      <h3 className="display h-part mb-6 lg:mb-0">{title}</h3>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
