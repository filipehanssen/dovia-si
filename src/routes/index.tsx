import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Campo } from "@/components/campo";
import { Logo, Simbolo } from "@/components/logo";
import { Marca } from "@/components/marcas";
import { Conversa, abrirConversa } from "@/components/conversa";

const MAIL = "agente@dovia.si";

export default function Home() {
  const [claro, setClaro] = useState(false);
  const largo = useLargo();
  useAlturaVisivel();

  useEffect(() => {
    setClaro(document.documentElement.dataset.theme === "claro");
  }, []);

  function tema() {
    const next = document.documentElement.dataset.theme === "claro" ? "escuro" : "claro";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("dovia-tema", next);
    } catch {
      /* o tema fica só nesta vista */
    }
    setClaro(next === "claro");
  }

  return (
    <div className="relative min-h-screen">
      <Campo />
      <div className="relative z-10">
        <header className="fixed inset-x-0 top-0 z-20 border-b border-line bg-surface backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-4">
            <a href="#topo" className="shrink-0" aria-label="Dovia, início">
              <Logo className="h-5 w-auto" />
            </a>
            <nav className="hidden items-center gap-6 text-sm font-medium text-muted sm:flex">
              <a className="hover:text-ink" href="#dovia">
                A Dovia
              </a>
              <a className="hover:text-ink" href="#metodo">
                O método
              </a>
              <a className="hover:text-ink" href="#lugar">
                O lugar
              </a>
              <a className="hover:text-ink" href="#economia">
                A economia
              </a>
            </nav>
            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={tema}
                className="grid size-11 place-items-center rounded-full text-muted hover:text-ink"
                aria-label={claro ? "Modo escuro" : "Modo claro"}
              >
                {claro ? <Lua /> : <Sol />}
              </button>
              <a href="https://office.dovia.si" className="grid size-11 place-items-center rounded-full text-muted hover:text-ink" aria-label="Entrar">
                <Pessoa />
              </a>
              <a href={`mailto:${MAIL}`} onClick={conversar} className="btn-ia">
                <Simbolo className="size-3.5" />
                <span className="hidden sm:inline">Converse com o Dovia</span>
                <span className="sm:hidden">Converse</span>
              </a>
            </div>
          </div>
        </header>

        <main id="topo">
          <Bloco className="text-center">
            <HeroMarca />
          </Bloco>

          <Encaixe
            id="dovia"
            estreito
            partes={[
              <article key="dovia" className="dovia-halo relative overflow-hidden rounded-3xl border border-line px-6 py-10 text-center backdrop-blur-md sm:px-12 sm:py-14">
                <OrbePixels />
                <div className="relative">
                  <div className="mx-auto grid size-24 place-items-center">
                    <Simbolo className="size-16" />
                  </div>
                  <div className="mt-2 flex items-center justify-center gap-3">
                    <p className="font-display text-xs font-bold tracking-widest text-accent uppercase">A inteligência</p>
                    <span className="tag-ia">IA</span>
                  </div>
                  <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight">Dovia</h2>
                  <p className="mx-auto mt-4 max-w-lg text-muted">
                    Imagine alguém que entra na sua empresa e, antes de falar, aprende o jeito da empresa. Sabe
                    o que lhe compete e o que não lhe compete. Só começa a atender quando a equipe já viu que
                    ela segura o lugar.
                  </p>
                </div>
              </article>,
            ]}
          />

          <Encaixe
            id="metodo"
            partes={
              largo
                ? [
                    <MetodoIntro key="intro" />,
                    <ol key="grelha" className="grid gap-4 md:grid-cols-3">
                      {METODO.map((item) => (
                        <CartaoMetodo key={item.t} item={item} />
                      ))}
                    </ol>,
                  ]
                : [<MetodoIntro key="intro" />, ...METODO.map((item) => <CartaoMetodo key={item.t} item={item} />)]
            }
          />

          <Encaixe
            id="lugar"
            partes={
              largo
                ? [
                    <div key="lugar" className="grid items-start gap-10 lg:grid-cols-2">
                      <LugarIntro />
                      <ListaLugar itens={LUGAR} />
                    </div>,
                  ]
                : [<LugarIntro key="intro" />, ...LUGAR.map((item) => <LinhaLugar key={item.t} item={item} />)]
            }
          />

          <Encaixe
            id="economia"
            partes={[
              <div key="eco" className="caixa-brilho rounded-3xl border border-line bg-surface px-6 py-10 backdrop-blur-md sm:px-10">
                <Marca nome="gasto" className="size-20" />
                <p className="font-display mt-6 text-xs font-bold tracking-widest text-accent uppercase">A economia</p>
                <h2 className="font-display mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                  Ela pode fazer quase tudo. O caro é deixar ela fazer quase tudo.
                </h2>
                <p className="mt-6 max-w-2xl text-muted">
                  Cada resposta gasta. Esse gasto chama-se token, e é a conta da inteligência. Ter dinheiro
                  para muitos tokens não garante resultado. Garante quem sabe pedir a coisa certa, uma vez, e
                  parar. A Dovia mostra esse gasto para a empresa aprender a operar, não só a pagar.
                </p>
              </div>,
            ]}
          />

          <Encaixe
            id="falar"
            partes={[
              <div key="falar" className="flex flex-col items-center text-center">
                <h2 className="leitura font-display max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                  Se a inteligência genérica não entra no jeito da sua empresa, escreva.
                </h2>
                <a href={`mailto:${MAIL}`} onClick={conversar} className="btn-ia btn-ia-grande mt-10">
                  <Simbolo className="size-6" />
                  Converse com o Dovia
                </a>
              </div>,
            ]}
          />

          <Bloco className="text-center">
            <HeroMarca assinatura />
          </Bloco>
        </main>

        <footer className="border-t border-line bg-surface/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10">
            <Logo className="h-4 w-auto" />
            <p className="max-w-sm text-sm text-muted">Dovia.si. A superinteligência que aprende a tua empresa.</p>
          </div>
        </footer>
      </div>
      <Conversa />
    </div>
  );
}

