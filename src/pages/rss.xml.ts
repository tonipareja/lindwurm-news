import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { news } from "../data/news";

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET(context: APIContext) {
  const site = context.site ?? new URL("https://lindwurmherald.com");

  return rss({
    title: "Lindwurm Herald",
    description: "Unofficial Warcrow news: miniature releases, rules notes, lore and campaign reports.",
    site,
    xmlns: { atom: "http://www.w3.org/2005/Atom" },
    items: news.map((item) => {
      const imageUrl = new URL(item.image, site).href;
      return {
        title: item.title,
        description: item.excerpt,
        // Feed readers and RSS-to-email services show this: cover image, then the summary.
        content: `<p><img src="${imageUrl}" alt="${escapeHtml(item.coverAlt ?? item.title)}" /></p><p>${escapeHtml(item.excerpt)}</p>`,
        pubDate: new Date(item.date),
        link: `/news/${item.slug}/`,
        categories: [item.category, "Warcrow"],
      };
    }),
    customData: `<language>en</language><atom:link href="${new URL("/rss.xml", site).href}" rel="self" type="application/rss+xml" />`,
  });
}
