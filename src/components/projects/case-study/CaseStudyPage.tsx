import type { CaseStudyContent, VersionEntry } from "@/types/case-study";
import { PageShell } from "@/components/layout/PageShell";
import { Gallery } from "@/components/media/Gallery";
import { CarriageView } from "@/components/mechanisms/CarriageView";
import { ExplodeSlider } from "@/components/mechanisms/ExplodeSlider";
import { ProjectHero } from "@/components/projects/case-study/ProjectHero";
import {
  BulletList,
  ProjectSection,
  SpecList,
} from "@/components/projects/case-study/ProjectSection";
import { VersionTimeline } from "@/components/projects/case-study/VersionTimeline";
import { vesselSections } from "@/components/projects/case-study/VesselSections";
import { getProjectBySlug } from "@/data/projects";
import { imageSize } from "@/lib/gallery-layout";

export interface PageSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

function Paragraphs({ text }: { text: string }) {
  return (
    <div className="space-y-4">
      {text.split("\n\n").map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

function VersionPanel({ version }: { version: VersionEntry }) {
  const [cover, ...rest] = version.gallery ?? [];
  // Wide pictures get more room than tall ones, at about the same height
  const { width, height } = imageSize(cover?.src ?? "");
  const coverWidth = `${Math.round(Math.min((width / height) * 440, 660))}px`;

  return (
    <>
      <div
        className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,var(--cover))_minmax(0,1fr)] lg:items-center"
        style={{ "--cover": coverWidth } as React.CSSProperties}
      >
        {cover && <Gallery images={[cover]} fill />}
        <div>
          <h3 className="display h-part">{version.title}</h3>
          <BulletList items={version.bullets} className="mt-5" />
        </div>
      </div>
      {rest.length > 0 && (
        <div className="mt-6 lg:mt-8">
          <Gallery images={rest} desktopRatio={4.2} />
        </div>
      )}
      {version.spec && (
        <div className="mt-8 lg:mt-10">
          <SpecList items={version.spec} columns />
        </div>
      )}
    </>
  );
}

/** Turns the project data into page sections, in reading order */
function buildSections(content: CaseStudyContent): PageSection[] {
  const { analysisSections = [], versions, sections, storySections = [], visuals } = content;
  const list: PageSection[] = [];

  for (const { id, label, body, bullets, figure } of analysisSections) {
    const text = body ? <Paragraphs text={body} /> : bullets && <BulletList items={bullets} />;
    const picture = figure && <Gallery images={[figure]} showCaptions maxHeight={1200} />;

    list.push({
      id,
      title: label,
      content: (
        <ProjectSection id={id} title={label} layout={text && picture ? "below" : "beside"}>
          {text && picture ? (
            <div className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              {text}
              {picture}
            </div>
          ) : (
            (text ?? picture)
          )}
        </ProjectSection>
      ),
    });
  }

  for (const section of sections.filter((s) => s.id !== "cad-fabrication" && !s.bullets)) {
    list.push(textSection(section.id, section.label, section.body));
  }

  if (versions.length > 0) {
    list.push({
      id: "timeline",
      title: "Version timeline",
      content: (
        <ProjectSection id="timeline" title="Version timeline">
          <VersionTimeline
            label="Version"
            stops={versions}
            panels={versions.map((version) => (
              <VersionPanel key={version.id} version={version} />
            ))}
          />
        </ProjectSection>
      ),
    });
  }

  if (content.explodedView) {
    list.push({
      id: "exploded",
      title: "Exploded view",
      content: (
        <ProjectSection id="exploded" title="Exploded view" intro={content.explodedView}>
          <ExplodeSlider />
        </ProjectSection>
      ),
    });
  }

  const bulletSections = sections.filter((s) => s.bullets);
  if (bulletSections.length > 0) {
    list.unshift(
      ...bulletSections.map(({ id, label, bullets = [] }) => ({
        id,
        title: label,
        content: (
          <ProjectSection key={id} id={id} title={label} layout="beside">
            <BulletList items={bullets} />
          </ProjectSection>
        ),
      })),
    );
  }

  const build = sections.find((s) => s.id === "cad-fabrication");
  const video = visuals.find((asset) => asset.type === "video");
  const buildSection: PageSection | undefined = build && {
    id: "the-build",
    title: "The build",
    content: video ? (
      <ProjectSection id="the-build" title="The build">
        <div className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <figure>
            <video
              src={video.src}
              poster={video.poster}
              controls
              muted
              playsInline
              preload="none"
              aria-label={video.alt}
              className="aspect-[9/10] w-full bg-raised object-cover"
            />
            <figcaption className="mt-2.5 text-base text-paper-muted">{video.alt}</figcaption>
          </figure>
          <Paragraphs text={build.body ?? ""} />
        </div>
      </ProjectSection>
    ) : (
      <ProjectSection id="the-build" title="The build" layout="beside">
        <Paragraphs text={build.body ?? ""} />
      </ProjectSection>
    ),
  };

  if (buildSection && !content.buildBeforeStory) list.push(buildSection);

  for (const story of storySections) {
    if (buildSection && story.id === content.buildBeforeStory) list.push(buildSection);
    list.push({
      id: story.id,
      title: story.title,
      content: (
        <ProjectSection id={story.id} title={story.title} intro={story.intro}>
          {story.interactive === "ball-carriage" && <CarriageView />}
          <Gallery
            images={story.images}
            showCaptions={story.showCaptions}
            desktopRatio={story.largeImages ? 2.7 : 3.4}
          />
        </ProjectSection>
      ),
    });
  }

  if (content.v3Direction.focus.length > 0) {
    const { label, focus } = content.v3Direction;
    list.push({
      id: "next",
      title: label,
      content: (
        <ProjectSection id="next" title={label} layout="beside">
          <BulletList items={focus} />
        </ProjectSection>
      ),
    });
  }

  return list;
}

function textSection(id: string, title: string, body = ""): PageSection {
  return {
    id,
    title,
    content: (
      <ProjectSection id={id} title={title} layout="beside">
        <Paragraphs text={body} />
      </ProjectSection>
    ),
  };
}

export function CaseStudyPage({ content }: { content: CaseStudyContent }) {
  const { meta } = content;
  const project = getProjectBySlug(meta.slug);
  const sections = content.developmentVersions ? vesselSections(content) : buildSections(content);

  return (
    <PageShell>
      <article>
        <ProjectHero
          title={meta.title}
          kicker={meta.projectType}
          role={project?.role}
          image={meta.hero}
        >
          {meta.subtitle && <p>{meta.subtitle}</p>}
          {meta.subtitleBullets?.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {meta.toolsSummary && <p>{meta.toolsSummary}</p>}
        </ProjectHero>

        <div className="py-4 lg:py-6">
          {sections.map((section) => (
            <div key={section.id}>{section.content}</div>
          ))}
        </div>
      </article>
    </PageShell>
  );
}
