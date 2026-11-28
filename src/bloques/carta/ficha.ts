// La ficha de un producto (Pedidos) o de un ítem de una lista de precios: si pica, etiquetas, alérgenos, minutos e
// ingredientes. Las listas salen del contrato del backend (contrato/ficha.json, copiado en el front como
// contrato-ficha.json); los textos en español viven aquí. Del front: ficha.ts.
export const FICHA = {
  picante: ["suave", "medio", "picante"],
  etiquetas: ["vegetariano", "vegano", "sin_gluten", "sin_lactosa", "nuevo", "recomendado"],
  maxEtiquetas: 4,
  alergenos: ["gluten", "crustaceos", "huevo", "pescado", "mani", "soya", "lacteos", "frutos_secos"],
  minutos: { min: 1, max: 180 },
  /** Ingredientes: texto del local, uno por línea. */
  ingredientes: { max: 12, largo: 40 },
} as const;

export type Picante = (typeof FICHA.picante)[number];
export type Etiqueta = (typeof FICHA.etiquetas)[number];
export type Alergeno = (typeof FICHA.alergenos)[number];
export type Ficha = { picante?: Picante; etiquetas?: Etiqueta[]; alergenos?: Alergeno[]; minutos?: number; ingredientes?: string[] };

export const TEXTO_PICANTE: Record<Picante, string> = { suave: "Pica suave", medio: "Pica medio", picante: "Muy picante" };
export const TEXTO_ETIQUETA: Record<Etiqueta, string> = {
  vegetariano: "Vegetariano",
  vegano: "Vegano",
  sin_gluten: "Sin gluten",
  sin_lactosa: "Sin lactosa",
  nuevo: "Nuevo",
  recomendado: "Recomendado",
};
export const TEXTO_ALERGENO: Record<Alergeno, string> = {
  gluten: "gluten",
  crustaceos: "crustáceos",
  huevo: "huevo",
  pescado: "pescado",
  mani: "maní",
  soya: "soya",
  lacteos: "lácteos",
  frutos_secos: "frutos secos",
};

/** Una ficha sin nada que mostrar es como no tener ficha. */
export const fichaVacia = (f?: Ficha) => !f || (!f.picante && !f.etiquetas?.length && !f.alergenos?.length && !f.minutos && !f.ingredientes?.length);
