/* Elementos da Dovia (página atual em main) reintroduzidos na proposta V2, sem alterar os ficheiros do ChatGPT:
   fundo do mundo em pixels (Campo, igual), logótipo oficial (gradiente teal; animado na abertura), ícone Entrar,
   assinatura «Dovia.si. A SuperInteligência…», janela do Dovia (Conversa com as sugestões) e meta por página. */
import { useEffect, useLayoutEffect, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { Campo } from "@/components/campo";
import { Logo } from "@/components/logo";
import { Conversa } from "@/components/conversa";
import "./casa-dovia.css";

const SVG_LOGO = /<svg class="dv-logo"[\s\S]*?<\/g><\/g><\/svg>/g;
const PESSOA = '<svg viewBox="0 0 24 24" class="dv-icon" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="8" r="3.2"/><path d="M5.5 19.5c1.2-3 3.5-4.5 6.5-4.5s5.3 1.5 6.5 4.5" stroke-linecap="round"/></svg>';

/* Prepara o HTML do ChatGPT: troca os logótipos por lugares para o oficial, junta o Entrar ao cabeçalho e, na home, a marca animada e a assinatura. */
export function prepararMarkup(raw: string, home: boolean): string {
  let s = raw.replace(SVG_LOGO, '<span class="dv-slot-logo"></span>');
  s = s.replace('<button class="dv-theme"', '<a class="dv-entrar" href="https://office.dovia.si" aria-label="Entrar (equipa Dovia)" title="Entrar (equipa Dovia)">' + PESSOA + '</a><button class="dv-theme"');
  if (home) {
    s = s.replace('<div class="dv-hero-content">', '<div class="dv-hero-content"><span class="dv-slot-marca"></span>');
    s = s.replace(/(<section id="conversa"[\s\S]*?)<footer>/, '$1<div class="dv-slot-assinatura"></div><footer>');
  }
  return s;
}

type Meta = { titulo: string; descricao: string };
export function CasaDovia({ root, meta }: { root: RefObject<HTMLDivElement | null>; meta?: Meta }) {
  const [slots, setSlots] = useState<{ logos: Element[]; marca: Element | null; assinatura: Element | null }>({ logos: [], marca: null, assinatura: null });
  useLayoutEffect(() => {
    const r = root.current; if (!r) return;
    setSlots({ logos: [...r.querySelectorAll(".dv-slot-logo")], marca: r.querySelector(".dv-slot-marca"), assinatura: r.querySelector(".dv-slot-assinatura") });
  }, [root]);
  useEffect(() => {
    if (!meta) return;
    const d = document.querySelector('meta[name="description"]'); const t0 = document.title; const d0 = d?.getAttribute("content") ?? "";
    document.title = meta.titulo; d?.setAttribute("content", meta.descricao);
    return () => { document.title = t0; d?.setAttribute("content", d0); };
  }, [meta]);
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
      <Conversa />
    </>
  );
}
