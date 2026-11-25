import { useEffect, useRef } from "react";
import { abrirConversa } from "@/components/conversa";
import { CasaDovia, prepararMarkup } from "./CasaDovia";
import { mountDovia } from "./landing.js";
import rawMarkup from "./quem-somos.html?raw";
import "./landing.css";
import "./quem-somos.css";
import "./trajetorias.css";
const markup = prepararMarkup(rawMarkup, false);
export default function QuemSomosDovia() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => root.current ? mountDovia(root.current, abrirConversa) : undefined, []);
  return <><div ref={root} dangerouslySetInnerHTML={{ __html: markup }} /><CasaDovia root={root} /></>;
}
