import type { APIContext } from "astro";
import { news } from "../data/news";

// A plain-text index of the site for AI assistants (see llmstxt.org).
export function GET(context: APIContext) {
  const site = context.site ?? new URL("https://lindwurmherald.com");
  const url = (path: string) => new URL(path, site).href;

  const lines = [
    "# Lindwurm Herald",
    "",
    "> Unofficial news site about Warcrow, the fantasy miniatures wargame by Corvus Belli set in the world of Lindwurm. It covers miniature releases, rules notes, lore and campaign reports. Not affiliated with Corvus Belli.",
    "",
    "## Articles",
    "",
    ...news.map((item) => `- [${item.title}](${url(`/news/${item.slug}/`)}): ${item.date}, ${item.category}. ${item.excerpt}`),
    "",
    "## Pages",
    "",
    `- [News archive](${url("/news/")}): every article, newest first`,
    `- [About](${url("/about/")}): about the site`,
    `- [Contact](${url("/contact/")})`,
    `- [Subscribe](${url("/subscribe/")}): follow the site by RSS or email`,
    `- [RSS feed](${url("/rss.xml")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
