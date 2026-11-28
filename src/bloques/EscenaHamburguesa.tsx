// La escena del tema Hamburguesería: la hamburguesa se arma capa por capa y después el pan de arriba flota. Solo CSS.
// Sin IntersectionObserver o con movimiento reducido, se ve armada y quieta: nunca vacía. Parte al aparecer en pantalla
// (data-armando) y el flote se pausa fuera de ella (data-quieta). Del front: bloques/EscenaHamburguesa.tsx.
import { useEffect, useRef, type CSSProperties } from "react";
import { useStyles } from "../utils/styles";
import { TEXTO } from "./comun";
import { estilosEscena } from "./capa-css";

/** De abajo hacia arriba: desde dónde cae cada capa y para qué lado gira un poco. */
const capa = (orden: number, desde: number, giro: number) => ({ "--orden": orden, "--desde": `${desde}px`, "--giro": `${giro}deg` }) as CSSProperties;

export function EscenaHamburguesa({ etiqueta = "Una hamburguesa" }: { etiqueta?: string }) {
  useStyles("escena-hamburguesa", estilosEscena());
  const raiz = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = raiz.current;
    if (!svg) return;
    if (typeof IntersectionObserver === "undefined") {
      svg.setAttribute("data-armando", "");
      return;
    }
    const io = new IntersectionObserver(([v]) => {
      if (v.isIntersecting) svg.setAttribute("data-armando", "");
      svg.toggleAttribute("data-quieta", !v.isIntersecting);
    });
    io.observe(svg);
    return () => io.disconnect();
  }, []);
  return (
    <svg ref={raiz} data-escena="hamburguesa" role="img" aria-label={etiqueta} viewBox="0 0 320 300" style={{ width: "100%", maxWidth: "26rem", height: "auto", overflow: "visible", display: "block", margin: "0 auto" }}>
      <ellipse cx="160" cy="276" rx="130" ry="12" fill={TEXTO} opacity="0.12" />
      <rect data-capa-hamburguesa="pan-abajo" style={capa(0, 60, -4)} x="46" y="220" width="228" height="40" rx="14" fill="#d8933f" />
      <rect data-capa-hamburguesa="carne" style={capa(1, -140, 4)} x="42" y="170" width="236" height="44" rx="20" fill="#5a3320" />
      <g data-capa-hamburguesa="queso" style={capa(2, -170, -4)}>
        <path data-queso d="M44 166 h232 l-24 22 l-30 -14 l-34 24 l-36 -22 l-34 18 l-30 -14 Z" fill="#f4c430" />
      </g>
      <path data-capa-hamburguesa="lechuga" style={capa(3, -200, 4)} d="M38 148 q14 -14 28 0 q14 14 28 0 q14 -14 28 0 q14 14 28 0 q14 -14 28 0 q14 14 28 0 q14 -14 28 0 q14 14 28 0 v10 h-224 Z" fill="#6ab04c" />
      <path data-capa-hamburguesa="tomate" style={capa(4, -230, -4)} d="M50 128 h220 a10 10 0 0 1 0 14 h-220 a10 10 0 0 1 0 -14 Z" fill="#d9472b" />
      <g data-capa-hamburguesa="pan-arriba" style={capa(5, -280, 4)}>
        <path d="M40 110 Q160 10 280 110 Z" fill="#e2a24a" />
        <path d="M40 110 Q160 10 280 110 Q160 122 40 110 Z" fill="#c9853a" />
        <g fill="#fff3d6">
          <ellipse cx="110" cy="72" rx="6" ry="3" />
          <ellipse cx="150" cy="55" rx="6" ry="3" />
          <ellipse cx="190" cy="64" rx="6" ry="3" />
          <ellipse cx="225" cy="85" rx="6" ry="3" />
          <ellipse cx="135" cy="88" rx="6" ry="3" />
        </g>
      </g>
    </svg>
  );
}
