// Fundo de gradiente fluido em CSS puro — usado quando o browser não tem
// WebGPU (Safari antigo, Firefox sem flag) ou com prefers-reduced-motion.
// Mesma API do GradientFlowCanvas (className, intensity).
export function GradientFlowFallback({
  className = "",
  intensity = 1,
}: {
  className?: string;
  intensity?: number;
}) {
  const op = (base: number) => Math.min(0.65, base * intensity);

  const blob = "absolute rounded-full animate-gradient-drift";

  return (
    <div
      aria-hidden
      className={`overflow-hidden ${className}`}
      style={{ background: "var(--background)" }}
    >
      <div
        className={`${blob}`}
        style={{
          left: "-10%",
          top: "-20%",
          width: "55%",
          height: "70%",
          filter: "blur(120px)",
          background: "radial-gradient(circle, var(--accent-cyan), transparent 66%)",
          opacity: op(0.32),
        }}
      />
      <div
        className={`${blob}`}
        style={{
          left: "20%",
          top: "10%",
          width: "60%",
          height: "80%",
          filter: "blur(140px)",
          background: "radial-gradient(circle, var(--accent-violet), transparent 66%)",
          opacity: op(0.34),
          animationDelay: "-4s",
        }}
      />
      <div
        className={`${blob}`}
        style={{
          right: "-12%",
          top: "-8%",
          width: "48%",
          height: "60%",
          filter: "blur(120px)",
          background: "radial-gradient(circle, var(--accent-blue), transparent 66%)",
          opacity: op(0.28),
          animationDelay: "-7s",
        }}
      />
      <div
        className={`${blob}`}
        style={{
          left: "30%",
          bottom: "-25%",
          width: "55%",
          height: "65%",
          filter: "blur(130px)",
          background: "radial-gradient(circle, var(--accent-orange), transparent 66%)",
          opacity: op(0.24),
          animationDelay: "-10s",
        }}
      />
      <div
        className={`${blob}`}
        style={{
          right: "8%",
          bottom: "-10%",
          width: "42%",
          height: "55%",
          filter: "blur(120px)",
          background: "radial-gradient(circle, var(--accent-pink), transparent 66%)",
          opacity: op(0.22),
          animationDelay: "-13s",
        }}
      />
      {/* grão sutil */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.04,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
