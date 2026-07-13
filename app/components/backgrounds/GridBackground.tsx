const PLUS_TILE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'%3E%3Cg fill='none' stroke='%23808697' stroke-width='1.3' stroke-linecap='round'%3E%3Cpath d='M64 57.5v13M57.5 64h13'/%3E%3C/g%3E%3C/svg%3E\")";

export function GridBackground({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {/* Linhas de grid discretas */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 90% 80% at 50% 40%, #000 10%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 50% 40%, #000 10%, transparent 78%)",
          opacity: 0.5,
        }}
      />
      {/* Marcas "+" nos cruzamentos */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: PLUS_TILE,
          backgroundSize: "128px 128px",
          maskImage: "radial-gradient(ellipse 90% 80% at 50% 40%, #000 5%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 50% 40%, #000 5%, transparent 72%)",
          opacity: 0.55,
        }}
      />
    </div>
  );
}
