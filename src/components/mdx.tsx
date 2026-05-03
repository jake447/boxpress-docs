import type { ReactNode } from "react";
import { Info, AlertTriangle, CheckCircle2, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutType = "info" | "warning" | "success" | "tip";

const calloutConfig: Record<
  CalloutType,
  { icon: typeof Info; classes: string; label: string }
> = {
  info: {
    icon: Info,
    classes: "border-[var(--accent)]/40 bg-[var(--accent)]/5 text-[var(--foreground)]",
    label: "Note",
  },
  warning: {
    icon: AlertTriangle,
    classes: "border-[var(--destructive)]/60 bg-[var(--destructive)]/10 text-[var(--foreground)]",
    label: "Warning",
  },
  success: {
    icon: CheckCircle2,
    classes: "border-emerald-500/40 bg-emerald-500/10 text-[var(--foreground)]",
    label: "Success",
  },
  tip: {
    icon: Lightbulb,
    classes: "border-[var(--accent)]/40 bg-[var(--accent)]/5 text-[var(--foreground)]",
    label: "Tip",
  },
};

export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}) {
  const config = calloutConfig[type];
  const Icon = config.icon;
  return (
    <div
      className={cn(
        "my-5 rounded-lg border p-4 flex gap-3",
        config.classes
      )}
    >
      <Icon className="w-5 h-5 mt-0.5 shrink-0 text-[var(--accent)]" />
      <div className="flex-1">
        <div className="font-semibold text-sm uppercase tracking-wide mb-1 text-[var(--accent)]">
          {title ?? config.label}
        </div>
        <div className="text-sm leading-relaxed [&>p]:my-0 [&>p+p]:mt-2">
          {children}
        </div>
      </div>
    </div>
  );
}

export function Steps({ children }: { children: ReactNode }) {
  return (
    <ol className="my-6 space-y-4 list-none pl-0 counter-reset-step">
      {children}
    </ol>
  );
}

export function Step({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-4 [counter-increment:step]">
      <div className="shrink-0 w-8 h-8 rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] flex items-center justify-center font-semibold text-sm before:content-[counter(step)]" />
      <div className="flex-1 pt-1">
        {title && <div className="font-semibold mb-1">{title}</div>}
        <div className="text-[var(--foreground)] [&>p]:my-1">{children}</div>
      </div>
    </li>
  );
}

export function CodeBlock({
  language,
  children,
}: {
  language?: string;
  children: ReactNode;
}) {
  return (
    <div className="my-5 rounded-lg border border-[var(--border)] bg-[var(--card)] overflow-hidden">
      {language && (
        <div className="px-4 py-1.5 text-xs uppercase tracking-wide text-[var(--muted-foreground)] border-b border-[var(--border)] bg-[var(--muted)]/30">
          {language}
        </div>
      )}
      <pre className="overflow-x-auto p-4 text-sm font-mono leading-relaxed">
        <code>{children}</code>
      </pre>
    </div>
  );
}

export function TenantOnly({
  type,
  children,
}: {
  type: "shop" | "brand" | "lounge" | "wholesale";
  children?: ReactNode;
}) {
  const labels: Record<string, string> = {
    shop: "Tobacco Shops",
    brand: "Cigar Brands",
    lounge: "Lounges",
    wholesale: "Wholesale Operators",
  };
  return (
    <div className="inline-flex items-center gap-2 my-2 px-2.5 py-1 rounded-full border border-[var(--accent)]/50 bg-[var(--accent)]/10 text-xs uppercase tracking-wide text-[var(--accent)] font-semibold">
      For {labels[type] ?? type}
      {children && <span className="normal-case text-[var(--foreground)] font-normal">{children}</span>}
    </div>
  );
}

export function ScreenshotPlaceholder({ caption }: { caption: string }) {
  return (
    <figure className="my-6">
      <div className="rounded-lg border-2 border-dashed border-[var(--border)] bg-[var(--muted)]/30 aspect-[16/9] flex items-center justify-center text-[var(--muted-foreground)] text-sm font-mono">
        [Screenshot: {caption}]
      </div>
      <figcaption className="text-center text-xs text-[var(--muted-foreground)] mt-2 italic">
        {caption}
      </figcaption>
    </figure>
  );
}

export const mdxComponents = {
  Callout,
  Steps,
  Step,
  CodeBlock,
  TenantOnly,
  ScreenshotPlaceholder,
};
