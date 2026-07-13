import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { GradientFlowCanvas } from "../components/webgpu/GradientFlowCanvas";
import { Reveal } from "../components/motion/Reveal";
import { RevealItem } from "../components/motion/RevealItem";
import { Scramble } from "../components/motion/Scramble";
import { Magnetic } from "../components/motion/Magnetic";
import { HeroMedia } from "./HeroMedia";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[92vh] items-center overflow-hidden pt-28 pb-20"
    >
      {/* Fundo WebGPU (fluxo de gradiente) + grid técnico sutil */}
      <GradientFlowCanvas intensity={1} />
      {/* scrim no topo para legibilidade do nav sobre o fluxo de gradiente */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background/85 via-background/25 to-transparent" />
      {/* fade para o fundo da página */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Coluna de texto — entra em cascata ao montar (coordena com o fim do boot) */}
        <Reveal as="div" play="mount" stagger={0.1} delay={0.2} className="max-w-2xl">
          <RevealItem>
            <Badge>
              <Scramble text="Engenharia de software" />
            </Badge>
          </RevealItem>
          <RevealItem as="div">
            <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              <Scramble text="Transformamos ideias em " />
              <span className="text-gradient">software de alto impacto</span>.
            </h1>
          </RevealItem>
          <RevealItem as="div">
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-secondary">
              Projetamos, desenvolvemos e escalamos produtos digitais utilizando
              engenharia de software moderna.
            </p>
          </RevealItem>
          <RevealItem as="div" className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Magnetic className="w-full sm:w-auto">
              <Button href="#showcase" variant="primary" size="lg" className="w-full sm:w-auto">
                Conheça nossos projetos
              </Button>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <Button href="#contato" variant="secondary" size="lg" className="w-full sm:w-auto">
                Fale conosco
              </Button>
            </Magnetic>
          </RevealItem>

          <RevealItem as="div">
            <div className="mt-10 flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-muted">
              <span>Discovery</span>
              <span className="h-1 w-1 rounded-full bg-border-strong" />
              <span>Engenharia</span>
              <span className="h-1 w-1 rounded-full bg-border-strong" />
              <span>Escala</span>
            </div>
          </RevealItem>
        </Reveal>

        {/* Coluna do vídeo — fluxo do processo (HyperFrames). O poster garante o
            primeiro paint (LCP) antes do vídeo carregar. */}
        <Reveal play="mount" variant="scaleIn" delay={0.35}>
          <HeroMedia />
        </Reveal>
      </div>
    </section>
  );
}
