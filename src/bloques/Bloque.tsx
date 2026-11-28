// El cargador de bloques: `Bloque({ tipo })` baja el bloque que toca con import() (cada uno es su propio pedazo) y lo
// dibuja. `precargarBloques(tipos)` los deja listos antes del primer dibujo: así la página no se arma a saltos.
import { useEffect, useState, type ComponentType } from "react";
import type { PropsPorTipo } from "./registro";

type Componente = ComponentType<Record<string, unknown>>;

/** Cómo se baja cada bloque. Cada tanda suma los suyos. */
const CARGAS: Record<string, () => Promise<Componente>> = {
  // Tanda 1.
  cotizaciones: () => import("./BloqueCotizaciones").then((m) => m.BloqueCotizaciones as unknown as Componente),
  buzon: () => import("./BloqueBuzon").then((m) => m.BloqueBuzon as unknown as Componente),
  encuestas: () => import("./BloqueEncuestas").then((m) => m.BloqueEncuestas as unknown as Componente),
  cinta: () => import("./BloqueCinta").then((m) => m.BloqueCinta as unknown as Componente),
  enlaces: () => import("./BloqueEnlaces").then((m) => m.BloqueEnlaces as unknown as Componente),
  // Tanda 2.
  episodios: () => import("./BloqueEpisodios").then((m) => m.BloqueEpisodios as unknown as Componente),
  sellos: () => import("./BloqueSellos").then((m) => m.BloqueSellos as unknown as Componente),
  eventos: () => import("./BloqueEventos").then((m) => m.BloqueEventos as unknown as Componente),
  novedades: () => import("./BloqueNovedades").then((m) => m.BloqueNovedades as unknown as Componente),
  sorteos: () => import("./BloqueSorteos").then((m) => m.BloqueSorteos as unknown as Componente),
  // Tanda 3.
  galeria: () => import("./BloqueGaleria").then((m) => m.BloqueGaleria as unknown as Componente),
  agenda: () => import("./BloqueAgenda").then((m) => m.BloqueAgenda as unknown as Componente),
  pedidos: () => import("./BloquePedidos").then((m) => m.BloquePedidos as unknown as Componente),
  calendario: () => import("./BloqueCalendario").then((m) => m.BloqueCalendario as unknown as Componente),
  ubicacion: () => import("./BloqueUbicacion").then((m) => m.BloqueUbicacion as unknown as Componente),
  clases: () => import("./BloqueClases").then((m) => m.BloqueClases as unknown as Componente),
  // Tanda 4.
  resenas: () => import("./BloqueResenas").then((m) => m.BloqueResenas as unknown as Componente),
  avisos: () => import("./BloqueAvisos").then((m) => m.BloqueAvisos as unknown as Componente),
  contacto: () => import("./BloqueContacto").then((m) => m.BloqueContacto as unknown as Componente),
  secciones: () => import("./BloqueSecciones").then((m) => m.BloqueSecciones as unknown as Componente),
  // Tanda 5.
  precios: () => import("./BloquePrecios").then((m) => m.BloquePrecios as unknown as Componente),
  // Tanda 6.
  encabezado: () => import("./BloqueEncabezado").then((m) => m.BloqueEncabezado as unknown as Componente),
};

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
  const { tipo, ...resto } = props as unknown as { tipo: string } & Record<string, unknown>;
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
