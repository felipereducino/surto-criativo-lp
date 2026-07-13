import type { ReactNode } from "react";

export function GlassCard({
  children,
  className = "",
  glow = false,
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  interactive?: boolean;
}) {
  return (
    <div
      className={`glass relative rounded-2xl ${glow ? "glow-brand" : ""} ${
        interactive
          ? "transition-all duration-300 hover:-translate-y-1 hover:border-border-strong"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
