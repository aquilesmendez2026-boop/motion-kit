// La capa de movimiento de un bloque, detrás de su contenido (el `EfectoBloque` del front de La Mente): destellos que
// titilan, un brillo que cruza, una aurora que se mueve, rayos que giran lento y un foco que sigue al puntero. MarcoBloque
// la carga perezosa: un bloque sin efecto no la trae. Solo transform y opacity; quieta con movimiento reducido.
import { useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useStyles } from "../utils/styles";
import { ACENTO, SUPERFICIE } from "./marco-css";

export const ESTILOS_EFECTO = `
@keyframes mk-marco-destello{0%,100%{opacity:0;transform:scale(.4) rotate(0deg)}50%{opacity:1;transform:scale(1) rotate(45deg)}}
@keyframes mk-marco-barrido{0%{transform:translateX(-120%) skewX(-18deg)}55%,100%{transform:translateX(320%) skewX(-18deg)}}
@keyframes mk-marco-aurora{0%,100%{transform:translate(-8%,-6%) scale(1)}50%{transform:translate(10%,8%) scale(1.15)}}
@keyframes mk-marco-rayos{to{transform:rotate(1turn)}}
@media (prefers-reduced-motion:reduce){[data-capa-efecto],[data-capa-efecto] *{animation:none!important;transition:none!important}}`;

/** Dónde va cada destello (en % del bloque), su tamaño y cuándo titila. */
const DESTELLOS: [number, number, number, number][] = [
  [8, 18, 14, 0], [22, 72, 10, 0.8], [38, 10, 8, 1.6], [62, 22, 16, 0.4], [78, 64, 12, 1.2], [90, 14, 9, 2], [52, 82, 11, 2.6], [14, 48, 7, 3],
];
const abs = (s: CSSProperties): CSSProperties => ({ position: "absolute", pointerEvents: "none", ...s });
export const EFECTOS_CON_CAPA = new Set(["destellos", "barrido", "aurora", "rayos", "foco"]);

/** El foco: una luz del acento que sigue al puntero dentro del bloque; sin puntero (o con movimiento reducido), al medio. */
function Foco() {
  const luz = useRef<HTMLSpanElement>(null);
  const reducido = useReducedMotion();
  useEffect(() => {
    const el = luz.current;
    const bloque = el?.closest("section");
    if (!el || !bloque) return;
    let cuadro = 0;
    const poner = (x: number, y: number) => (el.style.transform = `translate(${x}px,${y}px)`);
    const centrar = () => poner(bloque.clientWidth / 2, bloque.clientHeight * 0.45);
    centrar();
    if (reducido) return;
    const mover = (e: PointerEvent) => {
      if (cuadro) return;
      const r = bloque.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      cuadro = requestAnimationFrame(() => {
        cuadro = 0;
        poner(x, y);
      });
    };
    bloque.addEventListener("pointermove", mover);
    bloque.addEventListener("pointerleave", centrar);
    return () => {
      cancelAnimationFrame(cuadro);
      bloque.removeEventListener("pointermove", mover);
      bloque.removeEventListener("pointerleave", centrar);
    };
  }, [reducido]);
  return (
    <span
      ref={luz}
      data-foco=""
      style={abs({ left: 0, top: 0, width: "44rem", height: "44rem", margin: "-22rem 0 0 -22rem", borderRadius: "50%", background: `radial-gradient(circle,color-mix(in srgb,${ACENTO} 38%,transparent),transparent 62%)`, transition: "transform .25s ease-out", willChange: "transform" })}
    />
  );
}

export default function EfectoMarco({ efecto }: { efecto: string }) {
  useStyles("marco-efecto", ESTILOS_EFECTO);
  if (!EFECTOS_CON_CAPA.has(efecto)) return null;
  return (
    <div data-capa-efecto={efecto} aria-hidden="true" style={abs({ inset: 0, overflow: "hidden" })}>
      {efecto === "destellos" &&
        DESTELLOS.map(([x, y, tam, retraso]) => (
          <svg key={`${x}-${y}`} data-destello="" viewBox="0 0 24 24" width={tam} height={tam} style={abs({ left: `${x}%`, top: `${y}%`, color: ACENTO, animation: `mk-marco-destello 3.2s ease-in-out ${retraso}s infinite`, opacity: 0 })}>
            <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="currentColor" />
          </svg>
        ))}
      {efecto === "barrido" && (
        <span style={abs({ top: 0, bottom: 0, left: 0, width: "30%", background: "linear-gradient(90deg,transparent,color-mix(in srgb,#fff 35%,transparent),transparent)", mixBlendMode: "soft-light", animation: "mk-marco-barrido 6s ease-in-out infinite" })} />
      )}
      {efecto === "rayos" && (
        <span data-rayos="" style={abs({ left: "50%", top: "72%", width: "2600px", height: "2600px", margin: "-1300px 0 0 -1300px", background: `repeating-conic-gradient(color-mix(in srgb,${ACENTO} 15%,transparent) 0 9deg,transparent 9deg 18deg)`, animation: "mk-marco-rayos 90s linear infinite" })} />
      )}
      {efecto === "foco" && <Foco />}
      {efecto === "aurora" && (
        <>
          <span style={abs({ inset: "-20%", background: `radial-gradient(40% 50% at 30% 40%,color-mix(in srgb,${ACENTO} 30%,transparent),transparent 70%)`, filter: "blur(10px)", animation: "mk-marco-aurora 14s ease-in-out infinite" })} />
          <span style={abs({ inset: "-20%", background: `radial-gradient(35% 45% at 70% 60%,color-mix(in srgb,${ACENTO} 18%,${SUPERFICIE}),transparent 70%)`, filter: "blur(12px)", animation: "mk-marco-aurora 18s ease-in-out -6s infinite reverse" })} />
        </>
      )}
    </div>
  );
}
