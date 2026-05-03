"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Fuse from "fuse.js";

type IndexEntry = {
  href: string;
  title: string;
  description: string;
  category: string;
  excerpt: string;
};

export function SearchResults() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  const [index, setIndex] = useState<IndexEntry[] | null>(null);

  useEffect(() => {
    fetch("/search-index.json")
      .then((r) => r.json())
      .then((d) => setIndex(d as IndexEntry[]))
      .catch(() => setIndex([]));
  }, []);

  const fuse = useMemo(() => {
    if (!index) return null;
    return new Fuse(index, {
      keys: [
        { name: "title", weight: 2 },
        { name: "description", weight: 1.5 },
        { name: "excerpt", weight: 1 },
        { name: "category", weight: 0.5 },
      ],
      threshold: 0.4,
      includeScore: true,
    });
  }, [index]);

  const results = useMemo(() => {
    if (!fuse || !q.trim()) return [];
    return fuse.search(q).slice(0, 30);
  }, [fuse, q]);

  return (
    <div className="py-8">
      <h1 className="font-display text-3xl font-bold mb-2">Search</h1>
      {q ? (
        <p className="text-[var(--muted-foreground)] mb-6">
          {results.length} {results.length === 1 ? "result" : "results"} for{" "}
          <span className="text-[var(--accent)]">&ldquo;{q}&rdquo;</span>
        </p>
      ) : (
        <p className="text-[var(--muted-foreground)] mb-6">
          Type a query in the search bar to find articles.
        </p>
      )}

      {!index && q && <p className="text-[var(--muted-foreground)]">Loading index...</p>}

      <ul className="space-y-3">
        {results.map(({ item }) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block p-4 rounded-lg border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--card)] transition-colors"
            >
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-xs uppercase tracking-wide text-[var(--accent)] font-semibold">
                  {item.category}
                </span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-[var(--foreground)]">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--muted-foreground)] mt-1 line-clamp-2">
                {item.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
