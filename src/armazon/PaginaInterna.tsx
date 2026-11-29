// Una página interna de un negocio (reservar, pedido, sellos, galería, las legales…): el tema de la página, la barra de
// arriba y el pie, con lo propio de esa página adentro. Lo mismo que rodea a Pagina, sin la composición de bloques: así
// el front deja su barra, su pie y su tema viejos. Viaja en motion-kit/armazon-interna (liviana) y en motion-kit/armazon.
import type { ReactNode } from "react";
import { TemaArmazon, type TemaArmazonProps } from "./TemaArmazon";
import { BarraPagina, type BarraPaginaProps } from "./BarraPagina";
import { SelloPagina, type SelloPaginaProps } from "./SelloPagina";

export interface PaginaInternaProps extends Omit<TemaArmazonProps, "children"> {
  /** La barra de arriba; sin ella, la página no lleva barra. `fija`, si no se dice, sigue a `pantallaCompleta`. */
  barra?: Omit<BarraPaginaProps, "fija"> & { fija?: boolean };
  /** El pie; sin él, la página no lleva pie. */
  pie?: SelloPaginaProps;
  children?: ReactNode;
}

export function PaginaInterna({ barra, pie, pantallaCompleta = false, children, ...resto }: PaginaInternaProps) {
  return (
    <TemaArmazon {...resto} pantallaCompleta={pantallaCompleta} data-pagina-interna="">
      {barra && <BarraPagina {...barra} fija={barra.fija ?? pantallaCompleta} />}
      {children}
      {pie && <SelloPagina {...pie} />}
    </TemaArmazon>
  );
}
