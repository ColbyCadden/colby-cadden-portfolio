import type { CaseStudyContent, DevelopmentVersion, ProcessBlock } from "@/types/case-study";
import { Gallery } from "@/components/media/Gallery";
import { BulletList, ProjectSection } from "@/components/projects/case-study/ProjectSection";
import { VersionTimeline } from "@/components/projects/case-study/VersionTimeline";
import type { PageSection } from "@/components/projects/case-study/CaseStudyPage";

function DevelopmentPanel({ version }: { version: DevelopmentVersion }) {
  const columns = [
    { title: "What changed", items: version.changes },
    { title: "What improved", items: version.improvements },
    { title: "Issues", items: version.issues, issue: true },
  ];

  return (
    <>
      <h3 className="display h-part mb-5 lg:mb-7">{version.title}</h3>
      <Gallery images={version.images} desktopRatio={3.2} />
      <p className="mt-6 text-xl leading-normal lg:mt-8">{version.summary}</p>
      <div className="mt-6 grid gap-x-10 gap-y-7 md:grid-cols-3">
        {columns.map(({ title, items, issue }) => (
          <div key={title}>
            <h3 className={issue ? "mb-2 font-bold text-red-on-dark" : "mb-2 font-bold"}>{title}</h3>
            <BulletList items={items} />
          </div>
        ))}
      </div>
      <p className="mt-7 border-t border-line pt-5">
        <span className="font-bold">Design lesson: </span>
        {version.lesson}
      </p>
    </>
  );
}

function ProcessContent({ block, outcome }: { block: ProcessBlock; outcome?: string }) {
  return (
    <div className="space-y-12">
      {block.bullets && <BulletList items={block.bullets} />}
      {block.images && <Gallery images={block.images} showCaptions desktopRatio={3.6} />}
      {block.imageGroups?.map((group) => (
        <div key={group.id}>
          <h3 className="mb-4 text-xl font-bold">{group.title}</h3>
          <Gallery images={group.images} desktopRatio={group.id.startsWith("design") ? 4.7 : 3} />
          {group.bullets && <BulletList items={group.bullets} className="mt-5 gap-x-14 lg:columns-2" />}
        </div>
      ))}
      {outcome && (
        <p className="border-t border-line pt-5">
          <span className="font-bold">Outcome: </span>
          {outcome}
        </p>
      )}
    </div>
  );
}

/** Sections for projects told through design, build, testing and a development timeline */
export function vesselSections(content: CaseStudyContent): PageSection[] {
  const { sections, overviewImages, processBlocks = [], developmentVersions = [], logbook } = content;
  const objective = sections.find((s) => s.id === "engineering-problem");
  const list: PageSection[] = [];

  if (objective) {
    list.push({
      id: "objective",
      title: objective.label,
      content: (
        <ProjectSection id="objective" title={objective.label} intro={objective.body}>
          <Gallery images={overviewImages ?? []} desktopRatio={4} />
        </ProjectSection>
      ),
    });
  }

  for (const block of processBlocks) {
    list.push({
      id: block.id,
      title: block.title,
      content: (
        <ProjectSection id={block.id} title={block.title} intro={block.intro}>
          <ProcessContent
            block={block}
            outcome={block.id === "testing-validation" ? logbook?.statusNote : undefined}
          />
        </ProjectSection>
      ),
    });
  }

  if (developmentVersions.length > 0) {
    list.push({
      id: "timeline",
      title: "Development timeline",
      content: (
        <ProjectSection
          id="timeline"
          title="Development timeline"
          intro="Four major iterations from concept sketch to pool-validated prototype."
        >
          <VersionTimeline
            label="Versions"
            stops={developmentVersions.map(({ id, label, title }) => ({ id, version: label, title }))}
            panels={developmentVersions.map((version) => (
              <DevelopmentPanel key={version.id} version={version} />
            ))}
          />
        </ProjectSection>
      ),
    });
  }

  return list;
}
