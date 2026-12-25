// Records the pixel size of every picture in public/images, so galleries can
// lay pictures out at their real shape instead of cropping them. Pictures with
// a white background get a third number, so white can be softened to light grey.
// Runs by itself before "npm run dev" and "npm run build".
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "src/data/image-info.json");

try {
  const { default: sharp } = await import("sharp");
  const files = await readdir(path.join(root, "public/images"), { recursive: true });
  const info = {};

  for (const file of files.sort()) {
    if (!/\.(png|jpe?g|webp)$/i.test(file)) continue;
    const image = sharp(path.join(root, "public/images", file));
    const { width, height } = await image.metadata();
    const { data } = await image
      .flatten({ background: "#ffffff" })
      .toColourspace("srgb")
      .resize(24, 24, { fit: "fill" })
      .raw()
      .toBuffer({ resolveWithObject: true });
    const corners = [0, 23, 24 * 23, 24 * 24 - 1];
    const white = corners.filter((i) => Math.min(...data.subarray(i * 3, i * 3 + 3)) > 246);
    info[`/images/${file.split(path.sep).join("/")}`] =
      white.length >= 3 ? [width, height, 1] : [width, height];
  }

  const lines = Object.entries(info).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`);
  await writeFile(out, `{\n${lines.join(",\n")}\n}\n`);
  console.log(`image-info: ${lines.length} pictures`);
} catch (error) {
  // The saved file still works, new pictures just use a default shape
  console.warn("image-info: kept the saved sizes,", error.message);
}
