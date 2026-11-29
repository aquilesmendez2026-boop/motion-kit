// Los pedidos del front sobre el armazón (28-11): los atributos del encabezado, los cargadores que las pruebas cambian
// y la entrada liviana de las páginas internas. Cada prueba falló antes de su arreglo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as armazon from "../src/entradas/armazon";
import { PALETAS, TEMAS } from "../src/entradas/temas";
import type { BloqueGuardado } from "../src/diseno";

const b = (tipo: string, extra: Partial<BloqueGuardado> = {}) => ({ tipo, version: "centrado", visible: true, ...extra }) as BloqueGuardado;
const NEGOCIO = { nombre: "Café", slug: "cafe" };
const ESTILO = { tema: TEMAS.find((t) => t.id === "clasico")!, paleta: PALETAS.find((p) => p.id === "clasica") };
const SOPORTE = { "data-soporte": "pagina.encabezado" };

test("front: los atributos del encabezado llegan a su sección", async () => {
  await armazon.precargarPagina({ bloques: [b("encabezado")] });
  const a = renderToStaticMarkup(h(armazon.Pagina, { diseno: { bloques: [b("encabezado")] }, estilo: ESTILO, negocio: NEGOCIO, atributosEncabezado: SOPORTE } as never));
  assert.match(a, /<section[^>]*data-soporte="pagina\.encabezado"[^>]*data-bloque="encabezado"|<section[^>]*data-bloque="encabezado"[^>]*data-soporte="pagina\.encabezado"/);
});

test("front: con receta del equipo, mientras carga, el de siempre lleva los atributos", async () => {
  const diseno = { bloques: [b("encabezado")], motionkit: { encabezado: { composicion: "centrada" } } };
  await armazon.precargarPagina(diseno, { cargarEncabezado: () => Promise.resolve({}) });
  const a = renderToStaticMarkup(h(armazon.Pagina, { diseno, estilo: ESTILO, negocio: NEGOCIO, atributosEncabezado: SOPORTE } as never));
  assert.match(a, /data-encabezado-cargando=""/);
  assert.match(a, /data-soporte="pagina\.encabezado"/);
});

test("front: los cargadores de los relatos y del encabezado del equipo se exportan como contextos", () => {
  const { CargarRelatosArmazon, CargarEncabezadoArmazon, ESPERA_RELATOS_MS } = armazon as unknown as Record<string, { Provider?: unknown } | number>;
  assert.ok((CargarRelatosArmazon as { Provider?: unknown })?.Provider, "CargarRelatosArmazon");
  assert.ok((CargarEncabezadoArmazon as { Provider?: unknown })?.Provider, "CargarEncabezadoArmazon");
  assert.equal(ESPERA_RELATOS_MS, 2500);
});

// ── Tarea 2: la entrada liviana de las páginas internas (motion-kit/armazon-interna) ────────────────────────────────
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import * as interna from "../src/entradas/armazon-interna";

const BARRA = { nombre: "Café", enlaces: [{ texto: "Precios", href: "/cafe#precios" }], cuenta: "/cafe/cuenta" };
const PIE = { registro: "https://panel/registro?ref=cafe", privacidad: "/privacidad" };
const dibujar = (props: Record<string, unknown>) => renderToStaticMarkup(h(interna.PaginaInterna, { estilo: ESTILO, ...props } as never, h("main", { id: "contenido" }, "Reserva tu hora")));

test("interna: barra, hijos y pie en orden, dentro del tema", () => {
  const a = dibujar({ barra: BARRA, pie: PIE, pantallaCompleta: true });
  const tema = a.slice(0, a.indexOf(">"));
  assert.match(tema, /^<article[^>]*class="mk-armazon"/);
  assert.match(tema, /data-pagina-interna=""/);
  assert.match(a, /data-pantalla-completa=""/);
  const [barra, main, pie] = [a.indexOf("<header"), a.indexOf('<main id="contenido"'), a.indexOf("<footer")];
  assert.ok(barra > 0 && barra < main && main < pie, `orden: ${barra} ${main} ${pie}`);
  assert.match(a, /<header[^>]*data-fija="true"/);
});

