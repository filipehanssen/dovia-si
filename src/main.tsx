import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import HomeDovia from "./proposta-v2/HomeDovia";
import SolucoesDovia from "./proposta-v2/SolucoesDovia";
import QuemSomosDovia from "./proposta-v2/QuemSomosDovia";
import "./styles.css";

/* Home = proposta V2 (base ChatGPT) com os elementos da Dovia; /solucoes (solucoes.html, com meta próprias) = página de soluções. PRO-18. */
const path = location.pathname;
const Pagina = /^\/solucoes(\.html)?\/?$/.test(path) ? SolucoesDovia
  : /^\/quem-somos(\.html)?\/?$/.test(path) ? QuemSomosDovia
  : path === "/" || path === "/index.html" ? HomeDovia
  : () => <main style={{ padding: "10vh 6vw" }}><h1>Página não encontrada</h1><a href="/">Voltar ao início</a></main>;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Pagina />
  </StrictMode>,
);
