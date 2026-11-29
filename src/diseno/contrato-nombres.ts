// El contrato de nombres (`contrato/nombres-motionkit.json`): lo que ve la gente en el editor del dueño y en el Estudio
// (el nombre de cada bloque, una frase por versión, los valores de los ajustes, la marca, el encabezado del equipo, los
// relatos y las figuras) y las reglas sueltas. Fuente: src/diseno/nombres.ts. Cierre de «Un solo motor» (fase 5): el
// front deja de copiar estos textos y cada versión nueva llega con su nombre.
import { NOMBRES_AJUSTES, NOMBRES_BLOQUES, NOMBRES_ENCABEZADO, NOMBRES_FIGURAS, NOMBRES_MARCA, NOMBRES_RELATOS, NOMBRES_VERSIONES, REGLAS_DISENO } from "./nombres";

export function contratoNombres() {
  return {
    $comentario:
      "Nombres para mostrar de motion-kit, versión 1. Generado por scripts/generar-contrato.mjs desde src/diseno/nombres.ts: " +
      "no editar a mano. bloques: el nombre de cada tipo; versiones: { nombre, frase } por tipo y versión (la frase va en " +
      "minúscula, se muestra «Nombre: frase» o con su primera letra en mayúscula); ajustes: el nombre de cada valor; marca: " +
      "botones y botón fijo; encabezado: las listas de la receta del equipo; relatos y figuras; reglas: lo que el contrato de " +
      "diseño no dice (maxConAjuste). Cada id del contrato de diseño tiene su nombre (una prueba lo exige).",
    version: 1 as const,
    bloques: NOMBRES_BLOQUES,
    versiones: NOMBRES_VERSIONES,
    ajustes: NOMBRES_AJUSTES,
    marca: NOMBRES_MARCA,
    encabezado: NOMBRES_ENCABEZADO,
    relatos: NOMBRES_RELATOS,
    figuras: NOMBRES_FIGURAS,
    reglas: REGLAS_DISENO,
  };
}

export const textoContratoNombres = () => JSON.stringify(contratoNombres(), null, 2) + "\n";
