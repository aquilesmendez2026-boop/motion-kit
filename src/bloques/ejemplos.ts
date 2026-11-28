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
  // Tanda 2.
  episodios: {
    datos: {
      podcast: "Ni tan mal",
      episodios: [
        { episodioId: "p1", titulo: "Cómo empezamos", fecha: "2026-11-20", audio: "https://f/1.mp3", duracion: 1830, resumen: "La historia del local, desde la primera feria." },
        { episodioId: "p2", titulo: "Las plantas del verano", fecha: "2026-11-10", audio: "https://f/2.mp3", duracion: 2410 },
      ],
    },
    enlaces: { todos: "/demo/episodios" },
  },
  sellos: { datos: { sellosPremio: 8, premio: "un café gratis", semilla: "demo" }, enlaces: { tarjeta: "/demo/sellos" } },
  eventos: {
    datos: {
      proximos: [
        { titulo: "Cata de café", fecha: "2026-12-05", hora: "18:00", libres: 6 },
        { titulo: "Taller de latte art", fecha: "2026-12-12", hora: "11:00", libres: 0 },
      ],
    },
    enlaces: { eventos: "/demo/eventos" },
  },
  novedades: {
    datos: {
      entradas: [
        { entradaId: "e1", titulo: "Llegó el pan de masa madre", publicada: "2026-11-20T12:00:00Z" },
        { entradaId: "e2", titulo: "Nuevo horario de verano", publicada: "2026-11-10T12:00:00Z" },
      ],
    },
    enlaces: { todas: "/demo/novedades", entrada: (id: string) => `/demo/novedades/${id}` },
  },
  sorteos: { datos: { titulo: "Sorteo de verano", premio: "Una torta de mil hojas", semilla: "demo" }, enlaces: { participar: "/demo/sorteo" } },
};
