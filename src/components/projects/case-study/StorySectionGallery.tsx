import Image from "next/image";
import type { CaptionedImage, StorySection } from "@/types/case-study";
import { ZoomableImage } from "@/components/projects/case-study/ZoomableImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

interface StorySectionGalleryProps {
  section: StorySection;
}

function GalleryFrame({
  image,
  large,
}: {
  image: CaptionedImage;
  large?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[4/3] overflow-hidden rounded-md border border-border-subtle/70 bg-surface-elevated/15",
        image.objectFit === "contain" && "bg-surface-base/80",
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className={
          image.objectFit === "contain"
            ? "object-contain p-3"
            : "object-cover"
        }
        sizes={
          large
            ? "(max-width: 640px) 100vw, 50vw"
            : "(max-width: 640px) 50vw, 33vw"
        }
      />
    </div>
  );
}

export function StorySectionGallery({ section }: StorySectionGalleryProps) {
  return (
    <section className="py-10 lg:py-12">
      <SectionHeading
        title={section.title}
        subtitle={section.intro}
        level="subsection"
        className="mb-6"
      />
      <div
        className={cn(
          "grid gap-3 sm:gap-4",
          section.largeImages
            ? "grid-cols-1 sm:grid-cols-2"
            : "grid-cols-2 md:grid-cols-3",
        )}
      >
        {section.images.map((image) => (
          <figure key={image.id} className="min-w-0">
            {section.zoomable ? (
              <ZoomableImage image={image}>
                <GalleryFrame image={image} large={section.largeImages} />
              </ZoomableImage>
            ) : (
              <GalleryFrame image={image} large={section.largeImages} />
            )}
            {section.showCaptions && image.caption && (
              <figcaption className="mt-2 text-[13px] leading-relaxed text-text-muted">
                {image.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}
