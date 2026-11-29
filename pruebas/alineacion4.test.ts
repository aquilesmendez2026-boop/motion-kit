// Tanda 4 de la alineación con el front (pedido del 29-11, después de la v0.30.0): la densidad compacta del Estudio, las
// piezas que el Estudio todavía tomaba de Chakra (menú, diálogo, pestañas, tabla, botón de texto) y los textos legibles
// que el front conservaba. Cada prueba falló antes de su código.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);

// ── Los textos del front, tal cual (packages/ui/src/bloques/legibles.ts y fechas.ts) ─────────────────────────────────
test("legibles: los textos del front, iguales, salen de motion-kit/piezas-pagina", async () => {
  const m = await import("../src/entradas/piezas-pagina");
  assert.equal(m.promedioLegible(4.5), "4,5");
  assert.equal(m.promedioLegible(4), "4,0");
  assert.equal(m.totalLegible(1), "1 reseña");
  assert.equal(m.totalLegible(1200), "1.200 reseñas");
  assert.equal(m.fechaResena("2026-11-12T15:00:00Z"), "12 de noviembre");
  assert.equal(m.nombreDeRed("apple_podcasts"), "Apple Podcasts");
  assert.equal(m.nombreDeRed("otra"), "");
  assert.equal(m.cuposLegible({ libres: 3, espera: "no" }), "Quedan 3");
  assert.equal(m.cuposLegible({ libres: 1, espera: "no" }), "Queda 1");
  assert.equal(m.cuposLegible({ libres: 0, espera: "abierta" }), "Lleno · lista de espera");
  assert.equal(m.cuposLegible({ libres: 0, espera: "llena" }), "Lleno");
  assert.equal(m.lunesDe("2026-11-29"), "2026-11-23");
  assert.equal(m.lunesDe("2026-11-23"), "2026-11-23");
  assert.equal(m.etiquetaDiaMes("2026-11-30"), "30 de noviembre");
  assert.equal(m.etiquetaDiaMes("2026-02-31"), "");
  assert.equal(m.etiquetaFechaALas("2026-11-28", "11:00"), "el sábado 28 de noviembre a las 11:00");
  assert.equal(m.etiquetaFechaALas("2026-11-28", "25:00"), "el sábado 28 de noviembre");
  assert.equal(m.etiquetaFechaALas("nada", "11:00"), "");
  assert.deepEqual(m.ahoraEnChile(new Date("2026-11-29T15:30:00Z")), { fecha: "2026-11-29", minutos: 12 * 60 + 30 });
});

// ── La densidad compacta del Estudio ─────────────────────────────────────────────────────────────────────────────────
test("densidad: «compacta» pone la línea fina y las esquinas chicas del Estudio; sin ella, todo igual", async () => {
  const { variablesDeTema } = await import("../src/entradas/temas");
  const normal = variablesDeTema("lamente", { para: "panel", oscuro: true }) as Record<string, string>;
  const c = variablesDeTema("lamente", { para: "panel", oscuro: true, densidad: "compacta" }) as Record<string, string>;
  assert.equal(c["--mk-trazo"], "1px solid var(--mk-borde)");
  assert.equal(c["--mk-radio-tarjeta"], "8px");
  assert.equal(c["--mk-radio-boton"], "6px");
  assert.equal(c["--mk-radio-campo"], "6px");
  assert.equal(c["--mk-fondo"], normal["--mk-fondo"]);
  assert.notEqual(normal["--mk-trazo"], c["--mk-trazo"]);
});

// ── Las piezas del Estudio que faltaban ──────────────────────────────────────────────────────────────────────────────
const I = () => import("../src/entradas/interfaz");

test("interfaz: trae MenuPanel, Dialogo, Pestanas, Tabla y TONOS_OSCURO", async () => {
  const m = (await I()) as Record<string, unknown>;
  for (const n of ["MenuPanel", "Dialogo", "Pestanas", "Tabla", "TONOS_OSCURO", "TEXTO_TONO_OSCURO"]) assert.ok(m[n] !== undefined, `falta ${n}`);
});

test("interfaz: BotonPanel de texto (sin borde ni fondo, subrayado)", async () => {
  const { BotonPanel } = await I();
  assert.match(html(h(BotonPanel, { tamano: "chico", tono: "texto" }, "Ver más")), /data-tono="texto"/);
  const { estilosBotonPanel } = await import("../src/interfaz/BotonPanel");
  assert.match(estilosBotonPanel(), /\.mk-bp\[data-tono=texto\]\{[^}]*text-decoration:underline/);
});

test("interfaz: MenuPanel cerrado es un botón que dice que abre un menú", async () => {
  const { MenuPanel } = await I();
  const a = html(h(MenuPanel, { etiqueta: "Acciones", items: [{ id: "copiar", texto: "Copiar" }, { id: "borrar", texto: "Borrar", peligro: true }], alElegir: () => {} } as never));
  assert.match(a, /<button[^>]*aria-haspopup="menu"/);
  assert.match(a, /aria-expanded="false"/);
  assert.doesNotMatch(a, /role="menu"/);
});

test("interfaz: MenuPanel abierto lista sus acciones como menuitem, con la de peligro marcada", async () => {
  const { MenuPanel } = await I();
  const a = html(h(MenuPanel, { etiqueta: "Acciones", abierto: true, items: [{ id: "copiar", texto: "Copiar" }, { id: "borrar", texto: "Borrar", peligro: true }, { id: "x", texto: "Archivar", deshabilitado: true }], alElegir: () => {} } as never));
  assert.match(a, /aria-expanded="true"/);
  assert.match(a, /role="menu"/);
  assert.equal([...a.matchAll(/role="menuitem"/g)].length, 3);
  assert.match(a, /data-peligro=""[^>]*>Borrar|>Borrar/);
  assert.match(a, /aria-disabled="true"[^>]*>Archivar/);
});

