// El catálogo del diseño de página (fase 4 de «Un solo motor»): los datos, sus tipos y `valorDe`.
import { AJUSTES } from "./datos";
import type { Ajuste, ValorDe } from "./tipos";

export { AJUSTES, AJUSTES_DE, BLOQUES, CARTA, CON_ESCENA, FIJOS, POR_DEFECTO } from "./datos";
export type * from "./tipos";

/**
 * El valor de un ajuste si está en el catálogo; si no (un valor que no existe, otro tipo, nada), `undefined`. Así un
 * diseño guardado con algo desconocido se dibuja como sin ese ajuste, igual que hace el backend al publicar.
 */
export function valorDe<K extends Ajuste>(ajuste: K, valor: unknown): ValorDe<K> | undefined {
  return typeof valor === "string" && (AJUSTES[ajuste] as readonly string[]).includes(valor) ? (valor as ValorDe<K>) : undefined;
}
