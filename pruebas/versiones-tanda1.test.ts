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

// ── Tarea 2: eventos «riel» y «destacado» ────────────────────────────────────────────────────────────────────────────
import { BloqueEventos } from "../src/bloques/BloqueEventos";
import { diaYMes } from "../src/bloques/fechas";

const EVENTOS = [
  { titulo: "Cata de café", fecha: "2026-12-05", hora: "18:00", libres: 6, descripcion: "Probamos tres orígenes.", lugar: "Local de Ñuñoa" },
  { titulo: "Latte art", fecha: "2026-12-12", hora: "11:00", libres: 0 },
  { titulo: "Tueste en casa", fecha: "2026-12-19", hora: "19:30", libres: 1 },
  { titulo: "Cuarta", fecha: "2027-01-08", hora: "18:00", libres: 3 },
  { titulo: "Quinta", fecha: "2027-01-15", hora: "18:00", libres: 3 },
  { titulo: "Sexta", fecha: "2027-01-22", hora: "18:00", libres: 3 },
  { titulo: "Séptima", fecha: "2027-01-29", hora: "18:00", libres: 3 },
];
const eventos = (version: string, proximos: unknown[] = EVENTOS) => html(h(BloqueEventos, { franja: "fondo", version, datos: { proximos }, enlaces: { eventos: "/x/eventos" } } as never));

test("tanda1: el contrato suma riel y destacado a eventos", () => {
  assert.deepEqual([...BLOQUES.eventos], ["lista", "riel", "destacado"]);
});

test("tanda1: diaYMes da el día, el mes corto y el día de la semana; con una fecha mala, nada", () => {
  assert.deepEqual(diaYMes("2026-12-05"), { dia: "5", mes: "dic", semana: "sábado" });
  assert.equal(diaYMes("2026-02-31"), undefined);
  assert.equal(diaYMes("x"), undefined);
});

test("tanda1: riel — hasta 6, con día y mes, y el riel no cuelga después del último", () => {
  const a = eventos("riel");
  assert.match(a, /data-version="riel"/);
  assert.equal([...a.matchAll(/data-riel-evento=""/g)].length, 6);
  assert.equal([...a.matchAll(/data-riel-linea=""/g)].length, 5);
  assert.match(a, />5<\/[a-z]+>/);
  assert.match(a, />dic</);
  assert.match(a, /Local de Ñuñoa/);
  assert.match(a, /Sin cupos/);
  assert.match(a, /href="\/x\/eventos"/);
});

test("tanda1: destacado — la próxima en grande con su descripción y lugar, y hasta 3 más en filas", () => {
  const a = eventos("destacado");
  assert.match(a, /data-version="destacado"/);
  assert.equal([...a.matchAll(/data-evento-destacado=""/g)].length, 1);
  assert.equal([...a.matchAll(/data-evento-fila=""/g)].length, 3);
  assert.match(a, /Probamos tres orígenes\./);
  assert.match(a, /Local de Ñuñoa/);
  assert.match(a, /Quedan 6 cupos/);
});

test("tanda1: eventos con fecha mala, sin descripción ni lugar, o sin eventos, no se rompen", () => {
  for (const v of ["riel", "destacado"]) {
    const a = eventos(v, [{ titulo: "Raro", fecha: "2026-13-40", hora: "xx", libres: 2 }]);
    assert.doesNotMatch(a, /NaN|undefined|Invalid/, v);
    assert.match(a, /Raro/, v);
    assert.doesNotMatch(eventos(v, []), /NaN|undefined/, v);
  }
  assert.equal([...eventos("lista").matchAll(/data-mk-parte="linea"/g)].length, 3);
});

// ── Tarea 3: encabezado «neon» ───────────────────────────────────────────────────────────────────────────────────────
import { BloqueEncabezado } from "../src/bloques/BloqueEncabezado";
import { estilosEncabezado } from "../src/bloques/encabezado-css";

const neon = (datos: Record<string, unknown>) => html(h(BloqueEncabezado, { franja: "fondo", version: "neon", datos: { nombre: "Café La Esquina", descripcion: "Café de especialidad.", acciones: [{ texto: "Reservar", href: "#agenda" }], ...datos } } as never));

