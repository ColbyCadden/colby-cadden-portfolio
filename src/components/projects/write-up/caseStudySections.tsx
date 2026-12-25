import type { CaseStudyContent, VersionEntry } from "@/types/case-study";
import { Gallery } from "@/components/media/Gallery";
import { BulletList, SpecList } from "@/components/projects/write-up/lists";
import { VersionTimeline } from "@/components/projects/write-up/VersionTimeline";
import { vesselSections } from "@/components/projects/write-up/vesselSections";
import type { WriteUpSection } from "@/components/projects/write-up/WriteUp";
import { imageSize } from "@/lib/gallery-layout";

function Paragraphs({ text }: { text: string }) {
  return (
    <div className="max-w-[48rem] space-y-4">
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
          <h4 className="display h-part">{version.title}</h4>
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

function overview({
  subtitle,
  subtitleBullets = [],
  toolsSummary,
}: CaseStudyContent["meta"]): WriteUpSection {
  const text = [subtitle, ...subtitleBullets, toolsSummary].filter(Boolean).join("\n\n");
  return { id: "overview", title: "Overview", content: <Paragraphs text={text} /> };
}

/** Everything in a case study, in reading order */
export function caseStudySections(content: CaseStudyContent): WriteUpSection[] {
  const { meta, analysisSections = [], versions, sections, storySections = [] } = content;
  const list = [overview(meta)];

  if (content.developmentVersions) return [...list, ...vesselSections(content)];

  for (const { id, label, body, bullets = [] } of sections) {
    list.push({
      id,
      title: label,
      content: body ? <Paragraphs text={body} /> : <BulletList items={bullets} />,
    });
  }

  for (const { id, label, body, bullets, figure } of analysisSections) {
    const text = body ? <Paragraphs text={body} /> : bullets && <BulletList items={bullets} />;
    const picture = figure && <Gallery images={[figure]} showCaptions maxHeight={1200} />;

    list.push({
      id,
      title: label,
      content:
        text && picture ? (
          <div className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {text}
            {picture}
          </div>
        ) : (
          (text ?? picture)
        ),
    });
  }

  if (versions.length > 0) {
    list.push({
      id: "timeline",
      title: "Every version",
      content: (
        <VersionTimeline
          label="Version"
          stops={versions}
          panels={versions.map((version) => (
            <VersionPanel key={version.id} version={version} />
          ))}
        />
      ),
    });
  }

  for (const story of storySections) {
    list.push({
      id: story.id,
      title: story.title,
      intro: story.intro,
      content: (
        <Gallery
          images={story.images}
          showCaptions={story.showCaptions}
          desktopRatio={story.largeImages ? 2.7 : 3.4}
        />
      ),
    });
  }

  if (content.v3Direction.focus.length > 0) {
    const { label, focus } = content.v3Direction;
    list.push({ id: "next", title: label, content: <BulletList items={focus} /> });
  }

  return list;
}