/** Os botões «Converse com o Dovia» abrem a conversa; o mailto fica como alternativa sem JavaScript. */
function conversar(e: { preventDefault: () => void }) {
  e.preventDefault();
  abrirConversa();
}

const METODO = [
  {
    i: "casa",
    t: "A empresa ensina primeiro",
    p: "Pense no primeiro dia de um funcionário. Ele não chega dando ordens. Observa como vocês falam, o que não se faz, quem decide o quê. A inteligência entra do mesmo modo.",
  },
  {
    i: "oficio",
    t: "Ela tem um ofício, não todos",
    p: "Quem cuida do financeiro não atende o cliente nem mexe no estoque. Cada inteligência da empresa tem a sua função, a sua voz e o que ela recusa. Antes de ficar à vista de todos, a gente prova se ela segura isso.",
  },
  {
    i: "setores",
    t: "Cada setor com a sua",
    p: "O comercial pode ter a sua. A oficina, a sua. A que guarda a empresa inteira continua no lugar. Nenhuma toma o ofício da outra.",
  },
];

const LUGAR = [
  {
    i: "conversa",
    t: "A conversa não some",
    p: "A decisão da semana passada, o áudio, o arquivo. Fica no projeto, com o dia e a hora. Não precisa procurar no meio das mensagens do telefone.",
  },
  {
    i: "tempo",
    t: "O tempo dos dois lados",
    p: "Quem está em Portugal e quem está no Brasil vêem a mesma agenda. O lembrete de uma pessoa não entra na vida do outro, a menos que seja da empresa.",
  },
  {
    i: "janela",
    t: "Ela só vê o que você veria",
    p: "Se você não entra naquele projeto, a inteligência também não entra. O conselho dela parte do que está à sua frente.",
  },
];

function Bloco({
  id,
  children,
  className = "",
  estreito = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  estreito?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(Boolean(e?.isIntersecting)), { threshold: 0.22 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} className={`slide ${on ? "no-ar" : ""}`}>
      <div className={`slide-miolo w-full px-5 ${estreito ? "mx-auto max-w-3xl" : "mx-auto max-w-6xl"} ${className}`}>
        {children}
      </div>
    </section>
  );
}

function Encaixe({
  id,
  partes,
  className = "",
  estreito = false,
}: {
  id?: string;
  partes: ReactNode[];
  className?: string;
  estreito?: boolean;
}) {
  const sonda = useRef<HTMLDivElement>(null);
  const [grupos, setGrupos] = useState<number[][]>([partes.map((_, i) => i)]);

  useLayoutEffect(() => {
    const medir = () => {
      const box = sonda.current;
      if (!box) return;
      const vh = window.visualViewport?.height ?? window.innerHeight;
      const folga = parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.5 * 2;
      const disponivel = vh - folga;
      const gap = 16;
      const alturas = Array.from(box.children).map((n) => (n as HTMLElement).offsetHeight);
      const next: number[][] = [];
      let atual: number[] = [];
      let soma = 0;
      alturas.forEach((h, i) => {
        const somaNova = atual.length ? soma + gap + h : h;
        if (atual.length && somaNova > disponivel) {
          next.push(atual);
          atual = [i];
          soma = h;
        } else {
          atual.push(i);
          soma = somaNova;
        }
      });
      if (atual.length) next.push(atual);
      setGrupos((velho) => (JSON.stringify(velho) === JSON.stringify(next) ? velho : next));
    };
    medir();
    window.addEventListener("resize", medir);
    window.visualViewport?.addEventListener("resize", medir);
    return () => {
      window.removeEventListener("resize", medir);
      window.visualViewport?.removeEventListener("resize", medir);
    };
  }, [partes.length, estreito]);

  return (
    <>
      <div className="pointer-events-none invisible absolute inset-x-0 top-0 -z-10" aria-hidden="true">
        <div ref={sonda} className={`flex flex-col gap-4 px-5 ${estreito ? "mx-auto max-w-3xl" : "mx-auto max-w-6xl"}`}>
          {partes.map((parte, i) => (
            <div key={i}>{parte}</div>
          ))}
        </div>
      </div>
      {grupos.map((grupo, gi) => (
        <Bloco key={`${id ?? "bloco"}-${gi}`} id={gi === 0 ? id : undefined} className={className} estreito={estreito}>
          <div className="flex flex-col gap-4">
            {grupo.map((i, ordem) => (
              <div key={i} className="peca" style={{ transitionDelay: `${ordem * 90}ms` }}>
                {partes[i]}
              </div>
            ))}
          </div>
        </Bloco>
      ))}
    </>
  );
}

