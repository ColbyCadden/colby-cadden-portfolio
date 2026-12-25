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
const spans = [7, 5, 5, 7, 4, 4, 4];
const spanClass: Record<number, string> = {
  4: "md:col-span-4",
  5: "md:col-span-5",
  7: "md:col-span-7",
  12: "md:col-span-12",
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <div className="wrap pt-8 pb-20 lg:pt-12 lg:pb-28">
        <h1 className="display text-[clamp(4.5rem,11vw,10rem)]">{projectsContent.title}</h1>

        <div className="mt-8 grid gap-x-4 gap-y-12 md:grid-cols-12 md:gap-x-6 lg:mt-10 lg:gap-x-8 lg:gap-y-16">
          {allProjects.map((project, index) => {
            const span = spans[index] ?? 4;
            return (
              <div key={project.slug} className={cn("min-w-0", spanClass[span])}>
                <ProjectCard
                  project={project}
                  heading="h2"
                  preload={index < 2}
                  sizes={`(max-width: 767px) 94vw, ${Math.ceil((span / 12) * 94)}vw`}
                  pictureClass={
                    span === 4
                      ? "aspect-square"
                      : "aspect-[4/3] md:aspect-auto md:h-[clamp(20rem,36vw,31rem)]"
                  }
                />
              </div>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
