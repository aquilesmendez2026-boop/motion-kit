// Los detalles menores de las revisiones de v0.23.0 a v0.26.0 (docs/superpowers/plans/2026-11-29-cierre-unificacion.md,
// punto 3). Cada prueba falló antes de su arreglo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Articulo } from "../src/articulo/Articulo";
import { BloqueDirectorio } from "../src/bloques/BloqueDirectorio";
import { BloqueRegistro } from "../src/bloques/BloqueRegistro";
import { BloqueEnVivo } from "../src/bloques/BloqueEnVivo";
import { BloqueEncabezado } from "../src/bloques/BloqueEncabezado";
import { sigueContando } from "../src/bloques/CuentaRegresiva";
import { estilosPlan } from "../src/bloques/PreciosPlan";
import { leerEstado } from "../demo/taller/estado";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);

test("detalles: artículo — sin pie doble, flecha escondida, párrafos con \\r\\n y datos raros sin romper", () => {
  const a = html(h(Articulo, { entrada: { titulo: "T", bloques: [{ tipo: "imagen", url: "https://x/f.jpg", pie: "Pie" }, { tipo: "texto", texto: "Uno.\r\n\r\nDos." }, null, 5] }, volver: "/v" } as never));
  assert.match(a, /<img[^>]*alt=""[^>]*src="https:\/\/x\/f\.jpg"|<img[^>]*src="https:\/\/x\/f\.jpg"[^>]*alt=""/);
  assert.match(a, /<span aria-hidden="true">←<\/span>/);
  assert.equal([...a.matchAll(/data-parrafo=""/g)].length, 2);
  assert.doesNotThrow(() => html(h(Articulo, { entrada: { titulo: "T", bloques: "no es lista" } } as never)));
});

test("detalles: directorio — ids repetidos o sin id y tarjetas nulas no rompen; sin datos no se dibuja", () => {
  const a = html(h(BloqueDirectorio, { franja: "fondo", version: "tarjetas", datos: { tarjetas: [{ tarjetaId: "1", titulo: "A" }, { tarjetaId: "1", titulo: "B" }, { titulo: "C" }, null] } } as never));
  assert.equal([...a.matchAll(/data-directorio-tarjeta=""/g)].length, 3);
  assert.equal(html(h(BloqueDirectorio, { franja: "fondo", version: "tarjetas" } as never)), "");
});

test("detalles: registro sin datos igual se dibuja con su botón", () => {
  assert.match(html(h(BloqueRegistro, { franja: "fondo", version: "beneficios", enlaces: { cuenta: "/c" } } as never)), /Crear mi cuenta/);
});

test("detalles: en vivo — una url que no es http(s) no va al botón", () => {
  const a = html(h(BloqueEnVivo, { franja: "fondo", version: "video", datos: { envivo: { plataforma: "youtube", url: "javascript:alert(1)" } }, host: "h" } as never));
  assert.doesNotMatch(a, /javascript:/);
  const b = html(h(BloqueEncabezado, { franja: "fondo", version: "directo", datos: { nombre: "N", envivo: { plataforma: "youtube", url: "javascript:alert(1)" } } } as never));
  assert.doesNotMatch(b, /javascript:/);
});

test("detalles: la cuenta deja de contar al llegar a cero", () => {
  assert.equal(sigueContando("2026-12-05T21:00:00-03:00", Date.parse("2026-12-05T20:59:59-03:00")), true);
  assert.equal(sigueContando("2026-12-05T21:00:00-03:00", Date.parse("2026-12-05T21:00:00-03:00")), false);
  assert.equal(sigueContando("nunca", 0), false);
});

test("detalles: con «directo» y el bloque en vivo a la vez, la cuenta de la portada no se anuncia (la del bloque sí)", () => {
  const a = html(h(BloqueEncabezado, { franja: "fondo", version: "directo", ahora: () => Date.parse("2026-12-01T00:00:00-03:00"), datos: { nombre: "N", proxima: { inicio: "2026-12-05T21:00:00-03:00", titulo: "P" }, anclaEnVivo: true } } as never));
  assert.match(a, /data-cuenta=""/);
  assert.doesNotMatch(a, /aria-live/);
});

test("detalles: el check del plan usa el color sobre el acento del armazón (con respaldo del front)", () => {
  assert.match(estilosPlan(), /\.mk-bq-plan-check\{[^}]*color:var\(--mk-sobre-acento,var\(--lm-sobreAcento/);
});

test("detalles: el taller descarta un tema o una paleta que no existen", () => {
  const e = leerEstado("tema=inventado&paleta=nada");
  assert.equal(e.tema, "clasico");
  assert.equal(e.paleta, undefined);
  assert.equal(leerEstado("tema=rock&paleta=clasica").tema, "rock");
  assert.equal(leerEstado("tema=propio-demo").tema, "propio-demo");
});

test("revisión: con una url que no es web, en vivo no deja un botón «Abrir en…» muerto", () => {
  const a = html(h(BloqueEnVivo, { franja: "fondo", version: "video", datos: { envivo: { plataforma: "youtube", url: "javascript:alert(1)" } }, host: "h" } as never));
  assert.match(a, /data-bloque="envivo"/);
  assert.doesNotMatch(a, /Abrir en/);
  const b = html(h(BloqueEnVivo, { franja: "fondo", version: "video", datos: { envivo: { plataforma: "twitch", url: "https://twitch.tv/x" } }, host: "h" } as never));
  assert.match(b, /<a[^>]*href="https:\/\/twitch\.tv\/x"[^>]*>[^]*Abrir en Twitch/);
});
