import { useEffect, useRef } from "react";
import { abrirConversa } from "@/components/conversa";
import rawMarkup from "./solucoes.html?raw";
import { mountDovia } from "./landing.js";
import { mountSolucoes } from "./solucoes.js";
import { CasaDovia, prepararMarkup } from "./CasaDovia";
import "./landing.css";
import "./solucoes.css";
const markup = prepararMarkup(rawMarkup.replaceAll("Dovia_Landing_V2.html", "/"), false);
const META = { titulo: "Soluções · Dovia", descricao: "Da primeira reflexão à implementação de IA no negócio. Encontre um ponto de partida à medida da sua empresa." };
export default function SolucoesDovia() {
 const root = useRef<HTMLDivElement>(null);
 useEffect(() => {
  if (!root.current) return;
  const clearPage = mountDovia(root.current, abrirConversa);
  const clearQuestions = mountSolucoes(root.current);
  return () => { clearQuestions(); clearPage(); };
 }, []);
 return <><div ref={root} dangerouslySetInnerHTML={{ __html: markup }} /><CasaDovia root={root} meta={META} /></>;
}
