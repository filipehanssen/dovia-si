import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Simbolo } from "@/components/logo";

const MAIL = "agente@dovia.si";
const MAX = 800;
const ABERTURA =
  "Olá, sou o Dovia, a inteligência da Dovia. Posso explicar-lhe o método em poucas linhas. Ou, se preferir, diga-me onde se perde o trabalho na sua empresa e eu digo-lhe por onde começaria.";
const SUGESTOES = ["O que é a Dovia?", "Já uso o ChatGPT. Porquê isto?", "Quem vê os dados da empresa?", "Quanto custa?"];

type Msg = { papel: "dovia" | "visitante"; texto: string; erro?: boolean };

/** Abre a conversa a partir de qualquer botão: window.dispatchEvent(new Event("dovia:conversa")). */
export function abrirConversa() {
  window.dispatchEvent(new Event("dovia:conversa"));
}

export function Conversa() {
  const [aberta, setAberta] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ papel: "dovia", texto: ABERTURA }]);
  const [texto, setTexto] = useState("");
  const [aEscrever, setAEscrever] = useState(false);
  const lista = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLTextAreaElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  const abrir = useCallback(() => setAberta(true), []);
  const fechar = useCallback(() => {
    setAberta(false);
    requestAnimationFrame(() => botao.current?.focus());
  }, []);

  useEffect(() => {
    window.addEventListener("dovia:conversa", abrir);
    return () => window.removeEventListener("dovia:conversa", abrir);
  }, [abrir]);

  useEffect(() => {
    if (!aberta) return;
    const esc = (e: globalThis.KeyboardEvent) => e.key === "Escape" && fechar();
    document.addEventListener("keydown", esc);
    document.documentElement.classList.add("conversa-aberta");
    const t = window.setTimeout(() => campo.current?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", esc);
      document.documentElement.classList.remove("conversa-aberta");
      window.clearTimeout(t);
    };
  }, [aberta, fechar]);

  useEffect(() => {
    lista.current?.scrollTo({ top: lista.current.scrollHeight, behavior: "smooth" });
  }, [msgs, aEscrever, aberta]);

  async function enviar(conteudo: string) {
    const limpo = conteudo.trim().slice(0, MAX);
    if (!limpo || aEscrever) return;
    const novas: Msg[] = [...msgs.filter((m) => !m.erro), { papel: "visitante", texto: limpo }];
    setMsgs(novas);
    setTexto("");
    setAEscrever(true);
    try {
      const historico = novas.slice(1).slice(-10).map(({ papel, texto }) => ({ papel, texto }));
      const r = await fetch("/api/conversa.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensagens: historico }),
      });
      const d = (await r.json().catch(() => null)) as { ok?: boolean; resposta?: string; erro?: string } | null;
      if (r.ok && d?.ok && d.resposta) setMsgs((m) => [...m, { papel: "dovia", texto: d.resposta! }]);
      else
        setMsgs((m) => [
          ...m,
          { papel: "dovia", erro: true, texto: d?.erro || `Não consegui responder agora. Pode escrever para ${MAIL}.` },
        ]);
    } catch {
      setMsgs((m) => [...m, { papel: "dovia", erro: true, texto: `Sem ligação. Tente de novo ou escreva para ${MAIL}.` }]);
    } finally {
      setAEscrever(false);
      campo.current?.focus();
    }
  }

  function submeter(e: FormEvent) {
    e.preventDefault();
    void enviar(texto);
  }
  function tecla(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void enviar(texto);
    }
  }
  function recomecar() {
    setMsgs([{ papel: "dovia", texto: ABERTURA }]);
    setTexto("");
    campo.current?.focus();
  }

  const soAbertura = msgs.length === 1;

  return (
    <>
      <button
        ref={botao}
        type="button"
        onClick={() => (aberta ? fechar() : abrir())}
        className={`conversa-fab ${aberta ? "conversa-fab-aberta" : ""}`}
        aria-label={aberta ? "Fechar conversa com o Dovia" : "Conversar com o Dovia"}
        aria-expanded={aberta}
        aria-controls="conversa-dovia"
      >
        {aberta ? <Fechar /> : <Simbolo className="size-6" />}
      </button>

      {aberta && (
        <>
          <div className="conversa-fundo" onClick={fechar} aria-hidden="true" />
          <section id="conversa-dovia" className="conversa" role="dialog" aria-modal="true" aria-labelledby="conversa-titulo">
            <header className="conversa-topo">
              <div className="conversa-avatar" aria-hidden="true">
                <Simbolo className="size-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p id="conversa-titulo" className="font-display text-sm font-semibold">
                  Dovia <span className="tag-ia ml-1 align-middle !h-[1.15rem] !px-1.5 !text-[0.58rem]">IA</span>
                </p>
                <p className="truncate text-xs text-muted">A inteligência da Dovia, em modo de apresentação</p>
              </div>
              {!soAbertura && (
                <button type="button" onClick={recomecar} className="conversa-icone" aria-label="Recomeçar conversa" title="Recomeçar">
                  <Recomecar />
                </button>
              )}
              <button type="button" onClick={fechar} className="conversa-icone" aria-label="Fechar">
                <Fechar />
              </button>
            </header>

            <div ref={lista} className="conversa-lista" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={`conversa-msg ${m.papel === "dovia" ? "de-dovia" : "de-visitante"} ${m.erro ? "com-erro" : ""}`}>
                  {m.texto}
                </div>
              ))}
              {aEscrever && (
                <div className="conversa-msg de-dovia conversa-pontos" aria-label="O Dovia está a escrever">
                  <i />
                  <i />
                  <i />
                </div>
              )}
              {soAbertura && !aEscrever && (
                <div className="conversa-sugestoes">
                  {SUGESTOES.map((s) => (
                    <button key={s} type="button" onClick={() => void enviar(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form className="conversa-escrever" onSubmit={submeter}>
              <textarea
                ref={campo}
                value={texto}
                onChange={(e) => setTexto(e.target.value.slice(0, MAX))}
                onKeyDown={tecla}
                rows={1}
                placeholder="Escreva a sua pergunta"
                aria-label="A sua mensagem"
                maxLength={MAX}
              />
              <button type="submit" className="conversa-enviar" disabled={!texto.trim() || aEscrever} aria-label="Enviar">
                <Enviar />
              </button>
            </form>
            <p className="conversa-nota">
              A conversa não fica guardada. Para falar com os sócios: <a href={`mailto:${MAIL}`}>{MAIL}</a>
            </p>
          </section>
        </>
      )}
    </>
  );
}

function Fechar() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
function Enviar() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" />
    </svg>
  );
}
function Recomecar() {
  return (
    <svg viewBox="0 0 24 24" className="size-[1.1rem]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" />
    </svg>
  );
}
