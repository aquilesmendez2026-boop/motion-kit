// Las props de cada bloque por su tipo (solo tipos: no pesa). Cada tanda suma los suyos.
export interface PropsPorTipo {
  /** Mientras no haya bloques: un tipo vacío para que `Bloque` compile. */
  _?: Record<string, never>;
}
