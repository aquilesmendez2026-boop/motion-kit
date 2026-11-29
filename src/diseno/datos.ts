// El catálogo del diseño de página: bloques (la primera versión es la mínima y nunca cambia), ajustes, fijos y lo de
// por defecto. Importado del diseno.json del backend de La Mente el 28-11-2026 con
// `node scripts/diseno-del-backend.mjs importar`; desde ahora la fuente es este archivo (fase 4 de «Un solo motor»).
// Regla: solo se suma. Ninguna versión ni ajuste se renombra ni se quita, y la primera de cada lista no cambia.
// `npm run diseno` revisa que siga dando lo mismo que el backend.

export const BLOQUES = {
  "encabezado": [
    "centrado",
    "editorial",
    "partido",
    "tarjeta",
    "gigante",
    "banda",
    "foto",
    "logo",
    "minimo",
    "neon",
    "reserva",
    "directo"
  ],
  "precios": [
    "boton",
    "tarjetas",
    "lista",
    "mosaico",
    "pestanas",
    "carta",
    "destacada",
    "iconos",
    "viva",
    "cartel",
    "plan"
  ],
  "contacto": [
    "botones",
    "partido",
    "viva"
  ],
  "ubicacion": [
    "simple",
    "tarjeta",
    "viva"
  ],
  "agenda": [
    "boton",
    "calendarios",
    "viva"
  ],
  "sellos": [
    "boton",
    "tarjeta",
    "viva"
  ],
  "pedidos": [
    "boton",
    "destacado",
    "viva"
  ],
  "buzon": [
    "boton",
    "viva"
  ],
  "encuestas": [
    "tarjeta",
    "viva"
  ],
  "resenas": [
    "tarjetas",
    "viva"
  ],
  "sorteos": [
    "tarjeta",
    "viva"
  ],
  "eventos": [
    "lista",
    "riel",
    "destacado"
  ],
  "novedades": [
    "tarjetas",
    "viva"
  ],
  "enlaces": [
    "botones",
    "viva",
    "marquesina",
    "redes"
  ],
  "episodios": [
    "lista",
    "viva"
  ],
  "galeria": [
    "mosaico",
    "viva",
    "carrusel"
  ],
  "secciones": [
    "apiladas",
    "viva"
  ],
  "clases": [
    "semana",
    "viva"
  ],
  "calendario": [
    "proximas",
    "viva"
  ],
  "cotizaciones": [
    "boton",
    "viva"
  ],
  "avisos": [
    "franja",
    "viva"
  ],
  "cinta": [
    "corre",
    "quieta",
    "viva"
  ],
  "envivo": [
    "video"
  ],
  "registro": [
    "beneficios"
  ],
  "directorio": [
    "tarjetas"
  ]
} as const;

export const AJUSTES = {
  "fondo": [
    "liso",
    "superficie",
    "acento",
    "foto",
    "degradado",
    "malla",
    "puntos",
    "rejilla",
    "rayas",
    "grano"
  ],
  "corte": [
    "recto",
    "ola",
    "diagonal",
    "rasgado"
  ],
  "entrada": [
    "ninguna",
    "suave",
    "escena"
  ],
  "botones": [
    "pildora",
    "redondo",
    "cuadrado",
    "dura",
    "doble",
    "neon",
    "sello",
    "subrayado"
  ],
  "aire": [
    "compacto",
    "normal",
    "amplio"
  ],
  "alineacion": [
    "izquierda",
    "centro",
    "derecha"
  ],
  "ancho": [
    "angosto",
    "normal",
    "completo"
  ],
  "tarjetas": [
    "plano",
    "borde",
    "sombra",
    "inclinacion"
  ],
  "espacio": [
    "compacto",
    "normal",
    "amplio"
  ],
  "efecto": [
    "ninguno",
    "destellos",
    "barrido",
    "aurora",
    "letras",
    "flotar",
    "parallax",
    "rayos",
    "foco"
  ],
  "alto": [
    "normal",
    "media",
    "pantalla"
  ],
  "letras": [
    "ninguno",
    "suben",
    "maquina",
    "onda",
    "brillo",
    "neon",
    "falla",
    "contorno",
    "sombra",
    "degradado"
  ],
  "botonFijo": [
    "auto",
    "pedir",
    "reservar",
    "whatsapp",
    "ninguno"
  ]
} as const;

