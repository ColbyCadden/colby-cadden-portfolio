import Image from "next/image";
import { Download, Maximize2 } from "lucide-react";
import { siteConfig } from "@/data/site";

/** Top of the resume page, fading out, that opens the full PDF */
export function ResumeCard() {
  return (
    <div>
      <a
        href={siteConfig.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open resume PDF"
        className="group relative block aspect-[4/3] overflow-hidden rounded-lg border border-line bg-raised sm:aspect-[2/1] lg:aspect-[5/2]"
      >
        <Image
          src={siteConfig.resumePreviewImage}
          alt="First page of Colby Cadden's resume"
          fill
          className="object-cover object-top opacity-90 transition-opacity duration-300 group-hover:opacity-100"
          sizes="(max-width: 1312px) 94vw, 1232px"
        />
        <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ground/85 to-transparent sm:h-32" />
        <span className="absolute right-2 bottom-2 rounded-md bg-ground/80 p-1.5 text-paper-muted ring-1 ring-line transition-colors group-hover:text-paper">
          <Maximize2 className="h-4 w-4" aria-hidden />
        </span>
      </a>

      <a
        href={siteConfig.resumeUrl}
        download="Colby-Cadden-Resume.pdf"
        className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-[5px] border border-line px-4 py-2 text-base font-semibold transition-colors hover:border-gold hover:bg-raised"
      >
        Download PDF
        <Download className="h-4 w-4 text-paper-muted" aria-hidden />
      </a>
    </div>
  );
}
