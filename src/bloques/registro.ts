// Las props de cada bloque por su tipo (solo tipos: no pesa). Cada tanda suma los suyos.
import type { PropsCotizaciones } from "./BloqueCotizaciones";
import type { PropsBuzon } from "./BloqueBuzon";
import type { PropsEncuestas } from "./BloqueEncuestas";
import type { PropsCinta } from "./BloqueCinta";
import type { PropsEnlaces } from "./BloqueEnlaces";
import type { PropsEpisodios } from "./BloqueEpisodios";
import type { PropsSellos } from "./BloqueSellos";
import type { PropsEventos } from "./BloqueEventos";
import type { PropsNovedades } from "./BloqueNovedades";
import type { PropsSorteos } from "./BloqueSorteos";
import type { PropsGaleria } from "./BloqueGaleria";
import type { PropsAgenda } from "./BloqueAgenda";
import type { PropsPedidos } from "./BloquePedidos";
import type { PropsCalendario } from "./BloqueCalendario";
import type { PropsUbicacion } from "./BloqueUbicacion";
import type { PropsClases } from "./BloqueClases";
import type { PropsResenas } from "./BloqueResenas";
import type { PropsAvisos } from "./BloqueAvisos";
import type { PropsContacto } from "./BloqueContacto";
import type { PropsSecciones } from "./BloqueSecciones";
import type { PropsPrecios } from "./BloquePrecios";
import type { PropsEncabezado } from "./BloqueEncabezado";

export interface PropsPorTipo {
  cotizaciones: PropsCotizaciones;
  buzon: PropsBuzon;
  encuestas: PropsEncuestas;
  cinta: PropsCinta;
  enlaces: PropsEnlaces;
  episodios: PropsEpisodios;
  sellos: PropsSellos;
  eventos: PropsEventos;
  novedades: PropsNovedades;
  sorteos: PropsSorteos;
  galeria: PropsGaleria;
  agenda: PropsAgenda;
  pedidos: PropsPedidos;
  calendario: PropsCalendario;
  ubicacion: PropsUbicacion;
  clases: PropsClases;
  resenas: PropsResenas;
  avisos: PropsAvisos;
  contacto: PropsContacto;
  secciones: PropsSecciones;
  precios: PropsPrecios;
  encabezado: PropsEncabezado;
}
