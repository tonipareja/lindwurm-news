import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { news } from "../data/news";

export function GET(context: APIContext) {
  return rss({
    title: "Lindwurm Herald",
    description: "Unofficial Warcrow news: miniature releases, rules notes, lore and campaign reports.",
    site: context.site ?? "https://lindwurm-news.vercel.app",
    items: news.map((item) => ({
      title: item.title,
      description: item.excerpt,
      pubDate: new Date(item.date),
      link: `/news/${item.slug}/`,
      categories: [item.category, "Warcrow"],
    })),
    customData: "<language>en</language>",
  });
}
