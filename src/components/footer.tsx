import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] mt-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-10 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-md bg-[var(--accent)] flex items-center justify-center text-[var(--accent-foreground)] font-display text-sm font-bold">
              B
            </div>
            <span className="font-display text-lg font-bold">Boxpress</span>
          </div>
          <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
            The operating system for cigar shops, brands, and lounges. Sell,
            ship, comply, and grow on infrastructure built for tobacco.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wide text-[var(--foreground)] mb-3">
            Product
          </h4>
          <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
            <li>
              <Link href="https://boxpress.io" className="hover:text-[var(--accent)]">
                Marketing site
              </Link>
            </li>
            <li>
              <Link href="https://demo.boxpress.io" className="hover:text-[var(--accent)]">
                Live demo
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-[var(--accent)]">
                Documentation
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wide text-[var(--foreground)] mb-3">
            Support
          </h4>
          <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
            <li>
              <a href="mailto:support@boxpress.io" className="hover:text-[var(--accent)]">
                support@boxpress.io
              </a>
            </li>
            <li>
              <Link href="/docs/troubleshooting/healthcheck-failures" className="hover:text-[var(--accent)]">
                Troubleshooting
              </Link>
            </li>
            <li>
              <Link href="/docs/getting-started/first-login" className="hover:text-[var(--accent)]">
                Getting started
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wide text-[var(--foreground)] mb-3">
            Open source
          </h4>
          <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
            <li>
              <Link href="https://github.com/jake447/boxpress-docs" className="hover:text-[var(--accent)]">
                Docs on GitHub
              </Link>
            </li>
            <li>
              <Link href="https://github.com/jake447/boxpress-docs/issues" className="hover:text-[var(--accent)]">
                File an issue
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)] py-5 text-center text-xs text-[var(--muted-foreground)]">
        Boxpress, copyright {new Date().getFullYear()}. Built for the cigar industry.
      </div>
    </footer>
  );
}
