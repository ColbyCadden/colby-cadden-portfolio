import type { Project } from "@/types";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectHero } from "@/components/projects/case-study/ProjectHero";
import { ProjectSection, SpecList } from "@/components/projects/case-study/ProjectSection";

export function PortfolioProjectPage({ project }: { project: Project }) {
  return (
    <PageShell>
      <article>
        <ProjectHero
          title={project.title}
          role={project.role}
          image={{ src: project.card.image, alt: project.card.alt, backdrop: "frame" }}
        >
          <p>{project.writeup}</p>
        </ProjectHero>

        <div className="py-4 lg:py-6">
          <ProjectSection
            id="architecture"
            title="Site architecture"
            intro={project.architectureIntro}
            layout="beside"
          >
            <SpecList items={project.specs ?? []} />
          </ProjectSection>
          <ProjectSection id="stack" title="Stack" layout="beside">
            <p>{project.stackSummary ?? project.techStack.join(", ")}</p>
          </ProjectSection>
        </div>
      </article>
    </PageShell>
  );
}
