import type { Story, StepMedia as Media, StoryStep } from "@/types/story";
import { PageShell } from "@/components/layout/PageShell";
import { Intro } from "@/components/story/Intro";
import { MoreContent } from "@/components/story/MoreContent";
import { Part } from "@/components/story/Part";
import { PictureGrid } from "@/components/story/PictureGrid";
import { StepMedia } from "@/components/story/StepMedia";
import { imageSize } from "@/lib/images";

const SIZES = "(max-width: 1023px) 94vw, 700px";

/** Shape of the picture on phones and on larger screens */
function shapeOf(media: Media): React.CSSProperties {
  let [phone, wide] = ["4/3", "4/3"];
  if (media.kind === "neighbours" || media.kind === "video") phone = "1/1";
  if (media.kind === "shots") {
    const { width, height } = imageSize(media.shots[0].src);
    if (media.tall) [phone, wide] = ["4/5", "1/1"];
    else if (width > height * 2) [phone, wide] = ["9/5", "9/5"];
  }
  return { "--phone-shape": phone, "--wide-shape": wide } as React.CSSProperties;
}

function StoryPart({ step }: { step: StoryStep }) {
  const { id, title, text, media, more, links, below } = step;
  return (
    <Part
      id={id}
      title={title}
      text={text}
      shape={shapeOf(media)}
      more={more && <MoreContent more={more} />}
      links={links}
      below={below && <PictureGrid shots={below} layout="row" />}
    >
      <StepMedia media={media} sizes={SIZES} />
    </Part>
  );
}

export function ProjectPage({ story }: { story: Story }) {
  return (
    <PageShell>
      <article>
        <Intro story={story} more={story.more && <MoreContent more={story.more} />} />

        <div className="wrap space-y-16 py-14 lg:space-y-24 lg:py-24">
          {story.steps.map((step) => (
            <StoryPart key={step.id} step={step} />
          ))}

          {story.outcome && (
            <section className="border-t border-line pt-8 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-14 lg:pt-12">
              <h2 className="display h-part">{story.outcome.title}</h2>
              <p className="mt-3 text-xl leading-normal lg:mt-1">{story.outcome.text}</p>
            </section>
          )}
        </div>
      </article>
    </PageShell>
  );
}
