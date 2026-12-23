import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  sizes: string;
}

/** Square picture with the title and one line of text below */
export function ProjectCard({ project, sizes }: ProjectCardProps) {
  const { card } = project;

  return (
    <Link href={`/projects/${project.slug}`} className="group block min-w-0">
      <div className="relative aspect-square overflow-hidden rounded-lg border border-border-subtle bg-surface-base transition-[border-color,box-shadow] duration-500 group-hover:border-border-strong group-hover:shadow-[0_20px_48px_-28px_rgba(0,0,0,0.65)]">
        <Image
          src={card.image}
          alt={card.alt}
          fill
          className={cn(
            "transition-transform duration-500 group-hover:scale-[1.03]",
            card.objectFit === "contain" ? "object-contain" : "object-cover",
          )}
          sizes={sizes}
        />
      </div>
      <h3 className="mt-3 font-display text-lg font-normal leading-snug tracking-[-0.01em] text-text-primary sm:text-xl">
        {project.title}
      </h3>
      <p className="mt-1 text-[13px] leading-relaxed text-text-muted">
        {card.blurb}
      </p>
    </Link>
  );
}
