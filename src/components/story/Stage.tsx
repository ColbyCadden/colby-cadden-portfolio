import type { ReactNode, Ref } from "react";
import { cn } from "@/lib/utils";

interface StageProps {
  /** Light studio backdrop, plain dark panel, or nothing */
  backdrop?: "bay" | "dark" | "none";
  children: ReactNode;
  /** Caption and controls, in a strip under the picture */
  bar?: ReactNode;
  viewRef?: Ref<HTMLDivElement>;
}

/**
 * Every picture, animation and demo sits in one of these: a view with a strip of
 * controls below it. It fills its parent, or takes the shape in --stage-shape.
 */
export function Stage({ backdrop = "none", children, bar, viewRef }: StageProps) {
  return (
    <div className="stage">
      <div
        ref={viewRef}
        className={cn("stage-view", backdrop === "bay" && "bay", backdrop === "dark" && "stage-dark")}
      >
        {children}
      </div>
      {bar && <div className="stage-bar">{bar}</div>}
    </div>
  );
}
