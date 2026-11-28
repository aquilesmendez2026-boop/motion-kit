// Los tipos de la carta de precios, copiados del front (@la-mente/ui, tipos.ts) para que la carta no importe nada de él.
// Las listas cerradas (íconos, estilos) tienen que coincidir con las del backend (cores/precios/src/validar.mjs).
import type { Ficha } from "./ficha";
import { CARTA } from "../../diseno";

/** Íconos de la galería de precios. */
export type IconoPrecios = "cubiertos" | "cafe" | "pizza" | "sandwich" | "torta" | "helado" | "copa" | "cerveza" | "tijeras" | "brillos" | "corazon" | "estrella";
export type AnimacionPrecios = "ninguna" | "aparecer" | "flotar";

/** Los estilos de la carta. «clasica» es la de siempre y no se guarda. */
/** Los estilos de la carta: los del catálogo de diseño (una sola fuente, contrato diseno-motionkit.json). */
export const ESTILOS_CARTA = CARTA.estilos;
export type EstiloCarta = (typeof ESTILOS_CARTA)[number];

export type OpcionProducto = { nombre: string; precio: number };
/** «una»: se elige una sola (obligatoria si `obligatorio`); «varias»: hasta `maximo`. El precio de cada opción se suma al del producto. */
export type GrupoOpciones = { nombre: string; tipo: "una" | "varias"; obligatorio: boolean; maximo: number; opciones: OpcionProducto[] };

/** Un ítem de una lista de precios. `precio` es texto libre («$4.500», «consultar»); `monto` es el número para pedir. */
export type ItemPrecio = {
  nombre: string;
  precio?: string;
  descripcion?: string;
  ficha?: Ficha;
  fotoKey?: string;
  fotoUrl?: string;
  grupos?: GrupoOpciones[];
  monto?: number | null;
  /** Enlace con Stock: qué artículo descuenta y cuánto por unidad (solo el panel lo ve). */
  articuloId?: string;
  porUnidad?: number;
  /** Sin existencias en Stock: se ve «Agotado» y no se pide. */
  agotado?: boolean;
};
export type GrupoPrecios = { nombre: string; items: ItemPrecio[] };
export type FilaPrecios = { nombre: string; celdas: string[] };

/** Una lista de precios, como la guarda cores/precios. */
export type ListaPrecios = {
  listaId?: string;
  formato: "tabla" | "lista";
  titulo: string;
  nota?: string;
  orden: number;
  activa: boolean;
  animacion: AnimacionPrecios;
  icono: IconoPrecios;
  iconoTitulo: IconoPrecios;
  columnas?: string[];
  filas?: FilaPrecios[];
  grupos?: GrupoPrecios[];
  /** Cómo se ve la carta (módulo «Carta con fotos»); sin estilo, la clásica. */
  estilo?: EstiloCarta;
  /** Con carrito: la carta también se pide (con el módulo Pedidos). Sin él, es para mirar. */
  carrito?: boolean;
  /** Solo en el panel: hay un borrador sin publicar. */
  hayBorrador?: boolean;
  /** Solo en el panel: la versión del ítem, para guardar el borrador sin pisar otra pestaña. */
  rev?: number;
};
