// Los arreglos de la revisión final del armazón (Opus, 28-11). Cada prueba falló antes de su arreglo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { bloquesVisibles, datosBarra } from "../src/armazon/componer";
import { Pagina, precargarPagina } from "../src/armazon/Pagina";
import { estilosTemaArmazon } from "../src/armazon/tema-css";
import { PALETAS, TEMAS } from "../src/entradas/temas";
import type { BloqueGuardado } from "../src/diseno";

const b = (tipo: string, extra: Partial<BloqueGuardado> = {}) => ({ tipo, version: "x", visible: true, ...extra }) as BloqueGuardado;
const NEGOCIO = { nombre: "Café", slug: "cafe" };
const ESTILO = { tema: TEMAS.find((t) => t.id === "clasico")!, paleta: PALETAS.find((p) => p.id === "clasica") };

test("revisión: con pantallaCompleta, la página llena la pantalla (sin el fondo del body bajo el pie)", () => {
  const a = renderToStaticMarkup(h(Pagina, { diseno: { bloques: [b("encabezado")] }, estilo: ESTILO, negocio: NEGOCIO, pantallaCompleta: true }));
  assert.match(a, /<article[^>]*data-pantalla-completa=""/);
  assert.match(estilosTemaArmazon(), /\.mk-armazon\[data-pantalla-completa\]\{[^}]*min-height:100dvh/);
});

test("revisión: el encabezado sale siempre (aunque falte o venga escondido) y un tipo repetido sale una vez", () => {
  assert.deepEqual(bloquesVisibles({ bloques: [b("avisos"), b("precios"), b("encabezado", { visible: false })] }, { precios: { datos: {} } }, NEGOCIO).map((x) => x.tipo), ["encabezado", "precios"]);
  assert.deepEqual(bloquesVisibles({ bloques: [b("precios")] }, { precios: { datos: {} } }, NEGOCIO).map((x) => x.tipo), ["encabezado", "precios"]);
  assert.deepEqual(bloquesVisibles({ bloques: [b("encabezado"), b("precios"), b("precios")] }, { precios: { datos: {} } }, NEGOCIO).map((x) => x.tipo), ["encabezado", "precios"]);
});

test("revisión: una entrada undefined en bloques no se dibuja ni gasta turno", () => {
  assert.deepEqual(bloquesVisibles({ bloques: [b("encabezado"), b("precios")] }, { precios: undefined }, NEGOCIO).map((x) => x.tipo), ["encabezado"]);
});

test("revisión: una sección del menú a medida sin texto lleva el nombre de la sección, no su id", () => {
  const r = datosBarra({ negocio: { ...NEGOCIO, menu: [{ seccion: "galeria" }, { seccion: "sellos" }, { seccion: "secciones" }] }, lista: [b("encabezado"), b("galeria"), b("sellos"), b("secciones")], enlaces: {} });
  assert.deepEqual(r.enlaces.map((e) => e.texto), ["Galería", "Sellos", "Secciones extra"]);
});

test("revisión: la barra y el pie reciben sus atributos de soporte", () => {
  const a = renderToStaticMarkup(h(Pagina, { diseno: { bloques: [b("encabezado")] }, estilo: ESTILO, negocio: NEGOCIO, atributosBarra: { "data-soporte": "pagina.barra" }, atributosPie: { "data-soporte": "pagina.sello" } } as never));
  assert.match(a, /<header[^>]*data-soporte="pagina\.barra"/);
  assert.match(a, /<footer[^>]*data-soporte="pagina\.sello"/);
});

test("revisión: con los datos, la precarga baja solo los bloques que se van a dibujar", async () => {
  const pedidos: string[] = [];
  const diseno = { bloques: [b("encabezado"), b("precios"), b("buzon"), b("galeria"), b("sellos")] };
  await precargarPagina(diseno, { cargar: (t) => (pedidos.push(t), Promise.resolve()), bloques: { buzon: { datos: {} } }, negocio: NEGOCIO });
  assert.deepEqual(pedidos.sort(), ["buzon", "encabezado"]);
});
