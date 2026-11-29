// Los temas propios: un tema de página creado en el Estudio. Parte de un tema de la casa (su base) y cambia lo que se
// ve: los colores, la letra de los títulos (de un catálogo cerrado), su peso, mayúsculas y espaciado, la forma de los
// botones y las tarjetas, y la capa del encabezado. Hereda el resto (movimiento y lo que su base hace por su nombre).
// `validarTemaPropio` revisa el dato (lo que guarda el backend) y lo arma como un Tema; el catálogo va en el contrato de
// temas, para que el backend y el Estudio usen lo mismo. Plan: docs/superpowers/plans/2026-11-29-temas-propios.md.
import { TEMAS } from "./datos";
import { TEMAS_CON_CAPA } from "../bloques/capas";
import type { Colores, Tema } from "./tipos";

export const PREFIJO_PROPIO = "propio-";
const ID = /^propio-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HEX = /^#[0-9a-f]{6}$/i;
const RADIO = /^(?:\d{1,2}px(?: \d{1,2}px){0,3}|9999px)$/;
const COLORES: (keyof Colores)[] = ["fondo", "superficie", "texto", "suave", "borde", "acento", "sobreAcento"];
const CAMPOS = ["id", "nombre", "base", "colores", "fuente", "peso", "mayusculas", "espaciado", "radioBoton", "radioTarjeta", "capa"];
const CONTRASTE = 4.5;
const PESOS = [600, 700, 800, 900];
const ESPACIADOS = ["normal", "-0.02em", "0.02em", "0.04em", "0.08em"];
/** La letra de siempre (la de «clasico», que no trae la suya). */
const OUTFIT = { id: "Outfit", fuenteTitulo: "'Outfit', 'Inter', system-ui, sans-serif", google: ["Outfit:wght@600;700;800;900"] };

/** Lo que el Estudio guarda de un tema propio. */
export type TemaPropio = {
  id: string;
  nombre: string;
  base: string;
  colores?: Colores;
  fuente?: string;
  peso?: number;
  mayusculas?: boolean;
  espaciado?: string;
  radioBoton?: string;
  radioTarjeta?: string;
  capa?: string;
};

const basesDePagina = () => TEMAS.filter((t) => t.para.includes("pagina"));
/** Las letras de títulos de los temas de la casa, cada una con su archivo de Google (por su primera familia). */
function fuentes(): { id: string; fuenteTitulo: string; google?: string[] }[] {
  const vistas = new Map<string, { id: string; fuenteTitulo: string; google?: string[] }>([[OUTFIT.id, OUTFIT]]);
  for (const t of basesDePagina()) {
    const f = t.letra?.fuenteTitulo;
    const id = f?.match(/'([^']+)'/)?.[1];
    if (f && id && !vistas.has(id)) vistas.set(id, { id, fuenteTitulo: f, ...(t.letra?.google ? { google: t.letra.google } : {}) });
  }
  return [...vistas.values()];
}

/** El catálogo de los temas propios (va en el contrato de temas, clave `propio`). */
export function catalogoPropio() {
  return {
    prefijo: PREFIJO_PROPIO,
    bases: basesDePagina().map((t) => t.id),
    fuentes: fuentes(),
    pesos: PESOS,
    espaciados: ESPACIADOS,
    radios: "Npx (hasta 4 valores, de 0 a 99) o 9999px",
    capas: ["ninguna", ...TEMAS_CON_CAPA],
    contrasteMinimo: CONTRASTE,
  };
}

const luz = (h: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const x = parseInt(h.slice(i, i + 2), 16) / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a: string, b: string) => (Math.max(luz(a), luz(b)) + 0.05) / (Math.min(luz(a), luz(b)) + 0.05);
/** Los pares de colores que tienen que leerse (AA). */
const PARES: [keyof Colores, keyof Colores][] = [
  ["texto", "fondo"],
  ["texto", "superficie"],
  ["suave", "fondo"],
  ["suave", "superficie"],
  ["sobreAcento", "acento"],
];

export type ResultadoTemaPropio = { ok: true; tema: Tema } | { ok: false; errores: string[] };

