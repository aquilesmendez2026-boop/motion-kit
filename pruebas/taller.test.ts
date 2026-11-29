// El estado del taller de bloques (#taller): la dirección, el contrato y el diseño que se dibuja.
import { test } from "node:test";
import assert from "node:assert/strict";
import { POR_DEFECTO, type BloqueGuardado } from "../src/diseno";
import { cambiar, disenoDelTaller, escribirEstado, leerEstado } from "../demo/taller/estado";

const BASE = POR_DEFECTO as unknown as { bloques: BloqueGuardado[] };
const de = (q: string, tipo: string) => disenoDelTaller(leerEstado(q), BASE).bloques.find((b) => b.tipo === tipo)!;

test("taller: la dirección va y vuelve igual", () => {
  const q = "tema=rock&ancho=telefono&b=precios&m.botones=neon&precios.version=mosaico&precios.fondo=acento";
  assert.equal(escribirEstado(leerEstado(q)), q);
  assert.equal(escribirEstado(leerEstado("")), "");
});

test("taller: lo que no está en el contrato se descarta", () => {
  const e = leerEstado("precios.version=nada&precios.fondo=lava&m.aire=enorme&zapato.version=x");
  assert.deepEqual(e.cambios, {});
  assert.deepEqual(e.marca, {});
});

test("taller: el diseño lleva los cambios", () => {
  const q = "tema=rock&m.botones=neon&precios.version=mosaico&precios.fondo=acento&buzon.visible=0";
  assert.equal(de(q, "precios").version, "mosaico");
  assert.equal(de(q, "precios").fondo, "acento");
  assert.equal(de(q, "buzon").visible, false);
  const d = disenoDelTaller(leerEstado(q), BASE);
  assert.equal(d.tema, "rock");
  assert.equal(d.marca?.botones, "neon");
});

test("taller: el encabezado no se esconde y un fijo no va junto", () => {
  const q = "encabezado.visible=0&contacto.junto=1";
  assert.deepEqual(de(q, "encabezado"), de("", "encabezado"));
  assert.deepEqual(de(q, "contacto"), de("", "contacto"));
  assert.deepEqual(leerEstado(q).cambios, {});
});

test("taller: cambiar con undefined vuelve a lo de siempre", () => {
  const e = leerEstado("precios.fondo=acento&precios.version=mosaico");
  const sinFondo = cambiar(e, "precios", "fondo", undefined);
  assert.deepEqual(sinFondo.cambios, { precios: { version: "mosaico" } });
  assert.deepEqual(cambiar(sinFondo, "precios", "version", undefined).cambios, {});
  assert.deepEqual(cambiar(e, "precios", "fondo", "foto").cambios.precios?.fondo, "foto");
});

test("revisión: claves del prototipo en la dirección no rompen nada", () => {
  const e = leerEstado("m.constructor=x&m.toString=x&constructor.version=x&__proto__.fondo=acento");
  assert.deepEqual(e.marca, {});
  assert.deepEqual(e.cambios, {});
});
