import type { ReactNode } from "react";

export function Badge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-border bg-surface/50 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted backdrop-blur ${className}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-brand" aria-hidden />
      {children}
    </span>
  );
}
