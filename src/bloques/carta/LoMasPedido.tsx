// «Lo más pedido»: los productos destacados de la carta, bajo el encabezado de la página (pedido de Aquiles el 27-11).
// Con foto y precio, deslizándose de lado; cada uno lleva a su carta. Del front: bloques/LoMasPedido.tsx.
import { enlaceDe } from "../comun";
import type { Enlace } from "../tipos";
import type { DestacadoCarta } from "./destacados";
import { useEstilosCarta } from "./usar-estilos";

// destacadosDe vive en destacados.ts (sin el componente); se sigue exportando desde aquí por quien lo importe así.
export { destacadosDe, type DestacadoCarta } from "./destacados";

/**
 * «Lo más pedido». `enlaceLista` arma la URL de la carta de cada destacado (el front arma las suyas con linkNegocio); si
 * no devuelve nada, la tarjeta se dibuja sin enlace.
 */
export function LoMasPedido({ items, enlaceLista }: { items: DestacadoCarta[]; enlaceLista: (listaId: string) => Enlace | undefined }) {
  useEstilosCarta();
  if (!items.length) return null;
  return (
    <section className="mk-ca mk-ca-lmp" aria-labelledby="lo-mas-pedido">
      <div className="mk-ca-lmp-caja">
        <h2 id="lo-mas-pedido">Lo más pedido</h2>
        <div className="mk-ca-lmp-fila">
          {items.map((d, i) => {
            const { as: Como, props } = enlaceDe(enlaceLista(d.listaId));
            return (
              <Como key={`${d.listaId}-${d.nombre}-${i}`} className="mk-ca-lmp-tarjeta" {...props}>
                <img src={d.fotoUrl} alt="" loading="lazy" />
                <div className="mk-ca-lmp-datos">
                  <p className="mk-ca-lmp-nombre">{d.nombre}</p>
                  {d.precio && <p className="mk-ca-lmp-precio">{d.precio}</p>}
                </div>
              </Como>
            );
          })}
        </div>
      </div>
    </section>
  );
}
