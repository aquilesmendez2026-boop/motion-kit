// Bloques sueltos (docs/superpowers/plans/2026-11-29-bloques-sueltos.md): registro, directorio y el artículo. Cada
// prueba falló antes de su código.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BLOQUES } from "../src/diseno";
import { BloqueRegistro, beneficiosDeRegistro } from "../src/bloques/BloqueRegistro";
import { BloqueDirectorio } from "../src/bloques/BloqueDirectorio";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);
const sinEtiquetas = (a: string) => a.replace(/<[^>]+>/g, " ");

test("sueltos: el contrato suma registro y directorio al final de los tipos", () => {
  const tipos = Object.keys(BLOQUES);
  assert.deepEqual(tipos.slice(-3), ["envivo", "registro", "directorio"]);
  assert.deepEqual([...(BLOQUES as unknown as Record<string, string[]>).registro], ["beneficios"]);
  assert.deepEqual([...(BLOQUES as unknown as Record<string, string[]>).directorio], ["tarjetas"]);
});

test("sueltos: los beneficios del registro salen de lo que la página tiene, hasta 4", () => {
  assert.deepEqual(beneficiosDeRegistro(["encabezado", "sellos", "agenda"]), ["Junta sellos y canjéalos por premios", "Reserva más rápido y ve tus horas"]);
  assert.equal(beneficiosDeRegistro(["sellos", "agenda", "pedidos", "eventos", "sorteos", "clases"]).length, 4);
  assert.deepEqual(beneficiosDeRegistro(["encabezado", "precios"]), ["Guarda tus datos para la próxima vez"]);
});

test("sueltos: registro con sus beneficios y «Crear mi cuenta»; sin cuenta no se dibuja", () => {
  const a = html(h(BloqueRegistro, { franja: "fondo", version: "beneficios", datos: { beneficios: ["Junta sellos y canjéalos por premios"] }, enlaces: { cuenta: "/cafe/cuenta" } } as never));
  assert.match(a, /data-bloque="registro"/);
  assert.match(a, /data-version="beneficios"/);
  assert.match(a, /<li[^>]*>[^]*Junta sellos/);
  assert.match(a, /<a[^>]*href="\/cafe\/cuenta"[^>]*>[^]*Crear mi cuenta/);
  assert.equal(html(h(BloqueRegistro, { franja: "fondo", version: "beneficios", datos: { beneficios: ["x"] } } as never)), "");
});

const TARJETAS = [
  { tarjetaId: "1", titulo: "Ni Tan Mal", descripcion: "El podcast de los jueves.", imagenUrl: "https://x/ntm.jpg", url: "https://nitanmal.cl" },
  { tarjetaId: "2", titulo: "Sin foto ni enlace" },
];

test("sueltos: directorio, una tarjeta por ítem; con enlace de afuera, en otra pestaña", () => {
  const a = html(h(BloqueDirectorio, { franja: "fondo", version: "tarjetas", datos: { tarjetas: TARJETAS } } as never));
  assert.match(a, /data-bloque="directorio"/);
  assert.equal([...a.matchAll(/data-directorio-tarjeta=""/g)].length, 2);
  assert.match(a, /<a[^>]*href="https:\/\/nitanmal\.cl"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/);
  assert.match(a, /<img[^>]*src="https:\/\/x\/ntm\.jpg"[^>]*alt=""[^>]*loading="lazy"|<img[^>]*loading="lazy"[^>]*src="https:\/\/x\/ntm\.jpg"/);
  assert.match(sinEtiquetas(a), /El podcast de los jueves\./);
  assert.match(sinEtiquetas(a), /Sin foto ni enlace/);
  assert.doesNotMatch(a, /undefined/);
});

test("sueltos: directorio sin tarjetas no se dibuja; un enlace que no es http no se usa", () => {
  assert.equal(html(h(BloqueDirectorio, { franja: "fondo", version: "tarjetas", datos: { tarjetas: [] } } as never)), "");
  const a = html(h(BloqueDirectorio, { franja: "fondo", version: "tarjetas", datos: { tarjetas: [{ tarjetaId: "x", titulo: "Mala", url: "javascript:alert(1)" }] } } as never));
  assert.doesNotMatch(a, /javascript:/);
});

// ── La página arma el registro con «Mi cuenta» y sus bloques ─────────────────────────────────────────────────────────
import { Pagina, precargarPagina } from "../src/armazon/Pagina";
import { PALETAS, TEMAS } from "../src/entradas/temas";

