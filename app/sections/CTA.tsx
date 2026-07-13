import { Button } from "../components/ui/Button";
import { BlurGradientBackground } from "../components/backgrounds/BlurGradientBackground";

export function CTA() {
  return (
    <section id="contato" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="glass glow-brand border-gradient relative isolate overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-16 sm:py-20">
          <BlurGradientBackground intensity={1.6} />
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Vamos construir seu <span className="text-gradient">próximo produto</span>?
            </h2>
            <p className="mt-5 text-lg text-secondary">
              Conte sua ideia para o nosso time. Respondemos rápido e começamos pelo que
              realmente importa.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="mailto:contato@surtocriativo.com" variant="primary" size="lg">
                Fale conosco
              </Button>
              <Button href="#showcase" variant="secondary" size="lg">
                Conheça nossos projetos
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
