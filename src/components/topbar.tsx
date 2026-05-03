import Link from "next/link";
import { Github } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { SearchBar } from "./search-bar";

export function Topbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 h-14 flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-7 h-7 rounded-md bg-[var(--accent)] flex items-center justify-center text-[var(--accent-foreground)] font-display text-lg font-bold">
            B
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl font-bold text-[var(--foreground)]">
              Boxpress
            </span>
            <span className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
              Docs
            </span>
          </div>
        </Link>

        <div className="flex-1 max-w-md mx-auto hidden md:block">
          <SearchBar />
        </div>

        <nav className="flex items-center gap-2 ml-auto">
          <Link
            href="https://boxpress.io"
            className="hidden sm:inline-block text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors px-3 py-1.5"
          >
            Marketing
          </Link>
          <Link
            href="https://demo.boxpress.io"
            className="hidden sm:inline-block text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors px-3 py-1.5"
          >
            Live demo
          </Link>
          <Link
            href="https://github.com/jake447/boxpress-docs"
            className="w-9 h-9 rounded-md border border-[var(--border)] hover:bg-[var(--muted)] transition-colors flex items-center justify-center text-[var(--foreground)]"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
