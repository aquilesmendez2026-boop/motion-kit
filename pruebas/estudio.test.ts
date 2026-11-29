// Tanda 2 de la alineación con el front (docs/superpowers/plans/2026-11-29-alineacion.md): las piezas del Estudio, del
// análisis de la fase 5 (cerebro-aquiles/lamente/ANALISIS_2026-11-28_estudio-fase5.md, sección 5). Cada prueba falló
// antes de su código.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Seccion, estilosSeccion } from "../src/interfaz/Seccion";
import { Campo, estilosCampo } from "../src/interfaz/Campo";
import { Selector } from "../src/interfaz/Selector";
import { BotonPanel, estilosBotonPanel } from "../src/interfaz/BotonPanel";
import { Pastilla } from "../src/interfaz/Pastilla";
import { TONOS, TEXTO_TONO, TONOS_OSCURO, TEXTO_TONO_OSCURO } from "../src/interfaz/tonos";
import { contraste } from "../src/receta/lamente";
import { variablesDeTema } from "../src/entradas/temas";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);

test("estudio: Seccion densa, para el inspector (menos aire y título chico)", () => {
  const a = html(h(Seccion, { titulo: "Fondo", densa: true }, "x"));
  assert.match(a, /<section[^>]*data-densa=""/);
  assert.doesNotMatch(html(h(Seccion, { titulo: "Fondo" }, "x")), /data-densa/);
  assert.match(estilosSeccion(), /\.mk-seccion\[data-densa\]\{[^}]*padding:/);
});

test("estudio: Campo y Selector chicos; Selector pasa el id; lo chico sigue en 44 px con el dedo", () => {
  const c = html(h(Campo, { etiqueta: "Título", tamano: "chico", children: (a: object) => h("input", a) } as never));
  assert.match(c, /class="mk-campo"[^>]*data-tamano="chico"|data-tamano="chico"[^>]*class="mk-campo"/);
  const s = html(h(Selector, { etiqueta: "Letra", id: "letra-titulo", tamano: "chico" }, h("option", null, "A")));
  assert.match(s, /<label for="letra-titulo"/);
  assert.match(s, /<select[^>]*id="letra-titulo"/);
  assert.match(s, /data-tamano="chico"/);
  const css = estilosCampo();
  assert.match(css, /\.mk-campo\[data-tamano=chico\]/);
  assert.match(css, /@media \(pointer:coarse\)\{[^@]*\.mk-campo\[data-tamano=chico\][^}]*min-height:44px/);
});

test("estudio: BotonPanel de ícono y fantasma, con aria-pressed y su estilo de presionado", () => {
  const a = html(h(BotonPanel, { tamano: "icono", tono: "fantasma", "aria-pressed": true, "aria-label": "Negrita" }, "B"));
  assert.match(a, /data-tamano="icono"/);
  assert.match(a, /data-tono="fantasma"/);
  assert.match(a, /aria-pressed="true"/);
  const css = estilosBotonPanel();
  assert.match(css, /\.mk-bp\[data-tamano=icono\]\{[^}]*min-width:44px/);
  assert.match(css, /\.mk-bp\[data-tono=fantasma\]\{[^}]*background:transparent/);
  assert.match(css, /\.mk-bp\[aria-pressed=true\]\{/);
});

test("estudio: Pastilla azul, y cada tono se lee AA en claro y en oscuro", () => {
  assert.ok("azul" in TONOS);
  assert.match(html(h(Pastilla, { tono: "azul" }, "Nueva")), /data-tono="azul"/);
  for (const [tono, fondo] of Object.entries(TONOS)) assert.ok(contraste(fondo, TEXTO_TONO) >= 4.5, `claro ${tono}`);
  assert.deepEqual(Object.keys(TONOS_OSCURO).sort(), Object.keys(TONOS).sort());
  for (const [tono, fondo] of Object.entries(TONOS_OSCURO)) assert.ok(contraste(fondo, TEXTO_TONO_OSCURO) >= 4.5, `oscuro ${tono}: ${contraste(fondo, TEXTO_TONO_OSCURO).toFixed(2)}`);
});

test("estudio: el oscuro de «lamente» es completo: los 7 colores, cartel, bien, mal, aviso y los estados, todos AA", () => {
  const claro = variablesDeTema("lamente", { para: "panel" }) as Record<string, string>;
  const v = variablesDeTema("lamente", { para: "panel", oscuro: true }) as Record<string, string>;
  for (const c of ["fondo", "superficie", "texto", "suave", "borde", "acento", "sobre-acento"]) assert.notEqual(v[`--mk-${c}`], claro[`--mk-${c}`], c);
  const sobre = (a: string, b: string, min = 4.5) => assert.ok(contraste(v[a], v[b]) >= min, `${a} sobre ${b}: ${contraste(v[a], v[b]).toFixed(2)}`);
  sobre("--mk-texto", "--mk-fondo");
  sobre("--mk-texto", "--mk-superficie");
  sobre("--mk-suave", "--mk-fondo");
  sobre("--mk-suave", "--mk-superficie");
  sobre("--mk-sobre-acento", "--mk-acento");
  sobre("--mk-acento", "--mk-fondo", 3);
  sobre("--mk-sobre-sol", "--mk-cartel");
  for (const x of ["--mk-bien", "--mk-mal", "--mk-aviso"]) sobre(x, "--mk-superficie");
  for (const tono of Object.keys(TONOS)) sobre("--mk-estado-texto", `--mk-estado-${tono}`);
});

test("estudio: los estados del oscuro de «lamente» son los de TONOS_OSCURO (una sola fuente de valores)", () => {
  const v = variablesDeTema("lamente", { para: "panel", oscuro: true }) as Record<string, string>;
  for (const [tono, fondo] of Object.entries(TONOS_OSCURO)) assert.equal(v[`--mk-estado-${tono}`], fondo, tono);
  assert.equal(v["--mk-estado-texto"], TEXTO_TONO_OSCURO);
});

// ── Arreglos de la revisión final (Opus, 29-11) ──────────────────────────────────────────────────────────────────────
test("revisión: Campo y Selector chicos vuelven a 16 px con el dedo (el iPhone no acerca la página)", () => {
  assert.match(estilosCampo(), /@media \(pointer:coarse\)\{[^@]*\.mk-campo\[data-tamano=chico\][^}]*font-size:16px/);
});

test("revisión: un tema claro no corta --mk-bien, --mk-aviso ni los estados (los pone el front en :root)", () => {
  for (const id of ["lamente", "cancha"]) {
    const v = variablesDeTema(id, { para: "panel" }) as Record<string, string>;
    for (const x of ["--mk-bien", "--mk-aviso", "--mk-estado-verde", "--mk-estado-texto"]) assert.ok(!(x in v), `${id} corta ${x}`);
  }
});
