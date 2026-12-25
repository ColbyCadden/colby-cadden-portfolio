import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AboutBlockProps {
  title: string;
  /** Title above the content instead of beside it */
  wide?: boolean;
  children: ReactNode;
}

export function AboutBlock({ title, wide, children }: AboutBlockProps) {
  return (
    <div
      className={cn(
        "mt-14 border-t border-line pt-8 lg:mt-16 lg:pt-10",
        !wide && "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-x-12",
      )}
    >
      <h3 className={cn("display h-part mb-6", !wide && "lg:mb-0")}>{title}</h3>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
