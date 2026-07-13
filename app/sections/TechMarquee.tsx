const ROW_A = [
  "Kubernetes",
  "Go",
  "TypeScript",
  "React",
  "Node.js",
  "PostgreSQL",
  "Kafka",
  "gRPC",
  "Next.js",
];

const ROW_B = [
  "Terraform",
  "Redis",
  "AWS",
  "GCP",
  "OpenTelemetry",
  "Docker",
  "GraphQL",
  "Rust",
  "Python",
];

const FADE =
  "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)";

function Chip({ label }: { label: string }) {
  return (
    <span className="mx-2 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface/40 px-4 py-2 font-mono text-sm text-secondary backdrop-blur">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-brand" aria-hidden />
      {label}
    </span>
  );
}

function Track({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="flex overflow-hidden" style={{ maskImage: FADE, WebkitMaskImage: FADE }}>
      <ul
        className={`flex w-max shrink-0 animate-marquee items-center py-1 ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {/* duas cópias → translateX(-50%) faz o loop sem emenda */}
        {[...items, ...items].map((label, i) => (
          <li key={`${label}-${i}`}>
            <Chip label={label} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TechMarquee() {
  return (
    <section
      aria-label="Tecnologias que utilizamos"
      className="grain relative isolate overflow-hidden border-y border-border/60 bg-surface/20 py-10"
    >
      <div className="mb-5 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
        Construído com tecnologia de ponta
      </div>
      <div className="flex flex-col gap-3">
        <Track items={ROW_A} />
        <Track items={ROW_B} reverse />
      </div>
    </section>
  );
}
