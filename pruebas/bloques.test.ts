// Los bloques de la página en motion-kit (docs/superpowers/specs/2026-11-28-bloques-en-motion-kit-design.md): lo común,
// la entrada motion-kit/bloques y cada bloque, tanda por tanda.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { versionDe, enlaceDe, EncabezadoSeccion } from "../src/bloques/comun";
import { Icono, ICONOS, NOMBRES_ICONOS } from "../src/bloques/iconos";
import { ConVida, CargarMomentosBloques } from "../src/bloques/ConVida";
import { Bloque, cargarBloque } from "../src/bloques/Bloque";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);

test("bloques: una versión desconocida cae a la primera del catálogo", () => {
  assert.equal(versionDe("buzon", "x"), "boton");
  assert.equal(versionDe("buzon", undefined), "boton");
  assert.equal(versionDe("buzon", "viva"), "viva");
});

test("bloques: enlaceDe da un div sin enlace o de ejemplo, y una pestaña nueva segura si se pide", () => {
  assert.equal(enlaceDe(undefined).as, "div");
  assert.equal(enlaceDe("/b", true).as, "div");
  assert.equal(enlaceDe("/b").as, "a");
  assert.equal(enlaceDe("/b").props.href, "/b");
  const nueva = enlaceDe({ href: "/b", nuevaPestana: true });
  assert.equal(nueva.props.target, "_blank");
  assert.equal(nueva.props.rel, "noopener noreferrer");
});

test("bloques: EncabezadoSeccion dibuja etiqueta, título (h2 o h1) y frase", () => {
  const a = html(h(EncabezadoSeccion, { etiqueta: "BUZÓN", titulo: "Buzón de sugerencias", frase: "Cuéntanos." }));
  assert.match(a, /data-encabezado-seccion/);
  assert.match(a, /<h2[^>]*>Buzón de sugerencias<\/h2>/);
  assert.match(a, /Cuéntanos\./);
  assert.match(html(h(EncabezadoSeccion, { etiqueta: "X", titulo: "T", como: "h1" })), /<h1[^>]*>T<\/h1>/);
});

test("bloques: los 22 íconos dibujan un svg escondido para el lector", () => {
  assert.equal(NOMBRES_ICONOS.length, 22);
  for (const n of NOMBRES_ICONOS) assert.match(html(h(Icono, { trazo: ICONOS[n] })), /^<svg[^>]*aria-hidden="true"/, n);
});

test("bloques: un tipo que no existe no dibuja nada ni lanza error", async () => {
  assert.equal(html(h(Bloque, { tipo: "x", datos: {} } as never)), "");
  await assert.rejects(cargarBloque("x"));
});

test("bloques: ConVida dibuja el respaldo si motion-kit/momentos no carga", () => {
  const falla = () => Promise.reject(new Error("no"));
  const a = html(h(CargarMomentosBloques.Provider, { value: falla }, h(ConVida, { pieza: "X", props: {}, respaldo: h("p", null, "de siempre") })));
  assert.match(a, /de siempre/);
});

test("bloques: nada en src/bloques trae Chakra ni lucide-react", () => {
  for (const f of readdirSync("src/bloques")) {
    const t = readFileSync(`src/bloques/${f}`, "utf8");
    assert.ok(!/@chakra-ui|lucide-react/.test(t.replace(/\/\/.*$/gm, "")), f);
  }
});

// ── Tanda 1: cotizaciones, buzón, encuestas, cinta y enlaces ─────────────────────────────────────────────────────────
import { BLOQUES } from "../src/diseno";
import { precargarBloques } from "../src/bloques/Bloque";
import { BloqueCotizaciones } from "../src/bloques/BloqueCotizaciones";
import { BloqueBuzon } from "../src/bloques/BloqueBuzon";
import { BloqueEncuestas } from "../src/bloques/BloqueEncuestas";
import { BloqueCinta } from "../src/bloques/BloqueCinta";
import { BloqueEnlaces } from "../src/bloques/BloqueEnlaces";
import { EJEMPLOS } from "../src/bloques/ejemplos";

const sinMomentos = (el: Parameters<typeof h>[0], props: Record<string, unknown>) =>
  html(h(CargarMomentosBloques.Provider, { value: () => Promise.reject(new Error("no")) }, h(el as never, props as never)));

/** Cada versión del catálogo se dibuja con su tipo y su versión. */
function cadaVersion(tipo: keyof typeof BLOQUES, C: unknown, props: Record<string, unknown>) {
  for (const v of BLOQUES[tipo]) {
    const a = sinMomentos(C as never, { franja: "fondo", version: v, ...props });
    assert.match(a, new RegExp(`data-bloque="${tipo}"`), `${tipo}/${v}`);
    assert.match(a, new RegExp(`data-version="${v}"`), `${tipo}/${v}`);
  }
}

