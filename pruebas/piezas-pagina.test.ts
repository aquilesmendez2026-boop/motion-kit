// Tanda 1 de la alineación con el front (docs/superpowers/plans/2026-11-29-alineacion.md): motion-kit/piezas-pagina,
// las piezas sueltas de la página sin traer los bloques. Cada prueba falló antes de su código.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";

test("piezas-pagina: la entrada liviana trae cada pieza suelta", async () => {
  const m = (await import("../src/entradas/piezas-pagina")) as Record<string, unknown>;
  for (const n of ["ConVida", "CargarMomentosBloques", "SiFalla", "TarjetaSellos", "EncabezadoSeccion", "ParAntesDespues", "paresDe", "nombreDelPar", "fechaCorta", "duracionLegible", "etiquetaFechaHora", "diaYMes", "hoyEnChile", "esLinkResenaGoogle", "EncabezadoDelEquipo", "CargarEncabezadoArmazon", "cargarEncabezado"])
    assert.ok(m[n] !== undefined, `falta ${n}`);
});

test("piezas-pagina: EncabezadoDelEquipo con mientrasCarga «respaldo» deja el de siempre a la vista; por defecto, solo su espacio", async () => {
  const { EncabezadoDelEquipo } = await import("../src/entradas/piezas-pagina");
  const nunca = () => new Promise<never>(() => {});
  const props = { receta: { titulo: "Hola", alto: "medio" }, respaldo: h("p", null, "El de siempre"), cargar: nunca };
  const espacio = renderToStaticMarkup(h(EncabezadoDelEquipo, props));
  assert.match(espacio, /visibility:hidden/);
  const respaldo = renderToStaticMarkup(h(EncabezadoDelEquipo, { ...props, mientrasCarga: "respaldo" }));
  assert.doesNotMatch(respaldo, /visibility:hidden/);
  assert.match(respaldo, /<p>El de siempre<\/p>/);
});
