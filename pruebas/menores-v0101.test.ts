// La tanda de menores de la v0.10.1 (grupo 1: lo que se ve en la página o el panel). Anotados en los registros de las
// fases de «Un solo motor» (docs/superpowers/plans/*.registro.md).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { TEMAS, variablesDeTema } from "../src/entradas/temas";
import { contraste } from "../src/receta/lamente";
import { RESPALDO } from "../src/interfaz/tema";
import { CSS_PRECIO } from "../src/momentos/PrecioQueRueda";
import { estilosComic } from "../src/comic/estilos";

const PANEL = TEMAS.filter((t) => t.para.includes("panel"));
/** #fff → #ffffff (contraste solo lee seis cifras). */
const largo = (h: string) => (/^#[0-9a-f]{3}$/i.test(h) ? `#${[...h.slice(1)].map((x) => x + x).join("")}` : h);
const vars = (id: string) => variablesDeTema(id, { para: "panel" }) as Record<string, string>;
const def = (v: Record<string, string>, k: string) => (v[k] && v[k] !== "initial" ? v[k] : undefined);

test("menores: en los 14 temas del panel, el texto sobre el acento se lee (AA)", () => {
  const malos = PANEL.map((t) => {
    const v = vars(t.id);
    const c = contraste(largo(v["--mk-sobre-acento"]), largo(v["--mk-acento"]));
    return c >= 4.5 ? "" : `${t.id}: ${v["--mk-sobre-acento"]} sobre ${v["--mk-acento"]} da ${c.toFixed(2)}`;
  }).filter(Boolean);
  assert.deepEqual(malos, []);
});

test("menores: en los 14 temas del panel, la tinta sobre el cartel se lee (AA; sin sobre-sol, la tinta del tema)", () => {
  const malos = PANEL.map((t) => {
    const v = vars(t.id);
    const tinta = def(v, "--mk-sobre-sol") ?? v["--mk-texto"];
    const c = contraste(largo(tinta), largo(v["--mk-cartel"]));
    return c >= 4.5 ? "" : `${t.id}: ${tinta} sobre ${v["--mk-cartel"]} da ${c.toFixed(2)}`;
  }).filter(Boolean);
  assert.deepEqual(malos, []);
});

test("menores: IconoCaja, BotonPanel, BarraLateral y SubirImagen, sin sobre-sol, usan la tinta del tema (no un azul marino fijo)", () => {
  for (const p of ["IconoCaja", "BotonPanel", "BarraLateral", "SubirImagen"]) {
    const t = readFileSync(`src/interfaz/${p}.tsx`, "utf8");
    assert.ok(!/var\(--mk-sobre-sol,#10223f\)/.test(t), `${p} todavía cae a #10223f`);
    assert.match(t, /var\(--mk-sobre-sol,var\(--mk-texto/);
  }
});

test("menores: el «!» del error de un campo se distingue de su círculo rojo (3:1) en los 14 temas", () => {
  const css = readFileSync("src/interfaz/Campo.tsx", "utf8");
  // La regla va hasta el fin de la línea (adentro hay ${c("mal")}, con su propia llave).
  const regla = /\.mk-campo-error::before\{(.*)\}\n/.exec(css)?.[1] ?? "";
  assert.match(regla, /;color:var\(--mk-superficie,#fff\)/, "el «!» tiene que ir en el color de la superficie");
  const malos = PANEL.map((t) => {
    const v = vars(t.id);
    const mal = def(v, "--mk-mal") ?? RESPALDO.mal;
    const c = contraste(largo(v["--mk-superficie"]), largo(mal));
    return c >= 3 ? "" : `${t.id}: ${v["--mk-superficie"]} sobre ${mal} da ${c.toFixed(2)}`;
  }).filter(Boolean);
  assert.deepEqual(malos, []);
});

test("menores: al pasar sobre un campo con error, el borde sigue rojo (la regla de pasar no toca el error)", () => {
  const css = readFileSync("src/interfaz/Campo.tsx", "utf8");
  assert.match(css, /C\(":hover:not\(:disabled\):not\(:focus-visible\):not\(\[aria-invalid=true\]\)"\)/);
});

test("menores: Cambiar y Quitar de SubirImagen llevan la marca del botón (toman la firma del tema)", () => {
  const t = readFileSync("src/interfaz/SubirImagen.tsx", "utf8");
  const acciones = t.slice(t.indexOf('className="mk-subir-acciones"'));
  assert.equal((acciones.slice(0, 1200).match(/data-mk-adorno="boton"/g) ?? []).length, 2);
});

test("menores: la cifra que rueda no se recorta de lado (solo en vertical)", () => {
  const regla = /\.mk-m-rueda\{([^}]*)\}/.exec(CSS_PRECIO)?.[1] ?? "";
  // Primero overflow:hidden (lo que entiende un navegador viejo, como Safari < 16) y después el recorte nuevo, que gana
  // donde se entiende: sin eso, donde no hay «clip» la tira de diez cifras quedaría a la vista entera.
  assert.match(regla, /overflow:hidden;overflow-x:visible;overflow-y:clip/);
});

test("menores: la cola del globo mide lo mismo con cualquier trazo (border-box, centrada en el borde)", () => {
  const css = estilosComic();
  const cola = /\.mk-globo::after\{([^}]*)\}/.exec(css)?.[1] ?? "";
  assert.match(cola, /box-sizing:border-box/);
  assert.match(cola, /bottom:-9px/);
  assert.match(css, /\.mk-globo\[data-cola=arriba\]::after\{top:-9px/);
  assert.match(css, /\.mk-globo\[data-cola=izquierda\]::after\{left:-9px/);
  assert.match(css, /\.mk-globo\[data-cola=derecha\]::after\{right:-9px/);
});
