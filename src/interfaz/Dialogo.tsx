// Un diálogo modal del panel (el Dialog de Chakra que usaba el Estudio): título, descripción, lo de adentro y sus
// acciones. El foco entra al abrir (a lo primero enfocable), queda atrapado adentro, Escape o tocar afuera cierran y el
// foco vuelve a lo que estaba enfocado. La página de atrás no se desplaza. Lo mismo que Confirmar, en general. Ver
// «Piezas del Estudio» en docs/CATALOGO.md.
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useStyles } from "../utils/styles";
import { BotonPanel } from "./BotonPanel";
import { enfocables, siguienteFoco } from "./foco";
import { c, f, letra } from "./tema";
import { VARIABLES_TODAS } from "../temas/variables";

/** Las del tema que vale donde está `el` (el diálogo va al final del body y si no, las perdería). Lo que ahí está vacío
 * (el tema lo cortó con `initial`, o nadie lo puso) va como `initial`: así no se hereda lo del body. */
export function variablesDeAlrededor(el: Element): CSSProperties {
  const estilo = getComputedStyle(el);
  const out: Record<string, string> = {};
  for (const v of [...VARIABLES_TODAS, "--lm-acento", "--lm-fondo", "--lm-superficie"]) {
    const x = estilo.getPropertyValue(v).trim();
    out[v] = x || "initial";
  }
  return out as CSSProperties;
}

/** Cuántos diálogos hay abiertos: la página de atrás se queda quieta con el primero y vuelve con el último. */
let abiertos = 0;
let desplazarAntes = "";

export interface DialogoProps {
  abierto: boolean;
  alCerrar: () => void;
  titulo: ReactNode;
  descripcion?: ReactNode;
  /** Los botones de abajo (Cancelar, Guardar…). */
  acciones?: ReactNode;
  /** «chico» (24rem), «normal» (32rem, por defecto) o «ancho» (48rem). */
  ancho?: "chico" | "normal" | "ancho";
  /** Tocar afuera cierra (por defecto sí). */
  cerrarAfuera?: boolean;
  children?: ReactNode;
}

const T = c("texto");
let css: string | undefined;
export const estilosDialogo = () =>
  (css ??= `
.mk-dialogo-fondo{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:16px;background:color-mix(in srgb,${c("texto")} 45%,transparent);animation:mk-dialogo-fondo 140ms ease-out}
.mk-dialogo{box-sizing:border-box;display:flex;flex-direction:column;gap:14px;width:100%;max-width:32rem;max-height:calc(100dvh - 32px);overflow:auto;padding:18px 20px;color:${T};background:${c("superficie")};border:${f("trazo", `2px solid ${T}`)};border-radius:${f("radioTarjeta", "14px")};box-shadow:${f("sombra", `4px 4px 0 ${T}`)};outline:none;animation:mk-dialogo-entrar 160ms ease-out}
.mk-dialogo[data-ancho=chico]{max-width:24rem}
.mk-dialogo[data-ancho=ancho]{max-width:48rem}
.mk-dialogo-cabeza{display:flex;gap:12px;align-items:flex-start;justify-content:space-between}
.mk-dialogo-titulo{margin:0;font-family:${letra("fuenteCartel", "inherit")};font-weight:400;font-size:1.2rem;line-height:1.2;overflow-wrap:anywhere}
.mk-dialogo-descripcion{margin:4px 0 0;color:${c("suave")};line-height:1.45}
.mk-dialogo-acciones{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}
@keyframes mk-dialogo-fondo{from{opacity:0}}
@keyframes mk-dialogo-entrar{from{opacity:0;transform:translateY(8px)}}
@media (prefers-reduced-motion:reduce){.mk-dialogo-fondo,.mk-dialogo{animation:none}}`);

export function Dialogo({ abierto, alCerrar, titulo, descripcion, acciones, ancho = "normal", cerrarAfuera = true, children }: DialogoProps) {
  useStyles("dialogo", estilosDialogo());
  const caja = useRef<HTMLDivElement>(null);
  const base = `mk-dialogo-${useId().replace(/:/g, "")}`;
  const cerrar = useRef(alCerrar);
  cerrar.current = alCerrar;
  const ancla = useRef<HTMLSpanElement>(null);
  const [vars, setVars] = useState<CSSProperties>();
  // Antes de pintar: el tema de donde se abrió (si no, el diálogo saldría con los colores de respaldo).
  const useAntesDePintar = typeof document === "undefined" ? useEffect : useLayoutEffect;
  useAntesDePintar(() => {
    if (abierto && ancla.current?.parentElement) setVars(variablesDeAlrededor(ancla.current.parentElement));
  }, [abierto]);

  useEffect(() => {
    if (!abierto) return;
    const antes = document.activeElement as HTMLElement | null;
    if (abiertos++ === 0) {
      desplazarAntes = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    const lista = caja.current ? enfocables(caja.current) : [];
    // Lo primero enfocable que no sea la X de cerrar; si no hay, el diálogo mismo.
    (lista.find((el) => !el.hasAttribute("data-dialogo-cerrar")) ?? caja.current)?.focus();
    return () => {
      if (--abiertos === 0) document.body.style.overflow = desplazarAntes;
      antes?.focus?.();
    };
  }, [abierto]);

  if (!abierto) return null;

  const tecla = (e: KeyboardEvent) => {
    // Lo que viene de un menú o un Confirmar abierto adentro (o ya atendido) no es del diálogo.
    if (e.defaultPrevented || !caja.current?.contains(e.target as Node)) return;
    if (e.key === "Escape") (e.stopPropagation(), cerrar.current());
    else if (e.key === "Tab" && caja.current) {
      const siguiente = siguienteFoco(enfocables(caja.current), document.activeElement, e.shiftKey);
      if (siguiente) (e.preventDefault(), siguiente.focus());
    }
  };
  const dialogo = (
    <div className="mk-dialogo-fondo" style={vars} onMouseDown={(e) => cerrarAfuera && e.target === e.currentTarget && cerrar.current()}>
      <div
        ref={caja}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${base}-titulo`}
        aria-describedby={descripcion ? `${base}-descripcion` : undefined}
        tabIndex={-1}
        className="mk-dialogo"
        data-ancho={ancho}
        onKeyDown={tecla}
      >
        <div className="mk-dialogo-cabeza">
          <div>
            <h2 id={`${base}-titulo`} className="mk-dialogo-titulo">
              {titulo}
            </h2>
            {descripcion && (
              <p id={`${base}-descripcion`} className="mk-dialogo-descripcion">
                {descripcion}
              </p>
            )}
          </div>
          <BotonPanel tamano="icono" tono="fantasma" aria-label="Cerrar" data-dialogo-cerrar="" onClick={() => cerrar.current()}>
            <span aria-hidden="true">×</span>
          </BotonPanel>
        </div>
        {children}
        {acciones && <div className="mk-dialogo-acciones">{acciones}</div>}
      </div>
    </div>
  );
  // En el servidor (sin document) se dibuja en su lugar; en el navegador, al final del body, encima de todo.
  return (
    <>
      <span ref={ancla} hidden />
      {typeof document === "undefined" ? dialogo : createPortal(dialogo, document.body)}
    </>
  );
}
