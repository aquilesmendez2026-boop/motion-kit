// Los datos de muestra de cada bloque (la vista previa del panel, la vitrina y las comparaciones). Copiados una vez de
// lamente-front/.superpowers/comparar-marco/casos.tsx (28-11): desde ahí, la fuente es motion-kit.
export const EJEMPLOS: Record<string, { datos: Record<string, unknown>; enlaces?: Record<string, unknown>}> = {
  // Tanda 1.
  cotizaciones: { datos: {}, enlaces: { cotizar: "/demo/cotizar" } },
  buzon: { datos: {}, enlaces: { buzon: "/demo/buzon" } },
  encuestas: { datos: { pregunta: "¿Qué café quieres que sumemos?" }, enlaces: { votar: "/demo/encuesta" } },
  cinta: { datos: { lema: "Envíos a todo Chile · Retiro en tienda · Paga como quieras" } },
  enlaces: {
    datos: {
      enlaces: [
        { enlaceId: "e1", red: "instagram", titulo: "Síguenos en Instagram", url: "https://instagram.com/x" },
        { enlaceId: "e2", red: "whatsapp", titulo: "Escríbenos", url: "https://wa.me/56900000000" },
        { enlaceId: "e3", red: "youtube", titulo: "Nuestro canal", url: "https://youtube.com/x" },
      ],
    },
  },
};
