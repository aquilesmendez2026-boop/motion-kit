// El armazón de la página (docs/superpowers/specs/2026-11-28-armazon-pagina-design.md): la composición, el tema, la
// barra, el pie, el botón fijo y Pagina.
import { test } from "node:test";
import assert from "node:assert/strict";
import { accionesEncabezado, bandaPortada, bloquesVisibles, botonFijo, datosBarra, filasDe, franjaDe } from "../src/armazon/componer";
import type { BloqueGuardado } from "../src/diseno";

const b = (tipo: string, extra: Partial<BloqueGuardado> = {}) => ({ tipo, version: "x", visible: true, ...extra }) as BloqueGuardado;
const NEGOCIO = { nombre: "Café", slug: "cafe", lema: "Rico", horario: "8 a 20", direccion: "Italia 1", contacto: { whatsapp: "+56912345678", correo: "a@b.cl" } };

// ── Task 1: la composición ───────────────────────────────────────────────────────────────────────────────────────────
test("componer: se dibujan los visibles con datos, en orden; el encabezado siempre; avisos aparte; la cinta con lema", () => {
  const diseno = { bloques: [b("avisos"), b("encabezado"), b("x" as never), b("precios"), b("buzon", { visible: false }), b("sellos"), b("cinta"), b("contacto"), b("ubicacion")] };
  const lista = bloquesVisibles(diseno, { precios: { datos: {} } }, NEGOCIO);
  assert.deepEqual(lista.map((x) => x.tipo), ["encabezado", "precios", "cinta", "contacto", "ubicacion"]);
  assert.equal(lista[1].version, "boton", "una versión desconocida cae a la primera");
  assert.deepEqual(bloquesVisibles(diseno, {}, { nombre: "C", slug: "c" }).map((x) => x.tipo), ["encabezado"]);
});

test("componer: las franjas alternan; cinta, ubicación tarjeta y pedidos destacado van en acento sin gastar turno", () => {
  let n = 0;
  const franjas = [b("encabezado"), b("cinta"), b("precios"), b("ubicacion", { version: "tarjeta" }), b("agenda"), b("buzon", { fondo: "acento" }), b("sellos", { fondo: "malla" as never })].map((x) => {
    const r = franjaDe(x, n);
    n = r.siguiente;
    return `${r.franja}${r.dibujo ? "+" + r.dibujo : ""}`;
  });
  assert.deepEqual(franjas, ["fondo", "acento", "superficie", "acento", "fondo", "acento", "superficie+malla"]);
});

test("componer: los bloques «junto» van de a 3 como mucho, y los fijos siempre solos", () => {
  const ids = (f: BloqueGuardado[][]) => f.map((x) => x.map((y) => y.tipo).join("+"));
  assert.deepEqual(ids(filasDe([b("precios", { junto: true }), b("agenda", { junto: true }), b("sellos", { junto: true }), b("buzon")])), ["precios+agenda+sellos", "buzon"]);
  assert.deepEqual(ids(filasDe(["a", "b", "c", "d", "e"].map((t) => b(t, { junto: true })))), ["a+b+c", "d+e"]);
  assert.deepEqual(ids(filasDe([b("encabezado", { junto: true }), b("precios")])), ["encabezado", "precios"]);
  assert.deepEqual(ids(filasDe([b("precios", { junto: true }), b("contacto")])), ["precios", "contacto"]);
  assert.deepEqual(ids(filasDe([b("encabezado")])), ["encabezado"]);
});

