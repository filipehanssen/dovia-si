import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import HomeDovia from "./proposta-v2/HomeDovia";
import SolucoesDovia from "./proposta-v2/SolucoesDovia";
import "./styles.css";

/* Home = proposta V2 (base ChatGPT) com os elementos da Dovia; /solucoes (solucoes.html, com meta próprias) = página de soluções. PRO-18. */
const Pagina = /^\/solucoes(\.html)?\/?$/.test(location.pathname) ? SolucoesDovia : HomeDovia;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Pagina />
  </StrictMode>,
);
