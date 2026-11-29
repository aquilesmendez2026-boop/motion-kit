// Versiones nuevas, tanda 1 (docs/superpowers/plans/2026-11-29-versiones-tanda-1.md): enlaces «marquesina» y «redes»,
// eventos «riel» y «destacado», encabezado «neon». Cada prueba falló antes de su versión.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BLOQUES } from "../src/diseno";
import { BloqueEnlaces } from "../src/bloques/BloqueEnlaces";
import { redDe } from "../src/bloques/redes";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);
const ENLACES = [
  { enlaceId: "e1", red: "instagram", titulo: "Síguenos", url: "https://instagram.com/x" },
  { enlaceId: "e2", red: "youtube", titulo: "Nuestro canal", url: "https://youtube.com/x" },
];

test("tanda1: el contrato suma las versiones al final, sin tocar las de antes", () => {
  assert.deepEqual([...BLOQUES.enlaces], ["botones", "viva", "marquesina", "redes"]);
});

test("tanda1: cada red tiene nombre, color y tipo; una desconocida no rompe", () => {
  assert.deepEqual(redDe("youtube"), { nombre: "YouTube", color: "#ff0000", tipo: "video" });
  assert.equal(redDe("whatsapp").tipo, "chat");
  const otra = redDe("mastodon");
  assert.equal(otra.nombre, "");
  assert.equal(otra.tipo, "enlace");
  assert.match(otra.color, /var\(--mk-acento/);
  assert.equal(redDe("").tipo, "enlace");
});

test("tanda1: marquesina — cada enlace una vez para el lector, las copias escondidas y un botón para pausar", () => {
  const a = html(h(BloqueEnlaces, { franja: "fondo", version: "marquesina", datos: { enlaces: ENLACES } } as never));
  assert.match(a, /data-version="marquesina"/);
  const visibles = [...a.matchAll(/<a [^>]*href="https:\/\/instagram\.com\/x"[^>]*>/g)].map((m) => m[0]);
  assert.ok(visibles.length >= 2, "la banda repite los enlaces");
  assert.equal(visibles.filter((x) => !/aria-hidden="true"/.test(x)).length, 1, "una sola vez para el lector");
  assert.ok(visibles.filter((x) => /aria-hidden="true"/.test(x)).every((x) => /tabindex="-1"/.test(x)), "las copias no reciben el foco");
  assert.match(a, /<button[^>]*aria-pressed="false"[^>]*>[^<]*Pausar/);
  assert.match(a, /--mk-red:#c13584/);
  assert.match(a, /target="_blank"/);
});

test("tanda1: marquesina con un solo enlace igual llena la banda", () => {
  const a = html(h(BloqueEnlaces, { franja: "fondo", version: "marquesina", datos: { enlaces: [ENLACES[0]] } } as never));
  assert.ok([...a.matchAll(/href="https:\/\/instagram\.com\/x"/g)].length >= 4);
});

test("tanda1: redes — una tarjeta por enlace con la red y el título", () => {
  const a = html(h(BloqueEnlaces, { franja: "fondo", version: "redes", datos: { enlaces: [...ENLACES, { enlaceId: "e3", red: "mastodon", titulo: "Otra", url: "https://m/x" }] } } as never));
  assert.match(a, /data-version="redes"/);
  assert.equal([...a.matchAll(/data-red-tarjeta=""/g)].length, 3);
  assert.match(a, /YouTube/);
  assert.match(a, /Nuestro canal/);
  assert.match(a, /--mk-red:#ff0000/);
  assert.doesNotMatch(a, /undefined|NaN/);
});
