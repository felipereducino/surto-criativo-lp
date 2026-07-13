"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Magnetic } from "../motion/Magnetic";
import { Spinner } from "../terminal/Spinner";
import { accentVar } from "../../lib/accents";

const EMAIL = "contato@surtocriativo.com";
const PROMPT = "$ iniciar-projeto --novo";
const SCOPES = ["Web", "API", "Cloud", "Dados", "IA", "Mobile"] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "sending" | "success";
type Errors = { nome?: string; email?: string };

const rowCls =
  "flex items-center gap-3 border-b border-border/60 py-2.5 transition-colors focus-within:border-violet";
const labelCls = "w-24 shrink-0 select-none whitespace-nowrap font-mono text-sm text-muted";
const inputCls =
  "min-w-0 flex-1 bg-transparent font-mono text-sm text-foreground caret-violet placeholder:text-muted/40 focus:outline-none";

/**
 * "Terminal de briefing": um <form> acessível vestido de sessão de console.
 * Coeso com o terminal CI/CD (titlebar + traffic lights, Spinner braille). Sem
 * backend — compõe um `mailto:` pré-preenchido e mostra estado de sucesso.
 *
 * Hidratação (regra do projeto): nada ramifica o markup do 1º render por
 * `useReducedMotion()`. O typewriter começa em `typed = 0` (idêntico no server e
 * no 1º render); reduce/inView só são lidos dentro de effects/handlers. O Spinner
 * só é montado durante "sending" (nunca em reduced-motion).
 */
