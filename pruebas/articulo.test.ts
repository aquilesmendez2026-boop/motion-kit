// El artículo de una novedad (motion-kit/articulo), para su página interna: los bloques que el backend ya guarda.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Articulo } from "../src/entradas/articulo";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);
const ENTRADA = {
  titulo: "Así tostamos nuestro café",
  resumen: "Del grano verde a tu taza.",
  fecha: "2026-11-20",
  portadaUrl: "https://x/portada.jpg",
  bloques: [
    { tipo: "texto", texto: "Primer párrafo.\n\nSegundo párrafo." },
    { tipo: "imagen", url: "https://x/foto.jpg", pie: "El tostador" },
    { tipo: "video", youtube: "abc_123" },
    { tipo: "raro", algo: 1 },
    { tipo: "video", youtube: "../malo" },
    { tipo: "imagen", pie: "sin url" },
  ],
};

test("artículo: título, fecha, resumen, portada y los bloques en orden", () => {
  const a = html(h(Articulo, { entrada: ENTRADA, volver: "/cafe/novedades" } as never));
  assert.match(a, /<article[^>]*data-articulo=""/);
  assert.match(a, /<h1[^>]*>Así tostamos nuestro café<\/h1>/);
  assert.match(a, /20 de noviembre/);
  assert.match(a, /Del grano verde a tu taza\./);
  assert.match(a, /<img[^>]*src="https:\/\/x\/portada\.jpg"/);
  assert.equal([...a.matchAll(/<p[^>]*data-parrafo=""/g)].length, 2);
  assert.match(a, /<figure[^>]*>[^]*src="https:\/\/x\/foto\.jpg"[^]*<figcaption[^>]*>El tostador<\/figcaption>/);
  assert.match(a, /<iframe[^>]*src="https:\/\/www\.youtube-nocookie\.com\/embed\/abc_123"[^>]*loading="lazy"|<iframe[^>]*loading="lazy"[^>]*src="https:\/\/www\.youtube-nocookie\.com\/embed\/abc_123"/);
  assert.match(a, /<a[^>]*href="\/cafe\/novedades"[^>]*>[^]*Volver/);
});

test("artículo: un bloque raro, un video malo o una imagen sin url no se dibujan ni rompen", () => {
  const a = html(h(Articulo, { entrada: ENTRADA } as never));
  assert.equal([...a.matchAll(/<iframe/g)].length, 1);
  assert.equal([...a.matchAll(/<figure/g)].length, 1);
  assert.doesNotMatch(a, /\.\.\/malo|undefined|sin url/);
  assert.doesNotMatch(a, /Volver/);
});
