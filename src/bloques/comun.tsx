// Lo común de los bloques de la página: los colores, el encabezado de cada sección, el botón de los bloques de botón y la
// marca «Ejemplo». Rehecho del front (@la-mente/ui, bloques/comun.tsx y EncabezadoSeccion.tsx) sin Chakra: los tokens
// de Chakra van como valores (letras, espacios, el corte md = 48rem) y los colores leen --mk-* con respaldo --lm-*.
import type { ReactNode } from "react";
import { useStyles } from "../utils/styles";
import { ACENTO, FONDO, SOBRE_ACENTO, SUPERFICIE, col } from "../pagina/marco-css";
import { BLOQUES, type TipoBloque } from "../diseno";
import type { Enlace } from "./tipos";

export { ACENTO, FONDO, SUPERFICIE, TEXTO, SOBRE_ACENTO } from "../pagina/marco-css";
export const SUAVE = col("suave", "textoSuave", "#52525b");
/** El acento como color de texto: el armazón lo cambia por el texto si el acento no se lee (AA) sobre el fondo o la superficie. */
export const ACENTO_TEXTO = `var(--mk-acento-texto,${ACENTO})`;
export const BORDE = col("borde", "borde", "#e4e4e7");
export const FUENTE_TITULO = "var(--mk-fuente-titulo,var(--lm-fuenteTitulo))";
/**
 * Las esquinas de la página. En el front, el tema las pone en las variables de Chakra (--chakra-radii-*): mientras dure
 * la transición se leen de ahí. `--mk-esquina` y `--mk-esquina-redonda` son las de motion-kit (tabla de nombres).
 */
export const esquina = (chakra: "xl" | "2xl" | "lg" | "md" | "3xl", valor: string) => `var(--mk-esquina,var(--chakra-radii-${chakra},${valor}))`;
export const REDONDA = "var(--mk-esquina-redonda,var(--chakra-radii-full,9999px))";
/** La forma de los botones de la marca. */
export const RADIO_BOTON = "var(--mk-radio-boton,var(--lm-boton,9999px))";
/** Desde este ancho, lo de pantalla grande (el `md` de Chakra). */
export const MD = "@media (min-width:48rem)";

/** La versión que se dibuja: la pedida si está en el catálogo; si no, la primera. */
export function versionDe(tipo: TipoBloque, version: string | undefined): string {
  const lista = BLOQUES[tipo] as readonly string[];
  return version && lista.includes(version) ? version : lista[0];
}

/** Lo que lleva un enlace (sirve en `<a>` y, vacío, en `<div>`). */
export type EnlaceProps = { href?: string; target?: string; rel?: string };

