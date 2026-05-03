import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import type { Metadata } from "next";
import { getAllArticles, getCategories, extractToc } from "@/lib/content";
import { Toc } from "@/components/toc";
import { mdxComponents } from "@/components/mdx";
import { compile, run } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const articles = getAllArticles();
  const article = articles.find((a) => a.slug.join("/") === slug.join("/"));
  if (!article) return {};
  const url = `https://docs.boxpress.io/docs/${article.slug.join("/")}`;
  return {
    title: article.frontmatter.title,
    description: article.frontmatter.description,
    alternates: { canonical: url },
    openGraph: {
      title: article.frontmatter.title,
      description: article.frontmatter.description,
      url,
      type: "article",
      publishedTime: article.frontmatter.lastUpdated,
    },
    twitter: {
      card: "summary_large_image",
      title: article.frontmatter.title,
      description: article.frontmatter.description,
    },
  };
}

async function renderMdx(source: string) {
  const compiled = await compile(source, {
    outputFormat: "function-body",
    development: false,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { default: Content } = await run(String(compiled), {
    ...(runtime as any),
    baseUrl: import.meta.url,
  });
  return Content;
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const articles = getAllArticles();
  const article = articles.find((a) => a.slug.join("/") === slug.join("/"));
  if (!article) notFound();

  const Content = await renderMdx(article.content);
  const toc = extractToc(article.content);

  const categories = getCategories();
  const category = categories.find((c) => c.slug === article.category);
  const articleIdx =
    category?.articles.findIndex((a) => a.slug === article.fileSlug) ?? -1;
  const prev =
    category && articleIdx > 0 ? category.articles[articleIdx - 1] : null;
  const next =
    category && articleIdx >= 0 && articleIdx < (category.articles.length - 1)
      ? category.articles[articleIdx + 1]
      : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.frontmatter.title,
    description: article.frontmatter.description,
    datePublished: article.frontmatter.lastUpdated,
    dateModified: article.frontmatter.lastUpdated,
    author: { "@type": "Organization", name: "Boxpress" },
    publisher: { "@type": "Organization", name: "Boxpress" },
    mainEntityOfPage: `https://docs.boxpress.io/docs/${article.slug.join("/")}`,
  };

  return (
    <div className="flex gap-8">
      <article className="flex-1 min-w-0 py-8 max-w-3xl">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <nav className="text-sm text-[var(--muted-foreground)] mb-4 flex items-center gap-2">
          <Link href="/" className="hover:text-[var(--accent)]">
            Docs
          </Link>
          <span>/</span>
          <span className="text-[var(--accent)]">{category?.title}</span>
        </nav>

        <header className="mb-8 pb-6 border-b border-[var(--border)]">
          <h1 className="font-display text-4xl font-bold leading-[1.1] mb-3 tracking-tight">
            {article.frontmatter.title}
          </h1>
          <p className="text-lg text-[var(--muted-foreground)] leading-relaxed">
            {article.frontmatter.description}
          </p>
          <div className="flex items-center gap-2 mt-4 text-xs text-[var(--muted-foreground)]">
            <Calendar className="w-3.5 h-3.5" />
            Last updated {article.frontmatter.lastUpdated}
          </div>
        </header>

        <div className="prose-docs">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          <Content components={mdxComponents as any} />
        </div>

        <nav className="mt-12 pt-6 border-t border-[var(--border)] grid sm:grid-cols-2 gap-3">
          {prev ? (
            <Link
              href={`/docs/${article.category}/${prev.slug}`}
              className="group flex items-center gap-3 p-4 rounded-lg border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[var(--muted-foreground)] group-hover:text-[var(--accent)] group-hover:-translate-x-1 transition" />
              <div>
                <div className="text-xs text-[var(--muted-foreground)]">
                  Previous
                </div>
                <div className="font-medium text-sm">{prev.title}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/docs/${article.category}/${next.slug}`}
              className="group flex items-center gap-3 p-4 rounded-lg border border-[var(--border)] hover:border-[var(--accent)] transition-colors text-right justify-end sm:justify-end"
            >
              <div>
                <div className="text-xs text-[var(--muted-foreground)]">
                  Next
                </div>
                <div className="font-medium text-sm">{next.title}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--muted-foreground)] group-hover:text-[var(--accent)] group-hover:translate-x-1 transition" />
            </Link>
          ) : null}
        </nav>
      </article>
      <Toc entries={toc} />
    </div>
  );
}
