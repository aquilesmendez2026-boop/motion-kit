// Los datos de muestra de cada bloque (la vista previa del panel, la vitrina y las comparaciones). Copiados una vez de
// lamente-front/.superpowers/comparar-marco/casos.tsx (28-11): desde ahí, la fuente es motion-kit.
// Todo en literales (sin llamar funciones al cargar el módulo): así, una página que no usa EJEMPLOS lo descarta.
export const EJEMPLOS: Record<string, { datos: Record<string, unknown>; enlaces?: Record<string, unknown>}> = {
  // Tanda 1.
  cotizaciones: { datos: {}, enlaces: { cotizar: "/demo/cotizar" } },
  buzon: { datos: {}, enlaces: { buzon: "/demo/buzon" } },
  encuestas: { datos: { pregunta: "¿Qué café quieres que sumemos?" }, enlaces: { votar: "/demo/encuesta" } },
  cinta: { datos: { lema: "Envíos a todo Chile · Retiro en tienda · Paga como quieras" } },
  // Bloques sueltos (29-11).
  registro: { datos: { beneficios: ["Junta sellos y canjéalos por premios", "Reserva más rápido y ve tus horas"] }, enlaces: { cuenta: "/demo/cuenta" } },
  directorio: { datos: { tarjetas: [{ tarjetaId: "d1", titulo: "Ni Tan Mal", descripcion: "El podcast de los jueves, en vivo y en todas las plataformas.", url: "https://example.com/ntm" }, { tarjetaId: "d2", titulo: "La Esquina Norte", descripcion: "Nuestro segundo local." }, { tarjetaId: "d3", titulo: "Canal de recetas", url: "https://example.com/recetas" }] } },
  // En vivo, sin video (sin red ni hora: la demo pasa los otros estados con la hora fija).
  envivo: { datos: { envivo: { plataforma: "youtube", url: "https://www.youtube.com/@cafe/live", titulo: "Cata de café en vivo" } } },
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
        { titulo: "Cata de café", fecha: "2026-12-05", hora: "18:00", libres: 6, descripcion: "Probamos tres orígenes y aprendemos a reconocer el tueste.", lugar: "Local de Ñuñoa" },
        { titulo: "Taller de latte art", fecha: "2026-12-12", hora: "11:00", libres: 0, lugar: "Local de Ñuñoa" },
        { titulo: "Tueste en casa", fecha: "2026-12-19", hora: "19:30", libres: 1 },
        { titulo: "Café y repostería de verano", fecha: "2027-01-09", hora: "17:00", libres: 8 },
        { titulo: "Métodos de filtrado", fecha: "2027-01-16", hora: "18:00", libres: 4 },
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
  // Tanda 3.
  galeria: { datos: { albumes: [{ albumId: "a1", titulo: "Local", fotos: [{ url: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'300'%20height%3D'300'%3E%3Crect%20width%3D'300'%20height%3D'300'%20fill%3D'%23c7522a'%2F%3E%3C%2Fsvg%3E" }, { url: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'300'%20height%3D'300'%3E%3Crect%20width%3D'300'%20height%3D'300'%20fill%3D'%23e5c185'%2F%3E%3C%2Fsvg%3E" }, { url: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'300'%20height%3D'300'%3E%3Crect%20width%3D'300'%20height%3D'300'%20fill%3D'%2374a892'%2F%3E%3C%2Fsvg%3E" }, { url: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'300'%20height%3D'300'%3E%3Crect%20width%3D'300'%20height%3D'300'%20fill%3D'%23008585'%2F%3E%3C%2Fsvg%3E" }, { url: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'300'%20height%3D'300'%3E%3Crect%20width%3D'300'%20height%3D'300'%20fill%3D'%23004343'%2F%3E%3C%2Fsvg%3E" }, { url: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'300'%20height%3D'300'%3E%3Crect%20width%3D'300'%20height%3D'300'%20fill%3D'%23fbf2c4'%2F%3E%3C%2Fsvg%3E" }] }], semilla: "demo" }, enlaces: { galeria: "/demo/galeria" } },
  agenda: { datos: { calendarios: [{ calendarioId: "c1", nombre: "Cortes" }, { calendarioId: "c2", nombre: "Barba" }] }, enlaces: { reservar: "/demo/reservar", calendario: (id: string) => `/demo/reservar/${id}` } },
  pedidos: { datos: {}, enlaces: { pedido: "/demo/pedido" } },
  calendario: {
    datos: { proximas: [{ titulo: "Feria del barrio", fecha: "2026-12-05", tipo: "evento" }, { titulo: "Cerrado por feriado", fecha: "2026-12-08", tipo: "cerrado" }] },
    enlaces: { calendario: "/demo/calendario" },
  },
  ubicacion: { datos: { direccion: "Av. Italia 1234, Providencia", mapsUrl: "https://maps.google.com/?q=x", horario: "Lunes a sábado, 8:00 a 20:00" } },
  clases: {
    datos: {
      sesiones: [
        { claseId: "c1", nombre: "Yoga", hora: "09:00", fecha: "2026-11-25", libres: 3, espera: "no" },
        { claseId: "c2", nombre: "Pilates", hora: "19:00", fecha: "2026-11-26", libres: 0, espera: "abierta" },
      ],
      hoy: "2026-11-25",
    },
    enlaces: { horario: "/demo/clases" },
  },
  // Tanda 4.
  resenas: {
    datos: {
      promedio: 4.6,
      total: 3,
      resenas: [
        { resenaId: "r1", creado: "2026-11-20", estrellas: 5, nombre: "Ana", texto: "El mejor café del barrio." },
        { resenaId: "r2", creado: "2026-11-18", estrellas: 4, nombre: "Luis", texto: "Muy rico, algo lento." },
      ],
    },
    enlaces: { resenas: "/demo/resenas" },
  },
  avisos: { datos: { aviso: { avisoId: "demo", texto: "Este sábado abrimos hasta las 22:00", tono: "importante" } }, enlaces: { verMas: "/demo/eventos" } },
  contacto: { datos: { whatsapp: "+56900000000", instagram: "cafe_demo", telefono: "+56222222222", correo: "hola@ejemplo.cl" } },
  secciones: { datos: { secciones: [{ seccionId: "s1", titulo: "Preguntas frecuentes", tipo: "texto", texto: "Abrimos todos los días de 8 a 20. Tenemos opciones sin lactosa." }] } },
  // Tanda 5.
  precios: {
    // Con la lista completa (`completa`), para «cartel»; las demás versiones solo leen el título y el formato.
    datos: {
      listas: [
        { listaId: "cafes", titulo: "Cafés", formato: "lista", completa: { formato: "lista", titulo: "Cafés", orden: 0, activa: true, animacion: "aparecer", icono: "cafe", iconoTitulo: "cafe", grupos: [{ nombre: "Calientes", items: [{ nombre: "Espresso", precio: "$2.200" }, { nombre: "Capuchino", precio: "$3.200" }, { nombre: "Latte de avena", precio: "$3.500", agotado: true }] }, { nombre: "Fríos", items: [{ nombre: "Cold brew", precio: "$3.400" }, { nombre: "Té helado", precio: "$2.900" }] }] } },
        { listaId: "club", titulo: "Club del café", formato: "lista", completa: { formato: "lista", titulo: "Club del café", orden: 2, activa: true, animacion: "ninguna", icono: "estrella", iconoTitulo: "estrella", grupos: [{ nombre: "Planes", items: [{ nombre: "Mensual", precio: "$9.990 / mes", descripcion: "Un café de especialidad al mes\nDescuento en la tienda" }, { nombre: "Anual", precio: "$99.000 / año", descripcion: "Todo lo del mensual\nDos meses gratis · Cata privada", ficha: { etiquetas: ["recomendado"] } }] }] } },
        { listaId: "tortas", titulo: "Tortas", formato: "tabla", completa: { formato: "tabla", titulo: "Tortas", orden: 1, activa: true, animacion: "ninguna", icono: "torta", iconoTitulo: "torta", columnas: ["Trozo", "Entera"], filas: [{ nombre: "Zanahoria", celdas: ["$3.800", "$28.000"] }, { nombre: "Mil hojas", celdas: ["$4.200", "$32.000"] }] } },
      ],
    },
    enlaces: { precios: "/demo/precios", lista: (id: string) => `/demo/precios/${id}` },
  },
  // Tanda 6.
  encabezado: {
    datos: {
      nombre: "Café La Esquina",
      logoUrl: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'200'%20height%3D'200'%3E%3Ccircle%20cx%3D'100'%20cy%3D'100'%20r%3D'96'%20fill%3D'%237a3e1d'%2F%3E%3Ctext%20x%3D'100'%20y%3D'125'%20font-size%3D'80'%20text-anchor%3D'middle'%20fill%3D'%23fff'%20font-family%3D'sans-serif'%3ECE%3C%2Ftext%3E%3C%2Fsvg%3E",
      descripcion: "Café de especialidad, pan de masa madre y tortas por encargo en el corazón de Ñuñoa.",
      acciones: [{ texto: "Ver la carta", href: "#precios" }, { texto: "Escríbenos", href: "https://wa.me/56900000000", externo: true }],
      banda: [{ titulo: "Horario", texto: "Lunes a sábado, 8 a 20" }, { titulo: "Dirección", texto: "Av. Italia 1234" }],
    },
  },
};