test("componer: la barra enlaza las secciones en el orden de la página, o el menú a medida (solo https), y su destacado", () => {
  const lista = [b("encabezado"), b("precios"), b("agenda"), b("contacto"), b("buzon")];
  const r = datosBarra({ negocio: NEGOCIO, lista, enlaces: { reservar: "/cafe/reservar", pedido: "/cafe/pedido" } });
  assert.deepEqual(r.enlaces.map((e) => `${e.texto}:${e.href}`), ["Precios:#precios", "Reservar:#agenda", "Contacto:#contacto"]);
  assert.deepEqual(r.destacado, { texto: "Reservar hora", href: "/cafe/reservar" });
  const menu = datosBarra({ negocio: { ...NEGOCIO, menu: [{ seccion: "contacto", texto: "Hablemos" }, { seccion: "sellos" }, { url: "http://x.cl", texto: "No" }, { url: "https://x.cl", texto: "Sí" }] }, lista, enlaces: {} });
  assert.deepEqual(menu.enlaces.map((e) => e.texto), ["Hablemos", "Sí"]);
  assert.equal(datosBarra({ negocio: NEGOCIO, lista: [b("encabezado"), b("pedidos")], enlaces: { pedido: "/p" } }).destacado?.texto, "Hacer pedido");
  assert.equal(datosBarra({ negocio: NEGOCIO, lista: [b("encabezado")], enlaces: {} }).destacado?.texto, "WhatsApp");
});

test("componer: los botones del encabezado (2 como mucho), la banda de la portada y el botón fijo", () => {
  const lista = [b("encabezado"), b("precios"), b("agenda")];
  const reservar = { texto: "Reservar hora", href: "/r" };
  assert.deepEqual(accionesEncabezado({ negocio: NEGOCIO, lista, reservar }).map((a) => a.texto), ["Reservar hora", "Ver precios"]);
  assert.deepEqual(accionesEncabezado({ negocio: NEGOCIO, lista: [b("encabezado")] }).map((a) => `${a.texto}:${a.externo ?? false}`), ["Escríbenos:true"]);
  assert.deepEqual(bandaPortada(NEGOCIO, { pedidos: true }).map((d) => d.titulo), ["Horario", "Dirección", "Pedidos"]);
  assert.deepEqual(bandaPortada({ nombre: "C", slug: "c" }, { reservar: true }).map((d) => d.titulo), ["Reservas"]);
  const opciones = { destacado: reservar, reservar, pedir: { texto: "Hacer pedido", href: "/p" }, whatsapp: { texto: "Escríbenos por WhatsApp", href: "https://wa.me/1", externo: true } };
  assert.equal(botonFijo(undefined, opciones)?.texto, "Reservar hora");
  assert.equal(botonFijo("pedir", opciones)?.texto, "Hacer pedido");
  assert.equal(botonFijo("whatsapp", opciones)?.texto, "Escríbenos por WhatsApp");
  assert.equal(botonFijo("ninguno", opciones), undefined);
});

// ── Task 2: el tema de la página ─────────────────────────────────────────────────────────────────────────────────────
import { readFileSync } from "node:fs";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TemaArmazon, variablesArmazon } from "../src/armazon/TemaArmazon";
import { estilosTemaArmazon } from "../src/armazon/tema-css";
import { PALETAS, TEMAS } from "../src/entradas/temas";

const tema = (id: string) => TEMAS.find((t) => t.id === id)!;
const paleta = (id: string) => PALETAS.find((p) => p.id === id)!;

test("tema: los colores salen de la paleta, y la base de colores la pisa", () => {
  const v = variablesArmazon({ tema: tema("clasico"), paleta: paleta("bosque") });
  assert.equal(v["--mk-acento"], paleta("bosque").colores.acento);
  assert.equal(variablesArmazon({ tema: tema("clasico"), paleta: paleta("bosque") }, { colores: { acento: "#123456" } })["--mk-acento"], "#123456");
  assert.equal(v["--mk-fuente-texto"], "'Inter', system-ui, sans-serif", "el texto, siempre Inter (como el front)");
  assert.equal(v["--mk-fuente-titulo"], "'Outfit', 'Inter', system-ui, sans-serif", "el clásico, con Outfit");
});

