/* Elementos da Dovia (página atual em main) reintroduzidos na proposta V2, sem alterar os ficheiros do ChatGPT:
   fundo do mundo em pixels (Campo, igual), logótipo oficial (gradiente teal; animado na abertura), ícone Entrar,
   assinatura «Dovia.si. A SuperInteligência…», janela do Dovia (Conversa com as sugestões). */
import { useLayoutEffect, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { Campo } from "@/components/campo";
import { Logo } from "@/components/logo";
import { Conversa } from "@/components/conversa";
import { MenuDovia, paginaAtual } from "./MenuDovia";
import "./casa-dovia.css";
import "./menu-dovia.css";

const SVG_LOGO = /<svg class="dv-logo"[\s\S]*?<\/g><\/g><\/svg>/g;
const PESSOA = '<svg viewBox="0 0 24 24" class="dv-icon" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="8" r="3.2"/><path d="M5.5 19.5c1.2-3 3.5-4.5 6.5-4.5s5.3 1.5 6.5 4.5" stroke-linecap="round"/></svg>';

/* Prepara o HTML do ChatGPT: troca os logótipos por lugares para o oficial, junta o Entrar ao cabeçalho e, na home, a marca animada e a assinatura. */
export function prepararMarkup(raw: string, home: boolean): string {
  let s = raw.replace(SVG_LOGO, '<span class="dv-slot-logo"></span>');
  s = s.replace(/<nav aria-label="Navegação principal">[\s\S]*?<\/nav>/, '<nav aria-label="Navegação principal"><a href="/">Início</a><a href="/solucoes">Soluções</a><a href="/quem-somos">Quem é a Dovia</a></nav>');
  s = s.replace('<div class="dv-header-actions">', '<div class="dv-header-actions"><span class="dv-slot-menu"></span>');
  s = s.replace(/<a class="dv-button dv-small([^"']*)" href="([^"]*)">/g, '<a class="dv-button dv-small$1" href="$2" aria-label="Vamos conversar">');
  s = s.replace('<button class="dv-theme"', '<a class="dv-entrar" href="https://office.dovia.si" aria-label="Entrar (equipa Dovia)" title="Entrar (equipa Dovia)">' + PESSOA + '</a><button class="dv-theme"');
  // Entrar também no rodapé (só aparece em ecrãs pequenos, onde sai do cabeçalho para «Vamos conversar» caber numa linha).
  s = s.replace(/(<footer[^>]*><span class="dv-slot-logo"><\/span>)/, '$1<a class="dv-entrar-rodape" href="https://office.dovia.si" aria-label="Entrar (equipa Dovia)">' + PESSOA + '<span>Entrar</span></a>');
  if (home) {
    s = s.replace('<div class="dv-hero-content">', '<div class="dv-hero-content"><span class="dv-slot-marca"></span>');
    s = s.replace(/(<section id="conversa"[\s\S]*?)<footer>/, '$1<div class="dv-slot-assinatura"></div><footer>');
  }
  return s;
}

export function CasaDovia({ root }: { root: RefObject<HTMLDivElement | null> }) {
  const [slots, setSlots] = useState<{ logos: Element[]; marca: Element | null; assinatura: Element | null; menu: Element | null }>({ logos: [], marca: null, assinatura: null, menu: null });
  useLayoutEffect(() => {
    const r = root.current; if (!r) return;
    setSlots({ logos: [...r.querySelectorAll(".dv-slot-logo")], marca: r.querySelector(".dv-slot-marca"), assinatura: r.querySelector(".dv-slot-assinatura"), menu: r.querySelector(".dv-slot-menu") });
    const atual = paginaAtual();
    r.querySelectorAll(".dv-header nav a").forEach((a) => {
      const href = a.getAttribute("href") || "";
      const chave = href === "/" ? "inicio" : href.includes("solucoes") ? "solucoes" : href.includes("quem-somos") ? "quem-somos" : "";
      if (chave && chave === atual) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }, [root]);
  return (
    <>
      <Campo />
      {slots.logos.map((el, i) => createPortal(<Logo className="dv-logo" />, el, "logo" + i))}
      {slots.marca && createPortal(<Logo vivo className="dv-hero-marca" />, slots.marca)}
      {slots.assinatura &&
        createPortal(
          <p className="dv-assinatura leitura">
            Dovia.si.
            <span className="frase-grad">
              A <span className="letra-si">S</span>uper<span className="letra-si">I</span>nteligência que aprende a sua empresa.
            </span>
          </p>,
          slots.assinatura,
        )}
      {slots.menu && createPortal(<MenuDovia />, slots.menu)}
      <Conversa />
    </>
  );
}
