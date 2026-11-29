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
