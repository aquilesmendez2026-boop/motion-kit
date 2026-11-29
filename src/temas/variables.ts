// Las variables `--mk-*` de un tema, a partir del tema y la paleta que ya tiene quien las usa (por ejemplo, el front de La
// Mente, que los lee del contrato de temas): sin traer los datos de motion-kit (pedido del front, fase 4 de «Un solo
// motor»). motion-kit/variables. `variablesDeTema` (motion-kit/temas) busca el tema por su id y llama a esta.
import { RITMOS } from "../interfaz/tema";
import type { Colores, Lado, Paleta, Para, Tema } from "./tipos";

const kebab = (n: string) => n.replace(/[A-Z]/g, (l) => "-" + l.toLowerCase());
const COLORES: (keyof Colores)[] = ["fondo", "superficie", "texto", "suave", "borde", "acento", "sobreAcento", "cartel"];
const FORMAS = ["trazo", "radioTarjeta", "radioBoton", "radioCampo", "sombra", "sombraSuave", "hundir"] as const;
const LETRAS = ["fuenteTexto", "fuenteTitulo", "fuenteCartel"] as const;

/**
 * Todo lo que un tema o una pieza puede declarar: lo que un tema no define va como `initial`, así se corta lo que viene
 * de afuera (por ejemplo, la página dentro del Estudio, que es oscuro). Lista fija (una prueba revisa que cubra las del
 * catálogo): las del tema, las de detalle que usa algún tema y las de las piezas del panel (estados, bien, mal, aviso).
 */
export const VARIABLES_TODAS: readonly string[] = [
  ...COLORES.map((c) => `--mk-${kebab(c)}`),
  ...FORMAS.map((f) => `--mk-${kebab(f)}`),
  ...LETRAS.map((l) => `--mk-${kebab(l)}`),
  "--mk-titulo-peso", "--mk-titulo-espaciado", "--mk-titulo-mayusculas", "--mk-titulo-brillo",
  "--mk-ritmo-tiempo", "--mk-ritmo-fuerza",
  // De detalle (las que usa algún tema, 28-11).
  "--mk-boton-ancho", "--mk-boton-radio-grande", "--mk-boton-sombra-suave", "--mk-cabeza-sombra", "--mk-campo-alto",
  "--mk-campo-borde", "--mk-campo-error", "--mk-campo-foco", "--mk-campo-fondo", "--mk-campo-levantar", "--mk-campo-pasar",
  "--mk-cielo", "--mk-elegida-sombra", "--mk-fantasma-borde", "--mk-fila-borde", "--mk-fila-radio", "--mk-hundir-grande",
  "--mk-levantar", "--mk-mal", "--mk-mantel", "--mk-pildora", "--mk-poste", "--mk-pulso", "--mk-radio-foto", "--mk-radio-icono",
  "--mk-radio-icono-chico", "--mk-sobre-sol", "--mk-sombra-chica", "--mk-sombra-hundida", "--mk-sombra-mini", "--mk-sombra-pasar",
  // De las piezas del panel que nadie pone en un tema.
  "--mk-bien", "--mk-aviso", "--mk-estado-texto", "--mk-estado-gris", "--mk-estado-morado", "--mk-estado-naranjo", "--mk-estado-rojo", "--mk-estado-verde", "--mk-estado-azul",
  // De la página.
  "--mk-esquina", "--mk-esquina-redonda", "--mk-acento-texto",
];

export interface OpcionesVariables {
  para: Para;
  /**
   * La paleta que manda en los colores; sin ella, los colores propios del tema. Ojo: 12 temas de página no traen colores
   * propios, así que a esos hay que pasarles su paleta (`tema.paleta`) si el negocio no eligió una o si no existe.
   */
  paleta?: Pick<Paleta, "colores">;
  /** Los colores del modo oscuro, si el tema los tiene. */
  oscuro?: boolean;
  /** «compacta» (el inspector del Estudio): línea fina y esquinas chicas, encima de lo del tema. */
  densidad?: "normal" | "compacta";
  /** Qué se pone en `initial` antes; por defecto, VARIABLES_TODAS. */
  cortar?: readonly string[];
}

/** La densidad del Estudio (de su capa en el front, 29-11): línea fina en vez del trazo grueso y esquinas más chicas. */
export const DENSIDAD_COMPACTA: Record<string, string> = {
  "--mk-trazo": "1px solid var(--mk-borde)",
  "--mk-radio-tarjeta": "8px",
  "--mk-radio-boton": "6px",
  "--mk-radio-campo": "6px",
};

/** Las variables del tema para ese lado (en el panel, su versión del panel es completa: no hereda de la página). */
export function variablesDe(tema: Tema, { para, paleta, oscuro = false, densidad = "normal", cortar = VARIABLES_TODAS }: OpcionesVariables): Record<string, string> {
  const l: Lado = para === "panel" && tema.panel ? tema.panel : tema;
  const out: Record<string, string> = Object.fromEntries(cortar.map((v) => [v, "initial"]));
  const colores: Partial<Colores> = { ...(paleta ? paleta.colores : l.colores), ...(oscuro ? tema.oscuro : undefined) };
  for (const c of COLORES) if (colores[c]) out[`--mk-${kebab(c)}`] = colores[c]!;
  for (const f of FORMAS) if (l.forma?.[f]) out[`--mk-${kebab(f)}`] = l.forma[f]!;
  for (const le of LETRAS) if (l.letra?.[le]) out[`--mk-${kebab(le)}`] = l.letra[le]!;
  if (l.letra?.peso) out["--mk-titulo-peso"] = String(l.letra.peso);
  if (l.letra?.espaciado) out["--mk-titulo-espaciado"] = l.letra.espaciado;
  if (l.letra?.mayusculas) out["--mk-titulo-mayusculas"] = "uppercase";
  if (l.letra?.brillo) out["--mk-titulo-brillo"] = "1";
  if (l.ritmo) {
    out["--mk-ritmo-tiempo"] = String(RITMOS[l.ritmo].tiempo);
    out["--mk-ritmo-fuerza"] = String(RITMOS[l.ritmo].fuerza);
  }
  for (const [d, v] of Object.entries(l.detalle ?? {})) out[`--mk-${d}`] = v;
  if (oscuro) for (const [d, v] of Object.entries(tema.oscuroDetalle ?? {})) out[`--mk-${d}`] = v;
  if (densidad === "compacta") Object.assign(out, DENSIDAD_COMPACTA);
  return out;
}