export function BriefingTerminal() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  // Typewriter do prompt — SSR-safe: 0 no server e no 1º render → sem mismatch.
  const [typed, setTyped] = useState(0);
  useEffect(() => {
    if (reduce) {
      setTyped(PROMPT.length);
      return;
    }
    if (!inView) return;
    let raf = 0;
    let last = performance.now();
    let i = 0;
    const STEP = 55; // ms por caractere
    const tick = (now: number) => {
      if (now - last >= STEP) {
        i += 1;
        setTyped(i);
        last = now;
      }
      if (i < PROMPT.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce]);

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [scopes, setScopes] = useState<string[]>([]);
  const [mensagem, setMensagem] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const nomeRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const sendTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (sendTimer.current) window.clearTimeout(sendTimer.current);
    },
    [],
  );

  const toggleScope = (s: string) =>
    setScopes((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const validate = (): Errors => {
    const next: Errors = {};
    if (!nome.trim()) next.nome = "informe seu nome";
    if (!email.trim()) next.email = "informe seu e-mail";
    else if (!EMAIL_RE.test(email.trim())) next.email = "e-mail inválido";
    return next;
  };

  const buildMailto = () => {
    const subject = `Briefing de projeto — ${nome.trim()}`;
    const body = [
      `Nome: ${nome.trim()}`,
      `E-mail: ${email.trim()}`,
      `Escopo: ${scopes.length ? scopes.join(", ") : "—"}`,
      "",
      "Mensagem:",
      mensagem.trim() || "—",
    ].join("\n");
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== "idle") return;
    const next = validate();
    setErrors(next);
    if (next.nome || next.email) {
      (next.nome ? nomeRef : emailRef).current?.focus();
      return;
    }
    const go = () => {
      window.location.href = buildMailto();
      setStatus("success");
    };
    if (reduce) {
      go();
      return;
    }
    setStatus("sending");
    sendTimer.current = window.setTimeout(go, 1100);
  };

  const sending = status === "sending";
  const done = status === "success";

  return (
    <div ref={ref} className="glass glow-brand border-gradient overflow-hidden rounded-2xl">
      {/* Titlebar — mesmo padrão do TerminalWindow (traffic lights + título). */}
      <div className="flex items-center gap-2 border-b border-border/60 bg-surface/40 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">surto-init — deploy your idea</span>
      </div>

      <div className="p-5 sm:p-6">
        {/* Prompt digitado ao entrar na viewport. */}
        <p className="mb-5 font-mono text-sm text-secondary">
          <span className="sr-only">{PROMPT}</span>
          <span aria-hidden>{PROMPT.slice(0, typed)}</span>
          <span aria-hidden className="ml-0.5 inline-block animate-pulse text-foreground">
            ▋
          </span>
        </p>

        <form noValidate onSubmit={onSubmit}>
          {/* nome */}
          <div className={rowCls}>
            <label htmlFor="bt-nome" className={labelCls}>
              nome ▸
            </label>
            <input
              id="bt-nome"
              ref={nomeRef}
              type="text"
              name="name"
              autoComplete="name"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="ada lovelace"
              className={inputCls}
              aria-invalid={Boolean(errors.nome)}
              aria-describedby={errors.nome ? "bt-nome-err" : undefined}
            />
          </div>
          {errors.nome && (
            <p id="bt-nome-err" className="mt-1.5 font-mono text-xs" style={{ color: accentVar("pink") }}>
              ▸ {errors.nome}
            </p>
          )}

          {/* email */}
          <div className={`${rowCls} mt-4`}>
            <label htmlFor="bt-email" className={labelCls}>
              email ▸
            </label>
            <input
              id="bt-email"
              ref={emailRef}
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@empresa.com"
              className={inputCls}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "bt-email-err" : undefined}
            />
          </div>
          {errors.email && (
            <p id="bt-email-err" className="mt-1.5 font-mono text-xs" style={{ color: accentVar("pink") }}>
              ▸ {errors.email}
            </p>
          )}

          {/* escopo — chips multi-seleção */}
          <fieldset className="mt-4 flex flex-wrap items-center gap-2 border-b border-border/60 py-3">
            <legend className="sr-only">escopo do projeto</legend>
            <span aria-hidden className={labelCls}>
              escopo ▸
            </span>
            {SCOPES.map((s) => {
              const on = scopes.includes(s);
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleScope(s)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                    on
                      ? "text-foreground"
                      : "border-border/70 text-muted hover:border-border-strong hover:text-secondary"
                  }`}
                  style={
                    on
                      ? {
                          borderColor: accentVar("violet"),
                          background: "color-mix(in srgb, var(--accent-violet) 16%, transparent)",
                        }
                      : undefined
                  }
                >
                  {s}
                </button>
              );
            })}
          </fieldset>

          {/* mensagem */}
          <div className="mt-4 flex gap-3 border-b border-border/60 py-2.5 transition-colors focus-within:border-violet">
            <label htmlFor="bt-msg" className={`${labelCls} pt-0.5`}>
              mensagem ▸
            </label>
            <textarea
              id="bt-msg"
              name="message"
              rows={3}
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="conte sua ideia em poucas linhas…"
              className={`${inputCls} resize-none`}
            />
          </div>

          {/* submit + status */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            <Magnetic>
              <button
                type="submit"
                disabled={status !== "idle"}
                className="border-gradient rounded-lg bg-surface/60 px-5 py-2.5 font-mono text-sm font-medium text-foreground transition-colors hover:bg-surface-hover disabled:opacity-60"
              >
                [ Enviar briefing ▸ ]
              </button>
            </Magnetic>

            <span aria-live="polite" className="font-mono text-sm">
              {sending && (
                <span className="text-secondary">
                  <Spinner className="mr-1.5" />
                  enviando…
                </span>
              )}
              {done && (
                <span style={{ color: accentVar("cyan") }}>✓ briefing pronto — abrimos seu e-mail</span>
              )}
            </span>
          </div>
        </form>

        {/* Fallback — e-mail sempre visível caso o cliente de e-mail não abra. */}
        <p className="mt-4 font-mono text-xs text-muted">
          ou escreva direto:{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="text-secondary underline decoration-dotted underline-offset-2 transition-colors hover:text-foreground"
          >
            {EMAIL}
          </a>
        </p>
      </div>
    </div>
  );
}