test("tema: la forma de los botones de la marca, las esquinas y los títulos del tema (rock)", () => {
  const rock = variablesArmazon({ tema: tema("rock"), paleta: paleta("rock") }, { marca: { botones: "pildora" } });
  assert.equal(rock["--mk-radio-boton"], "9999px");
  assert.equal(rock["--mk-esquina"], "0px");
  assert.equal(rock["--mk-titulo-mayusculas"], "uppercase");
  assert.equal(rock["--mk-titulo-peso"], "400");
  assert.equal(variablesArmazon({ tema: tema("rock") })["--mk-radio-boton"], "0px", "sin elegir, la del tema");
  assert.equal(variablesArmazon({ tema: tema("clasico") })["--mk-radio-boton"], "9999px");
  assert.equal(variablesArmazon({ tema: tema("clasico") })["--mk-esquina"], "initial", "el clásico deja las esquinas de siempre");
});

test("tema: el <article> lleva el tema, la paleta, la forma de los botones y mide el ancho de la página", () => {
  const a = renderToStaticMarkup(h(TemaArmazon, { estilo: { tema: tema("rock"), paleta: paleta("rock") }, marca: { botones: "dura" }, sinLetras: true }, "hola"));
  assert.match(a, /^<article[^>]*data-tema="rock"/);
  assert.match(a, /data-paleta="rock"/);
  assert.match(a, /data-botones="dura"/);
  assert.match(a, /container-type:inline-size/);
});

test("tema: el CSS del armazón solo anima opacity o transform, y no trae los datos de los temas", () => {
  const css = estilosTemaArmazon();
  for (const k of css.match(/@keyframes[^{]+\{([^@]*?\}\s*)\}/g) ?? []) {
    const props = [...k.matchAll(/([a-z-]+)\s*:/g)].map((m) => m[1]);
    assert.deepEqual(props.filter((p) => !["transform", "opacity"].includes(p)), [], k);
  }
  assert.match(css, /\[data-botones=dura\]/);
  for (const f of ["src/armazon/TemaArmazon.tsx", "src/armazon/tema-css.ts"]) assert.ok(!/temas\/datos|temas\/aplicar|entradas\/temas/.test(readFileSync(f, "utf8")), f);
});

// ── Task 3: la barra de arriba ───────────────────────────────────────────────────────────────────────────────────────
import { BarraPagina } from "../src/armazon/BarraPagina";

test("barra: los enlaces en un nav, el botón del menú cerrado, el destacado y «Mi cuenta» solo si hay", () => {
  const enlaces = [{ texto: "Precios", href: "#precios" }, { texto: "Reservar", href: "#agenda" }, { texto: "Contacto", href: "#contacto" }];
  const a = renderToStaticMarkup(h(BarraPagina, { nombre: "Café", logoUrl: "https://x/l.png", enlaces, destacado: { texto: "Reservar hora", href: "/r" }, fija: true }));
  assert.match(a, /<header[^>]*data-barra=""/);
  assert.match(a, /data-fija="true"/);
  assert.match(a, /<nav[^>]*aria-label="Secciones"/);
  assert.equal((a.match(/href="#(precios|agenda|contacto)"/g) ?? []).length, 6, "en el nav y en el menú del teléfono");
  assert.match(a, /<button[^>]*aria-expanded="false"[^>]*aria-controls="[^"]+"|aria-controls="[^"]+"[^>]*aria-expanded="false"/);
  assert.match(a, /href="\/r"[^>]*><span data-boton="">Reservar hora<\/span>/);
  assert.ok(!/Mi cuenta/.test(a));
  assert.match(renderToStaticMarkup(h(BarraPagina, { nombre: "Café", enlaces, fija: false, cuenta: "/c" })), /href="\/c"[^>]*>Mi cuenta</);
  assert.ok(!/<button/.test(renderToStaticMarkup(h(BarraPagina, { nombre: "Café", enlaces: [], fija: false }))), "sin enlaces, sin menú");
});

// ── Task 4: el pie y el botón fijo ───────────────────────────────────────────────────────────────────────────────────
import { SelloPagina } from "../src/armazon/SelloPagina";
import { BotonFijo } from "../src/armazon/BotonFijo";