test("tanda 1: cotizaciones lleva su enlace, sus textos y la marca de ejemplo", () => {
  cadaVersion("cotizaciones", BloqueCotizaciones, { datos: {}, enlaces: { cotizar: "/x/cotizar" } });
  const a = html(h(BloqueCotizaciones, { franja: "fondo", datos: {}, enlaces: { cotizar: "/x/cotizar" } }));
  assert.match(a, /href="\/x\/cotizar"/);
  assert.match(a, /Pedir presupuesto/);
  assert.match(a, /¿Necesitas un presupuesto\?/);
  const e = html(h(BloqueCotizaciones, { franja: "fondo", datos: {}, enlaces: { cotizar: "/x" }, ejemplo: true }));
  assert.ok(!/href=/.test(e) && />Ejemplo</.test(e));
  assert.match(html(h(BloqueCotizaciones, { franja: "fondo", datos: {}, textos: { titulo: "Cotiza" } })), /<h2[^>]*>Cotiza<\/h2>/);
});

test("tanda 1: el buzón lleva a /buzon (en otra pestaña si se pide) y en «viva» suma el llamado", () => {
  cadaVersion("buzon", BloqueBuzon, { datos: {}, enlaces: { buzon: "/x/buzon" } });
  const a = html(h(BloqueBuzon, { franja: "fondo", datos: {}, enlaces: { buzon: { href: "https://p/x/buzon", nuevaPestana: true } } }));
  assert.match(a, /href="https:\/\/p\/x\/buzon"[^>]*target="_blank"[^>]*rel="noopener noreferrer"|target="_blank"[^>]*rel="noopener noreferrer"[^>]*href/);
  assert.match(a, /Buzón de sugerencias/);
  assert.match(a, /Dejar un mensaje/);
  const viva = sinMomentos(BloqueBuzon, { franja: "fondo", version: "viva", datos: {}, enlaces: { buzon: "/b" } });
  assert.match(viva, /Dejar un mensaje/, "«viva» sin momentos: el botón de siempre");
});

test("tanda 1: la encuesta muestra la pregunta en su tarjeta y el botón Votar", () => {
  cadaVersion("encuestas", BloqueEncuestas, { datos: { pregunta: "¿Qué café?" }, enlaces: { votar: "/x/encuesta" } });
  const a = html(h(BloqueEncuestas, { franja: "superficie", datos: { pregunta: "¿Qué café?" }, enlaces: { votar: "/x/encuesta" } }));
  assert.match(a, /data-tarjeta=""[^>]*data-mk-parte="tarjeta"|data-mk-parte="tarjeta"[^>]*data-tarjeta=""/);
  assert.match(a, /¿Qué café\?/);
  assert.match(a, /href="\/x\/encuesta"/);
  assert.match(a, />Votar</);
});

test("tanda 1: la cinta corre con copias escondidas, quieta se lee una vez y «viva» cae a la que corre", () => {
  cadaVersion("cinta", BloqueCinta, { datos: { lema: "Envíos a todo Chile" } });
  const corre = html(h(BloqueCinta, { franja: "acento", version: "corre", datos: { lema: "Envíos" } }));
  assert.match(corre, /data-cinta-corre=""[^>]*aria-hidden="true"|aria-hidden="true"[^>]*data-cinta-corre=""/);
  assert.equal((corre.match(/Envíos ✦/g) ?? []).length, 8, "dos mitades de cuatro copias");
  const quieta = html(h(BloqueCinta, { franja: "acento", version: "quieta", datos: { lema: "Envíos a Chile", palabras: true } }));
  assert.equal((quieta.match(/data-mk-palabra=""/g) ?? []).length, 3);
  assert.match(sinMomentos(BloqueCinta, { franja: "acento", version: "viva", datos: { lema: "Envíos" } }), /data-cinta-corre/);
});

test("tanda 1: enlaces dibuja un botón por enlace con su red escrita; sin enlaces, nada", () => {
  const enlaces = [{ enlaceId: "e1", red: "instagram", titulo: "Síguenos", url: "https://instagram.com/x" }, { enlaceId: "e2", red: "otra", titulo: "Web", url: "https://x.cl" }];
  cadaVersion("enlaces", BloqueEnlaces, { datos: { enlaces } });
  const a = html(h(BloqueEnlaces, { franja: "fondo", datos: { enlaces } }));
  assert.equal((a.match(/data-boton=""/g) ?? []).length, 2);
  assert.match(a, /href="https:\/\/instagram\.com\/x"[^>]*target="_blank"|target="_blank"[^>]*href="https:\/\/instagram\.com\/x"/);
  assert.match(a, />Instagram</);
  assert.equal(html(h(BloqueEnlaces, { franja: "fondo", datos: { enlaces: [] } })), "");
  assert.ok(!/href=/.test(html(h(BloqueEnlaces, { franja: "fondo", datos: { enlaces }, ejemplo: true }))));
});

test("tanda 1: Bloque los dibuja en el primer render después de precargar, y cada uno tiene su muestra", async () => {
  await precargarBloques(["buzon", "cotizaciones", "encuestas", "cinta", "enlaces"]);
  for (const t of ["buzon", "cotizaciones", "encuestas", "cinta", "enlaces"]) {
    assert.ok(EJEMPLOS[t], `${t} sin muestra`);
    assert.match(html(h(Bloque, { tipo: t, franja: "fondo", ...EJEMPLOS[t] } as never)), new RegExp(`data-bloque="${t}"`));
  }
});
