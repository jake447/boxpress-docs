import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = path.join(process.cwd(), "content");
const OUT = path.join(process.cwd(), "public", "search-index.json");

type Entry = {
  href: string;
  title: string;
  description: string;
  category: string;
  excerpt: string;
};

function firstParagraph(md: string): string {
  const lines = md.split("\n");
  const paragraphs: string[] = [];
  let buf = "";
  for (const line of lines) {
    if (line.startsWith("#") || line.startsWith("```") || line.startsWith("<")) continue;
    if (line.trim() === "") {
      if (buf.trim()) paragraphs.push(buf.trim());
      buf = "";
      if (paragraphs.length > 0) break;
    } else {
      buf += line + " ";
    }
  }
  if (buf.trim() && paragraphs.length === 0) paragraphs.push(buf.trim());
  return (paragraphs[0] ?? "").replace(/[*_`]/g, "").slice(0, 300);
}

function main() {
  if (!fs.existsSync(ROOT)) {
    console.warn("No content directory found, writing empty index.");
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, "[]");
    return;
  }

  const entries: Entry[] = [];
  const cats = fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory());

  for (const cat of cats) {
    const metaPath = path.join(ROOT, cat.name, "_meta.json");
    if (!fs.existsSync(metaPath)) continue;
    const meta = JSON.parse(fs.readFileSync(metaPath, "utf-8"));
    for (const article of meta.articles ?? []) {
      const filePath = path.join(ROOT, cat.name, `${article.slug}.mdx`);
      if (!fs.existsSync(filePath)) continue;
      const file = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(file);
      entries.push({
        href: `/docs/${cat.name}/${article.slug}`,
        title: data.title ?? article.title,
        description: data.description ?? "",
        category: meta.title ?? cat.name,
        excerpt: firstParagraph(content),
      });
    }
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(entries, null, 2));
  console.log(`Wrote ${entries.length} entries to ${OUT}`);
}

main();
