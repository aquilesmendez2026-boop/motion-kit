// Las props de cada bloque por su tipo (solo tipos: no pesa). Cada tanda suma los suyos.
import type { PropsCotizaciones } from "./BloqueCotizaciones";
import type { PropsBuzon } from "./BloqueBuzon";
import type { PropsEncuestas } from "./BloqueEncuestas";
import type { PropsCinta } from "./BloqueCinta";
import type { PropsEnlaces } from "./BloqueEnlaces";

export interface PropsPorTipo {
  cotizaciones: PropsCotizaciones;
  buzon: PropsBuzon;
  encuestas: PropsEncuestas;
  cinta: PropsCinta;
  enlaces: PropsEnlaces;
}
