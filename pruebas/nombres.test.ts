// Los nombres para mostrar del catálogo de página (cierre de «Un solo motor», punto 1): cada tipo, versión y valor de
// ajuste del catálogo tiene nombre, y los textos transcritos del front siguen iguales.
import { test } from "node:test";
import assert from "node:assert/strict";
import { AJUSTES, BLOQUES } from "../src/diseno";
import { NOMBRES_AJUSTES, NOMBRES_BLOQUES, NOMBRES_ENCABEZADO, NOMBRES_FIGURAS, NOMBRES_MARCA, NOMBRES_RELATOS, NOMBRES_VERSIONES, REGLAS_DISENO } from "../src/diseno/nombres";

const lleno = (s: unknown) => typeof s === "string" && s.trim().length > 0;

test("nombres: cada tipo de bloque del catálogo tiene nombre, y no sobra ninguno", () => {
  for (const tipo of Object.keys(BLOQUES)) assert.ok(lleno((NOMBRES_BLOQUES as Record<string, string>)[tipo]), `falta el nombre de «${tipo}»`);
  assert.deepEqual(Object.keys(NOMBRES_BLOQUES).sort(), Object.keys(BLOQUES).sort());
});

test("nombres: cada versión de cada tipo tiene nombre y frase, y no sobra ninguna", () => {
  for (const [tipo, versiones] of Object.entries(BLOQUES)) {
    const nombres = (NOMBRES_VERSIONES as Record<string, Record<string, { nombre: string; frase: string }>>)[tipo];
    assert.ok(nombres, `faltan las versiones de «${tipo}»`);
    for (const v of versiones) {
      assert.ok(lleno(nombres[v]?.nombre), `falta el nombre de ${tipo}.${v}`);
      assert.ok(lleno(nombres[v]?.frase), `falta la frase de ${tipo}.${v}`);
    }
    assert.deepEqual(Object.keys(nombres).sort(), [...versiones].sort(), `sobran o faltan versiones en «${tipo}»`);
  }
  assert.deepEqual(Object.keys(NOMBRES_VERSIONES).sort(), Object.keys(BLOQUES).sort());
});

test("nombres: cada valor de cada lista de ajustes tiene nombre, y no sobra ninguno", () => {
  for (const [ajuste, valores] of Object.entries(AJUSTES)) {
    const nombres = NOMBRES_AJUSTES[ajuste];
    assert.ok(nombres, `faltan los nombres del ajuste «${ajuste}»`);
    for (const v of valores) assert.ok(lleno(nombres[v]), `falta el nombre de ${ajuste}.${v}`);
    assert.deepEqual(Object.keys(nombres).sort(), [...valores].sort(), `sobran o faltan valores en «${ajuste}»`);
  }
  assert.deepEqual(Object.keys(NOMBRES_AJUSTES).sort(), Object.keys(AJUSTES).sort());
});