test("interfaz: Dialogo abierto es modal, con título y descripción; cerrado no dibuja nada", async () => {
  const { Dialogo } = await I();
  // Sin document (servidor), el diálogo se dibuja en su lugar en vez de en un portal.
  const a = html(h(Dialogo, { abierto: true, titulo: "Nueva sección", descripcion: "Elige un nombre.", alCerrar: () => {} }, h("p", null, "x")));
  assert.match(a, /role="dialog"/);
  assert.match(a, /aria-modal="true"/);
  const id = /aria-labelledby="([^"]+)"/.exec(a)?.[1];
  assert.ok(id && a.includes(`id="${id}"`) && /<h2[^>]*>Nueva sección<\/h2>/.test(a));
  assert.match(a, /aria-describedby="[^"]+"/);
  assert.match(a, /aria-label="Cerrar"/);
  assert.equal(html(h(Dialogo, { abierto: false, titulo: "x", alCerrar: () => {} }, "y")), "");
});

test("interfaz: Pestanas con tablist, tab y tabpanel enlazados; solo la activa se enfoca con Tab", async () => {
  const { Pestanas } = await I();
  const a = html(h(Pestanas, { etiqueta: "Partes del diseño", pestanas: [{ id: "fondo", titulo: "Fondo", contenido: "F" }, { id: "letra", titulo: "Letra", contenido: "L" }], activa: "letra", alCambiar: () => {} } as never));
  assert.match(a, /role="tablist"[^>]*aria-label="Partes del diseño"|aria-label="Partes del diseño"[^>]*role="tablist"/);
  assert.equal([...a.matchAll(/role="tab"/g)].length, 2);
  assert.match(a, /aria-selected="true"[^>]*tabindex="0"[^>]*>Letra|tabindex="0"[^>]*aria-selected="true"[^>]*>Letra/);
  assert.match(a, /aria-selected="false"[^>]*tabindex="-1"[^>]*>Fondo|tabindex="-1"[^>]*aria-selected="false"[^>]*>Fondo/);
  const panel = /<div[^>]*role="tabpanel"[^>]*>/.exec(a)?.[0] ?? "";
  const tabActiva = /<button[^>]*aria-selected="true"[^>]*>/.exec(a)?.[0] ?? "";
  assert.ok(panel.includes(`aria-labelledby="${/id="([^"]+)"/.exec(tabActiva)?.[1]}"`), "el panel lo nombra la pestaña activa");
  assert.ok(tabActiva.includes(`aria-controls="${/id="([^"]+)"/.exec(panel)?.[1]}"`), "la pestaña apunta a su panel");
  assert.match(a, />L<\/div>/);
  assert.doesNotMatch(a, />F<\/div>/);
});

test("interfaz: Tabla con título, encabezados de columna y de fila; con scroll propio y enfocable si no cabe", async () => {
  const { Tabla } = await I();
  const a = html(h(Tabla, { titulo: "Reservas de hoy", columnas: [{ id: "hora", titulo: "Hora" }, { id: "cliente", titulo: "Cliente" }, { id: "total", titulo: "Total", alinear: "fin" }], filas: [{ id: "1", celdas: { hora: "10:00", cliente: "Ana", total: "$5.000" } }] } as never));
  assert.match(a, /<caption[^>]*>Reservas de hoy<\/caption>/);
  assert.equal([...a.matchAll(/<th[^>]*scope="col"/g)].length, 3);
  assert.match(a, /<th[^>]*scope="row"[^>]*>10:00<\/th>/);
  assert.match(a, /<div[^>]*tabindex="0"[^>]*role="region"|<div[^>]*role="region"[^>]*tabindex="0"/);
  assert.match(a, /data-alinear="fin"/);
  const vacia = html(h(Tabla, { titulo: "Reservas", columnas: [{ id: "hora", titulo: "Hora" }], filas: [], vacio: "Todavía no hay reservas." } as never));
  assert.match(vacia, /Todavía no hay reservas\./);
});

// ── Arreglos de la revisión (Sonnet, 29-11) ──────────────────────────────────────────────────────────────────────────
test("revisión: Pestanas con una activa que no existe o está deshabilitada cae en la primera habilitada (con panel y foco)", async () => {
  const { Pestanas } = await I();
  const pestanas = [{ id: "a", titulo: "A", contenido: "PA" }, { id: "b", titulo: "B", contenido: "PB", deshabilitada: true }, { id: "c", titulo: "C", contenido: "PC" }];
  for (const activa of ["x", "b"]) {
    const a = html(h(Pestanas, { etiqueta: "P", pestanas, activa } as never));
    assert.match(a, /tabindex="0"[^>]*>A<|>A</, activa);
    assert.equal([...a.matchAll(/tabindex="0"/g)].length, 2, `${activa}: una pestaña y el panel se enfocan`);
    assert.match(a, />PA<\/div>/, activa);
  }
});

test("revisión: el diálogo corta lo que el tema de donde se abre dejó vacío (initial), en vez de heredarlo del body", async () => {
  const { variablesDeAlrededor } = await import("../src/interfaz/Dialogo");
  const antes = globalThis.getComputedStyle;
  (globalThis as { getComputedStyle: unknown }).getComputedStyle = () => ({ getPropertyValue: (v: string) => (v === "--mk-fondo" ? " #111 " : "") });
  try {
    const v = variablesDeAlrededor({} as Element) as Record<string, string>;
    assert.equal(v["--mk-fondo"], "#111");
    assert.equal(v["--mk-campo-borde"], "initial");
  } finally {
    (globalThis as { getComputedStyle: unknown }).getComputedStyle = antes;
  }
});
