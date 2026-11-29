// motion-kit/bloques-todos: cada bloque de la página por su nombre (las pruebas, el Estudio, quien los quiera directo),
// y lo común (EncabezadoSeccion, los íconos). La página pública usa motion-kit/bloques, que los baja de a uno.
export * from "./bloques";
export { EncabezadoSeccion, MarcaEjemplo, BotonBloque, versionDe, enlaceDe } from "../bloques/comun";
export * from "../bloques/iconos";

// Tanda 1.
export { BloqueCotizaciones } from "../bloques/BloqueCotizaciones";
export { BloqueBuzon } from "../bloques/BloqueBuzon";
export { BloqueEncuestas } from "../bloques/BloqueEncuestas";
export { BloqueCinta } from "../bloques/BloqueCinta";
export { BloqueEnlaces } from "../bloques/BloqueEnlaces";
export { TEXTOS_COTIZACIONES } from "../bloques/BloqueCotizaciones";
export { TEXTOS_BUZON } from "../bloques/BloqueBuzon";
export { TEXTOS_ENCUESTAS } from "../bloques/BloqueEncuestas";
export { nombreDeRed } from "../bloques/BloqueEnlaces";

// Tanda 2.
export { BloqueEpisodios, TEXTOS_EPISODIOS } from "../bloques/BloqueEpisodios";
export { BloqueSellos, TEXTOS_SELLOS } from "../bloques/BloqueSellos";
export { BloqueEventos, TEXTOS_EVENTOS } from "../bloques/BloqueEventos";
export { BloqueNovedades, TEXTOS_NOVEDADES } from "../bloques/BloqueNovedades";
export { BloqueSorteos, TEXTOS_SORTEOS } from "../bloques/BloqueSorteos";
export { TarjetaSellos } from "../bloques/TarjetaSellos";
export { VerTodos } from "../bloques/comun";
export * from "../bloques/fechas";

// Tanda 3.
export { BloqueGaleria, TEXTOS_GALERIA } from "../bloques/BloqueGaleria";
export { BloqueAgenda, TEXTOS_AGENDA } from "../bloques/BloqueAgenda";
export { BloquePedidos, TEXTOS_PEDIDOS } from "../bloques/BloquePedidos";
export { BloqueCalendario, TEXTOS_CALENDARIO } from "../bloques/BloqueCalendario";
export { BloqueUbicacion, TEXTOS_UBICACION } from "../bloques/BloqueUbicacion";
export { BloqueClases, TEXTOS_CLASES } from "../bloques/BloqueClases";
export { cuposLegible } from "../bloques/BloqueClases";
export { ParAntesDespues, paresDe, nombreDelPar } from "../bloques/ParAntesDespues";
export { BotonResenaGoogle, esLinkResenaGoogle } from "../bloques/BotonResenaGoogle";

// Tanda 4.
export { BloqueResenas, TEXTOS_RESENAS } from "../bloques/BloqueResenas";
export { BloqueAvisos, TEXTOS_AVISOS } from "../bloques/BloqueAvisos";
export { BloqueContacto, TEXTOS_CONTACTO } from "../bloques/BloqueContacto";
export { BloqueSecciones, TEXTOS_SECCIONES } from "../bloques/BloqueSecciones";
export { Estrellas, promedioLegible, totalLegible } from "../bloques/BloqueResenas";
export { enlacesDeContacto, numeroLegible } from "../bloques/BloqueContacto";

// Tanda 5.
export { BloquePrecios, TEXTOS_PRECIOS } from "../bloques/BloquePrecios";

// Tanda 6.
export { BloqueEncabezado, TEXTOS_ENCABEZADO } from "../bloques/BloqueEncabezado";
export { CapaTema, TEMAS_CON_CAPA } from "../bloques/CapaTema";
export { EscenaHamburguesa } from "../bloques/EscenaHamburguesa";

// Bloques sueltos (29-11).
export { BloqueRegistro, TEXTOS_REGISTRO, beneficiosDeRegistro } from "../bloques/BloqueRegistro";
export { BloqueDirectorio, TEXTOS_DIRECTORIO } from "../bloques/BloqueDirectorio";
// En vivo (29-11).
export { BloqueEnVivo, TEXTOS_ENVIVO } from "../bloques/BloqueEnVivo";
export { CuentaRegresiva, PildoraVivo, TEXTOS_CUENTA } from "../bloques/CuentaRegresiva";
export { NOMBRE_PLATAFORMA, incrustable, proximaVigente, restante, textoRestante } from "../bloques/envivo";
