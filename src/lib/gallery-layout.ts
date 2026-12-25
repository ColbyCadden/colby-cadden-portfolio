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

/** Splits pictures into rows whose combined width-to-height ratio is close to the target */
function splitIntoRows(ratios: number[], target: number): number[][] {
  const best: { cost: number; from: number }[] = [{ cost: 0, from: 0 }];

  for (let end = 1; end <= ratios.length; end++) {
    best[end] = { cost: Infinity, from: 0 };
    let sum = 0;
    for (let start = end - 1; start >= 0; start--) {
      sum += ratios[start];
      const cost = best[start].cost + (sum / target - 1) ** 2;
      if (cost < best[end].cost) best[end] = { cost, from: start };
    }
  }

  const rows: number[][] = [];
  for (let end = ratios.length; end > 0; end = best[end].from) {
    const start = best[end].from;
    rows.unshift(Array.from({ length: end - start }, (_, k) => start + k));
  }
  return rows;
}

const PAGE_WIDTH = 1230;

export interface GalleryCell {
  /** CSS width on phones and on larger screens */
  mobile: string;
  desktop: string;
  /** Rough share of the screen, for picking a file size */
  mobileShare: number;
  desktopShare: number;
  /** The row does not fill the width, so the next picture must not slide up */
  breakAfter: boolean;
}

export function layoutGallery(
  sources: string[],
  { desktopRatio = 3, mobileRatio = 1.5, maxHeight = 640, fill = false } = {},
): GalleryCell[] {
  const images = sources.map(imageSize);
  const ratios = images.map(({ width, height }) => width / height);
  const cells = sources.map(() => ({}) as GalleryCell);

  const width = (count: number, share: number) =>
    `calc((100% - ${count - 1} * var(--gap)) * ${share.toFixed(5)} - 0.1px)`;

  for (const row of splitIntoRows(ratios, mobileRatio)) {
    const sum = row.reduce((total, i) => total + ratios[i], 0);
    for (const i of row) {
      cells[i].mobileShare = ratios[i] / sum;
      cells[i].mobile = width(row.length, ratios[i] / sum);
    }
  }

  for (const row of splitIntoRows(ratios, desktopRatio)) {
    const sum = row.reduce((total, i) => total + ratios[i], 0);
    // Small originals stay small instead of being blown up and blurry
    const tallest = Math.min(maxHeight, ...row.map((i) => images[i].height * 1.35));
    const scale = fill ? 1 : Math.min(1, tallest / (PAGE_WIDTH / sum));
    for (const i of row) {
      cells[i].desktopShare = (ratios[i] / sum) * scale;
      cells[i].desktop = width(row.length, cells[i].desktopShare);
      cells[i].breakAfter = scale < 1 && i === row.at(-1);
    }
  }

  return cells;
}
