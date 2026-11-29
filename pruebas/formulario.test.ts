// El formulario de la receta del encabezado en su contrato (cierre de «Un solo motor», punto 2).
import { test } from "node:test";
import assert from "node:assert/strict";
import { CAMPOS_RECETA, LISTAS_RECETA, TOPES_RECETA } from "../src/receta/receta";
import { contratoEncabezado } from "../src/receta/contrato";

test("formulario: cada campo de la receta está, con grupo, nombre y tipo; sus listas y topes existen", () => {
  const c = contratoEncabezado() as unknown as { formulario?: { campo: string; grupo: string; nombre: string; tipo: string; lista?: string; tope?: string }[]; grupos?: Record<string, string> };
  assert.ok(c.formulario, "el contrato trae formulario");
  assert.deepEqual(c.formulario!.map((x) => x.campo).sort(), [...CAMPOS_RECETA].sort());
  for (const x of c.formulario!) {
    assert.ok(x.nombre && x.tipo && c.grupos?.[x.grupo], x.campo);
    if (x.lista) assert.ok(x.lista in LISTAS_RECETA, `${x.campo}: lista ${x.lista}`);
    if (x.tope) assert.ok(x.tope in TOPES_RECETA, `${x.campo}: tope ${x.tope}`);
  }
  for (const l of ["luz", "mover", "ahorro", "forma"]) assert.ok(c.formulario!.some((x) => x.lista === l), `la lista ${l} se ofrece`);
});

test("revisión: «iman» aparta las letras del título, no mueve los botones", () => {
  const c = contratoEncabezado() as unknown as { formulario: { campo: string; grupo: string; nombre: string; detalle?: string }[] };
  const iman = c.formulario.find((x) => x.campo === "iman")!;
  assert.equal(iman.grupo, "textos");
  assert.equal(iman.nombre, "Letras con imán");
  assert.match(iman.detalle ?? "", /letras del título/);
});
