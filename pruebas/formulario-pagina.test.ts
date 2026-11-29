// Tanda 3 de la alineación con el front (docs/superpowers/plans/2026-11-29-alineacion.md): motion-kit/formulario, las
// piezas de formulario de las páginas internas (reservar, pedido, buzón…). motion-kit pone cómo se ven; el front, sus
// flujos y sus datos. Cada prueba falló antes de su código.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);
const F = () => import("../src/entradas/formulario");

test("formulario: la entrada trae cada pieza", async () => {
  const m = (await F()) as Record<string, unknown>;
  for (const n of ["FormularioPagina", "CampoPagina", "EntradaPagina", "TextoLargoPagina", "ElegirPagina", "BotonPagina", "CantidadPagina", "TituloPaso", "PasosPagina", "MensajePagina", "TarjetaPagina", "estilosFormulario"])
    assert.ok(m[n] !== undefined, `falta ${n}`);
});

test("formulario: CampoPagina enlaza etiqueta, ayuda y error con el control", async () => {
  const { CampoPagina, EntradaPagina } = await F();
  const a = html(h(CampoPagina, { etiqueta: "Tu nombre", ayuda: "Como te conocen", error: "Falta tu nombre", id: "nombre", children: (x: object) => h(EntradaPagina, x) } as never));
  assert.match(a, /<label[^>]*for="nombre"/);
  assert.match(a, /<input[^>]*id="nombre"/);
  assert.match(a, /aria-invalid="true"/);
  assert.match(a, /aria-describedby="nombre-ayuda nombre-error"/);
  assert.match(a, /<p[^>]*id="nombre-error"[^>]*role="alert"/);
});

