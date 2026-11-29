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
  assert.equal(incrustable({ plataforma: "twitch", url: "https://twitch.tv/x", canal: "x" }, "cafe.lamente.cl"), "https://player.twitch.tv/?channel=x&parent=cafe.lamente.cl&autoplay=false");
  assert.equal(incrustable({ plataforma: "twitch", url: "https://twitch.tv/" }, "cafe.lamente.cl"), undefined);
  assert.equal(incrustable({ plataforma: "kick", url: "https://kick.com/x", canal: "x" }, "h"), "https://player.kick.com/x?autoplay=false");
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

// ── Tarea 2: la cuenta regresiva y el bloque «envivo» ────────────────────────────────────────────────────────────────
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BLOQUES } from "../src/diseno";
import { BloqueEnVivo } from "../src/bloques/BloqueEnVivo";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);
const AHORA = () => T("2026-12-03T20:59:30-03:00");
const PROXIMA = { inicio: "2026-12-05T21:00:00-03:00", titulo: "Episodio 40" };
const YT = { plataforma: "youtube" as const, url: "https://youtube.com/watch?v=abc", videoId: "abc", titulo: "Hoy en vivo" };
const vivo = (datos: Record<string, unknown>) => html(h(BloqueEnVivo, { franja: "fondo", version: "video", datos, ahora: AHORA, host: "cafe.lamente.cl" } as never));

test("envivo: el contrato suma el tipo envivo con «video»", () => {
  assert.deepEqual([...(BLOQUES as unknown as Record<string, string[]>).envivo], ["video"]);
});

test("envivo: en vivo con YouTube, el video incrustado y «Abrir en YouTube»", () => {
  const a = vivo({ envivo: YT });
  assert.match(a, /data-bloque="envivo"/);
  assert.match(a, /data-version="video"/);
  assert.match(a, /<iframe[^>]*src="https:\/\/www\.youtube-nocookie\.com\/embed\/abc"/);
  assert.match(a, /<iframe[^>]*loading="lazy"/);
  assert.match(a, /<iframe[^>]*title="[^"]+"/);
  assert.doesNotMatch(a, /autoplay=1/);
  assert.match(a, /<a[^>]*href="https:\/\/youtube\.com\/watch\?v=abc"[^>]*target="_blank"[^>]*>[^]*Abrir en YouTube/);
  assert.match(a, /Hoy en vivo/);
  assert.match(a, /EN VIVO/);
});

test("envivo: sin video incrustable, solo el botón", () => {
  const a = vivo({ envivo: { plataforma: "youtube", url: "https://youtube.com/@canal/live" } });
  assert.doesNotMatch(a, /<iframe/);
  assert.match(a, /Abrir en YouTube/);
});

test("envivo: con próxima, la tarjeta con su título y la cuenta", () => {
  const a = vivo({ proxima: PROXIMA });
  assert.match(a, /PRÓXIMA TRANSMISIÓN/);
  assert.match(a, /Episodio 40/);
  assert.match(a, /data-cuenta=""/);
  assert.match(a, /Comienza en 2 días/);
  assert.match(a, />30</);
});

test("envivo: sin nada no dibuja; con los dos, manda en vivo", () => {
  assert.equal(vivo({}), "");
  assert.equal(vivo({ proxima: { inicio: "2020-01-01T00:00:00-03:00", titulo: "vieja" } }), "");
  const a = vivo({ envivo: YT, proxima: PROXIMA });
  assert.match(a, /<iframe/);
  assert.doesNotMatch(a, /PRÓXIMA TRANSMISIÓN/);
});

// ── Tarea 3: el encabezado «directo» y el punto en los enlaces ───────────────────────────────────────────────────────
import { BloqueEncabezado } from "../src/bloques/BloqueEncabezado";
import { BloqueEnlaces } from "../src/bloques/BloqueEnlaces";

const directo = (datos: Record<string, unknown>) => html(h(BloqueEncabezado, { franja: "fondo", version: "directo", ahora: AHORA, datos: { nombre: "Ni Tan Mal", descripcion: "Un podcast.", acciones: [{ texto: "Escúchanos", href: "#episodios" }], ...datos } } as never));
const sinEtiquetas = (a: string) => a.replace(/<[^>]+>/g, "");

test("envivo: el contrato suma directo al final del encabezado", () => {
  assert.equal(BLOQUES.encabezado[BLOQUES.encabezado.length - 1], "directo");
});

test("envivo: directo en vivo — la píldora, el título y «Ver en vivo»", () => {
  const a = directo({ envivo: YT, anclaEnVivo: true });
  assert.match(a, /data-version="directo"/);
  assert.match(a, /data-vivo=""[^>]*>[^]*EN VIVO/);
  assert.match(a, /<h1/);
  assert.match(sinEtiquetas(a), /Hoy en vivo/);
  assert.match(a, /<a[^>]*href="#envivo"[^>]*>Ver en vivo<\/a>/);
  const b = directo({ envivo: { plataforma: "twitch", url: "https://twitch.tv/ntm", canal: "ntm" } });
  assert.match(sinEtiquetas(b), /Ni Tan Mal/);
  assert.match(b, /<a[^>]*href="https:\/\/twitch\.tv\/ntm"[^>]*target="_blank"[^>]*>Ver en vivo<\/a>/);
});

test("envivo: directo con próxima — la píldora, el título y la cuenta", () => {
  const a = directo({ proxima: PROXIMA });
  assert.match(a, /PRÓXIMA TRANSMISIÓN/);
  assert.match(sinEtiquetas(a), /Episodio 40/);
  assert.match(a, /data-cuenta=""/);
});

