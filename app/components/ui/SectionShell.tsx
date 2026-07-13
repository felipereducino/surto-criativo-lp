import type { ReactNode } from "react";
import { GridBackground } from "../backgrounds/GridBackground";
import { SurrealBackground } from "../backgrounds/SurrealBackground";
import { BlurGradientBackground } from "../backgrounds/BlurGradientBackground";

type BgType = "grid" | "nodes" | "blur" | "none";

export function SectionShell({
  id,
  background = "none",
  className = "",
  containerClassName = "",
  children,
  topBorder = false,
}: {
  id?: string;
  background?: BgType;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
  topBorder?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative isolate overflow-hidden ${
        topBorder ? "border-t border-border/60" : ""
      } ${className}`}
    >
      {background === "grid" && <GridBackground />}
      {background === "nodes" && <SurrealBackground />}
      {background === "blur" && <BlurGradientBackground />}
      <div
        className={`relative z-10 mx-auto w-full max-w-7xl px-6 ${containerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
