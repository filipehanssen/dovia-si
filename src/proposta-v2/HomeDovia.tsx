import { useEffect, useRef } from "react";
import { abrirConversa } from "@/components/conversa";
import rawMarkup from "./landing.html?raw";
import { mountDovia } from "./landing.js";
import { CasaDovia, prepararMarkup } from "./CasaDovia";
import "./landing.css";
const markup = prepararMarkup(rawMarkup.replaceAll("Dovia_Solucoes.html", "/solucoes").replaceAll("Dovia_Quem_Somos.html", "/quem-somos"), true);
export default function HomeDovia() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => root.current ? mountDovia(root.current, abrirConversa) : undefined, []);
  return <><div ref={root} dangerouslySetInnerHTML={{ __html: markup }} /><CasaDovia root={root} /></>;
}

import "./revisao-editorial.css";
