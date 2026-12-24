"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import type { CaptionedImage } from "@/types/case-study";

interface ZoomableImageProps {
  image: CaptionedImage;
  /** The picture as it looks on the page */
  children: ReactNode;
}

/** Tap to open the picture full screen. On phones it opens wide enough to read and scrolls. */
export function ZoomableImage({ image, children }: ZoomableImageProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Open full size: ${image.alt}`}
        className="group relative block w-full cursor-zoom-in"
      >
        {children}
        <span className="absolute bottom-2 right-2 rounded-md bg-background/80 p-1.5 text-text-muted ring-1 ring-border-strong transition-colors group-hover:text-text-primary">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden />
        </span>
      </button>

      {open && (
        <dialog
          ref={(element) => {
            if (element && !element.open) element.showModal();
          }}
          onClose={close}
          aria-label={image.alt}
          className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-surface-base p-0 text-text-primary"
        >
          <div className="flex h-full flex-col">
            <div
              onClick={close}
              className="flex min-h-0 flex-1 overflow-auto overscroll-contain"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={2400}
                height={1800}
                onClick={(event) => event.stopPropagation()}
                className="m-auto h-auto w-[max(100vw,940px)] max-w-none landscape:h-full landscape:w-full landscape:object-contain"
                sizes="(orientation: portrait) max(100vw, 940px), 100vw"
              />
            </div>
            <div className="flex items-center gap-4 border-t border-border-subtle px-5 py-3">
              <p className="min-w-0 flex-1 text-[13px] leading-relaxed text-text-muted">
                {image.caption}
                <span className="block text-text-subtle sm:hidden">
                  Swipe to see the rest.
                </span>
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-surface-elevated text-text-primary ring-1 ring-border-strong"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
