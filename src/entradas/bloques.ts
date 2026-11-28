// motion-kit/bloques: los bloques de la página de La Mente. Esta entrada es liviana: `Bloque({ tipo })` baja cada bloque
// aparte (import()), así una página trae solo los bloques que tiene. Para tenerlos todos por su nombre:
// motion-kit/bloques-todos. Ver «Bloques de la página» en docs/CATALOGO.md.
export { Bloque, cargarBloque, precargarBloques } from "../bloques/Bloque";
export type { BloqueProps } from "../bloques/Bloque";
export { CargarMomentosBloques } from "../bloques/ConVida";
export { EJEMPLOS } from "../bloques/ejemplos";
export type { Enlace, PropsBloque } from "../bloques/tipos";
export type { PropsPorTipo } from "../bloques/registro";

// Los tipos de cada bloque (tanda 1).
export type { DatosCotizaciones, EnlacesCotizaciones, PropsCotizaciones } from "../bloques/BloqueCotizaciones";
export type { DatosBuzon, EnlacesBuzon, PropsBuzon } from "../bloques/BloqueBuzon";
export type { DatosEncuestas, EnlacesEncuestas, PropsEncuestas } from "../bloques/BloqueEncuestas";
export type { DatosCinta, PropsCinta } from "../bloques/BloqueCinta";
export type { DatosEnlaces, EnlaceBloque, PropsEnlaces } from "../bloques/BloqueEnlaces";
// Tanda 2.
export type { DatosEpisodios, EnlacesEpisodios, EpisodioBloque, PropsEpisodios } from "../bloques/BloqueEpisodios";
export type { DatosSellos, EnlacesSellos, PropsSellos } from "../bloques/BloqueSellos";
export type { TarjetaSellosProps } from "../bloques/TarjetaSellos";
export type { DatosEventos, EnlacesEventos, EventoProximo, PropsEventos } from "../bloques/BloqueEventos";
export type { DatosNovedades, EnlacesNovedades, EntradaBloque, PropsNovedades } from "../bloques/BloqueNovedades";
export type { DatosSorteos, EnlacesSorteos, PropsSorteos } from "../bloques/BloqueSorteos";