test("sueltos: Pagina arma el registro sola, con «Mi cuenta» y los beneficios de sus bloques", async () => {
  const diseno = { bloques: [{ tipo: "encabezado", version: "centrado", visible: true }, { tipo: "sellos", version: "tarjeta", visible: true }, { tipo: "registro", version: "beneficios", visible: true }] };
  await precargarPagina(diseno as never);
  const estilo = { tema: TEMAS.find((t) => t.id === "clasico")!, paleta: PALETAS.find((p) => p.id === "clasica") };
  const con = renderToStaticMarkup(h(Pagina, { diseno, estilo, negocio: { nombre: "Café", slug: "cafe" }, bloques: { sellos: { datos: { sellosPremio: 8, premio: "un café", semilla: "x" } } }, enlaces: { cuenta: "/cafe/cuenta" } } as never));
  const reg = con.slice(con.indexOf('data-bloque="registro"'));
  assert.match(reg, /Junta sellos/);
  assert.match(reg, /href="\/cafe\/cuenta"/);
  const sin = renderToStaticMarkup(h(Pagina, { diseno, estilo, negocio: { nombre: "Café", slug: "cafe" }, bloques: {} } as never));
  assert.doesNotMatch(sin, /data-bloque="registro"/);
});

// ── Arreglos de la revisión (Sonnet, 29-11) ──────────────────────────────────────────────────────────────────────────
test("revisión: la precarga baja el registro aunque el front no lo pase en bloques", async () => {
  const pedidos: string[] = [];
  const diseno = { bloques: [{ tipo: "encabezado", version: "centrado", visible: true }, { tipo: "registro", version: "beneficios", visible: true }] };
  await precargarPagina(diseno as never, { cargar: (t) => (pedidos.push(t), Promise.resolve()), bloques: {}, negocio: { nombre: "Café", slug: "cafe" } });
  assert.ok(pedidos.includes("registro"), pedidos.join(", "));
});

test("revisión: el registro solo promete lo que la página de verdad dibuja", async () => {
  const diseno = { bloques: [{ tipo: "encabezado", version: "centrado", visible: true }, { tipo: "pedidos", version: "boton", visible: true }, { tipo: "sellos", version: "tarjeta", visible: true }, { tipo: "registro", version: "beneficios", visible: true }] };
  await precargarPagina(diseno as never);
  const estilo = { tema: TEMAS.find((t) => t.id === "clasico")!, paleta: PALETAS.find((p) => p.id === "clasica") };
  const a = renderToStaticMarkup(h(Pagina, { diseno, estilo, negocio: { nombre: "Café", slug: "cafe" }, bloques: { sellos: { datos: { sellosPremio: 8, premio: "un café", semilla: "x" } } }, enlaces: { cuenta: "/c" } } as never));
  const reg = a.slice(a.indexOf('data-bloque="registro"'));
  assert.match(reg, /Junta sellos/);
  assert.doesNotMatch(reg, /Pide de nuevo/);
});

// ── Pedido del front (29-11): los bloques que arma Pagina sola también llevan los atributos del front ────────────────
test("front: atributosBloque marca cada bloque, también los que Pagina arma sola (registro, en vivo)", async () => {
  const diseno = { bloques: [{ tipo: "encabezado", version: "centrado", visible: true }, { tipo: "envivo", version: "video", visible: true }, { tipo: "sellos", version: "tarjeta", visible: true }, { tipo: "registro", version: "beneficios", visible: true }] };
  await precargarPagina(diseno as never);
  const estilo = { tema: TEMAS.find((t) => t.id === "clasico")!, paleta: PALETAS.find((p) => p.id === "clasica") };
  const a = renderToStaticMarkup(h(Pagina, {
    diseno, estilo,
    negocio: { nombre: "Café", slug: "cafe", envivo: { plataforma: "youtube", url: "https://youtube.com/watch?v=abcdefghijk", videoId: "abcdefghijk" } },
    bloques: { sellos: { datos: { sellosPremio: 8, premio: "un café", semilla: "x" } } },
    enlaces: { cuenta: "/c" },
    atributosBloque: (tipo: string) => ({ "data-soporte": `pagina.${tipo}` }),
  } as never));
  for (const tipo of ["registro", "envivo", "sellos"]) assert.match(a, new RegExp(`<section[^>]*data-soporte="pagina\\.${tipo}"`), tipo);
});
