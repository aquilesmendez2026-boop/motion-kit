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
}
