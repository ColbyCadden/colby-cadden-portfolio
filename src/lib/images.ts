import info from "@/data/image-info.json";

const sizes = info as unknown as Record<string, [number, number, number?]>;

export function imageSize(src: string): { width: number; height: number } {
  const [width, height] = sizes[src] ?? [1600, 1200];
  return { width, height };
}

/** True for renders and scans on a pure white background */
export function hasWhiteBackground(src: string): boolean {
  return sizes[src]?.[2] === 1;
}
