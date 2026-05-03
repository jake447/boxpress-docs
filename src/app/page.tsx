import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { getCategories, getAllArticles } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { SearchBar } from "@/components/search-bar";

export default function HomePage() {
  const categories = getCategories();
  const articles = getAllArticles();
  const featured = articles.slice(0, 3);

  return (
    <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
      <section className="py-16 sm:py-24 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/5 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
            Documentation
          </span>
        </div>
        <h1 className="font-display text-5xl sm:text-6xl font-bold mb-5 leading-[1.05] tracking-tight">
          Run your cigar business <br />
          <span className="text-[var(--accent)]">on Boxpress.</span>
        </h1>
        <p className="text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto mb-8 leading-relaxed">
          Guides for tobacco shops, cigar brands, and lounges using Boxpress for
          POS, online sales, wholesale, drops, compliance, and operations.
        </p>
        <div className="max-w-xl mx-auto">
          <SearchBar />
        </div>
      </section>

      <section className="py-8">
        <h2 className="font-serif text-xl font-semibold uppercase tracking-wider text-[var(--muted-foreground)] mb-6">
          Browse by topic
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const Icon = getIcon(cat.icon);
            const first = cat.articles[0];
            const href = first
              ? `/docs/${cat.slug}/${first.slug}`
              : `/docs/${cat.slug}`;
            return (
              <Link
                key={cat.slug}
                href={href}
                className="group p-5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent)] transition-colors"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-md bg-[var(--accent)]/15 flex items-center justify-center text-[var(--accent)] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-lg font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                      {cat.articles.length}{" "}
                      {cat.articles.length === 1 ? "article" : "articles"}
                    </p>
                  </div>
                </div>
                {cat.description && (
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                    {cat.description}
                  </p>
                )}
                <div className="flex items-center gap-1 mt-3 text-sm text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">
                  Browse <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="py-12">
        <h2 className="font-serif text-xl font-semibold uppercase tracking-wider text-[var(--muted-foreground)] mb-6">
          Start here
        </h2>
        <div className="space-y-3">
          {featured.map((a) => (
            <Link
              key={a.slug.join("/")}
              href={`/docs/${a.slug.join("/")}`}
              className="flex items-center justify-between p-4 rounded-lg border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--card)] transition-colors group"
            >
              <div>
                <div className="text-xs uppercase tracking-wide text-[var(--accent)] font-semibold mb-1">
                  {a.frontmatter.category}
                </div>
                <h3 className="font-serif text-lg font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                  {a.frontmatter.title}
                </h3>
                <p className="text-sm text-[var(--muted-foreground)] mt-1">
                  {a.frontmatter.description}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[var(--muted-foreground)] group-hover:text-[var(--accent)] group-hover:translate-x-1 transition" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
