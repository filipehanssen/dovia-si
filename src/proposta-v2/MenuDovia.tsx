/* Menu compacto no telemóvel (≤680 px): Início, Soluções, Quem é a Dovia.
   Fecha com toque fora, Escape e ao escolher. Entrar fica no rodapé, como já estava. */
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

const LIGACOES = [
  { href: "/", rotulo: "Início", chave: "inicio" },
  { href: "/solucoes", rotulo: "Soluções", chave: "solucoes" },
  { href: "/quem-somos", rotulo: "Quem é a Dovia", chave: "quem-somos" },
] as const;

function paginaAtual() {
  const p = location.pathname.replace(/\/+$/, "") || "/";
  if (/^\/solucoes(\.html)?$/.test(p)) return "solucoes";
  if (/^\/quem-somos(\.html)?$/.test(p)) return "quem-somos";
  return "inicio";
}

export function MenuDovia() {
  const [aberto, setAberto] = useState(false);
  const [atual] = useState(paginaAtual);
  const id = useId().replace(/:/g, "");
  const painelId = `dv-menu-${id}`;
  const botao = useRef<HTMLButtonElement>(null);
  const painel = useRef<HTMLDivElement>(null);

  const fechar = () => setAberto(false);

  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        fechar();
        botao.current?.focus();
      }
    };
    const onFora = (e: PointerEvent) => {
      const t = e.target as Node;
      if (botao.current?.contains(t) || painel.current?.contains(t)) return;
      fechar();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onFora);
    const cab = document.querySelector<HTMLElement>(".dv-header");
    const h = cab ? Math.round(cab.getBoundingClientRect().height) : 74;
    document.documentElement.style.setProperty("--dv-header-h", h + "px");
    document.documentElement.classList.add("dv-menu-aberto");
    const primeiro = painel.current?.querySelector<HTMLElement>("a");
    primeiro?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onFora);
      document.documentElement.classList.remove("dv-menu-aberto");
    };
  }, [aberto]);

  const folha = (
    <>
      <div className="dv-menu-fundo" aria-hidden="true" />
      <div
        ref={painel}
        id={painelId}
        className="dv-menu-painel is-aberto"
        role="dialog"
        aria-modal="true"
        aria-label="Navegação"
      >
        <nav>
          {LIGACOES.map((l) => (
            <a
              key={l.chave}
              href={l.href}
              aria-current={atual === l.chave ? "page" : undefined}
              onClick={fechar}
            >
              {l.rotulo}
            </a>
          ))}
        </nav>
      </div>
    </>
  );

  return (
    <>
      <button
        ref={botao}
        type="button"
        className="dv-menu-botao"
        aria-label="Menu"
        aria-expanded={aberto}
        aria-controls={painelId}
        onClick={() => setAberto((v) => !v)}
      >
        <svg className="dv-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
          {aberto ? (
            <>
              <path d="M6 6 L18 18" />
              <path d="M18 6 L6 18" />
            </>
          ) : (
            <>
              <path d="M5 7 H19" />
              <path d="M5 12 H19" />
              <path d="M5 17 H19" />
            </>
          )}
        </svg>
      </button>
      {aberto && createPortal(folha, document.body)}
    </>
  );
}
