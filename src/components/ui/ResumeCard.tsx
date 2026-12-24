import Image from "next/image";
import { Download, Maximize2 } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Picture of the resume page that opens the PDF. Phones see the top of the page only. */
export function ResumeCard() {
  return (
    <div>
      <SectionHeading title="Resume" level="subsection" />

      <a
        href={siteConfig.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open resume PDF"
        className="group relative mt-5 block aspect-[4/3] overflow-hidden rounded-lg border border-border-strong bg-surface-elevated sm:aspect-[2/1] lg:aspect-[17/22]"
      >
        <Image
          src={siteConfig.resumePreviewImage}
          alt="First page of Colby Cadden's resume"
          fill
          className="object-cover object-top opacity-90 transition-opacity duration-300 group-hover:opacity-100"
          sizes="(max-width: 1024px) 92vw, 380px"
        />
        <span className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/80 to-transparent lg:hidden" />
        <span className="absolute bottom-2 right-2 rounded-md bg-background/80 p-1.5 text-text-muted ring-1 ring-border-strong transition-colors group-hover:text-text-primary">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden />
        </span>
      </a>

      <a
        href={siteConfig.resumeUrl}
        download="Colby-Cadden-Resume.pdf"
        className="mt-3 flex items-center justify-center gap-2 rounded-[5px] border border-border-strong px-4 py-2.5 text-[13px] font-medium text-text-primary transition-colors hover:border-accent-blue/30 hover:bg-surface-elevated"
      >
        Download PDF
        <Download className="h-3.5 w-3.5 text-text-muted" aria-hidden />
      </a>
    </div>
  );
}
