"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeMoreProjects, homeProjectPreviews } from "@/data/projects";
import { projectsContent } from "@/data/content";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/Reveal";

export function ProjectsSection() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section id="projects" ref={ref} className="relative border-t border-border-subtle pt-8 lg:pt-10">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <FadeIn>
          <Link
            href={projectsContent.href}
            aria-label={projectsContent.viewAllLabel}
            className="group inline-flex items-center gap-3 rounded-[5px] border border-border-strong px-4 py-2 transition-colors hover:border-accent-blue/30 hover:bg-surface-elevated"
          >
            <SectionHeading title={projectsContent.title} />
            <ArrowRight className="h-5 w-5 text-text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-text-primary" />
          </Link>
        </FadeIn>

        <div className="pt-8 lg:pt-10">
          {homeProjectPreviews.map((project, index) => (
            <ProjectPreview key={project.slug} project={project} index={index} />
          ))}
        </div>

        <FadeIn className="grid grid-cols-2 gap-x-4 gap-y-8 border-t border-border-subtle py-14 md:grid-cols-4 md:gap-x-5 lg:gap-x-6 lg:py-20">
          {homeMoreProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          ))}
          <Link
            href={projectsContent.href}
            className="group flex aspect-square flex-col justify-between rounded-lg border border-border-strong bg-surface-elevated p-4 transition-colors hover:border-accent-blue/30 hover:bg-surface-card sm:p-5"
          >
            <ArrowRight className="h-5 w-5 self-end text-text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-text-primary" />
            <span className="font-display text-xl leading-tight tracking-[-0.01em] text-text-primary sm:text-2xl">
              {projectsContent.viewAllLabel}
            </span>
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
