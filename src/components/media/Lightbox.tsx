"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";

export interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const control =
  "grid h-12 w-12 shrink-0 place-items-center bg-raised text-paper transition-colors hover:bg-paper hover:text-ground";

/** Full screen picture with arrows, swiping, arrow keys and a zoom for small print */
export function Lightbox({ items, index, onChange, onClose }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const item = items[index];
  const many = items.length > 1;

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, []);

  // Zoom into the middle of the picture, not its top left corner
  useEffect(() => {
    const element = stage.current;
    if (!zoomed || !element) return;
    element.scrollTo({
      left: (element.scrollWidth - element.clientWidth) / 2,
      top: (element.scrollHeight - element.clientHeight) / 2,
      behavior: "instant",
    });
  }, [zoomed]);

  const step = (by: number) => {
    if (!many) return;
    setZoomed(false);
    onChange((index + by + items.length) % items.length);
  };

  return (
    <dialog
      ref={dialog}
      onClose={(event) => {
        event.stopPropagation();
        onClose();
      }}
      onCancel={(event) => event.stopPropagation()}
      onKeyDown={(event) => {
        // Arrow keys belong to the pictures, not to whatever is behind them
        event.stopPropagation();
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      aria-label={item.alt}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ground p-0 text-paper"
    >
      <div className="flex h-full flex-col">
        <div
          ref={stage}
          className="flex min-h-0 flex-1 overflow-auto overscroll-contain"
          onClick={(event) => {
            if (event.target === event.currentTarget) dialog.current?.close();
          }}
          onTouchStart={(event) => {
            touchX.current = event.touches.length === 1 ? event.touches[0].clientX : null;
          }}
          onTouchEnd={(event) => {
            if (touchX.current === null || zoomed) return;
            const moved = event.changedTouches[0].clientX - touchX.current;
            if (Math.abs(moved) > 48) step(moved < 0 ? 1 : -1);
          }}
        >
          <Image
            key={item.src}
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            onClick={() => setZoomed(!zoomed)}
            sizes={zoomed ? "200vw" : "100vw"}
            className={
              zoomed
                ? "m-auto h-auto w-[max(170vw,1000px)] max-w-none cursor-zoom-out md:w-[150vw]"
                : "m-auto max-h-full min-h-0 w-full cursor-zoom-in object-contain p-0 md:p-6"
            }
          />
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-line p-2 max-sm:flex-wrap md:gap-3 md:p-3">
          <p className="min-w-0 flex-1 px-2 text-base leading-snug max-sm:basis-full max-sm:py-1">
            {item.caption || item.alt}
            {many && (
              <span className="block text-paper-muted tabular-nums">
                {index + 1} of {items.length}
              </span>
            )}
          </p>
          <button
            type="button"
            onClick={() => setZoomed(!zoomed)}
            aria-label={zoomed ? "Zoom out" : "Zoom in"}
            className={control}
          >
            {zoomed ? <ZoomOut className="h-5 w-5" aria-hidden /> : <ZoomIn className="h-5 w-5" aria-hidden />}
          </button>
          {many && (
            <>
              <button type="button" onClick={() => step(-1)} aria-label="Previous picture" className={control}>
                <ChevronLeft className="h-6 w-6" aria-hidden />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next picture" className={control}>
                <ChevronRight className="h-6 w-6" aria-hidden />
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close"
            className={control}
          >
            <X className="h-6 w-6" aria-hidden />
          </button>
        </div>
      </div>
    </dialog>
  );
}
