// La limpieza del 29-11: los detalles que dejaron las revisiones de v0.19.0 a v0.21.0 y que se ven en la página. Cada
// prueba falló antes de su arreglo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BarraPagina, estilosBarra } from "../src/armazon/BarraPagina";
import { estilosTemaArmazon } from "../src/armazon/tema-css";
import { BloqueEnlaces, estilos as cssEnlaces } from "../src/bloques/BloqueEnlaces";
import { BloqueEventos } from "../src/bloques/BloqueEventos";
import { BloquePrecios } from "../src/bloques/BloquePrecios";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);

test("limpieza: en el teléfono, con menú, «Mi cuenta» va dentro del menú (el nombre no se corta a una letra)", () => {
  const a = html(h(BarraPagina, { nombre: "Café La Esquina", enlaces: [{ texto: "Precios", href: "#precios" }], cuenta: "/cuenta", destacado: { texto: "Reservar hora", href: "#agenda" }, fija: true }));
  const menu = a.slice(a.indexOf("data-menu"));
  assert.match(menu, /<a[^>]*href="\/cuenta"[^>]*>Mi cuenta<\/a>/);
  assert.match(a, /<header[^>]*data-con-menu=""/);
  assert.match(estilosBarra(), /@container \(max-width:39\.99rem\)\{[^}]*\[data-con-menu\] \.mk-ar-cuenta\{display:none\}/);
});

test("limpieza: en una página interna corta, el pie queda abajo", () => {
  assert.match(estilosTemaArmazon(), /\.mk-armazon\[data-pagina-interna\]\{[^}]*display:flex;flex-direction:column/);
  assert.match(estilosTemaArmazon(), /\.mk-armazon\[data-pagina-interna\]>\.mk-ar-sello\{margin-top:auto\}/);
});

test("limpieza: el ícono de la red se mezcla con el texto del tema (Kick, WhatsApp y Spotify se ven)", () => {
  assert.match(cssEnlaces(), /\.mk-bq-red-ico\{[^}]*color:color-mix\(in srgb,var\(--mk-red\) \d+%,var\(--mk-texto/);
});

test("limpieza: «redes» con 1 o 3 enlaces queda centrada (sin tarjetas huérfanas ni una a todo el ancho)", () => {
  const r = /\.mk-bq-redes\{([^}]*)\}/.exec(cssEnlaces())?.[1] ?? "";
  assert.match(r, /display:flex/);
  assert.match(r, /justify-content:center/);
  assert.match(cssEnlaces(), /\.mk-bq-redes>li\{[^}]*max-width:14rem/);
});

const BASE = { orden: 0, activa: true, animacion: "ninguna", icono: "cafe", iconoTitulo: "cafe" };
const precios = (listas: unknown[]) => html(h(BloquePrecios, { franja: "fondo", version: "cartel", datos: { listas }, enlaces: { precios: "/p", lista: (id: string) => `/p/${id}` } } as never));

test("limpieza: en el cartel, una celda vacía dice «—» y una fila sin celdas o un grupo sin ítems no rompen", () => {
  const a = precios([{ listaId: "t", titulo: "T", formato: "tabla", completa: { ...BASE, formato: "tabla", titulo: "T", columnas: ["A", "B"], filas: [{ nombre: "x", celdas: ["$1"] }, { nombre: "y" }] } }]);
  assert.equal([...a.matchAll(/<td>—<\/td>/g)].length, 3);
  const b = precios([{ listaId: "l", titulo: "L", formato: "lista", completa: { ...BASE, formato: "lista", titulo: "L", grupos: [{ nombre: "g" }, { nombre: "h", items: [{ nombre: "z", precio: "$2" }] }] } }]);
  assert.match(b, /\$2/);
});

test("limpieza: el cartel respeta el orden de las listas (las sin lista completa quedan donde venían)", () => {
  const a = precios([
    { listaId: "a", titulo: "Primera", formato: "lista" },
    { listaId: "b", titulo: "Segunda", formato: "tabla", completa: { ...BASE, formato: "tabla", titulo: "Segunda", columnas: ["A"], filas: [{ nombre: "x", celdas: ["$1"] }] } },
  ]);
  assert.ok(a.indexOf("Primera") < a.indexOf("Segunda"), "Primera va antes");
});

test("limpieza: un texto que llega como undefined deja el de siempre", () => {
  const e = html(h(BloqueEnlaces, { franja: "fondo", version: "marquesina", datos: { enlaces: [{ enlaceId: "1", red: "x", titulo: "t", url: "https://x" }] }, textos: { pausar: undefined } } as never));
  assert.match(e, /<button[^>]*>Pausar<\/button>/);
  const v = html(h(BloqueEventos, { franja: "fondo", version: "destacado", datos: { proximos: [{ titulo: "t", fecha: "2026-12-05", hora: "18:00", libres: 1 }] }, textos: { proxima: undefined, titulo: undefined } } as never));
  assert.match(v, /La próxima/);
  assert.match(v, /Próximos eventos/);
});
