// Temas propios (docs/superpowers/plans/2026-11-29-temas-propios.md): el dato que arma el Estudio, revisado y armado
// como un Tema de motion-kit, y la página que lo usa. Cada prueba falló antes de su código.
import { test } from "node:test";
import assert from "node:assert/strict";
import { catalogoPropio, validarTemaPropio } from "../src/temas/propio";
import { TEMAS_CON_CAPA } from "../src/bloques/CapaTema";

const COLORES = { fondo: "#fffaf3", superficie: "#ffffff", texto: "#1f1a17", suave: "#5b524b", borde: "#e6ddd2", acento: "#9a3412", sobreAcento: "#ffffff" };
const DATO = { id: "propio-cafe-tostado", nombre: "Café tostado", base: "rock", colores: COLORES, fuente: "Fraunces", peso: 800, mayusculas: false, espaciado: "normal", radioBoton: "12px", radioTarjeta: "16px", capa: "papel" };

test("propios: el catálogo trae bases de página, letras con su archivo, capas y el contraste mínimo", () => {
  const c = catalogoPropio();
  assert.equal(c.prefijo, "propio-");
  assert.ok(c.bases.includes("clasico") && c.bases.includes("rock") && c.bases.includes("neon"));
  assert.ok(c.fuentes.some((f) => f.id === "Fraunces" && /Fraunces/.test(f.fuenteTitulo)));
  assert.deepEqual(c.capas, ["ninguna", ...TEMAS_CON_CAPA]);
  assert.equal(c.contrasteMinimo, 4.5);
});

test("propios: un dato bueno se arma como Tema: base, id, colores, letra, forma y capa", () => {
  const r = validarTemaPropio(DATO);
  assert.ok(r.ok, JSON.stringify(!r.ok && r.errores));
  if (!r.ok) return;
  assert.equal(r.tema.id, "propio-cafe-tostado");
  assert.equal(r.tema.base, "rock");
  assert.deepEqual(r.tema.para, ["pagina"]);
  assert.equal(r.tema.colores?.acento, "#9a3412");
  assert.match(r.tema.letra?.fuenteTitulo ?? "", /Fraunces/);
  assert.equal(r.tema.letra?.peso, 800);
  assert.equal(r.tema.forma?.radioBoton, "12px");
  assert.equal(r.tema.capa, "papel");
  assert.ok(r.tema.movimiento, "hereda el movimiento de su base");
});

test("propios: con base clásica, la letra y la forma propias igual quedan", () => {
  const r = validarTemaPropio({ ...DATO, base: "clasico" });
  assert.ok(r.ok);
  if (!r.ok) return;
  assert.ok(r.tema.letra && r.tema.forma);
  assert.equal(r.tema.forma?.radioBoton, "12px");
});

test("propios: lo que no vale se rechaza con errores claros", () => {
  const casos: [unknown, RegExp][] = [
    [{ ...DATO, id: "rock" }, /id/],
    [{ ...DATO, id: "propio-" + "x".repeat(200) }, /id/],
    [{ ...DATO, base: "inventado" }, /base/],
    [{ ...DATO, colores: { ...COLORES, acento: "rojo" } }, /acento/],
    [{ ...DATO, colores: { ...COLORES, texto: "#dddddd" } }, /contraste[^]*texto/],
    [{ ...DATO, fuente: "Comic Sans" }, /letra|fuente/],
    [{ ...DATO, peso: "mucho" }, /peso/],
    [{ ...DATO, radioBoton: "calc(1px)" }, /radio/],
    [{ ...DATO, capa: "fuegos" }, /capa/],
    [{ ...DATO, sobra: 1 }, /sobra/],
    [null, /dato/],
    ["texto", /dato/],
  ];
  for (const [x, error] of casos) {
    const r = validarTemaPropio(x);
    assert.equal(r.ok, false, JSON.stringify(x).slice(0, 80));
    if (!r.ok) assert.match(r.errores.join(" | "), error, JSON.stringify(x).slice(0, 80));
  }
});

