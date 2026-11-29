// Los pedidos del front sobre el armazón (28-11): los atributos del encabezado, los cargadores que las pruebas cambian
// y la entrada liviana de las páginas internas. Cada prueba falló antes de su arreglo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as armazon from "../src/entradas/armazon";
import { PALETAS, TEMAS } from "../src/entradas/temas";
import type { BloqueGuardado } from "../src/diseno";

const b = (tipo: string, extra: Partial<BloqueGuardado> = {}) => ({ tipo, version: "centrado", visible: true, ...extra }) as BloqueGuardado;
const NEGOCIO = { nombre: "Café", slug: "cafe" };
const ESTILO = { tema: TEMAS.find((t) => t.id === "clasico")!, paleta: PALETAS.find((p) => p.id === "clasica") };
const SOPORTE = { "data-soporte": "pagina.encabezado" };

test("front: los atributos del encabezado llegan a su sección", async () => {
  await armazon.precargarPagina({ bloques: [b("encabezado")] });
  const a = renderToStaticMarkup(h(armazon.Pagina, { diseno: { bloques: [b("encabezado")] }, estilo: ESTILO, negocio: NEGOCIO, atributosEncabezado: SOPORTE } as never));
  assert.match(a, /<section[^>]*data-soporte="pagina\.encabezado"[^>]*data-bloque="encabezado"|<section[^>]*data-bloque="encabezado"[^>]*data-soporte="pagina\.encabezado"/);
});

test("front: con receta del equipo, mientras carga, el de siempre lleva los atributos", async () => {
  const diseno = { bloques: [b("encabezado")], motionkit: { encabezado: { composicion: "centrada" } } };
  await armazon.precargarPagina(diseno, { cargarEncabezado: () => Promise.resolve({}) });
  const a = renderToStaticMarkup(h(armazon.Pagina, { diseno, estilo: ESTILO, negocio: NEGOCIO, atributosEncabezado: SOPORTE } as never));
  assert.match(a, /data-encabezado-cargando=""/);
  assert.match(a, /data-soporte="pagina\.encabezado"/);
});

test("front: los cargadores de los relatos y del encabezado del equipo se exportan como contextos", () => {
  const { CargarRelatosArmazon, CargarEncabezadoArmazon, ESPERA_RELATOS_MS } = armazon as unknown as Record<string, { Provider?: unknown } | number>;
  assert.ok((CargarRelatosArmazon as { Provider?: unknown })?.Provider, "CargarRelatosArmazon");
  assert.ok((CargarEncabezadoArmazon as { Provider?: unknown })?.Provider, "CargarEncabezadoArmazon");
  assert.equal(ESPERA_RELATOS_MS, 2500);
});
