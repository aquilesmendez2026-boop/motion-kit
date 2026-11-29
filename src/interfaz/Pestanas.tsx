// Las pestañas del panel (las Tabs de Chakra que usaba el Estudio): una lista de pestañas y el panel de la activa. Con el
// teclado, solo la activa se enfoca con Tab; las flechas, Inicio y Fin pasan a otra y la activan. Ver «Piezas del
// Estudio» en docs/CATALOGO.md.
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useStyles } from "../utils/styles";
import { c, f } from "./tema";

export type PestanaPanel = { id: string; titulo: ReactNode; contenido: ReactNode; deshabilitada?: boolean };

export interface PestanasProps {
  /** Para qué son (el nombre de la lista, para el lector). */
  etiqueta: string;
  pestanas: PestanaPanel[];
  /** La activa desde afuera; sin ella, la primera habilitada y su propio estado. */
  activa?: string;
  alCambiar?: (id: string) => void;
  className?: string;
}

const T = c("texto");
let css: string | undefined;
export const estilosPestanas = () =>
  (css ??= `
.mk-pestanas{display:flex;flex-direction:column;gap:10px;min-width:0}
.mk-pestanas-lista{display:flex;gap:4px;overflow-x:auto;scrollbar-width:thin;border-bottom:1px solid ${c("borde")}}
.mk-pestana{flex:none;min-height:40px;padding:8px 12px;font:inherit;font-weight:600;color:${c("suave")};background:transparent;border:0;border-bottom:3px solid transparent;border-radius:${f("radioBoton", "8px")} ${f("radioBoton", "8px")} 0 0;cursor:pointer}
.mk-pestana:hover:not([aria-disabled=true]){color:${T};background:color-mix(in srgb,${T} 6%,transparent)}
.mk-pestana[aria-selected=true]{color:${T};border-bottom-color:${c("acento")}}
.mk-pestana:focus-visible{outline:2px solid ${c("acento")};outline-offset:-2px}
.mk-pestana[aria-disabled=true]{opacity:.5;cursor:not-allowed}
.mk-pestanas-panel:focus-visible{outline:2px solid ${c("acento")};outline-offset:2px;border-radius:4px}
@media (pointer:coarse){.mk-pestana{min-height:44px}}`);

export function Pestanas({ etiqueta, pestanas, activa: activaDada, alCambiar, className }: PestanasProps) {
  useStyles("pestanas", estilosPestanas());
  const primera = pestanas.find((p) => !p.deshabilitada)?.id;
  const [propia, setPropia] = useState(primera);
  // Solo una que existe y está habilitada; si no, la primera habilitada (si no, ninguna pestaña quedaría en el Tab).
  const vale = (id: string | undefined) => pestanas.some((p) => p.id === id && !p.deshabilitada);
  const activa = [activaDada, propia].find(vale) ?? primera;
  const base = `mk-pestanas-${useId().replace(/:/g, "")}`;
  const lista = useRef<HTMLDivElement>(null);
  const elegir = (id: string) => {
    setPropia(id);
    alCambiar?.(id);
  };

  const tecla = (e: KeyboardEvent) => {
    const habiles = pestanas.filter((p) => !p.deshabilitada);
    const i = habiles.findIndex((p) => p.id === activa);
    let n: number | undefined;
    if (e.key === "ArrowRight") n = i + 1;
    else if (e.key === "ArrowLeft") n = i - 1;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = habiles.length - 1;
    if (n === undefined || !habiles.length) return;
    e.preventDefault();
    const p = habiles[(n + habiles.length) % habiles.length];
    elegir(p.id);
    lista.current?.querySelector<HTMLButtonElement>(`#${base}-tab-${CSS.escape(p.id)}`)?.focus();
  };

  const actual = pestanas.find((p) => p.id === activa);
  return (
    <div className={className ? `mk-pestanas ${className}` : "mk-pestanas"}>
      <div ref={lista} role="tablist" aria-label={etiqueta} className="mk-pestanas-lista" onKeyDown={tecla}>
        {pestanas.map((p) => {
          const sel = p.id === activa;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              id={`${base}-tab-${p.id}`}
              aria-selected={sel}
              aria-controls={sel ? `${base}-panel` : undefined}
              aria-disabled={p.deshabilitada ? true : undefined}
              tabIndex={sel ? 0 : -1}
              className="mk-pestana"
              onClick={() => !p.deshabilitada && elegir(p.id)}
            >
              {p.titulo}
            </button>
          );
        })}
      </div>
      {actual && (
        <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${actual.id}`} tabIndex={0} className="mk-pestanas-panel">
          {actual.contenido}
        </div>
      )}
    </div>
  );
}
