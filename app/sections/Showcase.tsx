import { Badge } from "../components/ui/Badge";
import { SurrealBackground } from "../components/backgrounds/SurrealBackground";
import { Reveal } from "../components/motion/Reveal";
import { Scramble } from "../components/motion/Scramble";

export function Showcase() {
  return (
    <section id="showcase" className="relative isolate overflow-hidden py-24 sm:py-32">
      <SurrealBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>
            <Scramble text="Projetos" />
          </Badge>
          <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            <Scramble text="Software feito para " />
            <span className="text-gradient">crescer</span>.
          </h2>
          <p className="mt-4 text-lg text-secondary">
            Cada produto que entregamos nasce pensado para performance, resiliência e escala.
          </p>
        </Reveal>

        <Reveal variant="scaleIn" className="mx-auto mt-14 max-w-5xl">
          <div className="glass glow-brand relative overflow-hidden rounded-3xl border-gradient p-2 sm:p-3">
            <div
              className="relative overflow-hidden rounded-2xl bg-[#09090b]"
              data-cursor="hover"
              data-cursor-label="assistir"
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                poster="/intro-poster.jpg"
                className="aspect-video h-auto w-full"
              >
                <source src="/intro.webm" type="video/webm" />
                <source src="/intro.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
