// motion-kit/armazon: la página pública entera de un negocio de La Mente (Pagina), a partir de su diseño guardado y sus
// datos. Los bloques, los relatos y el encabezado del equipo se bajan aparte. Ver «El armazón de la página» en
// docs/CATALOGO.md y docs/superpowers/specs/2026-11-28-armazon-pagina-design.md.
export { Pagina, precargarPagina } from "../armazon/Pagina";
export type { PaginaProps } from "../armazon/Pagina";
export { TemaArmazon, variablesArmazon, BOTONES } from "../armazon/TemaArmazon";
export type { EstiloPagina, TemaArmazonProps } from "../armazon/TemaArmazon";
export { BarraPagina, TEXTOS_BARRA } from "../armazon/BarraPagina";
export { SelloPagina, TEXTOS_SELLO } from "../armazon/SelloPagina";
export { BotonFijo } from "../armazon/BotonFijo";
export { accionesEncabezado, bandaPortada, bloquesVisibles, botonFijo, datosBarra, filasDe, franjaDe, tieneDatos, TEXTO_ENLACE } from "../armazon/componer";
export type * from "../armazon/tipos";
