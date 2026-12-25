import { hasWhiteBackground, imageSize, layoutGallery } from "@/lib/gallery-layout";
import { GalleryViewer } from "@/components/media/GalleryViewer";

export interface GalleryPicture {
  src: string;
  alt: string;
  caption?: string;
}

interface GalleryProps {
  images: GalleryPicture[];
  /** Print captions under the pictures. They always show in the full screen view. */
  showCaptions?: boolean;
  /** Combined width-to-height ratio of a row. Higher means more pictures per row. */
  desktopRatio?: number;
  mobileRatio?: number;
  /** Tallest a row may get, in pixels */
  maxHeight?: number;
  /** Always use the full width, for galleries in a narrow column */
  fill?: boolean;
  className?: string;
}

/** Every picture at its real shape, in rows. Tap one to open it full screen. */
export function Gallery({
  images,
  showCaptions,
  desktopRatio,
  mobileRatio,
  maxHeight,
  fill,
  className,
}: GalleryProps) {
  if (images.length === 0) return null;

  const cells = layoutGallery(
    images.map((image) => image.src),
    { desktopRatio, mobileRatio, maxHeight, fill },
  );

  return (
    <GalleryViewer
      className={className}
      showCaptions={showCaptions}
      items={images.map((image, index) => ({
        src: image.src,
        alt: image.alt,
        caption: image.caption,
        ...imageSize(image.src),
        white: hasWhiteBackground(image.src),
        cell: cells[index],
      }))}
    />
  );
}
