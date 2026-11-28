// Los tipos comunes de los bloques de la página (motion-kit/bloques).
import type { MarcoBloqueProps } from "../pagina/MarcoBloque";

/** Una URL ya armada por quien usa el bloque (el front arma las suyas con linkNegocio). */
export type Enlace = string | { href: string; nuevaPestana?: boolean };

/**
 * Lo que recibe cada bloque. Lo del marco (franja, ajustes, aire, portadaUrl) pasa a MarcoBloque, y también las
 * propiedades HTML que sobran (por ejemplo, las marcas de soporte del front como `data-*`).
 */
export interface PropsBloque<D, E = Record<string, never>, T = Record<string, string>>
  extends Omit<MarcoBloqueProps, "tipo" | "version" | "children" | "amplio" | "brillo" | "capa" | "pegadoAbajo" | "delgado"> {
  /** Del catálogo; una desconocida cae a la primera. */
  version?: string;
  /** Lo que el bloque muestra. */
  datos: D;
  /** Las URL, ya armadas. */
  enlaces?: Partial<E>;
  /** De ejemplo (vista previa): sin enlaces y con la marca «Ejemplo». */
  ejemplo?: boolean;
  /** Para cambiar los textos de la casa. */
  textos?: Partial<T>;
}
