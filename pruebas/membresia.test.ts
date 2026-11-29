// Membresía: precios «plan» (docs/superpowers/plans/2026-11-29-membresia.md). Cada prueba falló antes de su código.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BLOQUES } from "../src/diseno";
import { BloquePrecios } from "../src/bloques/BloquePrecios";
import { beneficiosDe, partirPrecio } from "../src/bloques/PreciosPlan";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);
const BASE = { orden: 0, activa: true, animacion: "ninguna", icono: "estrella", iconoTitulo: "estrella" };
const PLANES = {
  ...BASE,
  formato: "lista",
  titulo: "Membresías",
  grupos: [
    {
      nombre: "Planes",
      items: [
        { nombre: "Mensual", precio: "$4.990 / mes", descripcion: "Episodios sin avisos\nDescargas · Sorteos exclusivos" },
        { nombre: "Anual", precio: "$49.900/año", descripcion: "Todo lo del mensual; Dos meses gratis", ficha: { etiquetas: ["recomendado"] } },
        { nombre: "Fundador", precio: "$99.000", agotado: true },
      ],
    },
  ],
};
const precios = (listas: unknown[]) => html(h(BloquePrecios, { franja: "fondo", version: "plan", datos: { listas }, enlaces: { precios: "/p", lista: (id: string) => `/p/${id}` } } as never));

test("membresía: el contrato suma plan al final de precios", () => {
  assert.equal(BLOQUES.precios[BLOQUES.precios.length - 1], "plan");
});

test("membresía: partirPrecio separa el monto del período", () => {
  assert.deepEqual(partirPrecio("$4.990 / mes"), { monto: "$4.990", periodo: "mes" });
  assert.deepEqual(partirPrecio("$49.900/año"), { monto: "$49.900", periodo: "año" });
  assert.deepEqual(partirPrecio("$99.000"), { monto: "$99.000" });
  assert.deepEqual(partirPrecio("$1 / mes / persona"), { monto: "$1", periodo: "mes / persona" });
  assert.deepEqual(partirPrecio(undefined), { monto: "" });
});

test("membresía: beneficiosDe separa por línea, · y ;", () => {
  assert.deepEqual(beneficiosDe("A\nB · C; D"), ["A", "B", "C", "D"]);
  assert.deepEqual(beneficiosDe("\n  \n"), []);
  assert.deepEqual(beneficiosDe(undefined), []);
});

test("membresía: una tarjeta por plan, con monto, período, beneficios y «Elegir»", () => {
  const a = precios([{ listaId: "m", titulo: "Membresías", formato: "lista", completa: PLANES }]);
  assert.match(a, /data-version="plan"/);
  assert.equal([...a.matchAll(/data-plan=""/g)].length, 3);
  assert.match(a, /<h3[^>]*>Mensual<\/h3>[^]*\$4\.990[^]*mes/);
  assert.match(a, /<li[^>]*>[^]*Episodios sin avisos/);
  assert.equal([...a.slice(0, a.indexOf("Anual")).matchAll(/<li/g)].length, 3);
  assert.match(a, /<a[^>]*href="\/p\/m"[^>]*>[^]*Elegir/);
});

test("membresía: el recomendado se marca y el agotado no tiene botón", () => {
  const a = precios([{ listaId: "m", titulo: "Membresías", formato: "lista", completa: PLANES }]);
  assert.match(a, /data-recomendado=""[^]*Recomendado[^]*Anual/);
  const fundador = a.slice(a.indexOf("Fundador"));
  assert.match(fundador, /Sin cupos/);
  assert.doesNotMatch(fundador.slice(0, fundador.indexOf("</article>")), /<a /);
});

test("membresía: sin completa o con una tabla, la lista va como enlace", () => {
  const a = precios([
    { listaId: "x", titulo: "Otras", formato: "lista" },
    { listaId: "t", titulo: "Tabla", formato: "tabla", completa: { ...BASE, formato: "tabla", titulo: "Tabla", columnas: ["A"], filas: [] } },
  ]);
  assert.doesNotMatch(a, /data-plan/);
  assert.match(a, /href="\/p\/x"[^]*Otras/);
  assert.match(a, /href="\/p\/t"[^]*Tabla/);
});

// ── Arreglos de la revisión (Sonnet, 29-11) ──────────────────────────────────────────────────────────────────────────
import { estilosPlan } from "../src/bloques/PreciosPlan";
import { EJEMPLOS } from "../src/bloques/ejemplos";

test("revisión: cada «Elegir» dice de qué plan es (el lector no oye «Elegir, Elegir, Elegir»)", () => {
  const a = precios([{ listaId: "m", titulo: "Membresías", formato: "lista", completa: PLANES }]);
  const textos = [...a.matchAll(/<a [^>]*href="\/p\/m"[^>]*>([^]*?)<\/a>/g)].map((m) => m[1].replace(/<[^>]+>/g, "").trim());
  assert.deepEqual(textos, ["Elegir Mensual", "Elegir Anual"]);
});

test("revisión: el ejemplo de precios trae planes con período, beneficios y un recomendado", () => {
  const listas = (EJEMPLOS.precios.datos as { listas: { completa?: { grupos?: { items: { precio?: string; descripcion?: string; ficha?: { etiquetas?: string[] } }[] }[] } }[] }).listas;
  const items = listas.flatMap((l) => l.completa?.grupos ?? []).flatMap((g) => g.items);
  assert.ok(items.some((i) => i.precio?.includes("/") && i.descripcion && i.ficha?.etiquetas?.includes("recomendado")));
});

test("revisión: en la franja de acento el recomendado y el botón se ven", () => {
  const c = estilosPlan();
  assert.match(c, /\.mk-marco\[data-franja=acento\] \.mk-bq-plan\[data-recomendado\]\{[^}]*border-color:var\(--mk-sobre-acento/);
  assert.match(c, /\.mk-marco\[data-franja=acento\] \.mk-bq-plan-marca\{[^}]*color:var\(--mk-sobre-acento/);
  assert.match(precios([{ listaId: "m", titulo: "M", formato: "lista", completa: PLANES }]), /<a[^>]*class="mk-bq-boton"[^>]*data-invertir=""/);
});
