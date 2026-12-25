import type { More } from "@/types/story";
import { MorePictures } from "@/components/story/MorePictures";
import { cn } from "@/lib/utils";

/** Text, technical points and extra pictures, in that order */
export function MoreContent({ more }: { more: More }) {
  const { text = [], points = [], pictures = [] } = more;

  return (
    <div className="space-y-7 lg:space-y-9">
      {text.length > 0 && (
        <div className="max-w-[52rem] space-y-4">
          {text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}
      {points.length > 0 && (
        <ul
          className={cn(
            "list-outside list-disc space-y-2 pl-5 leading-snug marker:text-gold",
            points.length > 3 && "lg:columns-2 lg:gap-x-14",
          )}
        >
          {points.map((point) => (
            <li key={point} className="break-inside-avoid">
              {point}
            </li>
          ))}
        </ul>
      )}
      {pictures.length > 0 && <MorePictures shots={pictures} />}
    </div>
  );
}
