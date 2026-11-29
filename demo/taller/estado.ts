// El estado del taller de bloques (#taller), sin React: qué se eligió (tema, paleta, ancho, el bloque elegido, los
// cambios de cada bloque y la marca), cómo va en la dirección y el diseño que se dibuja. Todo se valida contra el
// contrato (src/diseno): lo que no está se descarta. Sin imágenes: lo importa una prueba en node.
import { AJUSTES, BLOQUES, FIJOS, type Ajuste, type BloqueGuardado } from "../../src/diseno";
import type { DisenoPagina } from "../../src/armazon/tipos";
import { PALETAS, TEMAS } from "../../src/temas/datos";

/** Un tema de página de la casa, o uno propio (`propio-…`, lo revisa validarTemaPropio en la demo). */
const temaValido = (t: string | null): t is string => !!t && (TEMAS.some((x) => x.id === t && x.para.includes("pagina")) || /^propio-[a-z0-9-]{1,40}$/.test(t));
const paletaValida = (p: string | null): p is string => !!p && PALETAS.some((x) => x.id === p);

export type Ancho = "telefono" | "escritorio";


export interface EstadoTaller {
  tema: string;
  paleta?: string;
  ancho: Ancho;
  /** El bloque elegido en la barra. */
  elegido?: string;
  /** Un diseño de dev (pruebas/casos-diseno) como punto de partida. */
  d?: string;
  cambios: Record<string, CambiosBloque>;
  marca: { botones?: string; aire?: string; botonFijo?: string };
}

/** Los ajustes de cada bloque (los de la marca van aparte), en el orden de la barra. */
export const AJUSTES_BLOQUE = ["fondo", "corte", "entrada", "alineacion", "ancho", "tarjetas", "espacio", "efecto", "alto", "letras"] as const satisfies readonly Ajuste[];
/** Los botones de la marca de la página (BOTONES del armazón). */
export const BOTONES_MARCA = ["pildora", "redondo", "cuadrado", "dura", "doble", "neon", "sello", "subrayado"] as const;
/** Lo que el taller deja cambiar en un bloque. */
export type CambiosBloque = Partial<Pick<BloqueGuardado, "version" | "visible" | "junto" | (typeof AJUSTES_BLOQUE)[number]>>;
const MARCA: Record<keyof EstadoTaller["marca"], readonly string[]> = { botones: BOTONES_MARCA, aire: AJUSTES.aire, botonFijo: AJUSTES.botonFijo };

const FIJO = new Set<string>([...FIJOS.arriba, ...FIJOS.abajo]);
export const esFijo = (tipo: string) => FIJO.has(tipo);
const esTipo = (t: string): t is keyof typeof BLOQUES => Object.prototype.hasOwnProperty.call(BLOQUES, t);
const incluye = (lista: readonly string[], v: string) => lista.includes(v);

/** ¿Vale este cambio para este bloque? (el encabezado no se esconde; un fijo no va junto). */
function valido(tipo: string, clave: string, valor: string | boolean): boolean {
  if (!esTipo(tipo)) return false;
  if (clave === "version") return typeof valor === "string" && incluye(BLOQUES[tipo], valor);
  if (clave === "visible") return typeof valor === "boolean" && tipo !== "encabezado";
  if (clave === "junto") return typeof valor === "boolean" && !esFijo(tipo);
  return (AJUSTES_BLOQUE as readonly string[]).includes(clave) && typeof valor === "string" && incluye(AJUSTES[clave as Ajuste], valor);
}

const ORDEN_CLAVES = ["version", ...AJUSTES_BLOQUE, "visible", "junto"];

export function leerEstado(query: string): EstadoTaller {
  const p = new URLSearchParams(query);
  const tema = p.get("tema");
  const paleta = p.get("paleta");
  const e: EstadoTaller = { tema: temaValido(tema) ? tema : "clasico", ancho: p.get("ancho") === "telefono" ? "telefono" : "escritorio", cambios: {}, marca: {} };
  if (paletaValida(paleta)) e.paleta = paleta;
  if (p.get("b") && esTipo(p.get("b")!)) e.elegido = p.get("b")!;
  if (p.get("d")) e.d = p.get("d")!;
  for (const [k, v] of p) {
    const punto = k.indexOf(".");
    if (punto < 1) continue;
    const [antes, clave] = [k.slice(0, punto), k.slice(punto + 1)];
    if (antes === "m") {
      if (Object.prototype.hasOwnProperty.call(MARCA, clave) && incluye(MARCA[clave as keyof typeof MARCA], v)) e.marca[clave as keyof typeof MARCA] = v;
      continue;
    }
    const valor = clave === "visible" || clave === "junto" ? (v === "1" ? true : v === "0" ? false : v) : v;
    if (valido(antes, clave, valor)) (e.cambios[antes] ??= {})[clave as keyof CambiosBloque] = valor as never;
  }
  return e;
}

export function escribirEstado(e: EstadoTaller): string {
  const p: [string, string][] = [];
  if (e.tema !== "clasico") p.push(["tema", e.tema]);
  if (e.paleta) p.push(["paleta", e.paleta]);
  if (e.ancho === "telefono") p.push(["ancho", "telefono"]);
  if (e.elegido) p.push(["b", e.elegido]);
  if (e.d) p.push(["d", e.d]);
  for (const k of ["botones", "aire", "botonFijo"] as const) if (e.marca[k]) p.push([`m.${k}`, e.marca[k]!]);
  for (const [tipo, c] of Object.entries(e.cambios))
    for (const clave of ORDEN_CLAVES) {
      const v = c[clave as keyof CambiosBloque];
      if (v !== undefined) p.push([`${tipo}.${clave}`, typeof v === "boolean" ? (v ? "1" : "0") : String(v)]);
    }
  return p.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
}

/** El diseño que se dibuja: la base con los cambios de cada bloque, el tema, la paleta y la marca. */
export function disenoDelTaller(e: EstadoTaller, base: { bloques: BloqueGuardado[]; marca?: DisenoPagina["marca"] }): DisenoPagina {
  const marca = { ...base.marca, ...e.marca } as DisenoPagina["marca"];
  return {
    tema: e.tema,
    ...(e.paleta ? { paleta: e.paleta } : {}),
    ...(marca && Object.keys(marca).length ? { marca } : {}),
    bloques: base.bloques.map((b) => (e.cambios[b.tipo] ? ({ ...b, ...e.cambios[b.tipo] } as BloqueGuardado) : b)),
  } as DisenoPagina;
}

/** Un cambio en un bloque; `undefined` vuelve a lo de siempre. Un cambio que no vale no cambia nada. */
export function cambiar(e: EstadoTaller, tipo: string, clave: string, valor: string | boolean | undefined): EstadoTaller {
  const actual = { ...e.cambios[tipo] } as Record<string, unknown>;
  if (valor === undefined) delete actual[clave];
  else if (valido(tipo, clave, valor)) actual[clave] = valor;
  else return e;
  const cambios = { ...e.cambios };
  if (Object.keys(actual).length) cambios[tipo] = actual as CambiosBloque;
  else delete cambios[tipo];
  return { ...e, cambios };
}

/** Un cambio en la marca; `undefined` vuelve a la del diseño. */
export function cambiarMarca(e: EstadoTaller, clave: keyof EstadoTaller["marca"], valor: string | undefined): EstadoTaller {
  const marca = { ...e.marca };
  if (valor === undefined) delete marca[clave];
  else if (incluye(MARCA[clave], valor)) marca[clave] = valor;
  else return e;
  return { ...e, marca };
}