test("formulario: los controles van en 16 px (el teléfono no se acerca) y con 48 px de alto", async () => {
  const { estilosFormulario } = await F();
  const css = estilosFormulario();
  assert.match(css, /\.mk-fp-control\{[^}]*font-size:16px/);
  assert.match(css, /\.mk-fp-control\{[^}]*min-height:48px/);
  assert.match(css, /\.mk-fp-boton\{[^}]*min-height:48px/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});

test("formulario: ElegirPagina es un grupo con leyenda; marca la elegida; radio o casillas; una deshabilitada no se elige", async () => {
  const { ElegirPagina } = await F();
  const opciones = [{ valor: "felicitar", etiqueta: "Felicitar" }, { valor: "reclamo", etiqueta: "Reclamo", detalle: "Te respondemos en 24 h" }, { valor: "otro", etiqueta: "Otro", deshabilitada: true }];
  const a = html(h(ElegirPagina, { leyenda: "¿Qué nos quieres contar?", nombre: "categoria", opciones, valor: "reclamo", alCambiar: () => {}, error: "Elige una" } as never));
  assert.match(a, /<fieldset[^>]*aria-describedby="[^"]*-error"/);
  assert.match(a, /<legend[^>]*>¿Qué nos quieres contar\?<\/legend>/);
  assert.equal([...a.matchAll(/type="radio"/g)].length, 3);
  assert.match(a, /<label[^>]*data-elegida=""[^>]*>[^]*?value="reclamo"/);
  assert.match(a, /value="otro"[^>]*disabled=""|disabled=""[^>]*value="otro"/);
  assert.match(a, /Te respondemos en 24 h/);
  const b = html(h(ElegirPagina, { leyenda: "Agregados", nombre: "agregados", multiple: true, como: "filas", opciones, valor: ["felicitar"], alCambiar: () => {} } as never));
  assert.equal([...b.matchAll(/type="checkbox"/g)].length, 3);
  assert.match(b, /data-como="filas"/);
});

test("formulario: BotonPagina principal, secundario o texto; cargando no se toca dos veces; con href es un enlace", async () => {
  const { BotonPagina } = await F();
  const a = html(h(BotonPagina, { cargando: true }, "Enviar"));
  assert.match(a, /<button[^>]*type="submit"|<button[^>]*type="button"/);
  assert.match(a, /aria-busy="true"/);
  assert.match(a, /aria-disabled="true"/);
  assert.match(a, /data-variante="principal"/);
  assert.match(html(h(BotonPagina, { variante: "secundario", type: "button" }, "Volver")), /data-variante="secundario"/);
  const e = html(h(BotonPagina, { href: "/cafe", variante: "texto" }, "Volver al inicio"));
  assert.match(e, /<a[^>]*href="\/cafe"[^>]*data-variante="texto"|<a[^>]*data-variante="texto"[^>]*href="\/cafe"/);
});

test("formulario: CantidadPagina dice qué suma y qué quita, anuncia el número y no pasa sus topes", async () => {
  const { CantidadPagina } = await F();
  const a = html(h(CantidadPagina, { valor: 0, min: 0, max: 3, nombre: "Café con leche", alCambiar: () => {} } as never));
  assert.match(a, /aria-label="Quitar uno de Café con leche"[^>]*aria-disabled="true"|aria-disabled="true"[^>]*aria-label="Quitar uno de Café con leche"/);
  assert.match(a, /aria-label="Agregar uno de Café con leche"/);
  assert.match(a, /aria-live="polite"[^>]*>0</);
  const b = html(h(CantidadPagina, { valor: 3, min: 0, max: 3, nombre: "Café", alCambiar: () => {} } as never));
  assert.match(b, /aria-label="Agregar uno de Café"[^>]*aria-disabled="true"|aria-disabled="true"[^>]*aria-label="Agregar uno de Café"/);
});

test("formulario: TituloPaso enfocable, PasosPagina con el paso actual, MensajePagina con su rol, TarjetaPagina", async () => {
  const { TituloPaso, PasosPagina, MensajePagina, TarjetaPagina } = await F();
  assert.match(html(h(TituloPaso, null, "Elige tu hora")), /<h2[^>]*tabindex="-1"[^>]*>Elige tu hora<\/h2>/);
  const p = html(h(PasosPagina, { actual: 2, nombres: ["Servicio", "Hora", "Tus datos"] }));
  assert.match(p, /Paso 2 de 3: Hora/);
  assert.match(p, /<li[^>]*aria-current="step"[^>]*>[^]*Hora/);
  assert.match(html(h(MensajePagina, { tono: "error" }, "No pudimos enviar")), /role="alert"/);
  assert.match(html(h(MensajePagina, { tono: "bien" }, "¡Listo!")), /role="status"/);
  assert.match(html(h(TarjetaPagina, null, "x")), /class="mk-fp-tarjeta"/);
});

test("formulario: los colores salen de la página (--mk-* con respaldo --lm-*), sin colores fijos sueltos", async () => {
  const { estilosFormulario } = await F();
  const css = estilosFormulario();
  assert.match(css, /var\(--mk-acento,var\(--lm-acento/);
  const sueltos = css.replace(/var\([^()]*(\([^()]*\))*[^()]*\)/g, "").match(/#[0-9a-f]{3,8}\b/gi) ?? [];
  assert.deepEqual(sueltos, []);
});

// ── Arreglos de la revisión final (Opus, 29-11) ──────────────────────────────────────────────────────────────────────
test("revisión: BotonPagina es «button» si no se dice (no envía el formulario sin querer); submit, si se pide", async () => {
  const { BotonPagina } = await F();
  assert.match(html(h(BotonPagina, null, "Agregar")), /<button[^>]*type="button"/);
  assert.match(html(h(BotonPagina, { type: "submit" }, "Enviar")), /<button[^>]*type="submit"/);
});

test("revisión: los bordes de campos, opciones y cantidad salen del texto (3:1), no del borde suave", async () => {
  const { estilosFormulario } = await F();
  const css = estilosFormulario();
  for (const sel of [".mk-fp-control{", ".mk-fp-opcion{", ".mk-fp-cantidad{"]) {
    const regla = css.slice(css.indexOf(sel), css.indexOf("}", css.indexOf(sel)));
    assert.match(regla, /border:2px solid color-mix\(in srgb,var\(--mk-texto/, sel);
  }
});

test("revisión: en el formulario solo se anima transform y opacity", async () => {
  const { estilosFormulario } = await F();
  for (const m of estilosFormulario().matchAll(/transition:([^;}]+)/g))
    for (const parte of m[1].split(",")) assert.match(parte.trim(), /^(none|transform|opacity)\b/, m[1]);
});

// ── Pedidos del front tras pasar sus páginas (v0.31.1) ───────────────────────────────────────────────────────────────
test("pedidos: MensajePagina pasa id, tabIndex y los demás atributos", async () => {
  const { MensajePagina } = await F();
  const a = html(h(MensajePagina, { tono: "error", id: "error-envio", tabIndex: -1, "data-prueba": "x" } as never, "No se pudo"));
  assert.match(a, /id="error-envio"/);
  assert.match(a, /tabindex="-1"/);
  assert.match(a, /data-prueba="x"/);
  assert.match(a, /role="alert"/);
});

test("pedidos: SelectorPagina es un select con el aspecto de los campos, para usar dentro de CampoPagina", async () => {
  const { SelectorPagina, CampoPagina, estilosFormulario } = (await F()) as Record<string, never>;
  const a = html(h(CampoPagina, { etiqueta: "Comuna", id: "comuna", children: (x: object) => h(SelectorPagina, x, h("option", null, "Ñuñoa")) } as never));
  assert.match(a, /<select[^>]*id="comuna"[^>]*class="mk-fp-control mk-fp-selector"|<select[^>]*class="mk-fp-control mk-fp-selector"[^>]*id="comuna"/);
  assert.match((estilosFormulario as () => string)(), /\.mk-fp-selector\{/);
});

test("pedidos: CantidadPagina acepta los nombres de sus botones", async () => {
  const { CantidadPagina } = await F();
  const a = html(h(CantidadPagina, { valor: 1, nombre: "Café", textoQuitar: "Uno menos de Café", textoAgregar: "Uno más de Café", alCambiar: () => {} } as never));
  assert.match(a, /aria-label="Uno menos de Café"/);
  assert.match(a, /aria-label="Uno más de Café"/);
});

test("pedidos: ElegirPagina con la leyenda oculta (una casilla suelta): la leyenda sigue para el lector", async () => {
  const { ElegirPagina } = await F();
  const a = html(h(ElegirPagina, { leyenda: "Acepto los términos", leyendaOculta: true, nombre: "terminos", multiple: true, opciones: [{ valor: "si", etiqueta: "Acepto los términos y condiciones" }], valor: [], alCambiar: () => {} } as never));
  assert.match(a, /<legend[^>]*data-oculta=""[^>]*>Acepto los términos<\/legend>/);
  const { estilosFormulario } = await F();
  assert.match(estilosFormulario(), /\.mk-fp-leyenda\[data-oculta\]\{[^}]*clip/);
});