test("envivo: directo sin nada — como centrado, con los botones de siempre", () => {
  const a = directo({});
  assert.doesNotMatch(a, /data-cuenta|EN VIVO|PRÓXIMA/);
  assert.match(sinEtiquetas(a), /Ni Tan Mal/);
  assert.match(a, /href="#episodios"/);
});

test("envivo: el punto va en cada enlace de la red que transmite", () => {
  const enlaces = [
    { enlaceId: "1", red: "twitch", titulo: "Canal", url: "https://twitch.tv/a" },
    { enlaceId: "2", red: "twitch", titulo: "Otro", url: "https://twitch.tv/b" },
    { enlaceId: "3", red: "instagram", titulo: "Fotos", url: "https://instagram.com/c" },
  ];
  for (const version of ["botones", "marquesina", "redes"]) {
    const a = html(h(BloqueEnlaces, { franja: "fondo", version, datos: { enlaces, envivo: "twitch" } } as never));
    const visibles = a.split(/(?=<a )/).filter((x) => /^<a /.test(x) && !/aria-hidden="true"/.test(x.slice(0, x.indexOf(">"))));
    assert.equal(visibles.filter((x) => /data-en-vivo=""/.test(x)).length, 2, version);
    assert.ok(visibles.filter((x) => /data-en-vivo/.test(x)).every((x) => /En vivo/.test(x)), version);
  }
  assert.doesNotMatch(html(h(BloqueEnlaces, { franja: "fondo", version: "botones", datos: { enlaces } } as never)), /data-en-vivo/);
});

// ── Tarea 4: Pagina reparte el en vivo ───────────────────────────────────────────────────────────────────────────────
import { Pagina, precargarPagina } from "../src/armazon/Pagina";
import { PALETAS, TEMAS } from "../src/entradas/temas";

const ESTILO = { tema: TEMAS.find((x) => x.id === "clasico")!, paleta: PALETAS.find((p) => p.id === "clasica") };
const DISENO = { bloques: [{ tipo: "encabezado", version: "directo", visible: true }, { tipo: "envivo", version: "video", visible: true }, { tipo: "enlaces", version: "botones", visible: true }] };
const ENLACES = { datos: { enlaces: [{ enlaceId: "1", red: "twitch", titulo: "Canal", url: "https://twitch.tv/ntm" }, { enlaceId: "2", red: "instagram", titulo: "Fotos", url: "https://instagram.com/ntm" }] } };
const pagina = (negocio: Record<string, unknown>) => html(h(Pagina, { diseno: DISENO, estilo: ESTILO, negocio: { nombre: "Ni Tan Mal", slug: "ntm", ...negocio }, bloques: { enlaces: ENLACES }, ahora: AHORA } as never));

test("envivo: Pagina reparte el en vivo al encabezado, al bloque y a los enlaces", async () => {
  await precargarPagina(DISENO as never);
  const a = pagina({ envivo: { plataforma: "twitch", url: "https://twitch.tv/ntm", canal: "ntm", titulo: "Episodio 40 en vivo" } });
  const enc = a.slice(a.indexOf('data-bloque="encabezado"'), a.indexOf('data-bloque="envivo"'));
  assert.match(enc, /data-vivo=""/);
  assert.match(enc, /href="#envivo"[^>]*>Ver en vivo/);
  assert.match(a, /data-bloque="envivo"/);
  assert.match(a, /Abrir en Twitch/);
  const enl = a.slice(a.indexOf('data-bloque="enlaces"'));
  assert.equal([...enl.matchAll(/data-en-vivo=""/g)].length, 1);
});

test("envivo: sin en vivo ni próxima, Pagina salta el bloque envivo; con una próxima, lo dibuja", async () => {
  await precargarPagina(DISENO as never);
  assert.doesNotMatch(pagina({}), /data-bloque="envivo"/);
  assert.match(pagina({ proxima: PROXIMA }), /data-bloque="envivo"[^]*PRÓXIMA TRANSMISIÓN/);
  assert.doesNotMatch(pagina({ proxima: { inicio: "2020-01-01T00:00:00-03:00", titulo: "vieja" } }), /data-bloque="envivo"/);
});

// ── Arreglos de la revisión final (Sonnet, 29-11) ────────────────────────────────────────────────────────────────────
test("revisión: Twitch y Kick no se reproducen solos", () => {
  assert.match(incrustable({ plataforma: "twitch", url: "u", canal: "x" }, "h") ?? "", /[?&]autoplay=false(&|$)/);
  assert.match(incrustable({ plataforma: "kick", url: "u", canal: "x" }, "h") ?? "", /[?&]autoplay=false(&|$)/);
});

test("revisión: el iframe lleva el sandbox y los permisos de Novedades del front", () => {
  const a = html(h(BloqueEnVivo, { franja: "fondo", version: "video", datos: { envivo: { plataforma: "twitch", url: "https://twitch.tv/x", canal: "x" } }, host: "cafe.lamente.cl" } as never));
  assert.match(a, /<iframe[^>]*src="https:\/\/player\.twitch\.tv\/\?channel=x&amp;parent=cafe\.lamente\.cl&amp;autoplay=false"/);
  assert.match(a, /<iframe[^>]*sandbox="[^"]*allow-popups-to-escape-sandbox/);
  assert.match(a, /<iframe[^>]*allow="[^"]*encrypted-media/);
  assert.match(a, /<iframe[^>]*referrerPolicy="strict-origin-when-cross-origin"|<iframe[^>]*referrerpolicy="strict-origin-when-cross-origin"/);
});
