// motion-kit/armazon-interna: lo que rodea a una página interna de un negocio (el tema, la barra y el pie) y
// PaginaInterna, que los junta. Sin la composición ni los bloques de la página: liviana. motion-kit/armazon trae lo
// mismo (de los mismos archivos: el build lo deja en un pedazo común). Ver «El armazón de la página» en docs/CATALOGO.md.
export { PaginaInterna } from "../armazon/PaginaInterna";
export type { PaginaInternaProps } from "../armazon/PaginaInterna";
export { TemaArmazon, variablesArmazon, BOTONES } from "../armazon/TemaArmazon";
export type { EstiloPagina, TemaArmazonProps } from "../armazon/TemaArmazon";
export { BarraPagina, TEXTOS_BARRA } from "../armazon/BarraPagina";
export type { BarraPaginaProps } from "../armazon/BarraPagina";
export { SelloPagina, TEXTOS_SELLO } from "../armazon/SelloPagina";
export type { SelloPaginaProps } from "../armazon/SelloPagina";
export type { Accion, EnlaceBarra } from "../armazon/tipos";
export type { Enlace } from "../bloques/tipos";
// El cargador de letras del tema, el mismo que usa TemaArmazon: con él, una letra se pide una sola vez.
export { cargarLetra } from "../temas/letras";
