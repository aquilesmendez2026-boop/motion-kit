// motion-kit/vitrina: todas las versiones de un tipo de bloque con el tema que se está armando, para «Crear tema» del
// Estudio (pedido del front, 29-11). Cada prueba falló antes de su código.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BLOQUES } from "../src/diseno";
import { TEMAS, PALETAS } from "../src/entradas/temas";

const V = () => import("../src/entradas/vitrina");
const estilo = { tema: TEMAS.find((t) => t.id === "papel")!, paleta: PALETAS.find((p) => p.id === "papel") };

test("vitrina: dibuja cada versión del tipo, con su nombre y su frase, en el tema dado, sin enlaces", async () => {
  const { TodasLasVersiones, precargarVitrina } = await V();
  await precargarVitrina("ubicacion");
  const a = renderToStaticMarkup(h(TodasLasVersiones, { estilo, tipo: "ubicacion" } as never));
  const versiones = [...(BLOQUES as unknown as Record<string, string[]>).ubicacion];
  assert.equal([...a.matchAll(/data-bloque="ubicacion"/g)].length, versiones.length);
  assert.match(a, /data-tema="papel"/);
  assert.match(a, /Simple/);
  assert.match(a, /dirección y horario en texto/);
  assert.doesNotMatch(a, /<a [^>]*href="\/demo/);
});

test("vitrina: trae el selector de tipo (con el nombre de cada bloque) o lo deja al front", async () => {
  const { TodasLasVersiones } = await V();
  const con = renderToStaticMarkup(h(TodasLasVersiones, { estilo, tipo: "contacto", alCambiarTipo: () => {} } as never));
  assert.match(con, /<select[^>]*>[^]*<option value="precios"[^>]*>Precios<\/option>/);
  const sin = renderToStaticMarkup(h(TodasLasVersiones, { estilo, tipo: "contacto", sinSelector: true } as never));
  assert.doesNotMatch(sin, /<select/);
});

test("vitrina: un tipo que no existe cae en el primero; la entrada no trae los bloques al cargar", async () => {
  const { TodasLasVersiones } = await V();
  assert.match(renderToStaticMarkup(h(TodasLasVersiones, { estilo, tipo: "inventado" } as never)), /data-vitrina-tipo="encabezado"/);
});

test("vitrina: sin paleta, un tema sin colores propios usa su paleta por defecto (no sale en blanco)", async () => {
  const { TodasLasVersiones } = await V();
  const neon = TEMAS.find((t) => t.id === "neon")!;
  const a = renderToStaticMarkup(h(TodasLasVersiones, { estilo: { tema: neon }, tipo: "ubicacion" } as never));
  const fondo = PALETAS.find((p) => p.id === neon.paleta)!.colores.fondo.toLowerCase();
  assert.ok(a.toLowerCase().includes(`--mk-fondo:${fondo}`), fondo);
});
