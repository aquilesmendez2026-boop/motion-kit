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
export { PaginaInterna } from "../armazon/PaginaInterna";
export type { PaginaInternaProps } from "../armazon/PaginaInterna";
export type { BarraPaginaProps } from "../armazon/BarraPagina";
export type { SelloPaginaProps } from "../armazon/SelloPagina";
// Quién carga los relatos y el encabezado del equipo: las pruebas de quien usa la página los cambian con su Provider.
export { CargarRelatosArmazon, ESPERA_RELATOS_MS } from "../armazon/Relatos";
export { CargarEncabezadoArmazon } from "../armazon/EncabezadoDelEquipo";
// Los destacados de «lo más pedido» (la página los arma al cargar; el componente baja aparte) y el cargador de letras
// del tema (el mismo que usa TemaArmazon: una letra se pide una sola vez). Pedidos del front del 29-11.
export { destacadosDe } from "../bloques/carta/destacados";
export type { DestacadoCarta } from "../bloques/carta/destacados";
export { cargarLetra } from "../temas/letras";
export { accionesEncabezado, bandaPortada, bloquesVisibles, botonFijo, datosBarra, filasDe, franjaDe, tieneDatos, TEXTO_ENLACE } from "../armazon/componer";
export type * from "../armazon/tipos";
