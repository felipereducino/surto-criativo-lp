const WIDTH = 1200;
const HEIGHT = 420;
const STEPS = 48;

function wave(yBase: number, amp: number, phase: number, freq: number) {
  let d = `M0 ${yBase.toFixed(1)}`;
  for (let i = 1; i <= STEPS; i++) {
    const x = (WIDTH / STEPS) * i;
    const y = yBase + Math.sin(i * freq + phase) * amp * Math.sin((i / STEPS) * Math.PI);
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

const LINES = Array.from({ length: 9 }, (_, i) => {
  const yBase = 40 + i * 42;
  return wave(yBase, 26 + i * 3, i * 0.8, 0.55 + i * 0.02);
});

export function TopoLines({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        className="h-full w-full"
        style={{
          maskImage: "linear-gradient(to top, #000 10%, transparent 95%)",
          WebkitMaskImage: "linear-gradient(to top, #000 10%, transparent 95%)",
        }}
      >
        <defs>
          <linearGradient id="topo-stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00e8c3" />
            <stop offset="34%" stopColor="#5389ff" />
            <stop offset="60%" stopColor="#c55bff" />
            <stop offset="86%" stopColor="#ff8a4d" />
            <stop offset="100%" stopColor="#ffd84a" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#topo-stroke)" strokeWidth="1" opacity="0.16">
          {LINES.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </svg>
    </div>
  );
}
