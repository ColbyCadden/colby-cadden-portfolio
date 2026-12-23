import Image from "next/image";
import type { AnalysisSectionContent } from "@/types/case-study";
import { TechnicalSection } from "@/components/projects/case-study/TechnicalSection";

interface AnalysisSectionProps {
  section: AnalysisSectionContent;
}

/** Text panel followed by a full-width chart. With no text, only the chart shows. */
export function AnalysisSection({ section }: AnalysisSectionProps) {
  const { figure, ...content } = section;
  const hasText = Boolean(content.body || content.bullets?.length);

  return (
    <div className={hasText ? undefined : "pt-10 lg:pt-12"}>
      {hasText && <TechnicalSection section={content} />}
      {figure && (
        <figure className="overflow-hidden rounded-md border border-border-subtle/70 bg-surface-base">
          <Image
            src={figure.src}
            alt={figure.alt}
            width={figure.width}
            height={figure.height}
            className={figure.narrow ? "mx-auto h-auto w-full max-w-2xl" : "h-auto w-full"}
            sizes="(max-width: 1024px) 92vw, 960px"
          />
          <figcaption className="border-t border-border-subtle/50 px-4 py-3 text-[12px] leading-relaxed text-text-muted sm:text-[13px]">
            {figure.caption}
          </figcaption>
        </figure>
      )}
    </div>
  );
}
