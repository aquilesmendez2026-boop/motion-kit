// Las piezas de formulario de las páginas internas (reservar, pedido, buzón, cotizar…): cómo se ven, con los colores de la
// página. El flujo (pasos, carrito, validación, llamadas al backend) lo pone quien las usa. Reemplazan los Input,
// Textarea, Button y elecciones de Chakra del front. Ver «Formularios de página» en docs/CATALOGO.md.
import {
  forwardRef,
  useId,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type FormHTMLAttributes,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type MouseEvent,
  type ReactNode,
  type Ref,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { useStyles } from "../utils/styles";
import { estilosFormulario } from "./estilos";

const useEstilos = () => useStyles("formulario", estilosFormulario());
const unir = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

/** Un `<form noValidate>` con el espacio entre campos (la validación la hace quien lo usa). */
export function FormularioPagina({ className, children, ...resto }: FormHTMLAttributes<HTMLFormElement>) {
  useEstilos();
  return (
    <form noValidate {...resto} className={unir("mk-fp-form", className)}>
      {children}
    </form>
  );
}

export type A11yCampo = { id: string; "aria-invalid": boolean; "aria-describedby"?: string };

export interface CampoPaginaProps {
  etiqueta: ReactNode;
  ayuda?: ReactNode;
  error?: string;
  /** Un id propio para el control; la ayuda y el error usan `<id>-ayuda` y `<id>-error`. Sin él, uno único. */
  id?: string;
  className?: string;
  /** El control, con lo que necesita para ser accesible (`EntradaPagina`, `TextoLargoPagina` o uno propio). */
  children: (a11y: A11yCampo) => ReactNode;
}

/** Un campo: la etiqueta, el control, la ayuda y el error, enlazados para el lector de pantalla. */
export function CampoPagina({ etiqueta, ayuda, error, id: idPropio, className, children }: CampoPaginaProps) {
  useEstilos();
  const unico = useId();
  const id = idPropio || `mk-fp-${unico.replace(/:/g, "")}`;
  const describe = [ayuda ? `${id}-ayuda` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return (
    <div className={unir("mk-fp-campo", className)}>
      <label htmlFor={id} className="mk-fp-etiqueta">
        {etiqueta}
      </label>
      {children({ id, "aria-invalid": Boolean(error), ...(describe ? { "aria-describedby": describe } : {}) })}
      {ayuda && (
        <p id={`${id}-ayuda`} className="mk-fp-ayuda">
          {ayuda}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mk-fp-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** Un campo de una línea: 16 px (el teléfono no se acerca al tocarlo) y 48 px de alto. */
export const EntradaPagina = /* @__PURE__ */ forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function EntradaPagina({ className, ...resto }, ref) {
  useEstilos();
  return <input ref={ref} {...resto} className={unir("mk-fp-control", className)} />;
});

/** Un texto largo (un mensaje, una nota del pedido). */
export const TextoLargoPagina = /* @__PURE__ */ forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function TextoLargoPagina({ className, ...resto }, ref) {
  useEstilos();
  return <textarea ref={ref} {...resto} className={unir("mk-fp-control", className)} />;
});

/** Una lista desplegable con el aspecto de los campos (dentro de `CampoPagina`, como `EntradaPagina`). */
export const SelectorPagina = /* @__PURE__ */ forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(function SelectorPagina({ className, ...resto }, ref) {
  useEstilos();
  return <select ref={ref} {...resto} className={unir("mk-fp-control mk-fp-selector", className)} />;
});

export type OpcionPagina = { valor: string; etiqueta: ReactNode; detalle?: ReactNode; extra?: ReactNode; deshabilitada?: boolean };

export interface ElegirPaginaProps {
  leyenda: ReactNode;
  /** La leyenda solo para el lector (una casilla suelta, como «Acepto los términos»). */
  leyendaOculta?: boolean;
  /** El `name` de los controles. */
  nombre: string;
  opciones: OpcionPagina[];
  /** La elegida (un texto) o las elegidas (con `multiple`). */
  valor: string | string[] | undefined;
  alCambiar: (valor: string, elegida: boolean) => void;
  /** Casillas en vez de radio. */
  multiple?: boolean;
  /** «chips» (en fila, por defecto) o «filas» (una debajo de otra, con detalle y extra, como un agregado con precio). */
  como?: "chips" | "filas";
  ayuda?: ReactNode;
  error?: string;
  id?: string;
  className?: string;
}

/** Elegir entre opciones: un grupo con su leyenda, en chips o en filas, con radio o casillas nativas. */
export function ElegirPagina({ leyenda, leyendaOculta = false, nombre, opciones, valor, alCambiar, multiple = false, como = "chips", ayuda, error, id: idPropio, className }: ElegirPaginaProps) {
  useEstilos();
  const unico = useId();
  const id = idPropio || `mk-fp-${unico.replace(/:/g, "")}`;
  const elegidas = new Set(Array.isArray(valor) ? valor : valor !== undefined ? [valor] : []);
  const describe = [ayuda ? `${id}-ayuda` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return (
    <fieldset id={id} tabIndex={-1} className={unir("mk-fp-elegir", className)} data-como={como} data-multiple={multiple ? "" : undefined} aria-describedby={describe || undefined} aria-invalid={error ? true : undefined}>
      <legend className="mk-fp-leyenda" data-oculta={leyendaOculta ? "" : undefined}>
        {leyenda}
      </legend>
      {ayuda && (
        <p id={`${id}-ayuda`} className="mk-fp-ayuda">
          {ayuda}
        </p>
      )}
      <div className="mk-fp-opciones">
        {opciones.map((o) => {
          const elegida = elegidas.has(o.valor);
          return (
            <label key={o.valor} className="mk-fp-opcion" data-elegida={elegida ? "" : undefined} data-deshabilitada={o.deshabilitada ? "" : undefined}>
              <input
                type={multiple ? "checkbox" : "radio"}
                name={nombre}
                value={o.valor}
                checked={elegida}
                disabled={o.deshabilitada}
                onChange={(e) => alCambiar(o.valor, e.currentTarget.checked)}
              />
              <span className="mk-fp-marca" aria-hidden="true" />
              <span className="mk-fp-texto">
                <span>{o.etiqueta}</span>
                {o.detalle && <span className="mk-fp-detalle">{o.detalle}</span>}
              </span>
              {o.extra && <span className="mk-fp-extra">{o.extra}</span>}
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mk-fp-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}

type BotonPropio = {
  /** «principal» (el acento), «secundario» (borde) o «texto» (subrayado). */
  variante?: "principal" | "secundario" | "texto";
  /** Mientras se envía: queda ocupado, no se vuelve a tocar y muestra que trabaja (el texto se mantiene). */
  cargando?: boolean;
  /** Todo el ancho. */
  completo?: boolean;
  /** Deshabilitado sin perder el foco (aria-disabled): el clic no hace nada y el lector lo anuncia. */
  deshabilitado?: boolean;
};
export type BotonPaginaProps = BotonPropio &
  ((Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> & { href?: undefined }) | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }));

/** El botón de una página interna; con `href`, un enlace con el mismo aspecto. */
export const BotonPagina = /* @__PURE__ */ forwardRef<HTMLButtonElement | HTMLAnchorElement, BotonPaginaProps>(function BotonPagina(props, ref) {
  useEstilos();
  const { variante = "principal", cargando = false, completo = false, deshabilitado = false, className, children, onClick, ...resto } = props as BotonPropio &
    ButtonHTMLAttributes<HTMLButtonElement> & { href?: string; onClick?: (e: MouseEvent<HTMLElement>) => void };
  const quieto = cargando || deshabilitado;
  const comun = {
    className: unir("mk-fp-boton", className),
    "data-variante": variante,
    "data-completo": completo ? "" : undefined,
    "aria-disabled": quieto ? true : undefined,
    "aria-busy": cargando ? true : undefined,
    onClick: (e: MouseEvent<HTMLElement>) => {
      if (quieto) return e.preventDefault();
      onClick?.(e);
    },
  };
  const contenido = (
    <>
      {cargando && <span className="mk-fp-girando" aria-hidden="true" />}
      {children}
    </>
  );
  if (typeof resto.href === "string")
    return (
      <a ref={ref as Ref<HTMLAnchorElement>} {...(resto as AnchorHTMLAttributes<HTMLAnchorElement>)} {...comun}>
        {contenido}
      </a>
    );
  // «button» si no se dice, como el Button de Chakra y BotonPanel: un botón suelto dentro de un formulario no lo envía.
  const { type = "button", ...boton } = resto as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button ref={ref as Ref<HTMLButtonElement>} type={type} {...boton} {...comun}>
      {contenido}
    </button>
  );
});

export interface CantidadPaginaProps {
  valor: number;
  alCambiar: (valor: number) => void;
  /** De qué es la cantidad: los botones dicen «Quitar uno de <nombre>» y «Agregar uno de <nombre>». */
  nombre: string;
  min?: number;
  max?: number;
  /** Los nombres de los botones, si no «Quitar uno de <nombre>» y «Agregar uno de <nombre>». */
  textoQuitar?: string;
  textoAgregar?: string;
  className?: string;
}

/** «−», el número y «+», con nombres para el lector y el número anunciado al cambiar. */
export function CantidadPagina({ valor, alCambiar, nombre, min = 0, max = Infinity, textoQuitar, textoAgregar, className }: CantidadPaginaProps) {
  useEstilos();
  const sinQuitar = valor <= min;
  const sinAgregar = valor >= max;
  return (
    <span className={unir("mk-fp-cantidad", className)} role="group" aria-label={`Cantidad de ${nombre}`}>
      <button type="button" aria-label={textoQuitar ?? `Quitar uno de ${nombre}`} aria-disabled={sinQuitar ? true : undefined} onClick={() => !sinQuitar && alCambiar(valor - 1)}>
        <span aria-hidden="true">−</span>
      </button>
      <span className="mk-fp-numero" aria-live="polite">{valor}</span>
      <button type="button" aria-label={textoAgregar ?? `Agregar uno de ${nombre}`} aria-disabled={sinAgregar ? true : undefined} onClick={() => !sinAgregar && alCambiar(valor + 1)}>
        <span aria-hidden="true">+</span>
      </button>
    </span>
  );
}

/** El título de un paso: h2 enfocable (al cambiar de paso, quien lo usa le pone el foco), con la letra de títulos. */
export const TituloPaso = /* @__PURE__ */ forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(function TituloPaso({ className, children, ...resto }, ref) {
  useEstilos();
  return (
    <h2 ref={ref} tabIndex={-1} {...resto} className={unir("mk-fp-titulo", className)}>
      {children}
    </h2>
  );
});

/** «Paso n de m» y una barra por paso; el actual con `aria-current="step"`. `actual` empieza en 1. */
export function PasosPagina({ actual, nombres, className }: { actual: number; nombres: string[]; className?: string }) {
  useEstilos();
  const total = nombres.length;
  const n = Math.min(Math.max(1, Math.round(actual)), Math.max(1, total));
  return (
    <div className={unir("mk-fp-pasos", className)}>
      <p className="mk-fp-pasos-texto">{`Paso ${n} de ${total}: ${nombres[n - 1] ?? ""}`}</p>
      <ol aria-hidden="true">
        {nombres.map((x, i) => (
          <li key={i} data-hecho={i + 1 < n ? "" : undefined} aria-current={i + 1 === n ? "step" : undefined}>
            {x}
          </li>
        ))}
      </ol>
    </div>
  );
}

const ICONO = { error: "!", bien: "✓", info: "i" } as const;

/** Un aviso del formulario: «error» se anuncia de inmediato (alert); «bien» e «info», con calma (status). */
export type MensajePaginaProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & { tono: "error" | "bien" | "info"; titulo?: ReactNode };

export function MensajePagina({ tono, titulo, className, children, ...resto }: MensajePaginaProps) {
  useEstilos();
  return (
    <div role={tono === "error" ? "alert" : "status"} {...resto} className={unir("mk-fp-mensaje", className)} data-tono={tono}>
      <span className="mk-fp-mensaje-icono" aria-hidden="true">
        {ICONO[tono]}
      </span>
      <div className="mk-fp-mensaje-texto">
        {titulo && <span className="mk-fp-mensaje-titulo">{titulo}</span>}
        {children}
      </div>
    </div>
  );
}

/** La tarjeta de una página interna (el resumen del pedido, la hora elegida…). */
export function TarjetaPagina({ className, children, ...resto }: HTMLAttributes<HTMLDivElement>) {
  useEstilos();
  return (
    <div {...resto} className={unir("mk-fp-tarjeta", className)}>
      {children}
    </div>
  );
}
