// Campo: la etiqueta, la ayuda y el error de un campo, con el control que pone quien lo usa (el Input de Chakra, un
// select). El error se sacude una vez por cada mensaje nuevo y queda al lado; el borde del control se pone rojo.
import { useEffect, useId, useRef, type ReactNode } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useStyles } from "../utils/styles";
import { c, f, ritmoDe } from "./tema";

export interface CampoProps {
  etiqueta: ReactNode;
  ayuda?: ReactNode;
  error?: string;
  className?: string;
  /** Un id propio para el control (si se enfoca desde afuera con `getElementById`); único en la página. La ayuda y el
   * error usan `<id>-ayuda` y `<id>-error`. Sin él (o vacío), uno único. */
  id?: string;
  /** «chico», para el inspector del Estudio: letra y alto menores (con el dedo, sigue en 44 px). */
  tamano?: "normal" | "chico";
  /** El control, con lo que necesita para ser accesible. */
  children: (a11y: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
}

/** Los controles de texto que viste Campo (las casillas y opciones van aparte). */
const CONTROL = "input:not([type=checkbox]):not([type=radio]),textarea,select";
/**
 * El control dentro de un Campo, o suelto con la clase `.mk-control` (v0.9.2): un control sin etiqueta visible, con su
 * `aria-label`, dentro de una fila (un precio, una hora). `x` es lo que va después (`:hover`, `::placeholder`…).
 */
const C = (x = "") => `.mk-campo :is(${CONTROL})${x},:is(${CONTROL}).mk-control${x}`;
const T = "var(--mk-texto,#1C1A22)";
let css: string | undefined;
export const estilosCampo = () =>
  (css ??= `
.mk-campo{display:grid;gap:6px}
.mk-campo-etiqueta{font-weight:600}
.mk-campo-ayuda{margin:0;font-size:.85rem;color:${c("suave")}}
.mk-campo-error{margin:0;font-size:.88rem;font-weight:700;color:${c("mal")}}
.mk-campo-error::before{content:"!";display:inline-grid;place-items:center;width:1.05rem;height:1.05rem;margin-inline-end:.35rem;border-radius:999px;background:${c("mal")};color:var(--mk-superficie,#fff);font-size:.7rem;font-weight:800}
${C()}{box-sizing:border-box;border-radius:${f("radioCampo", "12px")};border:var(--mk-campo-borde,2px solid color-mix(in srgb,${T} 78%,transparent));background-color:var(--mk-campo-fondo,var(--mk-superficie,#fff));color:${T};caret-color:var(--mk-acento,#a855f7);transition:transform .15s ease}
.mk-campo :is(input:not([type=checkbox]):not([type=radio]),select),:is(input:not([type=checkbox]):not([type=radio]),select).mk-control{min-height:var(--mk-campo-alto,2.75rem)}
.mk-campo textarea,textarea.mk-control{min-height:5.5rem;resize:vertical}
${C("::placeholder")}{color:color-mix(in srgb,var(--mk-suave,#5E5A68) 75%,transparent)}
${C(":hover:not(:disabled):not(:focus-visible):not([aria-invalid=true])")}{border-color:${T};box-shadow:var(--mk-campo-pasar,2px 2px 0 color-mix(in srgb,${T} 22%,transparent))}
${C(":focus-visible")}{outline:2px solid transparent;border-color:${T};background-color:var(--mk-superficie,#fff);box-shadow:var(--mk-campo-foco,4px 4px 0 #a855f7);transform:var(--mk-campo-levantar,translate(-2px,-2px))}
${C("[aria-invalid=true]")}{border-color:${c("mal")};box-shadow:var(--mk-campo-error,3px 3px 0 color-mix(in srgb,${c("mal")} 45%,transparent))}
${C(":disabled")}{border-style:dashed;background-color:color-mix(in srgb,var(--mk-fondo,#FAF7F2) 70%,var(--mk-borde,#E7E1D8));color:var(--mk-suave,#5E5A68);cursor:not-allowed;box-shadow:none}
.mk-campo input:is([type=checkbox],[type=radio]),input.mk-control:is([type=checkbox],[type=radio]){accent-color:var(--mk-acento,#9333ea);width:1.05rem;height:1.05rem}
.mk-campo[data-tamano=chico]{gap:4px;font-size:.875rem}
.mk-campo[data-tamano=chico] :is(input:not([type=checkbox]):not([type=radio]),select){min-height:2.25rem}
.mk-campo[data-tamano=chico] textarea{min-height:4rem}
@media (pointer:coarse){.mk-campo[data-tamano=chico] :is(input:not([type=checkbox]):not([type=radio]),select,textarea){min-height:44px;font-size:16px}}
@media (prefers-reduced-motion:reduce){${C()}{transition:none}${C(":focus-visible")}{transform:none}}`);

/**
 * Carga los estilos de Campo sin montar uno, para un control suelto: se le pone `className="mk-control"`. Se ve y se
 * comporta como el de un Campo.
 * - **Obligatorio, un nombre accesible:** `aria-label`, `aria-labelledby` o un `<label>` que lo envuelva o lo nombre.
 *   Sin etiqueta visible, sin eso el control queda mudo para un lector de pantalla.
 * - Con error, el color solo no basta: el mensaje va enlazado con `aria-describedby`.
 * - No pone relleno ni letra (los pone quien lo usa, como el Input de Chakra).
 */
export function useEstilosControl(): void {
  useStyles("campo", estilosCampo());
}

export function Campo({ etiqueta, ayuda, error, className, id: idPropio, tamano, children }: CampoProps) {
  useEstilosControl();
  const idUnico = useId();
  const id = idPropio || idUnico;
  const reducido = useReducedMotion();
  const caja = useRef<HTMLParagraphElement>(null);
  const antes = useRef<string | undefined>(undefined);
  useEffect(() => {
    const previo = antes.current;
    antes.current = error;
    if (!error || error === previo || reducido) return;
    if (!caja.current) return;
    const r = ritmoDe(caja.current);
    if (r.fuerza > 0) caja.current.animate([0, -6, 5, -2, 0].map((x) => ({ translate: `${x * r.fuerza}px 0` })), { duration: 320 * r.tiempo, easing: "ease-out" });
  }, [error, reducido]);
  const describe = [ayuda ? `${id}-ayuda` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return (
    <div className={`mk-campo${className ? ` ${className}` : ""}`} data-tamano={tamano === "chico" ? "chico" : undefined}>
      <label htmlFor={id} className="mk-campo-etiqueta">{etiqueta}</label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": describe || undefined })}
      {ayuda && <p id={`${id}-ayuda`} className="mk-campo-ayuda">{ayuda}</p>}
      {error && (
        <p ref={caja} id={`${id}-error`} role="alert" className="mk-campo-error">
          {error}
        </p>
      )}
    </div>
  );
}
