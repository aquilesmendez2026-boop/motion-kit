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
