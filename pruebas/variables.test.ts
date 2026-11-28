// variablesDe: las variables de un tema a partir del tema y la paleta que ya tiene quien la usa (el front, del contrato),
// sin traer los datos de motion-kit. Pedido del front (28-11, fase 4): que la página corte todo lo que hereda.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { VARIABLES_TODAS, variablesDe } from "../src/temas/variables";
import { PALETAS, TEMAS, variablesDeTema } from "../src/entradas/temas";
import { VARIABLES_TEMA } from "../src/temas/aplicar";

test("variablesDe: da lo mismo que variablesDeTema con los objetos del catálogo, en cada tema, lado y paleta", () => {
  for (const t of TEMAS)
    for (const para of t.para)
      for (const paleta of [undefined, "clasica", "bosque"]) {
        const esperado = variablesDeTema(t.id, { para, paleta });
        const lado = para === "panel" && t.panel ? t.panel : t;
        const pal = PALETAS.find((p) => p.id === paleta) ?? PALETAS.find((p) => p.id === t.paleta);
        const usada = paleta || !lado.colores ? pal : undefined;
        const r = variablesDe(t, { para, paleta: usada, cortar: VARIABLES_TEMA });
        assert.deepEqual(r, esperado, `${t.id}/${para}/${paleta}`);
      }
});

test("variablesDe: por defecto corta todo lo que una pieza puede heredar (bien, mal, aviso, estados, campos)", () => {
  const t = TEMAS.find((x) => x.id === "clasico")!;
  const r = variablesDe(t, { para: "pagina" });
  for (const v of ["--mk-bien", "--mk-mal", "--mk-aviso", "--mk-estado-texto", "--mk-estado-verde", "--mk-campo-foco", "--mk-campo-fondo", "--mk-campo-borde", "--mk-sobre-sol"]) assert.equal(r[v], "initial", v);
  for (const v of VARIABLES_TEMA) assert.ok(VARIABLES_TODAS.includes(v), `${v} falta en VARIABLES_TODAS`);
});

test("variablesDe: el módulo no importa los datos de los temas", () => {
  const t = readFileSync("src/temas/variables.ts", "utf8");
  assert.ok(!/from "\.\/datos|from "\.\/aplicar/.test(t));
});
