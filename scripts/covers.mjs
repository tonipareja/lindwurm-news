// Builds the styled news covers listed in art/covers.json.
//
// Each cover takes a miniature photo with its background already removed
// (art/cutouts/*.webp, see scripts/cutout.py) and places it on the house
// backdrop: dark Lindwurm teal, a glow in the faction colour, compass
// rings, the faction name in large faint letters and a floor shadow.
// The result goes to public/images/covers/<name>.webp; point the post's
// `image` field at it.
//
//   npm run covers            build covers that are missing or older than their inputs
//   npm run covers -- --all   rebuild every cover
import { readFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const configFile = path.join(root, "art/covers.json");
const outDir = path.join(root, "public/images/covers");
const force = process.argv.includes("--all");

const W = 1200;
const H = 600;

// Glow and lettering colour for each faction (or "mercenary").
const accents = {
  mounthaven: "#e0a64a",
  "northern-tribes": "#58b7d0",
  "hegemony-of-embersig": "#c8453a",
  feudom: "#5f86c9",
  syenann: "#62b07c",
  "scions-of-yaldabaoth": "#a56ad1",
  "red-caps": "#d0563f",
  mercenary: "#4fae95",
};

const config = JSON.parse(await readFile(configFile, "utf8"));
await mkdir(outDir, { recursive: true });

for (const cover of config) {
  const source = path.join(root, "art/cutouts", cover.cutout);
  const target = path.join(outDir, `${cover.name}.webp`);
  const [src, cfg, out] = await Promise.all([
    stat(source),
    stat(configFile),
    stat(target).catch(() => null),
  ]);
  if (!force && out && out.mtimeMs >= Math.max(src.mtimeMs, cfg.mtimeMs)) continue;

  await buildCover(cover, source, target);
  console.log(`cover: ${path.relative(root, target)}`);
}

async function buildCover(cover, source, target) {
  const accent = accents[cover.faction] ?? cover.accent ?? "#d5b76b";
  const label = (cover.label ?? cover.faction ?? "").replace(/-/g, " ").toUpperCase();

  // Fit the miniature in a box centred on the image, standing on the floor line.
  const scale = cover.scale ?? 0.86;
  const floor = Math.round(H * 0.94);
  const { data: figure, info } = await sharp(source)
    .resize({ width: Math.round(W * 0.62), height: Math.round(H * scale), fit: "inside" })
    .png()
    .toBuffer({ resolveWithObject: true });
  const left = Math.round((W - info.width) / 2 + (cover.offsetX ?? 0) * W);
  const top = floor - info.height;
  const cx = left + info.width / 2;
  const cy = top + info.height * 0.5;

  const background = Buffer.from(backdropSvg({ accent, label, cx, cy, floor, figureWidth: info.width }));

  // Soft halo in the faction colour around the figure's silhouette.
  const placed = await sharp({ create: { width: W, height: H, channels: 4, background: "#0000" } })
    .composite([{ input: figure, left, top }])
    .png()
    .toBuffer();
  const halo = await sharp(placed).extractChannel("alpha").blur(26).linear(0.55, 0).toBuffer();
  const haloRgba = await sharp({ create: { width: W, height: H, channels: 3, background: accent } })
    .joinChannel(halo)
    .png()
    .toBuffer();

  // Dark corners drawn over everything.
  const overlay = Buffer.from(overlaySvg());

  await sharp(background)
    .composite([
      { input: haloRgba, blend: "screen" },
      { input: placed },
      { input: overlay, left: 0, top: 0 },
    ])
    .webp({ quality: 86 })
    .toFile(target);
}

function backdropSvg({ accent, label, cx, cy, floor, figureWidth }) {
  const ring = (r, opacity, width = 1.5, dash = "") =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#d5b76b" stroke-opacity="${opacity}" stroke-width="${width}" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`;

  // Compass ticks on the outer ring, longer at the four cardinal points.
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const angle = (i * 5 * Math.PI) / 180;
    const major = i % 18 === 0;
    const r1 = 262;
    const r2 = major ? 300 : i % 2 === 0 ? 274 : 268;
    const p = (r) => `${(cx + Math.sin(angle) * r).toFixed(1)} ${(cy - Math.cos(angle) * r).toFixed(1)}`;
    return `<path d="M${p(r1)} L${p(r2)}" stroke="#d5b76b" stroke-opacity="${major ? 0.5 : 0.22}" stroke-width="${major ? 2 : 1}"/>`;
  }).join("");

  // Caladea Bold capitals are about 0.72em wide, plus the letter spacing.
  const fontSize = Math.min(190, Math.round((W * 0.9) / (Math.max(label.length, 4) * 0.8)));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="base" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#16292a"/>
      <stop offset="0.55" stop-color="#0d1617"/>
      <stop offset="1" stop-color="#070b0c"/>
    </linearGradient>
    <radialGradient id="glow" cx="${cx}" cy="${cy}" r="${H * 0.62}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.42"/>
      <stop offset="0.45" stop-color="${accent}" stop-opacity="0.12"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="floor" cx="${cx}" cy="${floor}" r="${figureWidth * 0.7}" gradientUnits="userSpaceOnUse" gradientTransform="translate(0 ${floor}) scale(1 0.16) translate(0 ${-floor})">
      <stop offset="0" stop-color="#000" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="1"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0.25"/>
    </linearGradient>
    <mask id="labelMask"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
    <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
      <path d="M0 0 L0 14" stroke="#d5b76b" stroke-opacity="0.045" stroke-width="2"/>
    </pattern>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7"/>
      <feColorMatrix values="0 0 0 0 0.85  0 0 0 0 0.75  0 0 0 0 0.55  0 0 0 0.07 0"/>
    </filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#base)"/>
  <rect width="${W}" height="${H}" fill="url(#hatch)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <g mask="url(#labelMask)">
    <text x="${W / 2}" y="${H * 0.5 + fontSize * 0.36}" text-anchor="middle" font-family="Caladea, 'Liberation Serif', serif" font-weight="700" font-size="${fontSize}" letter-spacing="${fontSize * 0.08}" fill="${accent}" fill-opacity="0.07" stroke="${accent}" stroke-opacity="0.28" stroke-width="1.6">${escapeXml(label)}</text>
  </g>
  ${ring(240, 0.32, 1.5)}
  ${ring(262, 0.22, 1)}
  ${ring(330, 0.14, 1, "2 10")}
  ${ticks}
  <rect x="0" y="${floor}" width="${W}" height="${H - floor}" fill="#000" fill-opacity="0.18"/>
  <path d="M${W * 0.08} ${floor + 0.5} L${W * 0.92} ${floor + 0.5}" stroke="#d5b76b" stroke-opacity="0.22" stroke-width="1"/>
  <ellipse cx="${cx}" cy="${floor - 2}" rx="${figureWidth * 0.62}" ry="${Math.max(16, figureWidth * 0.07)}" fill="url(#floor)"/>
  <rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg>`;
}

function overlaySvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="vignette" cx="0.5" cy="0.48" r="0.75">
      <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.6"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#vignette)"/>
</svg>`;
}

function escapeXml(text) {
  return text.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
