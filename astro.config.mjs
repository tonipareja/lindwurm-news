import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://lindwurm-news.vercel.app",
  trailingSlash: "always",
  integrations: [mdx(), sitemap()],
});