test("tanda1: el contrato suma neon al final del encabezado", () => {
  const i = BLOQUES.encabezado.indexOf("neon" as never);
  assert.equal(BLOQUES.encabezado[i - 1], "minimo", "neon va después de minimo (al final de la tanda 1)");
  assert.equal(BLOQUES.encabezado[0], "centrado");
});

test("tanda1: neon con logo — el logo es el letrero y el h1 queda para el lector", () => {
  const a = neon({ logoUrl: "https://x/logo.png" });
  assert.match(a, /data-version="neon"/);
  assert.match(a, /<div[^>]*data-neon=""[^>]*>[^]*?<img[^>]*alt="Logo de Café La Esquina"/);
  assert.match(a, /<h1[^>]*class="mk-bq-enc-oculto"[^>]*>Café La Esquina<\/h1>/);
  assert.equal([...a.matchAll(/<h1/g)].length, 1);
  assert.match(a, /data-halo=""/);
  assert.match(a, /href="#agenda"/);
});

test("tanda1: neon sin logo — el nombre es el letrero y se ve", () => {
  const a = neon({});
  assert.match(a, /<h1[^>]*data-neon=""/);
  assert.doesNotMatch(a, /mk-bq-enc-oculto/);
});

test("tanda1: el titileo del neón anima solo la opacidad y se apaga con movimiento reducido", () => {
  const c = estilosEncabezado();
  const k = /@keyframes mk-enc-neon\{([^]*?)\}\}/.exec(c)?.[1] ?? "";
  assert.ok(k.length > 0, "hay keyframes del neón");
  assert.deepEqual([...new Set([...k.matchAll(/([a-z-]+):/g)].map((m) => m[1]))], ["opacity"]);
  assert.match(c, /@media \(prefers-reduced-motion:reduce\)\{[^}]*\[data-neon\][^}]*animation:none/);
});

// ── Arreglos de la revisión final (Sonnet, 29-11) ────────────────────────────────────────────────────────────────────
import { estilos as cssEnlaces } from "../src/bloques/BloqueEnlaces";
import { estilos as cssEventos } from "../src/bloques/BloqueEventos";

test("revisión: con movimiento reducido se esconden solo las copias, no los íconos de las píldoras", () => {
  const reducido = /@media \(prefers-reduced-motion:reduce\)\{([^]*?)\}\n/.exec(cssEnlaces())?.[1] ?? "";
  assert.match(reducido, /\.mk-bq-marq-tira>\[aria-hidden=true\]/);
  assert.doesNotMatch(reducido, /\.mk-bq-marq-tira \[aria-hidden=true\]/);
});

test("revisión: la banda no salta al dar la vuelta (sin gap: cada píldora lleva su margen)", () => {
  const tira = /\.mk-bq-marq-tira\{([^}]*)\}/.exec(cssEnlaces())?.[1] ?? "";
  assert.doesNotMatch(tira, /gap:/);
  assert.match(cssEnlaces(), /\.mk-bq-marq-pildora\{[^}]*margin-right:1rem/);
});

test("revisión: pasar el cursor pausa solo donde hay cursor (en el teléfono un toque no la deja parada)", () => {
  const c = cssEnlaces();
  assert.doesNotMatch(c.replace(/@media \(hover:hover\)\{[^]*?\}\}/g, ""), /:hover \.mk-bq-marq-tira/);
  assert.match(c, /@media \(hover:hover\)\{[^]*\.mk-bq-marq-ventana:hover \.mk-bq-marq-tira/);
});

test("revisión: al enfocar un enlace de la banda, la banda queda quieta y deslizable (el foco se ve)", () => {
  const c = cssEnlaces();
  assert.match(c, /\.mk-bq-marq\[data-quieta\] \.mk-bq-marq-tira\{[^}]*animation:none/);
  assert.match(c, /\.mk-bq-marq\[data-quieta\] \.mk-bq-marq-ventana\{[^}]*overflow-x:auto/);
  assert.match(c, /\.mk-bq-marq\[data-quieta\] \.mk-bq-marq-tira>\[aria-hidden=true\]\{display:none\}/);
});

test("revisión: el título de una fila del destacado se lee entero (salta de línea)", () => {
  assert.match(cssEventos(), /\.mk-bq-ev-fila-texto>p\.mk-bq-titulo-tarjeta\{[^}]*white-space:normal/);
});
