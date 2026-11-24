import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import HomeDovia from "./proposta-v2/HomeDovia";
import SolucoesDovia from "./proposta-v2/SolucoesDovia";
import "./styles.css";

/* AVALIAÇÃO LOCAL (PRO-18, ramo proposta-v2-chatgpt): a home é substituída pela proposta V2; /solucoes é a página nova. Não publicar. */
const Pagina = location.pathname.replace(/\/+$/, "") === "/solucoes" ? SolucoesDovia : HomeDovia;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Pagina />
  </StrictMode>,
);
