import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projectsContent } from "@/data/content";
import { allProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects, Colby Cadden",
  description: "All of Colby Cadden's engineering, software, and team projects.",
};

export default function ProjectsPage() {
  return (
    <div className="page-shell min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pt-24 pb-16 lg:px-8 lg:pt-28 lg:pb-20">
        <h1 className="font-display text-3xl font-normal tracking-[-0.01em] text-text-primary sm:text-4xl">
          {projectsContent.title}
        </h1>

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-4">
          {allProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ))}
        </div>

        <SiteFooter />
      </main>
    </div>
  );
}
