import { Badge } from "../components/ui/Badge";
import { SectionShell } from "../components/ui/SectionShell";
import { Reveal } from "../components/motion/Reveal";
import { RevealItem } from "../components/motion/RevealItem";
import { Scramble } from "../components/motion/Scramble";
import { ProcessRail } from "./ProcessRail";

const STEPS = [
  {
    num: "01",
    title: "Descoberta",
    desc: "Entendemos o problema, o usuário e o negócio antes de escrever a primeira linha de código.",
  },
  {
    num: "02",
    title: "Design",
    desc: "Arquitetura, fluxos e protótipos que validam a solução com baixo custo e rapidez.",
  },
  {
    num: "03",
    title: "Engenharia",
    desc: "Desenvolvimento iterativo, testado e revisado, com entregas contínuas a cada sprint.",
  },
  {
    num: "04",
    title: "Escala",
    desc: "Monitoramento, otimização e evolução do produto conforme ele cresce em uso e complexidade.",
  },
];

export function Process() {
  return (
    <SectionShell id="processo" background="nodes" className="py-24 sm:py-32" topBorder>
      <Reveal className="mx-auto max-w-2xl text-center">
        <Badge>
          <Scramble text="Como trabalhamos" />
        </Badge>
        <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          <Scramble text="Um processo desenhado para reduzir risco e acelerar entrega" />
        </h2>
        <p className="mt-4 text-lg text-secondary">
          Da primeira conversa até a escala, cada etapa conectada à anterior.
        </p>
      </Reveal>

      <ProcessRail>
        <Reveal
          as="div"
          stagger={0.12}
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {STEPS.map((step) => (
            <RevealItem key={step.num} className="relative">
              <div className="glow-brand border-gradient flex h-14 w-14 items-center justify-center rounded-full bg-surface font-mono text-sm font-medium">
                {step.num}
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-secondary">{step.desc}</p>
            </RevealItem>
          ))}
        </Reveal>
      </ProcessRail>
    </SectionShell>
  );
}
