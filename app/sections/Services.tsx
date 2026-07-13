import { Badge } from "../components/ui/Badge";
import { GlassCard } from "../components/ui/GlassCard";
import { SectionShell } from "../components/ui/SectionShell";
import { Reveal } from "../components/motion/Reveal";
import { RevealItem } from "../components/motion/RevealItem";
import { Scramble } from "../components/motion/Scramble";

type IconName = "discovery" | "engineering" | "cloud" | "data" | "ai" | "architecture";

function Icon({ name }: { name: IconName }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "discovery":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 10.5 10.5 8.5 15.5 13.5 13.5" />
        </svg>
      );
    case "engineering":
      return (
        <svg {...common}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...common}>
          <path d="M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.6 1.5A3.5 3.5 0 0 0 6.5 19z" />
        </svg>
      );
    case "data":
      return (
        <svg {...common}>
          <path d="M3 3v18h18" />
          <rect x="7" y="10" width="3" height="7" rx="0.5" />
          <rect x="12" y="6" width="3" height="11" rx="0.5" />
          <rect x="17" y="13" width="3" height="4" rx="0.5" />
        </svg>
      );
    case "ai":
      return (
        <svg {...common}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case "architecture":
      return (
        <svg {...common}>
          <path d="M12 2 2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      );
  }
}

const SERVICES: { icon: IconName; accent: string; title: string; desc: string }[] = [
  {
    icon: "discovery",
    accent: "var(--accent-cyan)",
    title: "Discovery & Produto",
    desc: "Imersão, descoberta e definição de escopo para construir a coisa certa desde o primeiro sprint.",
  },
  {
    icon: "engineering",
    accent: "var(--accent-sky)",
    title: "Engenharia & APIs",
    desc: "Backends robustos, APIs performáticas e integrações confiáveis com código testável e limpo.",
  },
  {
    icon: "cloud",
    accent: "var(--accent-blue)",
    title: "Cloud & DevOps",
    desc: "Infraestrutura como código, CI/CD e observabilidade de ponta a ponta em qualquer nuvem.",
  },
  {
    icon: "data",
    accent: "var(--accent-purple)",
    title: "Dados & Dashboards",
    desc: "Pipelines de dados e painéis que transformam números dispersos em decisão de negócio.",
  },
  {
    icon: "ai",
    accent: "var(--accent-pink)",
    title: "IA & Integrações",
    desc: "Modelos, automações e agentes integrados de forma nativa ao seu produto e às suas operações.",
  },
  {
    icon: "architecture",
    accent: "var(--accent-orange)",
    title: "Escala & Arquitetura",
    desc: "Arquiteturas distribuídas e event-driven prontas para crescer sem quebrar sob carga.",
  },
];

export function Services() {
  return (
    <SectionShell id="servicos" background="grid" className="py-24 sm:py-32" topBorder>
      <Reveal className="mx-auto max-w-2xl text-center" stagger={0.08}>
        <RevealItem>
          <Badge>
            <Scramble text="O que fazemos" />
          </Badge>
        </RevealItem>
        <RevealItem as="div">
          <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            <Scramble text="Um time completo de engenharia, do discovery à escala" />
          </h2>
        </RevealItem>
        <RevealItem as="div">
          <p className="mt-4 text-lg text-secondary">
            Cobrimos todo o ciclo de vida do produto digital com times multidisciplinares.
          </p>
        </RevealItem>
      </Reveal>

      <Reveal
        as="div"
        stagger={0.08}
        delay={0.05}
        className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {SERVICES.map((service) => (
          <RevealItem key={service.title} variant="fadeUp">
            <GlassCard tilt interactive cursorLabel="ver" className="h-full p-7">
              <div
                className="border-gradient bg-gradient-brand-soft flex h-12 w-12 items-center justify-center rounded-xl"
                style={{ color: service.accent }}
              >
                <Icon name={service.icon} />
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">{service.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-secondary">{service.desc}</p>
            </GlassCard>
          </RevealItem>
        ))}
      </Reveal>
    </SectionShell>
  );
}
