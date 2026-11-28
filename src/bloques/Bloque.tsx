// El cargador de bloques: `Bloque({ tipo })` baja el bloque que toca con import() (cada uno es su propio pedazo) y lo
// dibuja. `precargarBloques(tipos)` los deja listos antes del primer dibujo: así la página no se arma a saltos.
import { useEffect, useState, type ComponentType } from "react";
import type { PropsPorTipo } from "./registro";

type Componente = ComponentType<Record<string, unknown>>;

/** Cómo se baja cada bloque. Cada tanda suma los suyos. */
const CARGAS: Record<string, () => Promise<Componente>> = {};

const listos = new Map<string, Componente>();

/** Baja el bloque de un tipo (una sola vez) y lo devuelve. Un tipo que no existe rechaza. */
export function cargarBloque(tipo: string): Promise<Componente> {
  const ya = listos.get(tipo);
  if (ya) return Promise.resolve(ya);
  const carga = CARGAS[tipo];
  if (!carga) return Promise.reject(new Error(`motion-kit/bloques: no hay un bloque «${tipo}»`));
  return carga().then((c) => (listos.set(tipo, c), c));
}

/** Deja listos los bloques de estos tipos; los que no existen se saltan. */
export function precargarBloques(tipos: string[]): Promise<void> {
  return Promise.all(tipos.filter((t) => t in CARGAS).map(cargarBloque)).then(() => undefined);
}

/** Un bloque por su tipo, con sus props. Si todavía no está, lo baja (y mientras, no dibuja nada). */
export type BloqueProps = { [T in keyof PropsPorTipo]-?: { tipo: T } & PropsPorTipo[T] }[keyof PropsPorTipo];

export function Bloque(props: BloqueProps) {
  const { tipo, ...resto } = props as { tipo: string } & Record<string, unknown>;
  const Comp = listos.get(tipo);
  const [, refrescar] = useState(0);
  useEffect(() => {
    if (Comp || !(tipo in CARGAS)) return;
    let vigente = true;
    cargarBloque(tipo).then(
      () => vigente && refrescar((n) => n + 1),
      () => {},
    );
    return () => {
      vigente = false;
    };
  }, [tipo, Comp]);
  return Comp ? <Comp {...resto} /> : null;
}
