import { Logo } from "../components/ui/Logo";
import { TopoLines } from "../components/backgrounds/TopoLines";

const NAV_LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#showcase" },
  { label: "Processo", href: "#processo" },
  { label: "Contato", href: "#contato" },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-border/70 bg-surface/30">
      <TopoLines className="opacity-90" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Logo height={26} />
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Engenharia de software para transformar ideias em produtos digitais de
              alto impacto.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Navegação
              </h3>
              <ul className="mt-4 space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-secondary transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Contato
              </h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href="mailto:contato@surtocriativo.com"
                    className="text-sm text-secondary transition-colors hover:text-foreground"
                  >
                    contato@surtocriativo.com
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:contato@surtocriativo.com"
                    className="text-sm text-secondary transition-colors hover:text-foreground"
                  >
                    Trabalhe conosco
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 sm:flex-row">
          <p className="text-xs text-muted">
            © 2026 Surto Criativo. Todos os direitos reservados.
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Software de alto impacto
          </p>
        </div>
      </div>
    </footer>
  );
}
