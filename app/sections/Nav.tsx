"use client";

import { useEffect, useState } from "react";
import { Logo } from "../components/ui/Logo";
import { Button } from "../components/ui/Button";
import { ThemeToggle } from "../components/theme/ThemeToggle";
import { useActiveSection } from "../hooks/useActiveSection";

const LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#showcase" },
  { label: "Processo", href: "#processo" },
  { label: "Contato", href: "#contato" },
];

// Todas as seções observadas (inclui o Hero para "nenhum ativo" no topo).
const SECTION_IDS = ["inicio", ...LINKS.map((l) => l.href.slice(1))];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-border/70 bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-6">
        <a href="#inicio" className="flex items-center gap-2" aria-label="Surto Criativo — início">
          <Logo height={24} />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => {
            const isActive = link.href === `#${active}`;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative text-sm transition-colors ${
                  isActive ? "text-foreground" : "text-secondary hover:text-foreground"
                }`}
              >
                {link.label}
                <span
                  aria-hidden
                  className={`bg-gradient-brand absolute -bottom-1.5 left-0 h-px w-full origin-left transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden md:block">
            <Button href="#contato" variant="primary" size="md">
              Fale conosco
            </Button>
          </div>
          <button
            type="button"
            aria-label="Abrir menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/50 text-secondary backdrop-blur transition-colors hover:text-foreground md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border/60 bg-background/95 px-6 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => {
              const isActive = link.href === `#${active}`;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-surface-hover hover:text-foreground ${
                    isActive ? "bg-surface-hover text-foreground" : "text-secondary"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="mt-2">
              <Button href="#contato" variant="primary" size="md" className="w-full" onClick={() => setOpen(false)}>
                Fale conosco
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