test("pie: el sello con el registro, sin marca solo lo legal, y el correo del dueño para los datos", () => {
  const a = renderToStaticMarkup(h(SelloPagina, { registro: "https://lamente.cl/?ref=cafe", privacidad: "/privacidad", seguridad: "/seguridad", terminos: "/terminos", contacto: "dueno@cafe.cl", negocio: "Café" }));
  assert.match(a, /<footer[^>]*data-sello-la-mente=""/);
  assert.match(a, /href="https:\/\/lamente\.cl\/\?ref=cafe"[^>]*>Hecho con <strong>La Mente<\/strong>/);
  assert.match(a, /Por tus datos en Café, escríbele a/);
  assert.match(a, /href="mailto:dueno@cafe\.cl"/);
  assert.match(a, /href="\/privacidad"[^>]*>Privacidad</);
  const sin = renderToStaticMarkup(h(SelloPagina, { sinMarca: true, privacidad: { href: "https://lamente.cl/privacidad", nuevaPestana: true } }));
  assert.ok(!/Hecho con/.test(sin));
  assert.match(sin, /aria-label="Privacidad \(se abre en otra pestaña\)"/);
});

test("botón fijo: un enlace lleno, marcado como el fijo", () => {
  const a = renderToStaticMarkup(h(BotonFijo, { accion: { texto: "Hacer pedido", href: "/p" } }));
  assert.match(a, /data-boton-fijo=""/);
  assert.match(a, /<a[^>]*href="\/p"[^>]*data-boton="fijo"|data-boton="fijo"[^>]*href="\/p"/);
});

// ── Task 5: Pagina y precargarPagina ─────────────────────────────────────────────────────────────────────────────────
import { Pagina, precargarPagina } from "../src/armazon/Pagina";
import { EJEMPLOS } from "../src/bloques/ejemplos";

const COMIDA3 = JSON.parse(readFileSync("pruebas/casos-diseno/comida-3.json", "utf8"));
const disenoComida = (COMIDA3.diseno ?? COMIDA3) as { tema: string; paleta: string; bloques: BloqueGuardado[] };
const BLOQUES_MUESTRA = Object.fromEntries(Object.entries(EJEMPLOS).filter(([t]) => !["contacto", "ubicacion", "cinta", "encabezado"].includes(t)));
const NEGOCIO_COMPLETO = { ...NEGOCIO, nombre: "Café La Esquina", descripcion: "Café de especialidad.", direccion: "Av. Italia 1234", mapsUrl: "https://maps.google.com/?q=x", contacto: { whatsapp: "+56900000000", instagram: "cafe" } };
const ESTILO = { tema: tema("hamburgueseria"), paleta: paleta("noche") };

test("pagina: arma avisos, la barra, cada bloque visible en orden y el pie", async () => {
  await precargarPagina(disenoComida);
  const a = renderToStaticMarkup(h(Pagina, { diseno: disenoComida, estilo: ESTILO, negocio: NEGOCIO_COMPLETO, bloques: BLOQUES_MUESTRA as never, enlaces: { reservar: "/r", privacidad: "/privacidad" } }));
  assert.match(a, /<article[^>]*class="mk-armazon"/);
  assert.ok(a.indexOf('data-bloque="avisos"') < a.indexOf("data-barra"), "avisos va antes de la barra");
  const orden = [...a.matchAll(/<section[^>]*data-bloque="([a-z]+)"/g)].map((m) => m[1]);
  const esperado = disenoComida.bloques.filter((b) => b.visible && b.tipo !== "avisos").map((b) => b.tipo);
  assert.deepEqual(orden, esperado);
  assert.match(a, /Ver precios/, "los botones del encabezado");
  assert.match(a, /data-sello-la-mente=""/);
});

