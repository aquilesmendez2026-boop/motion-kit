// Un menú de acciones del panel (el Menu de Chakra que usaba el Estudio): un botón que abre una lista de acciones. Con el
// teclado: flechas, Inicio y Fin para moverse, Enter o Espacio para elegir, Escape para cerrar (el foco vuelve al botón)
// y Tab cierra. Tocar afuera cierra. Ver «Piezas del Estudio» en docs/CATALOGO.md.
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useStyles } from "../utils/styles";
import { BotonPanel } from "./BotonPanel";
import { c, f } from "./tema";

export type ItemMenuPanel = { id: string; texto: ReactNode; peligro?: boolean; deshabilitado?: boolean };

export interface MenuPanelProps {
  /** Lo que dice el botón (o su ícono, con `aria-label`). */
  etiqueta: ReactNode;
  "aria-label"?: string;
  items: ItemMenuPanel[];
  alElegir: (id: string) => void;
  /** Abierto o cerrado desde afuera; sin él, el menú lleva su propio estado. */
  abierto?: boolean;
  alCambiarAbierto?: (abierto: boolean) => void;
  /** Hacia dónde se abre la lista: desde el borde de inicio (por defecto) o de fin del botón. */
  alinear?: "inicio" | "fin";
  /** El botón: «chico» (por defecto) o «icono». */
  tamano?: "chico" | "icono";
  tono?: "fantasma" | "texto";
  className?: string;
}

const T = c("texto");
let css: string | undefined;
export const estilosMenuPanel = () =>
  (css ??= `
.mk-menu{position:relative;display:inline-block}
.mk-menu-lista{position:fixed;z-index:1100;top:0;left:0;box-sizing:border-box;min-width:12rem;max-width:min(20rem,calc(100vw - 32px));margin:0;padding:6px;list-style:none;background:${c("superficie")};color:${T};border:${f("trazo", `2px solid ${T}`)};border-radius:${f("radioTarjeta", "12px")};box-shadow:${f("sombraSuave", `3px 3px 0 ${T}`)};animation:mk-menu-entrar 120ms ease-out}
.mk-menu-item{box-sizing:border-box;display:flex;align-items:center;width:100%;min-height:40px;padding:8px 12px;font:inherit;text-align:start;color:inherit;background:transparent;border:0;border-radius:${f("radioBoton", "8px")};cursor:pointer}
.mk-menu-item:is(:hover,:focus-visible):not([aria-disabled=true]){background:color-mix(in srgb,${T} 10%,transparent);outline:none}
.mk-menu-item:focus-visible{box-shadow:inset 0 0 0 2px ${c("acento")}}
.mk-menu-item[data-peligro]{color:${c("mal")}}
.mk-menu-item[aria-disabled=true]{opacity:.5;cursor:not-allowed}
@media (pointer:coarse){.mk-menu-item{min-height:44px}}
@keyframes mk-menu-entrar{from{opacity:0;transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){.mk-menu-lista{animation:none}}`);

