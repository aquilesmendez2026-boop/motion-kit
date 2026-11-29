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

// ── Tarea 2: encabezado «reserva» y el armazón ───────────────────────────────────────────────────────────────────────
import { BloqueEncabezado } from "../src/bloques/BloqueEncabezado";
import { Pagina, precargarPagina } from "../src/armazon/Pagina";
import { PALETAS, TEMAS } from "../src/entradas/temas";

const CAL = [1, 2, 3, 4, 5].map((n) => ({ nombre: `Calendario ${n}`, href: `/r/c${n}` }));
const reserva = (datos: Record<string, unknown>) => html(h(BloqueEncabezado, { franja: "fondo", version: "reserva", datos: { nombre: "Peluquería Pelusa", descripcion: "Reserva tu hora.", acciones: [{ texto: "Escríbenos", href: "#contacto" }], ...datos } } as never));

test("tanda2: el contrato suma reserva al final del encabezado", () => {
  assert.equal(BLOQUES.encabezado[BLOQUES.encabezado.length - 1], "reserva");
});

test("tanda2: reserva — un botón por calendario (hasta 3) con «Ver horas disponibles»", () => {
  const a = reserva({ calendarios: CAL });
  assert.match(a, /data-version="reserva"/);
  assert.equal([...a.matchAll(/data-calendario-boton=""/g)].length, 3);
  assert.match(a, /<a[^>]*href="\/r\/c1"[^>]*>[^]*Calendario 1[^]*Ver horas disponibles/);
  assert.doesNotMatch(a, /Calendario 4/);
  assert.match(a, /<h1/);
  assert.match(a.replace(/<[^>]+>/g, ""), /Peluquería Pelusa/);
});

test("tanda2: reserva sin calendarios — los botones de siempre", () => {
  const a = reserva({});
  assert.doesNotMatch(a, /data-calendario-boton/);
  assert.match(a, /href="#contacto"/);
});

const ESTILO = { tema: TEMAS.find((t) => t.id === "clasico")!, paleta: PALETAS.find((p) => p.id === "clasica") };
const AGENDA = { datos: { calendarios: [{ calendarioId: "c1", nombre: "Corte" }, { calendarioId: "c2", nombre: "Baño" }] }, enlaces: { reservar: "/r", calendario: (id: string) => `/r/${id}` } };
const pagina = (version: string) => html(h(Pagina, { diseno: { bloques: [{ tipo: "encabezado", version, visible: true }, { tipo: "agenda", version: "boton", visible: true }] }, estilo: ESTILO, negocio: { nombre: "Pelusa", slug: "pelusa" }, bloques: { agenda: AGENDA } } as never));

test("tanda2: el armazón arma los calendarios del encabezado «reserva» con la agenda", async () => {
  await precargarPagina({ bloques: [{ tipo: "encabezado", version: "reserva", visible: true }, { tipo: "agenda", version: "boton", visible: true }] } as never);
  const a = pagina("reserva");
  const enc = a.slice(a.indexOf('data-bloque="encabezado"'), a.indexOf('data-bloque="agenda"'));
  assert.match(enc, /href="\/r\/c1"[^]*Corte/);
  assert.match(enc, /href="\/r\/c2"[^]*Baño/);
});

test("tanda2: con otra versión, el encabezado no recibe calendarios", async () => {
  await precargarPagina({ bloques: [{ tipo: "encabezado", version: "centrado", visible: true }, { tipo: "agenda", version: "boton", visible: true }] } as never);
  const a = pagina("centrado");
  const enc = a.slice(a.indexOf('data-bloque="encabezado"'), a.indexOf('data-bloque="agenda"'));
  assert.doesNotMatch(enc, /data-calendario-boton/);
});
