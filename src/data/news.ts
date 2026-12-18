export type NewsItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Miniatures" | "Rules" | "Lore" | "Painting" | "Events";
  date: string;
  /** Optional: date of the last real change to the article (YYYY-MM-DD). */
  updated?: string;
  /** Optional: description of the cover image for search engines and screen readers. */
  coverAlt?: string;
  readingTime: string;
  image: string;
  featured?: boolean;
  /** Optional: among posts with the same date, a higher order is listed first. */
  order?: number;
};

type NewsModule = {
  frontmatter: Omit<NewsItem, "slug">;
  Content: unknown;
};

const rawNews = import.meta.glob("../news/*.{md,mdx}", { eager: true });

export const newsEntries = Object.entries(rawNews)
  .map(([path, module]) => {
    const { frontmatter, Content } = module as NewsModule;
    const slug = path.split("/").pop()?.replace(/\.mdx?$/, "") ?? "";

    return {
      slug,
      Content,
      ...frontmatter,
    };
  })
  .sort(
    (a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime() || (b.order ?? 0) - (a.order ?? 0),
  );

export const news = newsEntries.map(({ Content, ...item }) => item);

export const categories = ["All", "Miniatures", "Rules", "Lore", "Painting", "Events"];
