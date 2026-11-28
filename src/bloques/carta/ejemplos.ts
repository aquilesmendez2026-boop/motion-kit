// Los datos de muestra de la carta (la vitrina #carta, las pruebas y las comparaciones con el front). Todo en
// literales (sin llamar funciones al cargar el módulo): así, una página que no los usa los descarta.
import type { ListaPrecios } from "./tipos";

// Fotos de muestra: un recuadro de color, para no depender de la red.
const F1 = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='%23b5835a'/%3E%3Ccircle cx='2' cy='1.5' r='.9' fill='%23e8c9a0'/%3E%3C/svg%3E";
const F2 = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='%236f8f6a'/%3E%3Ccircle cx='2' cy='1.5' r='.9' fill='%23cfe0b8'/%3E%3C/svg%3E";
const F3 = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='%23a85a5a'/%3E%3Ccircle cx='2' cy='1.5' r='.9' fill='%23f0c4c4'/%3E%3C/svg%3E";
const F4 = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='%235a77a8'/%3E%3Ccircle cx='2' cy='1.5' r='.9' fill='%23c4d3f0'/%3E%3C/svg%3E";

const BASE = { orden: 0, activa: true, animacion: "ninguna", icono: "cafe", iconoTitulo: "cafe" } as const;

/** Una carta con fotos, recomendados, un producto agotado y fichas completas (el estilo se cambia con `estilo`). */
export const LISTA_CARTA: ListaPrecios = {
  ...BASE,
  listaId: "carta",
  formato: "lista",
  titulo: "La carta de la casa",
  grupos: [
    {
      nombre: "Cafés",
      items: [
        { nombre: "Espresso", precio: "$2.200", descripcion: "Doble, de tueste medio, con una nota de cacao.", fotoUrl: F1, ficha: { ingredientes: ["Café de especialidad"], minutos: 3 } },
        { nombre: "Capuchino", precio: "$3.200", descripcion: "Con leche texturizada y arte en la espuma.", fotoUrl: F1, ficha: { etiquetas: ["recomendado", "vegetariano"], alergenos: ["lacteos"], ingredientes: ["Espresso", "leche", "espuma"], minutos: 5 } },
        { nombre: "Latte de avena", precio: "$3.500", descripcion: "Con leche de avena.", fotoUrl: F2, agotado: true, ficha: { etiquetas: ["vegano", "sin_lactosa"] } },
      ],
    },
    {
      nombre: "Para comer",
      items: [
        { nombre: "Sándwich de ave y palta", precio: "$5.900", descripcion: "Pan de masa madre, pollo desmenuzado, palta y ají.", fotoUrl: F3, ficha: { picante: "picante", etiquetas: ["nuevo"], alergenos: ["gluten", "lacteos", "huevo"], ingredientes: ["Pan de masa madre", "pollo", "palta", "ají"], minutos: 12 } },
        { nombre: "Torta de zanahoria", precio: "$3.800", descripcion: "Con frosting de queso crema y nueces.", fotoUrl: F4, ficha: { etiquetas: ["recomendado", "vegetariano"], alergenos: ["gluten", "huevo", "lacteos", "frutos_secos"] } },
        { nombre: "Tostada con palta", precio: "$4.500", fotoUrl: F2, ficha: { picante: "suave", etiquetas: ["vegano", "recomendado", "sin_lactosa"], minutos: 8 } },
        { nombre: "Galleta de avena", precio: "$1.500" },
      ],
    },
    { nombre: "Bebidas frías", items: [{ nombre: "Té helado de la casa", precio: "$2.900", descripcion: "Té negro con limón y menta.", fotoUrl: F1 }, { nombre: "Limonada de menta", precio: "$3.100", fotoUrl: F2, ficha: { etiquetas: ["recomendado"] } }] },
  ],
};

/** Una lista en formato tabla. */
export const LISTA_TABLA: ListaPrecios = {
  ...BASE,
  listaId: "tamanos",
  formato: "tabla",
  titulo: "Cafés por tamaño",
  columnas: ["Chico", "Mediano", "Grande"],
  filas: [
    { nombre: "Espresso", celdas: ["$2.200", "$2.800", "$3.400"] },
    { nombre: "Capuchino", celdas: ["$3.200", "$3.900", "$4.500"] },
    { nombre: "Chocolate caliente", celdas: ["$3.000", "$3.700"] },
  ],
};

/** Un caso largo: textos sin espacios, para ver que nada se corra de lado. */
export const LISTA_LARGA: ListaPrecios = {
  ...BASE,
  listaId: "larga",
  formato: "lista",
  titulo: "Pastelería-artesanal-de-masa-madre-con-envíos-a-todo-Chile",
  grupos: [
    {
      nombre: "Pastelería-artesanal-de-masa-madre-con-envíos-a-todo-Chile",
      items: [
        { nombre: "Pastelería-artesanal-de-masa-madre-con-envíos-a-todo-Chile", precio: "$12.345.678", descripcion: "Pastelería-artesanal-de-masa-madre-con-envíos-a-todo-Chile", fotoUrl: F1, agotado: true, ficha: { ingredientes: ["Pastelería-artesanal-de-masa-madre-con-envíos-a-todo-Chile"], etiquetas: ["recomendado", "vegano", "sin_gluten", "nuevo"], alergenos: ["gluten", "crustaceos", "huevo", "pescado", "mani", "soya", "lacteos", "frutos_secos"], picante: "picante", minutos: 180 } },
        { nombre: "Otro plato con un nombre bastante largo para ver cómo se parte la línea", precio: "$9.990", fotoUrl: F2, ficha: { etiquetas: ["recomendado"] } },
        { nombre: "Tercer plato", precio: "$1.000", fotoUrl: F3, ficha: { etiquetas: ["recomendado"] } },
      ],
    },
  ],
};
