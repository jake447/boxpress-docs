"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { TocEntry } from "@/lib/content";

export function Toc({ entries }: { entries: TocEntry[] }) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (entries.length === 0) return;
    const observer = new IntersectionObserver(
      (items) => {
        const visible = items.filter((i) => i.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -70% 0px" }
    );
    for (const entry of entries) {
      const el = document.getElementById(entry.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [entries]);

  if (entries.length === 0) return null;

  return (
    <aside className="w-56 shrink-0 hidden xl:block">
      <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto py-6 pl-4 border-l border-[var(--border)]">
        <h4 className="font-serif text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)] mb-3">
          On this page
        </h4>
        <ul className="space-y-1.5">
          {entries.map((e) => (
            <li key={e.id} className={cn(e.level === 3 && "pl-3")}>
              <a
                href={`#${e.id}`}
                className={cn(
                  "block text-sm transition-colors leading-snug",
                  activeId === e.id
                    ? "text-[var(--accent)] font-medium"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                )}
              >
                {e.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
