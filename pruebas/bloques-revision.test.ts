// Los arreglos de la revisión final de la rama bloques (Opus, 28-11). Cada prueba falló antes de su arreglo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { estilosMarco } from "../src/pagina/marco-css";
import { TEMAS, PALETAS, variablesDeTema } from "../src/entradas/temas";
import { contraste } from "../src/receta/lamente";
import { Bloque, cargarBloque, precargarBloques } from "../src/bloques/Bloque";
import { BloqueAvisos, avisarCierre } from "../src/bloques/BloqueAvisos";

const hex = (x: string) => {
  const h6 = x.length === 4 ? `#${[...x.slice(1)].map((c) => c + c).join("")}` : x;
  return [1, 3, 5].map((i) => parseInt(h6.slice(i, i + 2), 16));
};
const mezcla = (a: string, b: string, p: number) => `#${hex(a).map((v, i) => Math.round(v * p + hex(b)[i] * (1 - p)).toString(16).padStart(2, "0")).join("")}`;

test("revisión: sobre la franja de acento, el texto suave llega a AA en cada tema y paleta de la página", () => {
  const pct = Number(/--mk-suave:color-mix\(in srgb,[^ ]+ (\d+)%/.exec(estilosMarco())?.[1]);
  const malos: string[] = [];
  for (const t of TEMAS.filter((x) => x.para.includes("pagina")))
    for (const pal of [undefined, ...PALETAS.map((p) => p.id)]) {
      const v = variablesDeTema(t.id, { para: "pagina", paleta: pal });
      const a = v["--mk-acento"], s = v["--mk-sobre-acento"];
      if (!a || a === "initial" || !s || s === "initial") continue;
      const c = contraste(mezcla(s, a, pct / 100), a);
      if (c < 4.5) malos.push(`${t.id}/${pal}: ${c.toFixed(2)}`);
    }
  assert.deepEqual(malos.slice(0, 5), [], `con ${pct} %`);
});

test("revisión: sobre la franja de acento, los cupos de clases y la marca del calendario van en el color sobre el acento", () => {
  assert.match(readFileSync("src/bloques/BloqueClases.tsx", "utf8"), /\.mk-marco\[data-franja=acento\] \.mk-bq-clase-cupos\[data-libres\]\{color:\$\{SOBRE_ACENTO\}\}/);
  assert.match(readFileSync("src/bloques/BloqueCalendario.tsx", "utf8"), /\.mk-marco\[data-franja=acento\] \.mk-bq-cal-marca\{color:\$\{SOBRE_ACENTO\}\}/);
});

test("revisión: si un bloque no baja, la precarga no rechaza: dice cuáles fallaron", async () => {
  const fallaron = await precargarBloques(["buzon", "cinta"], (t) => (t === "buzon" ? Promise.reject(new Error("red")) : cargarBloque(t)));
  assert.deepEqual(fallaron, ["buzon"]);
});

test("revisión: un tipo del prototipo (toString, constructor) no hace lanzar al cargador", async () => {
  assert.equal(renderToStaticMarkup(h(Bloque, { tipo: "toString", datos: {} } as never)), "");
  await assert.rejects(cargarBloque("constructor"));
  assert.deepEqual(await precargarBloques(["toString", "__proto__"]), []);
});

test("revisión: el aviso de ejemplo no avisa al cerrarse, y su enlace se valida como en el front", () => {
  const avisos: string[] = [];
  avisarCierre(true, (id) => avisos.push(id), "a");
  avisarCierre(false, (id) => avisos.push(id), "b");
  assert.deepEqual(avisos, ["b"]);
  const aviso = { avisoId: "a", texto: "Hola", tono: "info" as const };
  const con = (verMas: string) => renderToStaticMarkup(h(BloqueAvisos, { datos: { aviso }, enlaces: { verMas } }));
  assert.ok(!/javascript/.test(con("javascript:alert(1)")), "un enlace javascript: no se dibuja");
  assert.ok(!/href="\/\/otro/.test(con("//otro.cl")), "dos barras llevan a otro sitio");
  assert.match(con("/demo/reservar"), /href="\/demo\/reservar"/);
  assert.match(con("https://x.cl"), /href="https:\/\/x\.cl"/);
});

test("revisión: el aviso de la licencia ISC de lucide está en THIRD_PARTY_LICENSES.md", () => {
  const t = readFileSync("THIRD_PARTY_LICENSES.md", "utf8");
  assert.match(t, /lucide/i);
  assert.match(t, /ISC/);
  assert.match(t, /Permission to use, copy, modify, and\/or distribute/);
});
