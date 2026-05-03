"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { getIcon } from "@/lib/icons";
import type { CategoryMeta } from "@/lib/content";

export function Sidebar({ categories }: { categories: CategoryMeta[] }) {
  const pathname = usePathname();
  return (
    <aside className="w-64 shrink-0 border-r border-[var(--border)] py-6 pr-4 hidden lg:block">
      <nav className="space-y-6 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2">
        {categories.map((cat) => {
          const Icon = getIcon(cat.icon);
          return (
            <div key={cat.slug}>
              <div className="flex items-center gap-2 px-2 mb-2">
                <Icon className="w-4 h-4 text-[var(--accent)]" />
                <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {cat.title}
                </h4>
              </div>
              <ul className="space-y-0.5">
                {cat.articles.map((a) => {
                  const href = `/docs/${cat.slug}/${a.slug}`;
                  const active = pathname === href;
                  return (
                    <li key={a.slug}>
                      <Link
                        href={href}
                        className={cn(
                          "block rounded-md px-3 py-1.5 text-sm transition-colors border-l-2",
                          active
                            ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)] font-medium"
                            : "border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--border)]"
                        )}
                      >
                        {a.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
