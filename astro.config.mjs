import { readdirSync, readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// Last-change date of each article, read from its frontmatter (updated, else date),
// so the sitemap tells search engines which pages are new or changed.
const articleDates = new Map();
for (const file of readdirSync(new URL("./src/news/", import.meta.url))) {
  if (!/\.mdx?$/.test(file)) continue;
  const text = readFileSync(new URL(`./src/news/${file}`, import.meta.url), "utf8");
  const updated = text.match(/^updated:\s*"?([\d-]+)"?/m)?.[1];
  const date = text.match(/^date:\s*"?([\d-]+)"?/m)?.[1];
  if (updated || date) articleDates.set(`/news/${file.replace(/\.mdx?$/, "")}/`, updated ?? date);
}
const latestDate = [...articleDates.values()].sort().at(-1);

export default defineConfig({
  site: "https://lindwurmherald.com",
  trailingSlash: "always",
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes("/404"),
      serialize(item) {
        const path = new URL(item.url).pathname;
        const lastmod = articleDates.get(path) ?? (path === "/" || path === "/news/" ? latestDate : undefined);
        return lastmod ? { ...item, lastmod: new Date(lastmod).toISOString() } : item;
      },
    }),
  ],
});
