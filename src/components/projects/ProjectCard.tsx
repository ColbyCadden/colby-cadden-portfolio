import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  sizes: string;
  /** Smaller text for narrow cards, with the blurb hidden on phones */
  compact?: boolean;
  /** Shape of the picture, square by default */
  pictureClass?: string;
  preload?: boolean;
  /** Heading level that fits the page outline */
  heading?: "h2" | "h3";
}

/** Picture with the title and one line of text below */
export function ProjectCard({
  project,
  sizes,
  compact,
  pictureClass = "aspect-square",
  preload,
  heading: Heading = "h3",
}: ProjectCardProps) {
  const { card } = project;

  return (
    <Link href={`/projects/${project.slug}`} className="group block min-w-0">
      <div
        className={cn(
          "relative overflow-hidden",
          card.backdrop === "bay" ? "bay" : "bg-raised",
          card.objectFit === "contain" && "bg-ground outline-1 -outline-offset-1 outline-line",
          pictureClass,
        )}
      >
        {card.secondImage && (
          <div className="absolute inset-0 bottom-1/2">
            <Image
              src={card.secondImage}
              alt={card.secondAlt ?? ""}
              fill
              preload={preload}
              className="object-cover"
              style={{ objectPosition: card.secondPosition }}
              sizes={sizes}
            />
          </div>
        )}
        <div className={cn("absolute inset-0", card.secondImage && "top-1/2")}>
          <Image
            src={card.image}
            alt={card.alt}
            fill
            preload={preload}
            className={cn(
              card.objectFit === "contain" && "object-contain p-[4%]",
              card.backdrop === "bay" && "on-bay",
              card.backdrop === "bay" && card.objectFit !== "cover"
                ? "object-contain p-[5%]"
                : card.objectFit !== "contain" && "object-cover",
            )}
            style={{ objectPosition: card.position }}
            sizes={sizes}
          />
        </div>
      </div>
      <Heading className={cn("display mt-4", compact ? "text-xl sm:text-3xl" : "h-item sm:text-4xl")}>
        <span className="decoration-2 underline-offset-[0.15em] group-hover:underline">
          {project.title}
        </span>
      </Heading>
      <p
        className={cn(
          "mt-1.5 leading-snug text-paper-muted",
          compact && "hidden sm:block",
        )}
      >
        {card.blurb}
      </p>
    </Link>
  );
}
