import Image from "next/image";
import type { ProjectHeroImage } from "@/types/case-study";
import { imageSize } from "@/lib/gallery-layout";
import { cn } from "@/lib/utils";

interface ProjectHeroProps {
  title: string;
  kicker?: string;
  /** Plain list of what Colby did on the project */
  role?: string;
  image: ProjectHeroImage;
  children?: React.ReactNode;
}

/** Text on the left, one big picture running off the right edge */
export function ProjectHero({ title, kicker, role, image, children }: ProjectHeroProps) {
  const isPhoto = !image.backdrop;

  return (
    <header>
      <div className="lg:grid lg:min-h-[34rem] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 pt-8 pb-10 md:px-10 lg:py-14 lg:pr-14 lg:pl-[max(2.5rem,calc((100vw-82rem)/2+2.5rem))]">
          {kicker && <p className="mb-3 font-semibold text-paper-muted">{kicker}</p>}
          <h1 className="display text-[clamp(3.25rem,6.2vw,6rem)]">{title}</h1>
          <div className="mt-6 space-y-4">{children}</div>
          {role && (
            <p className="mt-5 border-t border-line pt-4 text-paper-muted">
              <span className="font-bold text-paper">My role: </span>
              {role}
            </p>
          )}
        </div>

        <div
          className={cn(
            "relative overflow-hidden",
            isPhoto && "aspect-[4/3] lg:aspect-auto",
            image.backdrop === "bay" && "bay grid place-items-center p-[4%]",
            image.backdrop === "frame" && "bay grid place-items-center p-[7%]",
            image.backdrop === "dark" && "grid place-items-center px-5 md:px-10 lg:pl-0",
          )}
        >
          {isPhoto ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(max-width: 1023px) 100vw, 52vw"
              className="object-cover"
              style={{ objectPosition: image.position }}
            />
          ) : (
            <Image
              src={image.src}
              alt={image.alt}
              {...imageSize(image.src)}
              preload
              sizes="(max-width: 1023px) 100vw, 52vw"
              className={cn("h-auto max-h-[38rem] w-full object-contain", image.backdrop === "bay" && "on-bay")}
            />
          )}
        </div>
      </div>
    </header>
  );
}
