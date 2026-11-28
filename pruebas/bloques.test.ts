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
