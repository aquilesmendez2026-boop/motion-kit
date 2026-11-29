// motion-kit/piezas-pagina: las piezas sueltas de la página, sin traer los bloques (pedido del front, 29-11): la versión
// «viva» de un bloque, la tarjeta de sellos, el encabezado de sección, el antes y después, las fechas legibles, el link
// de reseña de Google y el encabezado del equipo suelto (para las vistas previas del panel). Ver «Piezas sueltas de la
// página» en docs/CATALOGO.md.
export { ConVida, CargarMomentosBloques, SiFalla } from "../bloques/ConVida";
export { TarjetaSellos } from "../bloques/TarjetaSellos";
export type { TarjetaSellosProps } from "../bloques/TarjetaSellos";
export { EncabezadoSeccion } from "../bloques/comun";
export { ParAntesDespues, paresDe, nombreDelPar } from "../bloques/ParAntesDespues";
export type { FotoConPie, ParDeFotos } from "../bloques/ParAntesDespues";
export * from "../bloques/fechas";
export { esLinkResenaGoogle } from "../bloques/resena-google";
export { promedioLegible, totalLegible, fechaResena, nombreDeRed, cuposLegible } from "../bloques/legibles";
export { EncabezadoDelEquipo, CargarEncabezadoArmazon, cargarEncabezado } from "../armazon/EncabezadoDelEquipo";
export type { CargarModulo } from "../armazon/EncabezadoDelEquipo";
