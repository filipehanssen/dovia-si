import { useId } from "react";

function Teal({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#d8fffb" />
      <stop offset="45%" stopColor="#00ada6" />
      <stop offset="100%" stopColor="#045e59" />
    </linearGradient>
  );
}

export function Logo({ className = "", vivo = false }: { className?: string; vivo?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 59.6 13" role="img" aria-label="Dovia">
      <defs>
        <Teal id={id} />
      </defs>
      <g fill="currentColor">
        <rect x="1.5" y="2" width="1" height="2.5" rx=".5" transform="rotate(-12 2 3.25)" />
        <rect x="9.5" y="2" width="1" height="2.5" rx=".5" transform="rotate(12 10 3.25)" />
      </g>
      <rect x="5.5" y="0" width="1" height="3" rx=".5" fill={`url(#${id})`} />
      <path className={vivo ? "ico-agulha" : undefined} d="M6 4 L6.75 11 A.75 .75 0 0 1 5.25 11 Z" fill={`url(#${id})`} />
      <g fill="currentColor">
        <path
          fillRule="evenodd"
          d="M20 4 A4 4 0 1 1 20 12 A4 4 0 1 1 20 4 Z M20 5.6 A2.4 2.4 0 1 0 20 10.4 A2.4 2.4 0 1 0 20 5.6 Z"
        />
        <path d="M22.4 0H24V12H22.4Z" />
        <path
          fillRule="evenodd"
          d="M29.2 4 A4 4 0 1 1 29.2 12 A4 4 0 1 1 29.2 4 Z M29.2 5.6 A2.4 2.4 0 1 0 29.2 10.4 A2.4 2.4 0 1 0 29.2 5.6 Z"
        />
        <path d="M34.1 4 H35.9 L38.3 9.9 L40.7 4 H42.5 L39.2 12 H37.4 Z" />
        <rect x="43.7" y="4" width="1.6" height="8" />
        <circle cx="44.5" cy="1.5" r="1" />
        <path
          fillRule="evenodd"
          d="M50.7 4 A4 4 0 1 1 50.7 12 A4 4 0 1 1 50.7 4 Z M50.7 5.6 A2.4 2.4 0 1 0 50.7 10.4 A2.4 2.4 0 1 0 50.7 5.6 Z"
        />
        <rect x="53.1" y="4" width="1.6" height="8" />
        <circle cx="57.1" cy="11" r="1" fill={`url(#${id})`} />
      </g>
    </svg>
  );
}

export function Simbolo({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="-0.5 -0.5 13 13" aria-hidden="true">
      <defs>
        <Teal id={id} />
      </defs>
      <g fill="currentColor">
        <rect x="1.5" y="2" width="1" height="2.5" rx=".5" transform="rotate(-12 2 3.25)" />
        <rect x="9.5" y="2" width="1" height="2.5" rx=".5" transform="rotate(12 10 3.25)" />
      </g>
      <rect x="5.5" y="0" width="1" height="3" rx=".5" fill={`url(#${id})`} />
      <path className="ico-agulha" d="M6 4 L6.75 11 A.75 .75 0 0 1 5.25 11 Z" fill={`url(#${id})`} />
    </svg>
  );
}
