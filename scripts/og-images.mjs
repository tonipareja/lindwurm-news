// Builds 1200x630 PNG share images (public/og/*.png) from every image in
// public/images that is used as a news or site cover. Social networks
// do not show SVG previews, so each cover gets a PNG twin.
import { readdir, readFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const newsDir = path.join(root, "src/news");
const outDir = path.join(root, "public/og");
const defaultImage = "/images/warcrow-battleline.svg";

const covers = new Set([defaultImage]);
for (const file of await readdir(newsDir)) {
  if (!file.endsWith(".md")) continue;
  const text = await readFile(path.join(newsDir, file), "utf8");
  const match = text.match(/^image:\s*"?([^"\n]+)"?/m);
  if (match) covers.add(match[1].trim());
}

await mkdir(outDir, { recursive: true });

for (const cover of covers) {
  const source = path.join(root, "public", cover);
  const target = path.join(outDir, `${path.parse(cover).name}.png`);
  const [src, out] = await Promise.all([stat(source), stat(target).catch(() => null)]);
  if (out && out.mtimeMs >= src.mtimeMs) continue;

  await sharp(source, { density: 200 })
    .resize(1200, 630, { fit: "cover" })
    .png({ compressionLevel: 9 })
    .toFile(target);
  console.log(`og image: ${path.relative(root, target)}`);
}
