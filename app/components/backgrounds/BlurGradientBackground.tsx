export function BlurGradientBackground({
  className = "",
  intensity = 1,
}: {
  className?: string;
  intensity?: number;
}) {
  const op = (base: number) => Math.min(0.22, base * intensity);
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="absolute -left-24 top-[-6rem] h-[34rem] w-[34rem] rounded-full blur-[130px] animate-gradient-drift"
        style={{
          background: "radial-gradient(circle, var(--accent-cyan), transparent 68%)",
          opacity: op(0.09),
        }}
      />
      <div
        className="absolute left-1/2 top-1/4 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full blur-[150px] animate-gradient-drift"
        style={{
          background: "radial-gradient(circle, var(--accent-violet), transparent 68%)",
          opacity: op(0.1),
          animationDelay: "-5s",
        }}
      />
      <div
        className="absolute -right-24 bottom-[-8rem] h-[36rem] w-[36rem] rounded-full blur-[140px] animate-gradient-drift"
        style={{
          background: "radial-gradient(circle, var(--accent-orange), transparent 68%)",
          opacity: op(0.08),
          animationDelay: "-9s",
        }}
      />
    </div>
  );
}