test("pagina: los bloques «junto» van en una fila, y el botón fijo marca la página", async () => {
  const diseno = { bloques: [b("encabezado"), b("buzon", { version: "boton", junto: true }), b("cotizaciones", { version: "boton" })], marca: { botonFijo: "whatsapp" as const } };
  await precargarPagina(diseno);
  const a = renderToStaticMarkup(h(Pagina, { diseno, estilo: ESTILO, negocio: NEGOCIO_COMPLETO, bloques: { buzon: EJEMPLOS.buzon, cotizaciones: EJEMPLOS.cotizaciones } as never }));
  assert.match(a, /data-fila=""[^>]*>(?:(?!data-fila).)*data-bloque="buzon"(?:(?!data-fila).)*data-bloque="cotizaciones"/);
  assert.match(a, /data-con-boton-fijo=""/);
  assert.match(a, /Escríbenos por WhatsApp/);
});

test("pagina: si un bloque no baja, la precarga lo dice y no rechaza", async () => {
  const fallaron = await precargarPagina(disenoComida, { cargar: (t) => (t === "precios" ? Promise.reject(new Error("red")) : Promise.resolve()) });
  assert.deepEqual(fallaron, ["precios"]);
});

// ── Task 6: los relatos y el encabezado del equipo ───────────────────────────────────────────────────────────────────
import { tieneRelatos } from "../src/armazon/Relatos";

test("relatos: solo se piden si la receta los trae, y el encabezado del equipo solo con su receta", async () => {
  const pedidos: string[] = [];
  const espias = { cargarRelatos: () => (pedidos.push("relatos"), Promise.resolve({})), cargarEncabezado: () => (pedidos.push("encabezado"), Promise.resolve({})), cargar: () => Promise.resolve() };
  await precargarPagina({ bloques: [b("encabezado")] }, espias);
  assert.deepEqual(pedidos, []);
  await precargarPagina({ bloques: [b("encabezado")], motionkit: { relatoPagina: "hilo" } }, espias);
  assert.deepEqual(pedidos, ["relatos"]);
  await precargarPagina({ bloques: [b("encabezado")], motionkit: { encabezado: { composicion: "centrada" } } }, espias);
  assert.deepEqual(pedidos, ["relatos", "encabezado"]);
  assert.equal(tieneRelatos({ relato: "pila" }), true);
  assert.equal(tieneRelatos({ encabezado: {} }), false);
});

test("relatos: con receta del encabezado, mientras carga queda el de siempre guardando su espacio", async () => {
  const diseno = { bloques: [b("encabezado", { version: "centrado" })], motionkit: { encabezado: { composicion: "centrada" } } };
  await precargarPagina(diseno, { cargarEncabezado: () => Promise.resolve({}) });
  const a = renderToStaticMarkup(h(Pagina, { diseno, estilo: ESTILO, negocio: NEGOCIO_COMPLETO }));
  assert.match(a, /data-encabezado-cargando=""/);
  assert.match(a, /data-bloque="encabezado"/);
});

test("tema: la base de colores del front (textoSuave) se lee como suave", () => {
  assert.equal(variablesArmazon({ tema: tema("clasico"), paleta: paleta("clasica") }, { colores: { textoSuave: "#123456" } as never })["--mk-suave"], "#123456");
});

// ── Task 7: el acento como color de texto llega a AA ─────────────────────────────────────────────────────────────────
import { contraste } from "../src/receta/lamente";

test("tema: el acento para texto es el acento si se lee sobre el fondo y la superficie; si no, el texto", () => {
  let cambia = 0;
  for (const p of PALETAS) {
    const v = variablesArmazon({ tema: tema("clasico"), paleta: p });
    const c = p.colores;
    const seLee = contraste(c.acento, c.fondo) >= 4.5 && contraste(c.acento, c.superficie) >= 4.5;
    assert.equal(v["--mk-acento-texto"], seLee ? c.acento : c.texto, p.id);
    if (!seLee) cambia++;
  }
  assert.ok(cambia > 0, "alguna paleta tiene un acento que no se lee como texto");
  const comun = readFileSync("src/bloques/comun.tsx", "utf8");
  assert.match(comun, /a\.mk-bq-ver\{[^}]*color:\$\{ACENTO_TEXTO\}/);
  assert.match(comun, /\.mk-bq-etiqueta\{[^}]*color:\$\{ACENTO_TEXTO\}/);
});
