/** Barra de progresso do terminal (trilho + preenchimento gradiente da marca). */
export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.round(value * 100);
  return (
    <div className="w-full max-w-md">
      <div className="flex items-center justify-between text-secondary">
        <span>{label}</span>
        <span className="tabular-nums text-muted">{pct}%</span>
      </div>
      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-border/70">
        <div
          className="bg-gradient-brand h-full rounded-full"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
