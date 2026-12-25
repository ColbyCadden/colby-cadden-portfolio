import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface FoldProps {
  id?: string;
  title: string;
  size?: "small" | "large";
  children: ReactNode;
}

/** Heading that opens to show more */
export function Fold({ id, title, size = "small", children }: FoldProps) {
  const large = size === "large";
  return (
    <details id={id} className={cn("fold", large && "border-t border-line")}>
      <summary
        className={cn("flex min-h-11 cursor-pointer items-center gap-3", large && "justify-between py-4")}
      >
        {large ? (
          <h3 className="display h-item sm:text-3xl">{title}</h3>
        ) : (
          <span className="font-semibold underline decoration-paper/40 decoration-2 underline-offset-[0.3em]">
            {title}
          </span>
        )}
        <Plus
          className={cn("fold-sign shrink-0 text-paper-muted", large ? "h-6 w-6" : "h-5 w-5")}
          aria-hidden
        />
      </summary>
      <div className={large ? "pt-3 pb-10 lg:pt-5 lg:pb-14" : "pt-2 pb-1"}>{children}</div>
    </details>
  );
}
