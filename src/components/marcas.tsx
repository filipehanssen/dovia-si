import type { ReactNode } from "react";
import { useId } from "react";

const caixa = "size-16 shrink-0";

export function Marca({ nome, className = caixa }: { nome: string; className?: string }) {
  const desenho = FIGURAS[nome];
  const raw = useId().replace(/:/g, "");
  if (!desenho) return null;
  const ink = `${raw}i`;
  const teal = `${raw}t`;
  const gold = `${raw}g`;
  const rose = `${raw}r`;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={ink} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-ink)" />
          <stop offset="100%" stopColor="#3d8f8a" />
        </linearGradient>
        <linearGradient id={teal} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d8fffb" />
          <stop offset="42%" stopColor="#00ada6" />
          <stop offset="100%" stopColor="#045e59" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe7a8" />
          <stop offset="50%" stopColor="#e2b15a" />
          <stop offset="100%" stopColor="#8a6420" />
        </linearGradient>
        <linearGradient id={rose} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd0c8" />
          <stop offset="50%" stopColor="#e07a6a" />
          <stop offset="100%" stopColor="#8a3a32" />
        </linearGradient>
      </defs>
      {desenho(ink, teal, gold, rose)}
    </svg>
  );
}

function olho(x: number, y: number, extra = "") {
  return <rect className={extra} x={x} y={y} width="3.2" height="8" rx="1.6" fill="#000" />;
}

type Desenho = (ink: string, teal: string, gold: string, rose: string) => ReactNode;

const FIGURAS: Record<string, Desenho> = {
  casa: (ink, teal) => (
    <>
      <path fill={`url(#${ink})`} d="M8 30 32 10l24 20v24a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4Z" />
      <path fill={`url(#${teal})`} d="M32 16.5 34.4 26.2a2.4 2.4 0 0 1-4.8 0Z" />
      <rect x="27" y="36" width="10" height="16" rx="2" fill={`url(#${teal})`} />
    </>
  ),
  oficio: (ink, teal) => (
    <>
      <rect x="5" y="5" width="54" height="54" rx="16" fill="none" stroke={`url(#${teal})`} strokeWidth="3.5" />
      <g className="ico-flutua">
        <path fill={`url(#${ink})`} d="M32 16c9 0 15 7 15 16s-6 16-15 16-15-7-15-16 6-16 15-16Z" />
        {olho(26.2, 28, "ico-pisca")}
        {olho(34.6, 28, "ico-pisca")}
      </g>
    </>
  ),
  setores: (_ink, teal, gold, rose) => (
    <>
      <path stroke={`url(#${teal})`} strokeWidth="2" fill="none" d="M20 40h10M38 30l8 4" />
      <g className="ico-bot-a">
        <circle cx="13" cy="44" r="10" fill={`url(#${teal})`} />
        {olho(9.4, 40, "ico-pisca")}
        {olho(14.6, 40, "ico-pisca")}
      </g>
      <g className="ico-bot-b">
        <rect x="26" y="16" width="16" height="16" rx="3" fill={`url(#${gold})`} />
        {olho(29.2, 20, "ico-pisca")}
        {olho(35, 20, "ico-pisca")}
      </g>
      <g className="ico-bot-c">
        <path fill={`url(#${rose})`} d="M52 14 62 36H42Z" />
        {olho(48.2, 26, "ico-pisca")}
        {olho(53.2, 26, "ico-pisca")}
      </g>
    </>
  ),
  conversa: (ink, teal) => (
    <>
      <path
        fill={`url(#${ink})`}
        d="M8 10h30a8 8 0 0 1 8 8v10a8 8 0 0 1-8 8H24l-8 8v-8h-8a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8Z"
      />
      <circle className="ico-digita" cx="18" cy="24" r="2.1" fill={`url(#${teal})`} />
      <circle className="ico-digita d2" cx="26" cy="24" r="2.1" fill={`url(#${teal})`} />
      <circle className="ico-digita d3" cx="34" cy="24" r="2.1" fill={`url(#${teal})`} />
      <rect x="38" y="34" width="20" height="20" rx="6" fill={`url(#${teal})`} />
      <line className="rel-c-longo" x1="48" y1="44" x2="48" y2="36" stroke="#04221f" strokeWidth="1.8" strokeLinecap="round" />
      <line className="rel-c-curto" x1="48" y1="44" x2="53" y2="46" stroke="#04221f" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  tempo: (ink, teal) => (
    <>
      <circle cx="22" cy="34" r="16" fill={`url(#${ink})`} />
      <circle cx="44" cy="28" r="14" fill={`url(#${teal})`} />
      <line className="rel-a-longo" x1="22" y1="34" x2="22" y2="22" stroke="#00ada6" strokeWidth="2" strokeLinecap="round" />
      <line className="rel-a-curto" x1="22" y1="34" x2="29" y2="36" stroke="#00ada6" strokeWidth="2" strokeLinecap="round" />
      <line className="rel-b-longo" x1="44" y1="28" x2="44" y2="18" stroke="#04221f" strokeWidth="1.8" strokeLinecap="round" />
      <line className="rel-b-curto" x1="44" y1="28" x2="50" y2="31" stroke="#04221f" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  janela: (ink, teal) => (
    <>
      <rect x="6" y="8" width="36" height="36" rx="12" fill={`url(#${ink})`} />
      <rect x="12" y="14" width="24" height="16" rx="5" fill={`url(#${teal})`} />
      <circle cx="19" cy="22" r="2.4" fill="#000" />
      <circle cx="29" cy="22" r="2.4" fill="#000" />
      <circle cx="46" cy="46" r="12" fill={`url(#${teal})`} />
      <g className="ico-busca">
        <circle cx="46" cy="45" r="2.5" fill="#000" />
        <circle cx="47" cy="44" r="0.8" fill="#fff" />
      </g>
    </>
  ),
  gasto: (ink, teal) => (
    <>
      <rect x="10" y="16" width="44" height="32" rx="16" fill={`url(#${ink})`} />
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fontFamily="Manrope, Inter, sans-serif"
        fontSize="24"
        fontWeight="700"
        fill={`url(#${teal})`}
      >
        $
      </text>
    </>
  ),
};
