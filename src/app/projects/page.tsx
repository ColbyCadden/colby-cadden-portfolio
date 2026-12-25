import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projectsContent } from "@/data/content";
import { allProjects } from "@/data/projects";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Projects, Colby Cadden",
  description: "All of Colby Cadden's engineering, software, and team projects.",
  alternates: { canonical: "/projects" },
};

/** Column spans on a 12-column grid. Each row adds up to 12. */
const spans = [7, 5, 5, 7, 7, 5];

export default function ProjectsPage() {
  return (
    <PageShell>
      <div className="wrap pt-8 pb-20 lg:pt-12 lg:pb-28">
        <h1 className="display text-[clamp(4.5rem,11vw,10rem)]">{projectsContent.title}</h1>

        <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-9 md:grid-cols-12 md:gap-x-6 md:gap-y-12 lg:mt-10 lg:gap-x-8 lg:gap-y-16">
          {allProjects.map((project, index) => {
            const span = spans[index] ?? 6;
            // Phones show the first two large and the rest in pairs
            const large = index < 2;
            return (
              <div
                key={project.slug}
                className={cn("min-w-0 md:[grid-column:var(--span)]", large && "max-md:col-span-2")}
                style={{ "--span": `span ${span}` } as React.CSSProperties}
              >
                <ProjectCard
                  project={project}
                  heading="h2"
                  preload={large}
                  compact={!large}
                  sizes={`(max-width: 767px) ${large ? 94 : 46}vw, ${Math.ceil((span / 12) * 94)}vw`}
                  pictureClass={cn("md:aspect-auto md:h-[clamp(20rem,36vw,31rem)]", large ? "aspect-[4/3]" : "aspect-square")}
                />
              </div>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