test("propios: lo mínimo (id, nombre y base) también vale, y la capa «ninguna» queda", () => {
  const r = validarTemaPropio({ id: "propio-a", nombre: "A", base: "rock", capa: "ninguna" });
  assert.ok(r.ok);
  if (r.ok) assert.equal(r.tema.capa, "ninguna");
});

// ── Tarea 2: la página lo usa ────────────────────────────────────────────────────────────────────────────────────────
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Pagina, precargarPagina } from "../src/armazon/Pagina";

const DISENO = { bloques: [{ tipo: "encabezado", version: "centrado", visible: true }] };
const pagina = async (dato: Record<string, unknown>) => {
  await precargarPagina(DISENO as never);
  const r = validarTemaPropio({ ...DATO, ...dato });
  assert.ok(r.ok, JSON.stringify(!r.ok && r.errores));
  return renderToStaticMarkup(h(Pagina, { diseno: DISENO, estilo: { tema: r.ok ? r.tema : undefined }, negocio: { nombre: "Café", slug: "cafe" } } as never));
};

test("propios: la página marca la base en data-tema (hereda sus reglas) y el id propio en data-mk-tema", async () => {
  const a = await pagina({ base: "neon" });
  const art = a.slice(0, a.indexOf(">"));
  assert.match(art, /data-tema="neon"/);
  assert.match(art, /data-mk-tema="propio-cafe-tostado"/);
  assert.match(art, /--mk-acento:#9a3412/);
});

test("propios: el encabezado usa la capa elegida, o ninguna", async () => {
  assert.match(await pagina({ base: "rock", capa: "papel" }), /data-capa="papel"/);
  assert.doesNotMatch(await pagina({ base: "rock", capa: "ninguna" }), /data-capa=/);
  assert.match(await pagina({ base: "rock", capa: undefined }), /data-capa="rock"/);
});

// ── Arreglos de la revisión (Sonnet, 29-11) ──────────────────────────────────────────────────────────────────────────
import { PALETAS } from "../src/entradas/temas";
import { variablesArmazon } from "../src/armazon/TemaArmazon";

test("revisión: el texto suave también tiene que leerse sobre la superficie", () => {
  const r = validarTemaPropio({ ...DATO, colores: { ...COLORES, fondo: "#ffffff", superficie: "#e5e7eb", texto: "#111111", suave: "#6b7280" } });
  assert.equal(r.ok, false);
  if (!r.ok) assert.match(r.errores.join(" "), /suave sobre superficie/);
});

test("revisión: con colores propios, una paleta o una base de colores pasada no los pisa", () => {
  const r = validarTemaPropio(DATO);
  assert.ok(r.ok);
  if (!r.ok) return;
  const v = variablesArmazon({ tema: r.tema, paleta: PALETAS.find((p) => p.id === "clasica") }, { colores: { acento: "#00ff00" } as never });
  assert.equal(v["--mk-acento"], "#9a3412");
  assert.equal(v["--mk-fondo"], "#fffaf3");
});

import { estiloDelEquipo } from "../src/armazon/Pagina";

test("revisión: el encabezado del equipo recibe la base y los colores del tema propio", () => {
  const r = validarTemaPropio({ ...DATO, base: "neon" });
  assert.ok(r.ok);
  if (!r.ok) return;
  const e = estiloDelEquipo({ tema: r.tema }, {});
  assert.equal(e.tema, "neon");
  assert.equal(e.colores?.acento, "#9a3412");
  assert.equal(e.colores?.textoSuave, "#5b524b");
  // Un tema de la casa: lo de siempre (su id, su paleta y la base de colores del diseño).
  const rock = { tema: { id: "rock", nombre: "Rock", para: ["pagina"] } as never, paleta: { id: "noche", colores: {} as never } };
  assert.deepEqual(estiloDelEquipo(rock, { paleta: "otra", colores: { acento: "#123456" } as never }), { tema: "rock", paleta: "noche", colores: { acento: "#123456" } });
});
