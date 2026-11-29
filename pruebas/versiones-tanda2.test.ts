// Versiones nuevas, tanda 2 (docs/superpowers/plans/2026-11-29-versiones-tanda-2.md): precios «cartel» y encabezado
// «reserva». Cada prueba falló antes de su versión.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BLOQUES } from "../src/diseno";
import { BloquePrecios, estilosCartel } from "../src/bloques/BloquePrecios";
import { EJEMPLOS } from "../src/bloques/ejemplos";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);
const BASE = { orden: 0, activa: true, animacion: "ninguna", icono: "cafe", iconoTitulo: "cafe" } as const;
const TABLA = { ...BASE, listaId: "tam", formato: "tabla", titulo: "Por tamaño", columnas: ["Chico", "Grande"], filas: [{ nombre: "Espresso", celdas: ["$2.200", "$3.000"] }] };
const LISTA = {
  ...BASE,
  listaId: "carta",
  formato: "lista",
  titulo: "La carta",
  animacion: "flotar",
  grupos: [
    { nombre: "Cafés", items: [{ nombre: "Capuchino", precio: "$3.200" }, { nombre: "Latte", precio: "$3.500", agotado: true }] },
    { nombre: "Para comer", items: [{ nombre: "Torta", precio: "$3.800" }] },
  ],
};
const precios = (listas: unknown[]) => html(h(BloquePrecios, { franja: "fondo", version: "cartel", datos: { listas }, enlaces: { precios: "/x/precios", lista: (id: string) => `/x/precios/${id}` } } as never));

test("tanda2: el contrato suma cartel al final de precios", () => {
  assert.equal(BLOQUES.precios[BLOQUES.precios.length - 1], "cartel");
  assert.equal(BLOQUES.precios[0], "boton");
});

test("tanda2: cartel — una tabla de verdad con sus cabeceras y filas", () => {
  const a = precios([{ listaId: "tam", titulo: "Por tamaño", formato: "tabla", completa: TABLA }]);
  assert.match(a, /data-version="cartel"/);
  assert.match(a, /<table[^]*<th[^>]*>Chico<\/th>[^]*<th[^>]*>Grande<\/th>/);
  assert.match(a, /Espresso[^]*\$2\.200[^]*\$3\.000/);
  assert.match(a, /<h3[^>]*>Por tamaño<\/h3>/);
  assert.match(a, /href="\/x\/precios\/tam"/);
});

test("tanda2: cartel — cada grupo con su banderín, sus ítems y el agotado", () => {
  const a = precios([{ listaId: "carta", titulo: "La carta", formato: "lista", completa: LISTA }]);
  assert.equal([...a.matchAll(/data-banderin=""/g)].length, 2);
  assert.match(a, /data-banderin=""[^>]*title="Cafés"[^>]*>[^]*?Cafés/);
  assert.match(a, /Capuchino[^]*\$3\.200/);
  assert.match(a, /Latte[^]*Agotado/);
  assert.match(a, /data-animacion="flotar"/);
});

test("tanda2: cartel — una lista sin completa va como enlace, y sin ninguna completa igual se ve", () => {
  const a = precios([{ listaId: "tortas", titulo: "Tortas", formato: "lista" }]);
  assert.match(a, /data-version="cartel"/);
  assert.match(a, /<a[^>]*href="\/x\/precios\/tortas"[^>]*>[^]*Tortas/);
  assert.doesNotMatch(a, /undefined|NaN/);
});

test("tanda2: cartel — «flotar» se para fuera de pantalla y no hay animación con movimiento reducido", () => {
  const c = estilosCartel();
  assert.match(c, /\[data-quieto\] [^{]*\[data-animacion\][^{]*\{[^}]*animation-play-state:paused/);
  assert.match(c, /@media \(prefers-reduced-motion:reduce\)\{[^}]*\[data-animacion\][^}]*animation:none/);
  const k = [...c.matchAll(/@keyframes [\w-]+\{([^]*?)\}\}/g)].map((m) => m[1]).join("");
  assert.deepEqual([...new Set([...k.matchAll(/([a-z-]+):/g)].map((m) => m[1]))].sort(), ["opacity", "transform"]);
});

test("tanda2: el ejemplo de precios trae una lista completa de cada formato (la vitrina y el panel)", () => {
  const listas = (EJEMPLOS.precios.datos as { listas: { completa?: { formato: string } }[] }).listas;
  assert.deepEqual(listas.map((l) => l.completa?.formato).sort(), ["lista", "tabla"]);
});