test("interna: sin barra ni pie, solo el tema y los hijos", () => {
  const a = dibujar({});
  assert.doesNotMatch(a, /<header|<footer/);
  assert.match(a, /<main id="contenido">Reserva tu hora<\/main>/);
});

test("interna: barra.fija pisa a pantallaCompleta", () => {
  assert.match(dibujar({ barra: { ...BARRA, fija: false }, pantallaCompleta: true }), /<header[^>]*data-fija="false"/);
  assert.match(dibujar({ barra: BARRA }), /<header[^>]*data-fija="false"/);
});

test("interna: la entrada trae el tema, la barra y el pie sueltos", () => {
  for (const k of ["PaginaInterna", "TemaArmazon", "variablesArmazon", "BOTONES", "BarraPagina", "TEXTOS_BARRA", "SelloPagina", "TEXTOS_SELLO"]) assert.ok(k in interna, k);
});

/** Los archivos de src que importa (fijo, no con import()) un archivo, y lo que importan ellos. */
function importados(desde: string, vistos = new Set<string>()): Set<string> {
  if (vistos.has(desde)) return vistos;
  vistos.add(desde);
  const texto = readFileSync(desde, "utf8").replace(/import\(\s*["'][^"']+["']\s*\)/g, "");
  for (const [linea, ruta] of texto.matchAll(/(?:import|export)\s[^;]*?from\s+["'](\.[^"']+)["']/g)) {
    if (/^(import|export)\s+type\s/.test(linea)) continue;
    const base = join(dirname(desde), ruta);
    const archivo = [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts")].find((f) => existsSync(f) && statSync(f).isFile());
    if (archivo && !/\.d\.ts$/.test(archivo)) importados(archivo, vistos);
  }
  return vistos;
}

// Ni siquiera de paso: el build junta en un pedazo lo que importan las mismas entradas, y un import que no se usa igual
// cuenta (pasó: los colores quedaron con el contrato y la página interna bajaba 13 KB de más).
test("interna: la entrada no trae Pagina, los bloques, la composición ni el contrato de la página", () => {
  const archivos = [...importados("src/entradas/armazon-interna.ts")];
  for (const pesado of ["src/armazon/Pagina.tsx", "src/armazon/componer.ts", "src/bloques/Bloque.tsx", "src/armazon/Relatos.tsx", "src/bloques/comun.tsx", "src/diseno/index.ts", "src/diseno/datos.ts", "src/pagina/marco-css.ts"]) assert.ok(!archivos.includes(pesado), `${pesado} (${archivos.join(", ")})`);
  assert.ok(archivos.includes("src/armazon/BarraPagina.tsx"));
});

// ── Pedidos del front del 29-11: destacadosDe suelto y cargarLetra en las entradas del armazón ──────────────────────
import { cargarLetra as cargarLetraTemas } from "../src/temas/letras";
import * as carta from "../src/entradas/carta";

test("front 29-11: destacadosDe vive solo (sin el componente) y sale también de motion-kit/armazon", () => {
  const archivos = [...importados("src/bloques/carta/destacados.ts")];
  assert.ok(!archivos.some((f) => /LoMasPedido|usar-estilos|carta-css/.test(f)), archivos.join(", "));
  assert.equal((armazon as Record<string, unknown>).destacadosDe, carta.destacadosDe);
  const lista = { listaId: "l1", formato: "lista", titulo: "x", orden: 0, activa: true, animacion: "ninguna", icono: "cafe", iconoTitulo: "cafe", grupos: [{ nombre: "g", items: [{ nombre: "Café", precio: "$1", fotoUrl: "f.jpg", ficha: { etiquetas: ["recomendado"] } }, { nombre: "Sin foto", ficha: { etiquetas: ["recomendado"] } }] }] };
  assert.deepEqual(carta.destacadosDe([lista as never]), [{ nombre: "Café", precio: "$1", fotoUrl: "f.jpg", listaId: "l1" }]);
});

test("front 29-11: cargarLetra sale de armazon-interna y armazon, y es la misma que usa el tema", () => {
  assert.equal((interna as Record<string, unknown>).cargarLetra, cargarLetraTemas);
  assert.equal((armazon as Record<string, unknown>).cargarLetra, cargarLetraTemas);
});
