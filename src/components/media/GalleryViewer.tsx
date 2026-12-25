"use client";

import { Fragment, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { Lightbox, type LightboxItem } from "@/components/media/Lightbox";
import type { GalleryCell } from "@/lib/gallery-layout";
import { cn } from "@/lib/utils";

interface GalleryViewerProps {
  items: (LightboxItem & { cell: GalleryCell; white: boolean })[];
  showCaptions?: boolean;
  className?: string;
}

export function GalleryViewer({ items, showCaptions, className }: GalleryViewerProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <ul className={cn("gallery", className)}>
        {items.map((item, index) => (
          <Fragment key={item.src}>
            <li style={{ "--m": item.cell.mobile, "--d": item.cell.desktop } as CSSProperties}>
              <figure>
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-label={`Open full size: ${item.alt}`}
                  className={cn(
                    "group relative block w-full cursor-zoom-in overflow-hidden",
                    item.white && "isolate bg-bay",
                  )}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className={cn("h-auto w-full", item.white && "on-bay")}
                    sizes={`(max-width: 767px) ${Math.ceil(item.cell.mobileShare * 94)}vw, (max-width: 1312px) ${Math.ceil(item.cell.desktopShare * 94)}vw, ${Math.ceil(item.cell.desktopShare * 1232)}px`}
                  />
                  <span className="absolute right-2 bottom-2 grid h-8 w-8 place-items-center bg-ground/85 text-paper opacity-80 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden />
                  </span>
                </button>
                {showCaptions && item.caption && (
                  <figcaption className="mt-2.5 pr-2 text-base leading-snug text-paper-muted">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            </li>
            {item.cell.breakAfter && index < items.length - 1 && <li aria-hidden />}
          </Fragment>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox
          items={items}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}
