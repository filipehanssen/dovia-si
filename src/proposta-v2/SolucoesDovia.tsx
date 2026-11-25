import { useEffect, useRef } from "react";
import { abrirConversa } from "@/components/conversa";
import rawMarkup from "./solucoes.html?raw";
import { mountDovia } from "./landing.js";
import { mountSolucoes } from "./solucoes.js";
import { CasaDovia, prepararMarkup } from "./CasaDovia";
import "./landing.css";
import "./solucoes.css";
const markup = prepararMarkup(rawMarkup.replaceAll("Dovia_Landing_V2.html", "/"), false);
export default function SolucoesDovia() {
 const root = useRef<HTMLDivElement>(null);
 useEffect(() => {
  if (!root.current) return;
  const clearPage = mountDovia(root.current, abrirConversa);
  const clearQuestions = mountSolucoes(root.current);
  return () => { clearQuestions(); clearPage(); };
 }, []);
 return <><div ref={root} dangerouslySetInnerHTML={{ __html: markup }} /><CasaDovia root={root} /></>;
}

import "./revisao-editorial.css";