test("nombres: unos textos transcritos del front", () => {
  assert.equal(NOMBRES_BLOQUES.ubicacion, "Dirección y horario");
  assert.equal(NOMBRES_BLOQUES.cotizaciones, "Pedir presupuesto");
  assert.equal(NOMBRES_BLOQUES.envivo, "En vivo");
  assert.equal(NOMBRES_BLOQUES.registro, "Únete");
  assert.equal(NOMBRES_BLOQUES.directorio, "Directorio");
  assert.deepEqual(NOMBRES_VERSIONES.precios.carta, { nombre: "Carta", frase: "como la carta de un restorán, con línea de puntos" });
  assert.deepEqual(NOMBRES_VERSIONES.precios.boton, { nombre: "Botón", frase: "un botón «Ver precios»" });
  assert.deepEqual(NOMBRES_VERSIONES.eventos.destacado, { nombre: "Destacado", frase: "el próximo en grande y tres más abajo" });
  assert.deepEqual(NOMBRES_VERSIONES.pedidos.destacado, { nombre: "Destacado", frase: "una franja de color con «Hacer pedido» y si está abierto" });
  assert.equal(NOMBRES_VERSIONES.cinta.viva.nombre, "Con vida");
  assert.equal(NOMBRES_VERSIONES.encabezado.minimo.nombre, "Mínimo");
  assert.equal(NOMBRES_AJUSTES.fondo.acento, "Color de acento");
  assert.equal(NOMBRES_AJUSTES.efecto.barrido, "Brillo");
  assert.equal(NOMBRES_AJUSTES.alto.pantalla, "Pantalla completa");
  assert.equal(NOMBRES_AJUSTES.letras.ninguno, "Sin efecto");
  assert.deepEqual(NOMBRES_MARCA.botones.pildora, { nombre: "Píldora", etiqueta: "Botones en píldora" });
  assert.deepEqual(NOMBRES_MARCA.botonFijo.whatsapp, { nombre: "WhatsApp", etiqueta: "Botón fijo: WhatsApp" });
  assert.deepEqual(NOMBRES_ENCABEZADO.composicion.dividido, { nombre: "Dividido", detalle: "Texto a un lado y foto al otro (en celular, la foto arriba)." });
  assert.deepEqual(NOMBRES_ENCABEZADO.alto.auto, { nombre: "Lo justo" });
  assert.equal(NOMBRES_RELATOS.bloque.pila.nombre, "Cartas apiladas");
  assert.equal(NOMBRES_RELATOS.fondo.esfera.nombre, "Esfera de puntos");
  assert.equal(NOMBRES_FIGURAS.poste, "Poste de barbería");
  assert.deepEqual(REGLAS_DISENO, { maxConAjuste: 3 });
});

test("nombres: los relatos y las figuras traen nombre, y los botones de la marca, nombre y etiqueta", () => {
  for (const r of [...Object.values(NOMBRES_RELATOS.bloque), ...Object.values(NOMBRES_RELATOS.fondo)]) {
    assert.ok(lleno(r.nombre));
    assert.ok(lleno(r.detalle));
  }
  assert.equal(Object.keys(NOMBRES_RELATOS.bloque).length, 8);
  assert.equal(Object.keys(NOMBRES_RELATOS.fondo).length, 10);
  assert.equal(Object.keys(NOMBRES_FIGURAS).length, 11);
  for (const grupo of [NOMBRES_MARCA.botones, NOMBRES_MARCA.botonFijo]) for (const b of Object.values(grupo)) assert.ok(lleno(b.nombre) && lleno(b.etiqueta));
  for (const id of AJUSTES.botones) assert.ok(NOMBRES_MARCA.botones[id], `falta el botón ${id}`);
  for (const id of AJUSTES.botonFijo) assert.ok(NOMBRES_MARCA.botonFijo[id], `falta el botón fijo ${id}`);
});

// ── El contrato de nombres ───────────────────────────────────────────────────────────────────────────────────────────
import { readFileSync } from "node:fs";
import { textoContratoNombres } from "../src/diseno/contrato-nombres";

test("nombres: el contrato está al día y el índice lo lista", () => {
  assert.equal(readFileSync("contrato/nombres-motionkit.json", "utf8"), textoContratoNombres());
  const indice = JSON.parse(readFileSync("contrato/indice.json", "utf8"));
  assert.ok(indice.contratos.some((c: { archivo: string }) => c.archivo === "nombres-motionkit.json"));
});

// ── Arreglos de la revisión (Sonnet, 29-11) ──────────────────────────────────────────────────────────────────────────
import { LISTAS_RECETA } from "../src/receta/receta";

test("revisión: cada valor de cada lista del formulario del encabezado tiene nombre (el Estudio no muestra ids crudos)", () => {
  const faltan: string[] = [];
  for (const [lista, valores] of Object.entries(LISTAS_RECETA))
    for (const v of valores as readonly unknown[]) if (!lleno(NOMBRES_ENCABEZADO[lista]?.[String(v)]?.nombre)) faltan.push(`${lista}.${v}`);
  assert.deepEqual(faltan, []);
});