/** Revisa el dato de un tema propio y lo arma como un Tema de página; o dice qué no vale. */
export function validarTemaPropio(x: unknown): ResultadoTemaPropio {
  if (!x || typeof x !== "object" || Array.isArray(x)) return { ok: false, errores: ["El dato del tema tiene que ser un objeto."] };
  const d = x as Record<string, unknown>;
  const e: string[] = [];
  for (const k of Object.keys(d)) if (!CAMPOS.includes(k)) e.push(`Sobra el campo «${k.slice(0, 40)}».`);
  if (typeof d.id !== "string" || d.id.length > 60 || !ID.test(d.id)) e.push(`El id tiene que empezar con «${PREFIJO_PROPIO}», en minúsculas y guiones, hasta 60 caracteres.`);
  if (typeof d.nombre !== "string" || !d.nombre.trim() || d.nombre.length > 40) e.push("El nombre va de 1 a 40 caracteres.");
  const base = typeof d.base === "string" ? basesDePagina().find((t) => t.id === d.base) : undefined;
  if (!base) e.push("La base tiene que ser un tema de página de la casa.");
  let colores: Colores | undefined;
  if (d.colores !== undefined) {
    const c = d.colores as Record<string, unknown>;
    if (!c || typeof c !== "object") e.push("Los colores tienen que ser un objeto.");
    else {
      const malos = COLORES.filter((k) => typeof c[k] !== "string" || !HEX.test(c[k] as string));
      for (const k of malos) e.push(`El color ${k} tiene que ser #rrggbb.`);
      for (const k of Object.keys(c)) if (!COLORES.includes(k as keyof Colores)) e.push(`Sobra el color «${k.slice(0, 40)}».`);
      if (!malos.length) {
        colores = Object.fromEntries(COLORES.map((k) => [k, (c[k] as string).toLowerCase()])) as unknown as Colores;
        for (const [a, b] of PARES) {
          const r = contraste(colores[a] as string, colores[b] as string);
          if (r < CONTRASTE) e.push(`Falta contraste: ${a} sobre ${b} da ${r.toFixed(2)} (mínimo ${CONTRASTE}).`);
        }
      }
    }
  }
  const fuente = d.fuente === undefined ? undefined : fuentes().find((f) => f.id === d.fuente);
  if (d.fuente !== undefined && !fuente) e.push("La letra (fuente) tiene que ser una del catálogo.");
  if (d.peso !== undefined && !PESOS.includes(d.peso as number)) e.push(`El peso tiene que ser uno de ${PESOS.join(", ")}.`);
  if (d.mayusculas !== undefined && typeof d.mayusculas !== "boolean") e.push("Mayúsculas es sí o no.");
  if (d.espaciado !== undefined && !ESPACIADOS.includes(d.espaciado as string)) e.push(`El espaciado tiene que ser uno de ${ESPACIADOS.join(", ")}.`);
  for (const k of ["radioBoton", "radioTarjeta"] as const) if (d[k] !== undefined && (typeof d[k] !== "string" || !RADIO.test(d[k] as string))) e.push(`El radio (${k}) tiene que ser Npx o 9999px.`);
  const capas = catalogoPropio().capas;
  if (d.capa !== undefined && !capas.includes(d.capa as string)) e.push("La capa tiene que ser una del catálogo, o «ninguna».");
  if (e.length || !base) return { ok: false, errores: e };

  const letraBase = base.letra ?? { fuenteTitulo: OUTFIT.fuenteTitulo, google: OUTFIT.google };
  const tema: Tema = {
    ...base,
    id: d.id as string,
    nombre: (d.nombre as string).trim(),
    para: ["pagina"],
    base: base.id,
    ...(colores ? { colores } : {}),
    letra: {
      ...letraBase,
      ...(fuente ? { fuenteTitulo: fuente.fuenteTitulo, google: fuente.google } : {}),
      ...(d.peso !== undefined ? { peso: d.peso as number } : {}),
      ...(d.mayusculas !== undefined ? { mayusculas: d.mayusculas as boolean } : {}),
      ...(d.espaciado !== undefined ? { espaciado: d.espaciado as string } : {}),
    },
    forma: {
      ...(base.forma ?? { radioBoton: "9999px", radioTarjeta: "16px" }),
      ...(d.radioBoton !== undefined ? { radioBoton: d.radioBoton as string } : {}),
      ...(d.radioTarjeta !== undefined ? { radioTarjeta: d.radioTarjeta as string } : {}),
    },
    ...(d.capa !== undefined ? { capa: d.capa as string } : {}),
  };
  // Con colores propios, la paleta de la base no manda.
  if (colores) delete (tema as { paleta?: string }).paleta;
  delete (tema as { panel?: unknown }).panel;
  delete (tema as { premium?: boolean }).premium;
  return { ok: true, tema };
}
