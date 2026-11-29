// El contrato del diseño de página (fase 4 de «Un solo motor»): bloques, ajustes, fijos y lo de por defecto, con las
// paletas, los temas de la página y las mezclas del catálogo de temas. Tiene la misma forma que el diseno.json que hoy
// manda el backend, para que lo cambie sin tocar sus lectores. Lo escribe scripts/generar-contrato.mjs.
import { MEZCLAS, PALETAS, TEMAS } from "../temas/datos";
import { AJUSTES, AJUSTES_DE, BLOQUES, CARTA, CON_ESCENA, FIJOS, POR_DEFECTO } from "./datos";

export function contratoDiseno() {
  return {
    $comentario:
      "Diseño de la página, versión 1. Generado por scripts/generar-contrato.mjs desde src/diseno/datos y src/temas/datos de " +
      "motion-kit: no editar a mano (fase 4 de «Un solo motor»; antes lo mandaba diseno.json del backend, con la misma forma). " +
      "Bloques (la primera versión de cada uno es la mínima y nunca cambia), ajustes (por bloque: fondo, corte, entrada, " +
      "alineacion, ancho, tarjetas, espacio, efecto, alto, letras; de la marca: botones, aire, botonFijo), fijos (arriba y " +
      "abajo) y lo de por defecto. Las paletas, los temas de la página y las mezclas son los de temas-motionkit.json. Solo se " +
      "suma: ninguna versión, ajuste ni id se renombra ni se quita. Carta (desde el 28-11): los estilos de la carta de precios, " +
      "los que van sin fotos y los que piden fotos (diseno.carta). ajustesDe (desde el 29-11): qué ajustes van por bloque y " +
      "cuáles en la marca. conEscena: el tema, la entrada y las versiones del encabezado que llevan la escena.",
    version: 1 as const,
    paletas: PALETAS.map((p) => p.id),
    bloques: BLOQUES,
    temas: Object.fromEntries(TEMAS.filter((t) => t.para.includes("pagina")).map((t) => [t.id, { premium: Boolean(t.premium) }])),
    mezclas: Object.fromEntries(MEZCLAS.map(({ id, ...resto }) => [id, resto])),
    fijos: FIJOS,
    ajustes: AJUSTES,
    porDefecto: POR_DEFECTO,
    carta: CARTA,
    ajustesDe: AJUSTES_DE,
    conEscena: CON_ESCENA,
  };
}

export const textoContratoDiseno = () => JSON.stringify(contratoDiseno(), null, 2) + "\n";
