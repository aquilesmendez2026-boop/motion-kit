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
// Tanda 3.
export type { AlbumBloque, DatosGaleria, EnlacesGaleria, PropsGaleria } from "../bloques/BloqueGaleria";
export type { FotoConPie, ParDeFotos } from "../bloques/ParAntesDespues";
export type { CalendarioBloque, DatosAgenda, EnlacesAgenda, PropsAgenda } from "../bloques/BloqueAgenda";
export type { DatosPedidos, EnlacesPedidos, PropsPedidos } from "../bloques/BloquePedidos";
export type { DatosCalendario, EnlacesCalendario, ProximaBloque, PropsCalendario } from "../bloques/BloqueCalendario";
export type { DatosUbicacion, PropsUbicacion } from "../bloques/BloqueUbicacion";
export type { DatosClases, EnlacesClases, SesionBloque, PropsClases } from "../bloques/BloqueClases";
// Tanda 4.
export type { DatosResenas, EnlacesResenas, ResenaBloque, PropsResenas } from "../bloques/BloqueResenas";
export type { AvisoBloque, DatosAvisos, EnlacesAvisos, PropsAvisos } from "../bloques/BloqueAvisos";
export type { DatosContacto, PropsContacto } from "../bloques/BloqueContacto";
export type { DatosSecciones, SeccionBloque, PropsSecciones } from "../bloques/BloqueSecciones";
// Tanda 5.
export type { DatosPrecios, EnlacesPrecios, ResumenLista, PropsPrecios } from "../bloques/BloquePrecios";
// Tanda 6.
export type { Accion, DatoPortada, DatosEncabezado, PropsEncabezado } from "../bloques/BloqueEncabezado";
// Bloques sueltos (29-11).
export type { DatosRegistro, EnlacesRegistro, PropsRegistro } from "../bloques/BloqueRegistro";
export type { DatosDirectorio, PropsDirectorio, TarjetaDirectorio } from "../bloques/BloqueDirectorio";
// En vivo (29-11).
export type { DatosEnVivo, PropsEnVivo } from "../bloques/BloqueEnVivo";
export type { EnVivo, Plataforma, Proxima } from "../bloques/envivo";
