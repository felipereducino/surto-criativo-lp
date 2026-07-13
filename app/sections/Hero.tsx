import Image from "next/image";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { GradientFlowCanvas } from "../components/webgpu/GradientFlowCanvas";
import { GridBackground } from "../components/backgrounds/GridBackground";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[92vh] items-center overflow-hidden pt-28 pb-20"
    >
      {/* Fundo WebGPU (fluxo de gradiente) + grid técnico sutil */}
      <GradientFlowCanvas intensity={1} />
      <GridBackground className="opacity-40" />
      {/* scrim no topo para legibilidade do nav sobre o fluxo de gradiente */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background/85 via-background/25 to-transparent" />
      {/* fade para o fundo da página */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Coluna de texto */}
        <div className="max-w-2xl">
          <Badge>Engenharia de software</Badge>
          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Transformamos ideias em <span className="text-gradient">software de alto impacto</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-secondary">
            Projetamos, desenvolvemos e escalamos produtos digitais utilizando
            engenharia de software moderna.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#showcase" variant="primary" size="lg">
              Conheça nossos projetos
            </Button>
            <Button href="#contato" variant="secondary" size="lg">
              Fale conosco
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-muted">
            <span>Discovery</span>
            <span className="h-1 w-1 rounded-full bg-border-strong" />
            <span>Engenharia</span>
            <span className="h-1 w-1 rounded-full bg-border-strong" />
            <span>Escala</span>
          </div>
        </div>

        {/* Coluna da imagem (LCP-friendly, estática) */}
        <div className="relative">
          <div className="glass glow-brand relative overflow-hidden rounded-3xl border-gradient animate-float-slow">
            <Image
              src="/hero.webp"
              alt="Ilustração isométrica de arquitetura de software da Surto Criativo"
              width={1672}
              height={941}
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="h-auto w-full"
            />
          </div>

          {/* chips flutuantes decorativos */}
          <div className="glass absolute -left-4 top-8 hidden items-center gap-2 rounded-full px-3 py-2 text-xs font-medium text-secondary shadow-lg animate-float sm:flex">
            <span className="h-2 w-2 rounded-full bg-cyan" />
            99.98% uptime
          </div>
          <div
            className="glass absolute -right-3 bottom-10 hidden items-center gap-2 rounded-full px-3 py-2 font-mono text-xs text-secondary shadow-lg animate-float sm:flex"
            style={{ animationDelay: "-2.5s" }}
          >
            <span className="h-2 w-2 rounded-full bg-violet" />
            CI/CD
          </div>
        </div>
      </div>
    </section>
  );
}
