// Los destacados de la carta («lo más pedido»), sin el componente: la página principal los arma al cargar y el
// componente LoMasPedido se baja aparte (perezoso). Solo importa tipos. Pedido del front del 29-11.
import type { ItemPrecio, ListaPrecios } from "./tipos";

/** Un producto destacado (la estrella en la lista de precios) con foto, y la lista de la que viene. */
export type DestacadoCarta = { nombre: string; precio?: string; fotoUrl: string; listaId: string };

/** Los destacados con foto de unas listas (los de la estrella), hasta `max`. */
export function destacadosDe(listas: ListaPrecios[], max = 8): DestacadoCarta[] {
  const es = (it: ItemPrecio) => Boolean(it.ficha?.etiquetas?.includes("recomendado") && it.fotoUrl && !it.agotado);
  return listas
    .flatMap((l) => (l.grupos ?? []).flatMap((g) => g.items.filter(es).map((it) => ({ nombre: it.nombre, ...(it.precio ? { precio: it.precio } : {}), fotoUrl: it.fotoUrl as string, listaId: l.listaId ?? "" }))))
    .filter((d) => d.listaId)
    .slice(0, max);
}
