import { useEffect, useRef } from "react";

type Mapa = { cols: number; rows: number; latN: number; latS: number; d: string[] };
type Ponto = { c: number; r: number };

const CASAS = [
  { lat: 39.82, lon: -7.49, nome: "Castelo Branco" },
  { lat: -21.76, lon: -43.35, nome: "Juiz de Fora" },
];

const NOS = [
  ...CASAS,
  { lat: 38.72, lon: -9.14 },
  { lat: -23.55, lon: -46.63 },
  { lat: 40.71, lon: -74.01 },
  { lat: 51.5, lon: -0.12 },
  { lat: 6.45, lon: 3.4 },
  { lat: 35.68, lon: 139.76 },
  { lat: 25.2, lon: 55.27 },
  { lat: 1.35, lon: 103.82 },
  { lat: -33.87, lon: 151.21 },
  { lat: 19.43, lon: -99.13 },
];

const FIOS = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 5],
  [5, 4],
  [4, 3],
  [2, 6],
  [5, 8],
  [8, 7],
  [7, 9],
  [4, 11],
  [3, 10],
  [6, 10],
  [9, 10],
];

export function Campo() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let morto = false;
    let raf = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pontos: Ponto[] = [];
    let mapa: Mapa | null = null;
    let w = 0;
    let h = 0;
    let esc = 1;
    let ox = 0;
    let oy = 0;

    const grelha = (lat: number, lon: number) => {
      const passo = 360 / mapa!.cols;
      return { c: (lon + 180) / passo - 0.5, r: (mapa!.latN - lat) / passo - 0.5 };
    };
    const tela = (lat: number, lon: number) => {
      const g = grelha(lat, lon);
      return { x: ox + (g.c + 0.5) * esc, y: oy + (g.r + 0.5) * esc };
    };

    function medir() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv!.clientWidth;
      h = cv!.clientHeight;
      cv!.width = Math.round(w * dpr);
      cv!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!mapa) return;
      const retrato = w / h < 1.15;
      const mapW = retrato ? w * 1.9 : Math.max(w * 1.22, h * 1.2 * (mapa.cols / mapa.rows));
      esc = mapW / mapa.cols;
      const centro = grelha(retrato ? 14 : 18, retrato ? -30 : -12);
      ox = w / 2 - (centro.c + 0.5) * esc;
      oy = h * 0.5 - (centro.r + 0.5) * esc;
    }

    const t0 = performance.now();
    function frame(now: number) {
      if (morto) return;
      const claro = document.documentElement.dataset.theme === "claro";
      const tinta = claro ? "0,0,0" : "255,255,255";
      ctx!.clearRect(0, 0, w, h);
      if (mapa) {
        const raio = Math.max(0.85, Math.min(esc * 0.34, 2.1));
        ctx!.fillStyle = `rgba(${tinta},${claro ? 0.22 : 0.28})`;
        for (const p of pontos) {
          const x = ox + (p.c + 0.5) * esc;
          const y = oy + (p.r + 0.5) * esc;
          if (x < -3 || y < -3 || x > w + 3 || y > h + 3) continue;
          ctx!.beginPath();
          ctx!.arc(x, y, raio, 0, Math.PI * 2);
          ctx!.fill();
        }
        const pos = NOS.map((n) => tela(n.lat, n.lon));
        FIOS.forEach(([i, j], k) => {
          const a = pos[i];
          const b = pos[j];
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const lado = k % 2 === 0 ? 1 : -1;
          const cx = mx + (-dy / len) * len * 0.16 * lado;
          const cy = my + (dx / len) * len * 0.16 * lado;
          ctx!.strokeStyle = "rgba(0,158,152,.38)";
          ctx!.lineWidth = Math.max(1, raio * 0.7);
          ctx!.beginPath();
          ctx!.moveTo(a.x, a.y);
          ctx!.quadraticCurveTo(cx, cy, b.x, b.y);
          ctx!.stroke();
          if (reduce) return;
          const ida = ((now - t0) / 4200 + k * 0.17) % 2;
          const t = ida < 1 ? ida : 2 - ida;
          const u = 1 - t;
          const x = u * u * a.x + 2 * u * t * cx + t * t * b.x;
          const y = u * u * a.y + 2 * u * t * cy + t * t * b.y;
          const g = ctx!.createRadialGradient(x, y, 0, x, y, 11);
          g.addColorStop(0, "rgba(255,255,255,.95)");
          g.addColorStop(0.4, "rgba(0,158,152,.8)");
          g.addColorStop(1, "rgba(0,158,152,0)");
          ctx!.fillStyle = g;
          ctx!.beginPath();
          ctx!.arc(x, y, 11, 0, Math.PI * 2);
          ctx!.fill();
        });
        pos.forEach((p, i) => {
          const casa = i < CASAS.length;
          ctx!.fillStyle = casa ? "rgba(0,158,152,1)" : "rgba(0,158,152,.8)";
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, casa ? 3.4 : 2.2, 0, Math.PI * 2);
          ctx!.fill();
        });
      }
      raf = requestAnimationFrame(frame);
    }

    medir();
    raf = requestAnimationFrame(frame);
    const onResize = () => medir();
    window.addEventListener("resize", onResize);
    fetch("/mapa.json")
      .then((r) => r.json())
      .then((m: Mapa) => {
        if (morto) return;
        mapa = m;
        m.d.forEach((hex, r) => {
          let bits = "";
          for (const ch of hex) bits += parseInt(ch, 16).toString(2).padStart(4, "0");
          for (let c = 0; c < m.cols; c++) if (bits[c] === "1") pontos.push({ c, r });
        });
        medir();
      })
      .catch(() => {});

    return () => {
      morto = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0 h-full w-full" aria-hidden="true" />;
}
