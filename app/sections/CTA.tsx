import { Badge } from "../components/ui/Badge";
import { BlurGradientBackground } from "../components/backgrounds/BlurGradientBackground";
import { Reveal } from "../components/motion/Reveal";
import { RevealItem } from "../components/motion/RevealItem";
import { Scramble } from "../components/motion/Scramble";
import { BriefingTerminal } from "../components/contact/BriefingTerminal";
import { accentVar } from "../lib/accents";

export function CTA() {
  return (
    <section id="contato" className="relative isolate overflow-hidden py-24 sm:py-32">
      <BlurGradientBackground intensity={1.3} />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        {/* Esquerda — copy */}
        <Reveal as="div" stagger={0.1}>
          <RevealItem as="div">
            <Badge>
              <Scramble text="Contato" />
            </Badge>
          </RevealItem>
          <RevealItem as="div">
            <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              <Scramble text="Vamos construir seu " />
              <span className="text-gradient">próximo produto</span>?
            </h2>
          </RevealItem>
          <RevealItem as="div">
            <p className="mt-5 max-w-md text-lg text-secondary">
              Conte sua ideia no terminal ao lado. Respondemos rápido e começamos pelo que
              realmente importa.
            </p>
          </RevealItem>
          <RevealItem as="div">
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {/* Disponibilidade — ponto pulsante (mesmo padrão "ao vivo" do dashboard;
                  animate-ping é CSS → congela sozinho em reduced-motion, sem branch JS). */}
              <span className="inline-flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span
                    className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                    style={{ background: accentVar("cyan") }}
                  />
                  <span
                    className="relative inline-flex h-2.5 w-2.5 rounded-full"
                    style={{ background: accentVar("cyan") }}
                  />
                </span>
                <span className="font-mono text-sm text-secondary">
                  {"Disponível · resposta em < 24h"}
                </span>
              </span>
              <a
                href="mailto:contato@surtocriativo.com"
                className="font-mono text-sm text-muted underline decoration-dotted underline-offset-2 transition-colors hover:text-foreground"
              >
                contato@surtocriativo.com
              </a>
            </div>
          </RevealItem>
        </Reveal>

        {/* Direita — terminal de briefing */}
        <Reveal as="div" variant="scaleIn">
          <BriefingTerminal />
        </Reveal>
      </div>
    </section>
  );
}
