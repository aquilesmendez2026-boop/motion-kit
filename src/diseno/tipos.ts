// Los tipos del diseño de página, sacados del catálogo (src/diseno/datos.ts): un valor nuevo en el catálogo es un tipo
// nuevo sin tocar este archivo.
import type { AJUSTES, BLOQUES } from "./datos";

export type TipoBloque = keyof typeof BLOQUES;
export type Ajuste = keyof typeof AJUSTES;
/** Los valores de un ajuste (`ValorDe<"corte">` = "recto" | "ola" | …). */
export type ValorDe<K extends Ajuste> = (typeof AJUSTES)[K][number];

export type Fondo = ValorDe<"fondo">;
export type Corte = ValorDe<"corte">;
export type Entrada = ValorDe<"entrada">;
export type Alineacion = ValorDe<"alineacion">;
export type Ancho = ValorDe<"ancho">;
export type Tarjetas = ValorDe<"tarjetas">;
export type Espacio = ValorDe<"espacio">;
export type Efecto = ValorDe<"efecto">;
export type Alto = ValorDe<"alto">;
export type Letras = ValorDe<"letras">;

/** Un bloque como se guarda en el diseño de una página (los ajustes van sueltos en el bloque). */
export interface BloqueGuardado {
  tipo: TipoBloque;
  version: string;
  visible: boolean;
  /** Va al lado del siguiente bloque (filas de hasta 3); nunca en un fijo. */
  junto?: boolean;
  fondo?: Fondo;
  corte?: Corte;
  entrada?: Entrada;
  alineacion?: Alineacion;
  ancho?: Ancho;
  tarjetas?: Tarjetas;
  espacio?: Espacio;
  efecto?: Efecto;
  alto?: Alto;
  letras?: Letras;
}
