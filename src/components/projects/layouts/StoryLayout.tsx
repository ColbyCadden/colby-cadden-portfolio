import type { LayoutProps } from "@/components/projects/layouts/types";
import { Facts, TechnicalDetails } from "@/components/story/parts";
import { ShotImage } from "@/components/story/ShotImage";
import { StepMedia } from "@/components/story/StepMedia";
import type { StepMedia as Media } from "@/types/story";
import { imageSize } from "@/lib/gallery-layout";
import { cn } from "@/lib/utils";

/** Shape of the picture on phones and on larger screens */
function shapes(media: Media): React.CSSProperties {
  let [phone, wide] = ["4/3", "4/3"];
  if (media.kind === "neighbours" || media.kind === "video") phone = "1/1";
  if (media.kind === "shots") {
    const { width, height } = imageSize(media.shots[0].src);
    if (media.tall) [phone, wide] = ["4/5", "1/1"];
    else if (width > height * 2) [phone, wide] = ["9/5", "9/5"];
  }
  return { "--phone-shape": phone, "--wide-shape": wide } as React.CSSProperties;
}

/** Layout 1. One chapter after another, each with a heading, one picture and a few lines. */
export function StoryLayout({ story }: LayoutProps) {
  return (
    <>
      <header className="lg:grid lg:min-h-[36rem] lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[2/1] lg:order-2 lg:aspect-auto">
          <ShotImage shot={story.cover} sizes="(max-width: 1023px) 100vw, 50vw" preload />
        </div>
        <div className="flex flex-col justify-center px-5 pt-7 pb-8 md:px-10 lg:py-14 lg:pr-14 lg:pl-[max(2.5rem,calc((100vw-82rem)/2+2.5rem))]">
          <p className="font-semibold text-gold">{story.context}</p>
          <h1 className="display mt-2 text-[clamp(3rem,5.6vw,5.5rem)]">{story.title}</h1>
          <p className="mt-4 text-xl leading-normal lg:mt-6 lg:text-[1.375rem]">{story.pitch}</p>
          <Facts facts={story.facts} className="mt-7 border-t border-line pt-6 lg:mt-9 lg:pt-7" />
        </div>
      </header>

      <div className="wrap space-y-16 pt-10 lg:space-y-28 lg:pt-24">
        {story.steps.map((step, index) => (
          <section key={step.id} className={cn("chapter", index % 2 === 1 && "is-flipped")}>
            <h2 className="display h-part chapter-title">{step.title}</h2>
            <div className="stage-shaped chapter-media min-w-0" style={shapes(step.media)}>
              <StepMedia media={step.media} sizes="(max-width: 1023px) 94vw, 700px" />
            </div>
            <div className="chapter-text">
              <p>{step.text}</p>
              <TechnicalDetails step={step} className="mt-3" />
            </div>
          </section>
        ))}

        <section className="border-t border-line pt-8 lg:grid lg:grid-cols-2 lg:gap-x-14 lg:pt-12">
          <h2 className="display h-part">{story.outcome.title}</h2>
          <p className="mt-3 text-xl leading-normal lg:mt-1">{story.outcome.text}</p>
        </section>
      </div>
    </>
  );
}
