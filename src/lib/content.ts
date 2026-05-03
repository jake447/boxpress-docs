import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const CONTENT_ROOT = path.join(process.cwd(), "content");

export type CategoryMeta = {
  title: string;
  icon: string;
  order: number;
  slug: string;
  description?: string;
  articles: { slug: string; title: string }[];
};

export type ArticleFrontmatter = {
  title: string;
  description: string;
  category: string;
  lastUpdated: string;
  order: number;
};

export type Article = {
  slug: string[];
  category: string;
  fileSlug: string;
  frontmatter: ArticleFrontmatter;
  content: string;
};

export function getCategories(): CategoryMeta[] {
  if (!fs.existsSync(CONTENT_ROOT)) return [];
  const dirs = fs
    .readdirSync(CONTENT_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  const categories: CategoryMeta[] = [];
  for (const dir of dirs) {
    const metaPath = path.join(CONTENT_ROOT, dir, "_meta.json");
    if (!fs.existsSync(metaPath)) continue;
    const raw = JSON.parse(fs.readFileSync(metaPath, "utf-8"));
    categories.push({
      slug: dir,
      title: raw.title,
      icon: raw.icon,
      order: raw.order ?? 99,
      description: raw.description,
      articles: raw.articles ?? [],
    });
  }
  categories.sort((a, b) => a.order - b.order);
  return categories;
}

export function getAllArticles(): Article[] {
  const categories = getCategories();
  const articles: Article[] = [];
  for (const cat of categories) {
    for (const a of cat.articles) {
      const filePath = path.join(CONTENT_ROOT, cat.slug, `${a.slug}.mdx`);
      if (!fs.existsSync(filePath)) continue;
      const file = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(file);
      articles.push({
        slug: [cat.slug, a.slug],
        category: cat.slug,
        fileSlug: a.slug,
        frontmatter: data as ArticleFrontmatter,
        content,
      });
    }
  }
  return articles;
}

export function getArticle(slug: string[]): Article | null {
  if (slug.length !== 2) return null;
  const [category, fileSlug] = slug;
  const filePath = path.join(CONTENT_ROOT, category, `${fileSlug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const file = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(file);
  return {
    slug,
    category,
    fileSlug,
    frontmatter: data as ArticleFrontmatter,
    content,
  };
}

export type TocEntry = { id: string; text: string; level: 2 | 3 };

export function extractToc(markdown: string): TocEntry[] {
  const entries: TocEntry[] = [];
  const lines = markdown.split("\n");
  let inFence = false;
  for (const line of lines) {
    if (line.startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = line.match(/^(#{2,3})\s+(.*)$/);
    if (!m) continue;
    const level = m[1].length as 2 | 3;
    const text = m[2].trim().replace(/[`*_]/g, "");
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    entries.push({ id, text, level });
  }
  return entries;
}