export function MenuPanel({ etiqueta, items, alElegir, abierto: abiertoDado, alCambiarAbierto, alinear = "inicio", tamano = "chico", tono = "fantasma", className, ...resto }: MenuPanelProps) {
  useStyles("menu-panel", estilosMenuPanel());
  const [propio, setPropio] = useState(false);
  const abierto = abiertoDado ?? propio;
  const cambiar = (x: boolean) => {
    setPropio(x);
    alCambiarAbierto?.(x);
  };
  const raiz = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const enfocar = useRef<"primero" | "ultimo" | null>(null);
  const id = `mk-menu-${useId().replace(/:/g, "")}`;

  const habilitados = () => Array.from(lista.current?.querySelectorAll<HTMLButtonElement>('.mk-menu-item:not([aria-disabled="true"])') ?? []);
  const cerrar = (devolverFoco: boolean) => {
    cambiar(false);
    if (devolverFoco) boton.current?.focus();
  };

  // La lista va fija (no la recorta una tabla ni un diálogo con desplazamiento): junto al botón, dentro de la pantalla,
  // y arriba si abajo no cabe. Desplazar o cambiar el tamaño la cierra.
  const useAntesDePintar = typeof document === "undefined" ? useEffect : useLayoutEffect;
  useAntesDePintar(() => {
    const b = boton.current?.getBoundingClientRect();
    const l = lista.current;
    if (!abierto || !b || !l) return;
    const w = l.offsetWidth;
    const h = l.offsetHeight;
    const izquierda = Math.max(8, Math.min(alinear === "fin" ? b.right - w : b.left, innerWidth - w - 8));
    const abajo = b.bottom + 6;
    const arriba = b.top - h - 6;
    l.style.left = `${izquierda}px`;
    l.style.top = `${abajo + h > innerHeight - 8 && arriba >= 8 ? arriba : abajo}px`;
  }, [abierto, alinear]);

  useEffect(() => {
    if (!abierto) return;
    const objetivo = enfocar.current;
    enfocar.current = null;
    if (objetivo) {
      const h = habilitados();
      (objetivo === "ultimo" ? h[h.length - 1] : h[0])?.focus();
    }
    const afuera = (e: PointerEvent) => {
      if (raiz.current && !raiz.current.contains(e.target as Node)) cerrar(false);
    };
    const mover = (e: Event) => {
      if (!lista.current?.contains(e.target as Node)) cerrar(false);
    };
    document.addEventListener("pointerdown", afuera);
    addEventListener("scroll", mover, true);
    addEventListener("resize", mover);
    return () => {
      document.removeEventListener("pointerdown", afuera);
      removeEventListener("scroll", mover, true);
      removeEventListener("resize", mover);
    };
  }, [abierto]); // eslint-disable-line react-hooks/exhaustive-deps

  const abrirCon = (cual: "primero" | "ultimo") => {
    enfocar.current = cual;
    cambiar(true);
  };
  const teclaBoton = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") (e.preventDefault(), abrirCon("primero"));
    else if (e.key === "ArrowUp") (e.preventDefault(), abrirCon("ultimo"));
  };
  const teclaLista = (e: KeyboardEvent) => {
    const h = habilitados();
    const i = h.indexOf(document.activeElement as HTMLButtonElement);
    const ir = (n: number) => (e.preventDefault(), h[(n + h.length) % h.length]?.focus());
    if (e.key === "ArrowDown") ir(i + 1);
    else if (e.key === "ArrowUp") ir(i - 1);
    else if (e.key === "Home") ir(0);
    else if (e.key === "End") ir(h.length - 1);
    else if (e.key === "Escape") (e.preventDefault(), cerrar(true));
    // Tab: el foco vuelve al botón y el Tab sigue desde ahí (al siguiente de la página o del diálogo).
    else if (e.key === "Tab") cerrar(true);
  };

  return (
    <div ref={raiz} className={className ? `mk-menu ${className}` : "mk-menu"} data-alinear={alinear}>
      <BotonPanel
        ref={boton}
        tamano={tamano}
        tono={tono}
        aria-label={resto["aria-label"]}
        aria-haspopup="menu"
        aria-expanded={abierto}
        aria-controls={abierto ? id : undefined}
        onClick={() => (abierto ? cerrar(false) : abrirCon("primero"))}
        onKeyDown={teclaBoton}
      >
        {etiqueta}
      </BotonPanel>
      {abierto && (
        <ul ref={lista} id={id} role="menu" className="mk-menu-lista" onKeyDown={teclaLista}>
          {items.map((x) => (
            <li key={x.id} role="none">
              <button
                type="button"
                role="menuitem"
                tabIndex={-1}
                className="mk-menu-item"
                data-peligro={x.peligro ? "" : undefined}
                aria-disabled={x.deshabilitado ? true : undefined}
                onClick={() => {
                  if (x.deshabilitado) return;
                  cerrar(true);
                  alElegir(x.id);
                }}
              >
                {x.texto}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
