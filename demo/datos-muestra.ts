// Los datos de muestra de una página entera (los usan las vitrinas #armazon y #taller): el negocio, los datos de cada
// bloque (EJEMPLOS de motion-kit/bloques), los enlaces, el pie, los 29 diseños de dev y cómo se resuelve el estilo.
import { EJEMPLOS } from "../src/entradas/bloques";
import { PALETAS, TEMAS } from "../src/entradas/temas";
import { validarTemaPropio } from "../src/entradas/temas-propios";
import foto from "./growshop/fotos/cultivo1.svg";

export type DisenoMuestra = { tema?: string; paleta?: string; bloques: { tipo: string; version: string; visible: boolean }[]; motionkit?: Record<string, unknown>; marca?: Record<string, unknown> };
export const DISENOS: Record<string, DisenoMuestra> = Object.fromEntries(Object.entries(import.meta.glob<{ default: Record<string, unknown> }>("../pruebas/casos-diseno/*.json", { eager: true })).map(([r, m]) => [r.split("/").pop()!.replace(".json", ""), (m.default.diseno ?? m.default) as DisenoMuestra]));

/** Los bloques que salen del negocio (no de `bloques`). */
const DE_NEGOCIO = new Set(["encabezado", "contacto", "ubicacion", "cinta"]);
const enc = EJEMPLOS.encabezado.datos as { nombre: string; logoUrl: string; descripcion: string };
const ubic = EJEMPLOS.ubicacion.datos as { direccion: string; mapsUrl: string; horario: string };
export const NEGOCIO_MUESTRA = { nombre: enc.nombre, slug: "cafe-la-esquina", logoUrl: enc.logoUrl, portadaUrl: foto, descripcion: enc.descripcion, lema: (EJEMPLOS.cinta.datos as { lema: string }).lema, ...ubic, contacto: EJEMPLOS.contacto.datos as Record<string, string> };
export const BLOQUES_MUESTRA = Object.fromEntries(Object.entries(EJEMPLOS).filter(([t]) => !DE_NEGOCIO.has(t)));
export const ENLACES_MUESTRA = { reservar: "#agenda", pedido: "#pedidos", registro: "#registro", privacidad: "#privacidad", seguridad: "#seguridad", terminos: "#terminos" };
export const SELLO_MUESTRA = { contacto: "dueno@cafe.cl" };

/** Los temas de página, y el estilo (tema y paleta) de un diseño: el tema de página o clásico; la paleta, la del tema. */
/** Un tema propio de muestra (como lo guardaría el Estudio), armado con validarTemaPropio: el taller lo ofrece al final. */
const PROPIO = validarTemaPropio({
  id: "propio-demo",
  nombre: "Propio: café tostado",
  base: "rock",
  colores: { fondo: "#fffaf3", superficie: "#ffffff", texto: "#1f1a17", suave: "#5b524b", borde: "#e6ddd2", acento: "#9a3412", sobreAcento: "#ffffff" },
  fuente: "Fraunces",
  peso: 800,
  radioBoton: "12px",
  radioTarjeta: "16px",
  capa: "papel",
});
export const TEMAS_PAGINA = [...TEMAS.filter((t) => t.para.includes("pagina")), ...(PROPIO.ok ? [PROPIO.tema] : [])];
export function estiloDe(tema: string | undefined, paleta: string | undefined) {
  const t = TEMAS_PAGINA.find((x) => x.id === (tema ?? "clasico")) ?? TEMAS.find((x) => x.id === "clasico")!;
  // Un tema propio con colores propios no lleva paleta (si no, la paleta pisaría sus colores).
  if (t.base && t.colores && !paleta) return { tema: t, paleta: undefined };
  const p = PALETAS.find((x) => x.id === (paleta ?? t.paleta)) ?? PALETAS.find((x) => x.id === "clasica");
  return { tema: t, paleta: p };
}

/**
 * «En vivo» de muestra (el taller, `&envivo=vivo|proxima|twitch`), con un reloj de demo que parte del 3-12-2026 a las
 * 20:59:30 de Chile y avanza: la próxima (el 5-12 a las 21:00) siempre está a dos días y la cuenta corre.
 */
export const ENVIVO_MUESTRA: Record<string, Record<string, unknown>> = {
  vivo: { envivo: { plataforma: "youtube", url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ", videoId: "aqz-KE-bpKQ", titulo: "Cata de café en vivo" } },
  twitch: { envivo: { plataforma: "twitch", url: "https://www.twitch.tv/cafe", canal: "cafe" } },
  proxima: { proxima: { inicio: "2026-12-05T21:00:00-03:00", titulo: "Cata de café de diciembre" } },
};
const T0_DEMO = Date.parse("2026-12-03T20:59:30-03:00");
const montaje = Date.now();
export const relojDemo = () => T0_DEMO + (Date.now() - montaje);
