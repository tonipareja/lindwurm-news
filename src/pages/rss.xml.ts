import { statSync } from "node:fs";
import { join } from "node:path";
import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { newsEntries } from "../data/news";

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Feed readers and email services (RSS-to-email) need absolute links to images and pages.
function absolutize(html: string, site: URL) {
  return html.replace(/\b(src|href)="\/(?!\/)([^"]*)"/g, (_, attr, path) => `${attr}="${new URL(`/${path}`, site).href}"`);
}

// RSS asks for the file size of the cover image; it is read from public/ at build time.
function fileSize(path: string) {
  try {
    return statSync(join(process.cwd(), "public", path)).size;
  } catch {
    return 0;
  }
}

function imageType(path: string) {
  const ext = path.split(".").pop()?.toLowerCase();
  return ext === "jpg" || ext === "jpeg" ? "image/jpeg" : ext === "svg" ? "image/svg+xml" : `image/${ext}`;
}

export async function GET(context: APIContext) {
  const site = context.site ?? new URL("https://lindwurmherald.com");

  const items = await Promise.all(
    newsEntries.map(async (entry) => {
      const link = new URL(`/news/${entry.slug}/`, site).href;
      const cover = new URL(entry.image, site).href;
      const coverAlt = entry.coverAlt ?? entry.title;
      const body = entry.compiledContent ? absolutize(await entry.compiledContent(), site) : `<p>${escapeHtml(entry.excerpt)}</p>`;

      return {
        title: entry.title,
        description: entry.excerpt,
        pubDate: new Date(entry.date),
        link,
        categories: [entry.category, "Warcrow"],
        content: `<p><img src="${cover}" alt="${escapeHtml(coverAlt)}" /></p>${body}<p><a href="${link}">Read it on Lindwurm Herald</a></p>`,
        enclosure: { url: cover, length: fileSize(entry.image), type: imageType(entry.image) },
      };
    }),
  );

  return rss({
    title: "Lindwurm Herald",
    description: "Unofficial Warcrow news: miniature releases, rules notes, lore and campaign reports.",
    site,
    items,
    xmlns: { atom: "http://www.w3.org/2005/Atom" },
    customData: [
      "<language>en</language>",
      `<atom:link href="${new URL("/rss.xml", site).href}" rel="self" type="application/rss+xml" />`,
      `<image><url>${new URL("/og/warcrow-battleline.png", site).href}</url><title>Lindwurm Herald</title><link>${site.href}</link></image>`,
    ].join(""),
  });
}
