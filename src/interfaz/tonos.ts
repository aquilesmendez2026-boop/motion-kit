// Los estados de las tarjetas del panel (`Pastilla`): el fondo de cada tono y su texto. Puro, sin React. Los fondos
// son los de hoy del panel de La Mente (modulo.css); el tema puede cambiarlos con `--mk-estado-<tono>`.
export type TonoEstado = "verde" | "gris" | "naranjo" | "morado" | "rojo" | "azul";

export const TONOS: Record<TonoEstado, string> = {
  verde: "#c9f2d6",
  gris: "#e6e9ef",
  naranjo: "#ffd9b8",
  morado: "#e3d7ff",
  rojo: "#ffd2d2",
  azul: "#cfe3ff",
};

/** Los mismos tonos sobre fondo oscuro (el modo oscuro de «lamente» los pone en `--mk-estado-<tono>`), con su tinta clara. */
export const TONOS_OSCURO: Record<TonoEstado, string> = {
  verde: "#1d4a31",
  gris: "#34313d",
  naranjo: "#5a3517",
  morado: "#3e2a6b",
  rojo: "#5c2121",
  azul: "#1c3a63",
};
export const TEXTO_TONO_OSCURO = "#F2EFF7";

/**
 * La tinta sobre los estados. Tiene su propia variable (`--mk-estado-texto`): los fondos son siempre pastel, y la tinta
 * de sobre el cartel (`--mk-sobre-sol`) puede ser clara en un tema (revisión de la v0.9.0).
 */
export const TEXTO_TONO = "#10223f";

export const colorDeTono = (tono: TonoEstado): { fondo: string; texto: string } => ({
  fondo: `var(--mk-estado-${tono},${TONOS[tono]})`,
  texto: `var(--mk-estado-texto,${TEXTO_TONO})`,
});