export const FIJOS = {
  "arriba": [
    "avisos",
    "encabezado"
  ],
  "abajo": [
    "contacto",
    "ubicacion"
  ]
} as const;

export const POR_DEFECTO = {
  "paleta": "clasica",
  "bloques": [
    {
      "tipo": "avisos",
      "version": "franja",
      "visible": true
    },
    {
      "tipo": "encabezado",
      "version": "centrado",
      "visible": true
    },
    {
      "tipo": "precios",
      "version": "boton",
      "visible": true
    },
    {
      "tipo": "contacto",
      "version": "botones",
      "visible": true
    },
    {
      "tipo": "ubicacion",
      "version": "simple",
      "visible": true
    },
    {
      "tipo": "agenda",
      "version": "boton",
      "visible": true
    },
    {
      "tipo": "sellos",
      "version": "boton",
      "visible": true
    },
    {
      "tipo": "pedidos",
      "version": "boton",
      "visible": true
    },
    {
      "tipo": "buzon",
      "version": "boton",
      "visible": true
    },
    {
      "tipo": "encuestas",
      "version": "tarjeta",
      "visible": true
    },
    {
      "tipo": "resenas",
      "version": "tarjetas",
      "visible": true
    },
    {
      "tipo": "sorteos",
      "version": "tarjeta",
      "visible": true
    },
    {
      "tipo": "eventos",
      "version": "lista",
      "visible": true
    },
    {
      "tipo": "novedades",
      "version": "tarjetas",
      "visible": true
    },
    {
      "tipo": "enlaces",
      "version": "botones",
      "visible": true
    },
    {
      "tipo": "episodios",
      "version": "lista",
      "visible": true
    },
    {
      "tipo": "galeria",
      "version": "mosaico",
      "visible": true
    },
    {
      "tipo": "secciones",
      "version": "apiladas",
      "visible": true
    },
    {
      "tipo": "clases",
      "version": "semana",
      "visible": true
    },
    {
      "tipo": "calendario",
      "version": "proximas",
      "visible": true
    },
    {
      "tipo": "cotizaciones",
      "version": "boton",
      "visible": true
    },
    {
      "tipo": "cinta",
      "version": "corre",
      "visible": true
    },
    {
      "tipo": "envivo",
      "version": "video",
      "visible": true
    },
    {
      "tipo": "registro",
      "version": "beneficios",
      "visible": false
    },
    {
      "tipo": "directorio",
      "version": "tarjetas",
      "visible": true
    }
  ]
} as const;

/**
 * La carta según el look (encargo ENCARGO_2026-11-28_carta-segun-el-look.md): los estilos de la carta de precios, los
 * que van sin fotos y los que piden fotos. Los usa motion-kit/carta (ESTILOS_CARTA) y el diseño (`diseno.carta`).
 */
export const CARTA = {
  estilos: ["clasica", "fotos", "fila", "revista", "carrusel", "pizarra", "libro"],
  sinFotos: ["clasica", "fila", "pizarra"],
  conFotos: ["fotos", "revista", "carrusel", "libro"],
} as const;

/** Qué ajustes van en cada bloque y cuáles en la marca de la página (alineación con el front, 29-11). */
export const AJUSTES_DE = {
  bloque: ["fondo", "corte", "entrada", "alineacion", "ancho", "tarjetas", "espacio", "efecto", "alto", "letras"],
  marca: ["botones", "aire", "botonFijo"],
} as const;

/** La escena del encabezado (la hamburguesa que se arma): solo con ese tema, esa entrada y en esas versiones. */
export const CON_ESCENA = { tema: "hamburgueseria", entrada: "escena", versiones: ["centrado", "editorial", "partido"] } as const;
