import Image from "next/image";
import type { ReactNode } from "react";
import { Badge } from "../components/ui/Badge";
import { GridBackground } from "../components/backgrounds/GridBackground";
import { NodesBackground } from "../components/backgrounds/NodesBackground";
import { BlurGradientBackground } from "../components/backgrounds/BlurGradientBackground";
import { Reveal } from "../components/motion/Reveal";
import { RevealItem } from "../components/motion/RevealItem";
import { Parallax } from "../components/motion/Parallax";
import { Scramble } from "../components/motion/Scramble";
import { CloudArchitectureDiagram } from "../components/architecture/CloudArchitectureDiagram";
import { CommitToDeployTerminal } from "../components/terminal/CommitToDeployTerminal";
import { LiveObservabilityDashboard } from "../components/dashboard/LiveObservabilityDashboard";

type BgType = "grid" | "nodes" | "blur";

function Check() {
  return (
    <span
      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-brand-soft"
      aria-hidden
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
  );
}

type RowData = {
  /** Mídia ao vivo plugável — quando presente, substitui a imagem estática. */
  media?: ReactNode;
  image?: string;
  alt: string;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  desc: string;
  bullets: string[];
  reverse: boolean;
  background: BgType;
  topBorder: boolean;
};

const ROWS: RowData[] = [
  {
    media: <CloudArchitectureDiagram />,
    alt: "Diagrama interativo de arquitetura em nuvem e microsserviços",
    eyebrow: "Cloud & Microsserviços",
    titleLead: "Arquiteturas que escalam sob",
    titleAccent: "demanda",
    desc: "Modelamos sistemas em contêineres e serviços desacoplados que crescem de forma elástica, sem comprometer estabilidade.",
    bullets: [
      "Contêineres e orquestração com Kubernetes",
      "Microsserviços desacoplados e event-driven",
      "Auto-scaling e alta disponibilidade",
    ],
    reverse: false,
    background: "grid",
    topBorder: true,
  },
  {
    media: <CommitToDeployTerminal />,
    alt: "Terminal mostrando pipeline de integração e entrega contínua ao vivo",
    eyebrow: "Pipelines & Entrega Contínua",
    titleLead: "Do commit ao deploy em",
    titleAccent: "minutos",
    desc: "Automatizamos todo o caminho até a produção com qualidade garantida em cada etapa, entregando valor com frequência e segurança.",
    bullets: [
      "CI/CD automatizado com quality gates",
      "Testes e revisões em cada pull request",
      "Rollbacks seguros e deploys sem downtime",
    ],
    reverse: true,
    background: "grid",
    topBorder: true,
  },
  {
    media: <LiveObservabilityDashboard />,
    alt: "Painel de observabilidade ao vivo com métricas e gráficos",
    eyebrow: "Dashboards & Observabilidade",
    titleLead: "Enxergue o produto em",
    titleAccent: "tempo real",
    desc: "Unificamos dados de toda a stack em painéis claros e acionáveis, para que decisões sejam tomadas com informação, não intuição.",
    bullets: [
      "Métricas, logs e traces unificados",
      "Alertas proativos e SLOs bem definidos",
      "Painéis executivos e operacionais",
    ],
    reverse: false,
    background: "grid",
    topBorder: true,
  },
];

function FeatureRow(row: RowData) {
  const media = row.media ?? (
    <div className="glass glow-brand overflow-hidden rounded-2xl border-gradient">
      <Image
        src={row.image ?? ""}
        alt={row.alt}
        width={1672}
        height={940}
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="h-auto w-full"
      />
    </div>
  );

  return (
    <div
      className={`relative isolate overflow-hidden ${
        row.topBorder ? "border-t border-border/50" : ""
      }`}
    >
      {row.background === "nodes" && <NodesBackground className="opacity-60" density={0.7} />}
      {row.background === "blur" && <BlurGradientBackground />}
      {row.background === "grid" && <GridBackground className="opacity-60" />}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <Parallax
          speed={row.reverse ? -0.1 : 0.1}
          className={row.reverse ? "lg:order-2" : ""}
        >
          {media}
        </Parallax>

        <Reveal as="div" stagger={0.08} className={row.reverse ? "lg:order-1" : ""}>
          <RevealItem>
            <Badge>
              <Scramble text={row.eyebrow} />
            </Badge>
          </RevealItem>
          <RevealItem as="div">
            <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              <Scramble text={`${row.titleLead} `} />
              <span className="text-gradient">{row.titleAccent}</span>
            </h3>
          </RevealItem>
          <RevealItem as="div">
            <p className="mt-4 text-lg leading-relaxed text-secondary">{row.desc}</p>
          </RevealItem>
          <RevealItem as="ul" className="mt-7 space-y-3.5">
            {row.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-[15px] text-secondary">
                <Check />
                {bullet}
              </li>
            ))}
          </RevealItem>
        </Reveal>
      </div>
    </div>
  );
}

export function FeatureRows() {
  return (
    <section aria-label="Capacidades técnicas">
      {ROWS.map((row) => (
        <FeatureRow key={row.eyebrow} {...row} />
      ))}
    </section>
  );
}