/** El elemento de un enlace: `<a>` con su href, o `<div>` si no hay enlace o es de ejemplo. */
export function enlaceDe(e: Enlace | undefined, ejemplo?: boolean): { as: "a" | "div"; props: EnlaceProps } {
  if (ejemplo || !e) return { as: "div", props: {} };
  if (typeof e === "string") return { as: "a", props: { href: e } };
  return { as: "a", props: { href: e.href, ...(e.nuevaPestana ? { target: "_blank", rel: "noopener noreferrer" } : {}) } };
}

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq{line-height:1.5}
.mk-bq-cabeza{display:flex;flex-direction:column;align-items:center;gap:.5rem;margin-bottom:1.5rem;text-align:center}
${MD}{.mk-bq-cabeza{margin-bottom:2rem}}
.mk-bq-etiqueta{margin:0;font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.2em;color:${ACENTO_TEXTO}}
.mk-bq-titulo{margin:0;font-size:1.5rem;font-weight:800;line-height:1.1;font-family:${FUENTE_TITULO}}
${MD}{.mk-bq-titulo{font-size:2.25rem}}
.mk-bq-frase{margin:0;max-width:60ch;color:${SUAVE}}
.mk-bq-raya{width:3.5rem;height:.25rem;margin-top:.25rem;border-radius:${REDONDA};background:${ACENTO}}
.mk-bq-cabeza[data-sobre-acento] :is(.mk-bq-etiqueta){color:${SOBRE_ACENTO}}
.mk-bq-cabeza[data-sobre-acento] .mk-bq-raya{background:${SOBRE_ACENTO}}
.mk-bq-cabeza[data-sobre-acento] .mk-bq-frase{color:inherit}
.mk-marco[data-franja=acento] .mk-bq-etiqueta{color:${SOBRE_ACENTO}}
.mk-marco[data-franja=acento] .mk-bq-raya{background:${SOBRE_ACENTO}}
.mk-bq-pila{display:flex;flex-direction:column;gap:.5rem}
.mk-bq-centro{display:flex;flex-direction:column;align-items:center;gap:1.25rem}
.mk-bq-col{width:100%;max-width:36rem;margin-inline:auto}
.mk-bq-tarjeta{border:1px solid ${BORDE};border-radius:${esquina("2xl", "1rem")};background:${SUPERFICIE}}
.mk-marco[data-franja=superficie] .mk-bq-tarjeta{background:${FONDO}}
.mk-bq-ver{margin:0;font-weight:600}
a.mk-bq-ver{display:inline-flex;align-items:center;padding-block:10px;margin-block:-10px;color:${ACENTO_TEXTO};text-decoration:none}
a.mk-bq-ver:hover{text-decoration:underline}
.mk-marco[data-franja=acento] a.mk-bq-ver{color:${SOBRE_ACENTO}}
.mk-bq-suave{margin:0;color:${SUAVE}}
.mk-bq-chico{font-size:.875rem}
.mk-bq-titulo-tarjeta{margin:0;font-weight:700;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
.mk-bq-ejemplo{margin:0;font-size:.75rem;font-weight:600;text-transform:uppercase;letter-spacing:.025em;text-align:center;color:${SUAVE}}
.mk-bq-boton{display:flex;align-items:center;justify-content:center;gap:.5rem;padding-block:.75rem;border-radius:${esquina("xl", ".75rem")};background:${ACENTO};color:${SOBRE_ACENTO};font-weight:600;text-decoration:none}
.mk-bq-boton:hover{opacity:.9;text-decoration:none}
.mk-marco[data-franja=acento] .mk-bq-boton[data-invertir]{background:${SOBRE_ACENTO};color:${ACENTO}}
.mk-bq-boton:focus-visible{outline:2px solid ${SOBRE_ACENTO};outline-offset:2px;box-shadow:0 0 0 4px ${ACENTO}}
`);

/** La clase de cada bloque (la altura de línea del front, 1,5, que en el front pone Chakra), más la que traiga. */
export const claseBloque = (otra?: string) => (otra ? `mk-bq ${otra}` : "mk-bq");

/** El CSS común: cada bloque lo pide (una sola vez por página). */
export const useEstilosBloques = () => useStyles("bloques-comun", estilos());

/**
 * El encabezado de cada sección: etiqueta en mayúsculas, título, frase y una rayita. En la franja de acento, la etiqueta
 * y la rayita van en el color sobre el acento (en el front quedaban del color del acento, sin verse: diferencia a
 * propósito, por AA). `sobreAcento` lo pide siempre (como hoy en ubicación, calendario y secciones).
 */
export function EncabezadoSeccion({ etiqueta, titulo, frase, como = "h2", sobreAcento = false }: { etiqueta: string; titulo: string; frase?: string; como?: "h1" | "h2"; sobreAcento?: boolean }) {
  useEstilosBloques();
  const Titulo = como;
  return (
    <div className="mk-bq-cabeza" data-encabezado-seccion="" data-sobre-acento={sobreAcento ? "" : undefined}>
      <p className="mk-bq-etiqueta">{etiqueta}</p>
      <Titulo className="mk-bq-titulo">{titulo}</Titulo>
      {frase && <p className="mk-bq-frase">{frase}</p>}
      <div className="mk-bq-raya" />
    </div>
  );
}

/** La marca «Ejemplo» de la vista previa. */
export function MarcaEjemplo({ texto = "Ejemplo" }: { texto?: string }) {
  useEstilosBloques();
  return <p className="mk-bq-ejemplo">{texto}</p>;
}

/** El botón lleno de acento de los bloques de botón (buzón, cotizaciones, encuestas…). */
/** `invertirEnAcento`: sobre la franja de acento, el botón va en el color sobre el acento (como el del calendario). */
export function BotonBloque({ enlace, ejemplo, icono, invertirEnAcento, className, children }: { enlace?: Enlace; ejemplo?: boolean; icono?: ReactNode; invertirEnAcento?: boolean; className?: string; children: ReactNode }) {
  useEstilosBloques();
  const { as: Como, props } = enlaceDe(enlace, ejemplo);
  return (
    <Como className={className ? `mk-bq-boton ${className}` : "mk-bq-boton"} data-invertir={invertirEnAcento ? "" : undefined} {...props}>
      {icono}
      {children}
    </Como>
  );
}

/**
 * «Ver todos» y los demás enlaces de texto al pie de un bloque. Lleva 10 px arriba y abajo de toque (44 px) sin mover nada
 * (márgenes negativos): en el front medía 24 px (diferencia a propósito).
 */
export function VerTodos({ enlace, ejemplo, children }: { enlace?: Enlace; ejemplo?: boolean; children: ReactNode }) {
  useEstilosBloques();
  const { as: Como, props } = enlaceDe(enlace, ejemplo);
  return Como === "a" ? (
    <a className="mk-bq-ver" {...props}>
      {children}
    </a>
  ) : (
    <p className="mk-bq-ver">{children}</p>
  );
}
