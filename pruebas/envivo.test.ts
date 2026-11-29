// «En vivo» (docs/superpowers/specs/2026-11-29-en-vivo-design.md): lo puro, el bloque, el encabezado «directo», el
// punto en los enlaces y Pagina. Cada prueba falló antes de su código.
import { test } from "node:test";
import assert from "node:assert/strict";
import { incrustable, proximaVigente, restante, textoRestante } from "../src/bloques/envivo";

const T = (s: string) => Date.parse(s);

test("envivo: restante cuenta días, horas, minutos y segundos con el desfase", () => {
  assert.deepEqual(restante("2026-12-05T21:00:00-03:00", T("2026-12-03T20:59:30-03:00")), { dias: 2, horas: 0, minutos: 0, segundos: 30 });
  assert.deepEqual(restante("2026-12-06T00:00:00Z", T("2026-12-05T20:00:00-03:00")), { dias: 0, horas: 1, minutos: 0, segundos: 0 });
});

test("envivo: restante con fecha mala es null y con fecha pasada es todo cero", () => {
  assert.equal(restante("mañana", 0), null);
  assert.deepEqual(restante("2026-01-01T00:00:00-03:00", T("2026-06-01T00:00:00-04:00")), { dias: 0, horas: 0, minutos: 0, segundos: 0 });
});

test("envivo: textoRestante dice cuánto falta, sin segundos", () => {
  assert.equal(textoRestante({ dias: 2, horas: 3, minutos: 10, segundos: 5 }), "Comienza en 2 días y 3 horas");
  assert.equal(textoRestante({ dias: 1, horas: 0, minutos: 0, segundos: 0 }), "Comienza en 1 día");
  assert.equal(textoRestante({ dias: 0, horas: 0, minutos: 5, segundos: 40 }), "Comienza en 5 minutos");
  assert.equal(textoRestante({ dias: 0, horas: 0, minutos: 0, segundos: 0 }), "Comienza pronto");
});

test("envivo: incrustable da la url del video, o nada si no se puede", () => {
  assert.equal(incrustable({ plataforma: "youtube", url: "https://youtube.com/watch?v=abc", videoId: "abc" }, "x"), "https://www.youtube-nocookie.com/embed/abc");
  assert.equal(incrustable({ plataforma: "youtube", url: "https://youtube.com/@canal/live" }, "x"), undefined);
  assert.equal(incrustable({ plataforma: "twitch", url: "https://twitch.tv/x", canal: "x" }, "cafe.lamente.cl"), "https://player.twitch.tv/?channel=x&parent=cafe.lamente.cl");
  assert.equal(incrustable({ plataforma: "twitch", url: "https://twitch.tv/" }, "cafe.lamente.cl"), undefined);
  assert.equal(incrustable({ plataforma: "kick", url: "https://kick.com/x", canal: "x" }, "h"), "https://player.kick.com/x");
  assert.equal(incrustable({ plataforma: "kick", url: "https://kick.com/x", canal: "a b" }, "h"), undefined);
  assert.equal(incrustable({ plataforma: "youtube", url: "u", videoId: "../x" }, "h"), undefined);
});

test("envivo: proximaVigente descarta la inválida y la pasada", () => {
  const ahora = T("2026-12-01T12:00:00-03:00");
  assert.equal(proximaVigente({ inicio: "nunca", titulo: "x" }, ahora), undefined);
  assert.equal(proximaVigente({ inicio: "2026-11-30T12:00:00-03:00", titulo: "x" }, ahora), undefined);
  assert.deepEqual(proximaVigente({ inicio: "2026-12-02T12:00:00-03:00", titulo: "x" }, ahora), { inicio: "2026-12-02T12:00:00-03:00", titulo: "x" });
  assert.equal(proximaVigente(undefined, ahora), undefined);
});