function useAlturaVisivel() {
  useLayoutEffect(() => {
    const aplicar = () => {
      const h = window.visualViewport?.height ?? window.innerHeight;
      document.documentElement.style.setProperty("--vh", `${Math.round(h)}px`);
    };
    aplicar();
    window.visualViewport?.addEventListener("resize", aplicar);
    window.addEventListener("resize", aplicar);
    return () => {
      window.visualViewport?.removeEventListener("resize", aplicar);
      window.removeEventListener("resize", aplicar);
    };
  }, []);
}
function useLargo() {
  const [largo, setLargo] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setLargo(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return largo;
}

function HeroMarca({ assinatura = false }: { assinatura?: boolean }) {
  const Frase = assinatura ? "p" : "h1";
  return (
    <div className="flex flex-col items-center text-center">
      <Logo vivo className="hero-marca h-16 w-auto sm:h-24" />
      <Frase className="hero-frase leitura font-display mt-12 max-w-4xl text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-6xl">
        {assinatura ? (
          <>
            Dovia.si.
            <span className="frase-grad mt-2 block">
              A <span className="letra-si">S</span>uper<span className="letra-si">I</span>nteligência que aprende a tua empresa.
            </span>
          </>
        ) : (
          <>
            A empresa não se adapta à IA.
            <span className="mt-2 block text-accent">A IA se adapta à empresa.</span>
          </>
        )}
      </Frase>
    </div>
  );
}

function OrbePixels() {
  const aneis = [
    { n: 28, raio: 132, inverso: false },
    { n: 18, raio: 92, inverso: true },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {aneis.map((anel) => (
        <div key={anel.raio} className={`anel-pixels ${anel.inverso ? "anel-inverso" : ""}`}>
          {Array.from({ length: anel.n }, (_, i) => (
            <i key={i} style={{ transform: `rotate(${(360 / anel.n) * i}deg) translateY(-${anel.raio}px)` }} />
          ))}
        </div>
      ))}
    </div>
  );
}

function MetodoIntro() {
  return (
    <div>
      <p className="font-display text-xs font-bold tracking-widest text-accent uppercase">O método</p>
      <h2 className="leitura font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
        Contratar um plano de inteligência não faz a inteligência entender o seu negócio.
      </h2>
      <p className="leitura mt-4 max-w-2xl text-muted">
        Ela entende o mundo. A sua empresa é outra coisa. O método começa por aí.
      </p>
    </div>
  );
}

function CartaoMetodo({ item }: { item: (typeof METODO)[number] }) {
  return (
    <article className="caixa-brilho rounded-3xl border border-line bg-surface p-6 backdrop-blur-md">
      <Marca nome={item.i} className="size-20" />
      <h3 className="font-display mt-5 text-xl font-semibold">{item.t}</h3>
      <p className="mt-3 text-sm text-muted">{item.p}</p>
    </article>
  );
}

function LugarIntro() {
  return (
    <div>
      <p className="font-display text-xs font-bold tracking-widest text-accent uppercase">O lugar</p>
      <h2 className="leitura font-display mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        A inteligência precisa ver a empresa, não o mundo inteiro.
      </h2>
      <p className="leitura mt-5 text-muted">
        Um conselho bom nasce do que aconteceu aqui dentro. Se a conversa se perde no telefone e o arquivo fica
        no computador de uma pessoa, ela opina no escuro. Por isso a empresa ganha um lugar só dela.
      </p>
    </div>
  );
}

function ListaLugar({ itens }: { itens: typeof LUGAR }) {
  return (
    <ul className="caixa-brilho rounded-3xl border border-line bg-surface px-6 backdrop-blur-md">
      {itens.map((item) => (
        <LinhaLugar key={item.t} item={item} dentro />
      ))}
    </ul>
  );
}

function LinhaLugar({ item, dentro = false }: { item: (typeof LUGAR)[number]; dentro?: boolean }) {
  return (
    <div
      className={
        dentro
          ? "flex items-start gap-4 border-b border-line py-5 last:border-b-0"
          : "caixa-brilho flex items-start gap-4 rounded-3xl border border-line bg-surface px-5 py-5 backdrop-blur-md"
      }
    >
      <Marca nome={item.i} />
      <div>
        <h3 className="font-display font-semibold">{item.t}</h3>
        <p className="mt-1 text-sm text-muted">{item.p}</p>
      </div>
    </div>
  );
}

function Pessoa() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 19.5c1.2-3 3.5-4.5 6.5-4.5s5.3 1.5 6.5 4.5" strokeLinecap="round" />
    </svg>
  );
}
function Sol() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </svg>
  );
}

function Lua() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
    </svg>
  );
}
