// La carta de precios en motion-kit (motion-kit/carta): la página /precios/<lista> y la vista del editor del panel.
// Se dibuja con renderToStaticMarkup, como los bloques (pruebas/bloques.test.ts). No es un bloque de la página: es su
// propia pieza.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  CartaConEstilo,
  CargarMomentosBloques,
  ESTILOS_CARTA,
  FichaProducto,
  ICONOS_PRECIOS,
  LISTA_CARTA,
  LISTA_LARGA,
  LISTA_TABLA,
  LoMasPedido,
  PreciosLista,
  destacadosDe,
  fichaVacia,
  trazoDe,
} from "../src/entradas/carta";
import { estilosCarta } from "../src/bloques/carta/carta-css";
import type { EstiloCarta, ListaPrecios } from "../src/entradas/carta";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);
/** Sin motion-kit/momentos (no carga): el libro se ve con su respaldo, como en una prueba. */
const sinMomentos = (el: Parameters<typeof renderToStaticMarkup>[0]) => html(h(CargarMomentosBloques.Provider, { value: () => Promise.reject(new Error("no")) }, el));
const cuenta = (texto: string, parte: string | RegExp) => texto.split(parte).length - 1;
const ESTILOS = ESTILOS_CARTA.filter((e) => e !== "clasica") as Exclude<EstiloCarta, "clasica">[];
const lista = (estilo?: EstiloCarta): ListaPrecios => ({ ...LISTA_CARTA, ...(estilo ? { estilo } : {}) });

test("carta: la clásica dibuja cada grupo con sus platos, precios y puntos", () => {
  const a = html(h(PreciosLista, { lista: lista() }));
  assert.equal(cuenta(a, "data-grupo="), 3);
  assert.match(a, /<h2[^>]*>Cafés<\/h2>/);
  for (const n of ["Espresso", "Capuchino", "Sándwich de ave y palta", "Galleta de avena"]) assert.match(a, new RegExp(n));
  assert.match(a, /\$3\.200/);
  assert.match(a, /data-descripcion=""[^>]*>Doble, de tueste medio/);
  assert.match(a, /data-columnas="grupos"/);
  assert.ok(!/data-estilo-carta/.test(a), "la clásica no es un estilo de «Carta con fotos»");
});

test("carta: «clasica» y sin estilo dibujan lo mismo; cada otro estilo pasa por CartaConEstilo", () => {
  assert.equal(html(h(PreciosLista, { lista: lista("clasica") })), html(h(PreciosLista, { lista: lista() })));
  for (const e of ESTILOS) {
    const a = sinMomentos(h(PreciosLista, { lista: lista(e) }));
    assert.match(a, new RegExp(`data-estilo-carta="${e}"`), e);
  }
});

test("carta: cada estilo dibuja sus grupos y platos con nombre y precio", () => {
  for (const e of ESTILOS) {
    const a = sinMomentos(h(CartaConEstilo, { lista: lista(e), estilo: e }));
    for (const n of ["Espresso", "Capuchino", "Torta de zanahoria"]) assert.match(a, new RegExp(n), `${e}: ${n}`);
    assert.match(a, /\$3\.800/, `${e}: precio`);
    assert.ok(!/undefined|\[object/.test(a), `${e}: sin undefined`);
  }
});

test("carta: fotos, fila y carrusel dibujan una tarjeta o un plato por ítem y la foto con su texto alternativo", () => {
  const total = LISTA_CARTA.grupos!.reduce((t, g) => t + g.items.length, 0);
  const fotos = html(h(CartaConEstilo, { lista: lista("fotos"), estilo: "fotos" }));
  assert.equal(cuenta(fotos, "data-tarjeta=\"\""), total);
  assert.match(fotos, /<img[^>]*alt="Espresso"[^>]*data-foto-plato/);
  assert.match(fotos, /loading="lazy"/);
  const fila = html(h(CartaConEstilo, { lista: lista("fila"), estilo: "fila" }));
  assert.equal(cuenta(fila, "<li"), total);
  const carrusel = html(h(CartaConEstilo, { lista: lista("carrusel"), estilo: "carrusel" }));
  assert.equal(cuenta(carrusel, "data-tarjeta=\"\""), total);
  assert.match(carrusel, /<ul[^>]*aria-label="Cafés"/);
});

test("carta: los platos sin foto muestran el ícono de la lista, escondido para el lector", () => {
  const a = html(h(CartaConEstilo, { lista: lista("fotos"), estilo: "fotos" }));
  // «Galleta de avena» no tiene foto: un recuadro con el ícono del café.
  assert.match(a, /<div[^>]*aria-hidden="true"[^>]*><svg/);
  assert.equal(cuenta(a, "<img"), LISTA_CARTA.grupos!.flatMap((g) => g.items).filter((i) => i.fotoUrl).length);
});

test("carta: la revista pone los recomendados grandes arriba (hasta 3) y el resto en lista", () => {
  const a = html(h(CartaConEstilo, { lista: lista("revista"), estilo: "revista" }));
  assert.equal(cuenta(a, "data-destacado"), 3, "hay 4 recomendados con foto: salen 3");
  assert.match(a, /La de la casa/);
  assert.match(a, /aria-label="Recomendados"/);
  // Los destacados no se repiten en el resto.
  assert.equal(cuenta(a, /mk-ca-dest-nombre">Capuchino</), 1);
  assert.equal(cuenta(a, /mk-ca-det-nom">Capuchino</), 0);
  const sin: ListaPrecios = { ...LISTA_CARTA, grupos: [{ nombre: "Cafés", items: [{ nombre: "Espresso", precio: "$2.200" }] }] };
  assert.ok(!/data-destacado/.test(html(h(CartaConEstilo, { lista: sin, estilo: "revista" }))), "sin recomendados no hay destacados");
});

test("carta: la pizarra es una pizarra, sin fotos, con la ficha y la estrella de los recomendados", () => {
  const a = html(h(CartaConEstilo, { lista: lista("pizarra"), estilo: "pizarra" }));
  assert.match(a, /data-pizarra/);
  assert.ok(!/<img/.test(a), "sin fotos");
  assert.match(a, /\(recomendado\)/, "la estrella tiene su texto para el lector");
  assert.match(a, /Contiene: gluten/);
  assert.match(a, /mk-ca-tiza/);
});

test("carta: el libro se ve con su respaldo (la fila) mientras motion-kit/momentos no carga, y es de lectura", () => {
  const a = sinMomentos(h(CartaConEstilo, { lista: lista("libro"), estilo: "libro" }));
  assert.match(a, /data-estilo-carta="libro"/);
  assert.match(a, /data-estilo-carta="fila"/);
  assert.match(a, /Capuchino/);
  // En el editor, el libro cae en la fila (se tiene que poder tocar cada plato).
  const editor = sinMomentos(h(CartaConEstilo, { lista: lista("libro"), estilo: "libro", onElegir: () => {} }));
  assert.ok(!/data-estilo-carta="fila"/.test(editor) || /aria-pressed/.test(editor));
  assert.match(editor, /data-plato="0-1"/);
});

test("carta: el formato tabla dibuja columnas, filas y «—» en la celda que falta", () => {
  const a = html(h(PreciosLista, { lista: LISTA_TABLA }));
  assert.equal(cuenta(a, /<th[\s>/]/), 4, "la esquina vacía y tres columnas");
  for (const c of ["Chico", "Mediano", "Grande"]) assert.match(a, new RegExp(`<th[^>]*>${c}</th>`));
  assert.equal(cuenta(a, "data-fila="), 3);
  assert.match(a, /<td[^>]*>—<\/td>/);
  assert.match(a, /min-width:440px/, "ancho mínimo para correrse de lado dentro de su caja");
  assert.match(a, /<svg aria-hidden="true"/);
  // Sin columnas, nada.
  assert.equal(html(h(PreciosLista, { lista: { ...LISTA_TABLA, columnas: [] } })), "");
  // Una tabla no usa los estilos de la carta, aunque traiga uno.
  assert.ok(!/data-estilo-carta/.test(html(h(PreciosLista, { lista: { ...LISTA_TABLA, estilo: "fotos" } }))));
});

test("carta: un producto agotado lleva su «Agotado» en texto en cada estilo", () => {
  const agotados = LISTA_CARTA.grupos!.flatMap((g) => g.items).filter((i) => i.agotado).length;
  assert.equal(agotados, 1);
  assert.equal(cuenta(html(h(PreciosLista, { lista: lista() })), "data-agotado"), 1, "clásica");
  for (const e of ESTILOS) assert.equal(cuenta(sinMomentos(h(CartaConEstilo, { lista: lista(e), estilo: e })), "data-agotado"), 1, e);
  assert.match(html(h(PreciosLista, { lista: lista() })), /data-agotado[^>]*>Agotado</);
});

test("carta: la ficha dibuja picante, etiquetas, minutos, ingredientes y alérgenos (con «Información del local»)", () => {
  const a = html(h(FichaProducto, { ficha: { picante: "picante", etiquetas: ["vegano", "sin_gluten"], alergenos: ["gluten", "frutos_secos"], minutos: 12, ingredientes: ["Pan", "palta"] } }));
  assert.match(a, /data-ficha/);
  assert.match(a, /Muy picante/);
  assert.match(a, /Vegano/);
  assert.match(a, /Sin gluten/);
  assert.match(a, /12 min/);
  assert.equal(cuenta(a, "<svg"), 3 + 1 + 1 + 1, "tres llamas, vegano, sin gluten y el reloj");
  assert.ok(!/<svg[^>]*>/.test(a.replace(/<svg aria-hidden="true"/g, "")), "todos los íconos van escondidos para el lector");
  assert.match(a, /data-ingredientes[^>]*>Lleva: Pan, palta\./);
  assert.match(a, /Contiene: gluten, frutos secos\./);
  assert.match(a, /Información del local/);
  assert.equal(cuenta(html(h(FichaProducto, { ficha: { picante: "suave" } })), "<svg"), 1, "pica suave: una llama");
  assert.equal(cuenta(html(h(FichaProducto, { ficha: { picante: "medio" } })), "<svg"), 2, "pica medio: dos");
});

test("carta: una ficha vacía o sin ficha no dibuja nada", () => {
  assert.equal(html(h(FichaProducto, {})), "");
  assert.equal(html(h(FichaProducto, { ficha: {} })), "");
  assert.equal(html(h(FichaProducto, { ficha: { etiquetas: [], alergenos: [], ingredientes: [] } })), "");
  assert.ok(fichaVacia(undefined) && fichaVacia({}) && !fichaVacia({ minutos: 5 }));
});

test("carta: los ingredientes salen como subtítulo del plato, no como «Lleva:» (eso es de la ficha en grande)", () => {
  const a = html(h(PreciosLista, { lista: lista() }));
  assert.match(a, /data-ingredientes-plato=""[^>]*>Espresso · leche · espuma</);
  assert.ok(!/Lleva:/.test(a));
  // Y en la ficha en grande sí.
  assert.match(html(h(FichaProducto, { ficha: { ingredientes: ["Espresso", "leche"] } })), /Lleva: Espresso, leche\./);
});

test("carta: destacadosDe elige los recomendados con foto y sin agotar, hasta el máximo, con la lista de la que vienen", () => {
  const otra: ListaPrecios = { ...LISTA_CARTA, listaId: "otra", titulo: "Otra", grupos: [{ nombre: "G", items: [{ nombre: "Sin foto", ficha: { etiquetas: ["recomendado"] } }, { nombre: "Agotado", fotoUrl: "x", agotado: true, ficha: { etiquetas: ["recomendado"] } }, { nombre: "Bueno", precio: "$1", fotoUrl: "y", ficha: { etiquetas: ["recomendado"] } }, { nombre: "Sin estrella", fotoUrl: "z" }] }] };
  const sinId: ListaPrecios = { ...otra, listaId: undefined };
  const d = destacadosDe([lista(), otra, sinId]);
  assert.deepEqual(d.map((x) => x.nombre), ["Capuchino", "Torta de zanahoria", "Tostada con palta", "Limonada de menta", "Bueno"]);
  assert.deepEqual(d[0], { nombre: "Capuchino", precio: "$3.200", fotoUrl: LISTA_CARTA.grupos![0].items[1].fotoUrl, listaId: "carta" });
  assert.equal(d[4].listaId, "otra");
  assert.ok(!("precio" in destacadosDe([{ ...otra, grupos: [{ nombre: "G", items: [{ nombre: "A", fotoUrl: "q", ficha: { etiquetas: ["recomendado"] } }] }] }])[0]), "sin precio no lleva la clave");
  assert.equal(destacadosDe([lista(), otra], 2).length, 2);
  assert.deepEqual(destacadosDe([]), []);
});

test("carta: LoMasPedido dibuja un enlace por destacado, con su lista, y no dibuja nada sin destacados", () => {
  const items = destacadosDe([lista()]);
  const a = html(h(LoMasPedido, { items, enlaceLista: (id: string) => `/demo/precios/${id}` }));
  assert.match(a, /<h2[^>]*id="lo-mas-pedido"[^>]*>Lo más pedido<\/h2>/);
  assert.match(a, /aria-labelledby="lo-mas-pedido"/);
  assert.equal(cuenta(a, '<a '), items.length);
  assert.match(a, /href="\/demo\/precios\/carta"/);
  assert.match(a, /loading="lazy"/);
  assert.match(a, /\$3\.200/);
  assert.equal(html(h(LoMasPedido, { items: [], enlaceLista: () => "/x" })), "");
  const nueva = html(h(LoMasPedido, { items, enlaceLista: (id: string) => ({ href: `/p/${id}`, nuevaPestana: true }) }));
  assert.match(nueva, /target="_blank"/);
  assert.match(nueva, /rel="noopener noreferrer"/);
  // De ejemplo o sin enlace: sin <a>.
  assert.ok(!/<a /.test(html(h(LoMasPedido, { items, enlaceLista: () => undefined }))));
});

test("carta: en el editor, cada plato se puede tocar, tiene su lugar y marca el elegido (y no abre fichas)", () => {
  for (const e of [undefined, ...ESTILOS.filter((x) => x !== "libro")] as (EstiloCarta | undefined)[]) {
    const a = sinMomentos(h(PreciosLista, { lista: lista(e), onElegir: () => {}, elegido: "0-1" }));
    assert.match(a, /data-plato="0-0"/, String(e));
    assert.match(a, /role="button"[^>]*tabindex="0"|tabindex="0"[^>]*role="button"/, String(e));
    assert.equal(cuenta(a, 'aria-pressed="true"'), 1, `${e}: un solo elegido`);
    assert.match(a, /outline:3px solid #6d28d9/);
    assert.ok(!/role="dialog"/.test(a));
  }
});

test("carta: en lo público, los estilos con fotos abren la ficha al tocar (y la pizarra y la clásica no)", () => {
  for (const e of ["fotos", "fila", "revista", "carrusel"] as const) assert.match(html(h(CartaConEstilo, { lista: lista(e), estilo: e })), /aria-haspopup="dialog"/, e);
  assert.ok(!/aria-haspopup/.test(html(h(CartaConEstilo, { lista: lista("pizarra"), estilo: "pizarra" }))));
  assert.ok(!/aria-haspopup/.test(html(h(PreciosLista, { lista: lista() }))));
  assert.match(html(h(CartaConEstilo, { lista: lista("fotos"), estilo: "fotos" })), /aria-label="Ver Espresso"/);
  // Con una acción rápida (Pedidos), la pizarra también abre la ficha, y el botón va aparte.
  const rapida = (g: number, i: number) => h("button", { type: "button", "data-rapida": `${g}-${i}` }, "Agregar");
  const a = html(h(CartaConEstilo, { lista: lista("fotos"), estilo: "fotos", rapida }));
  assert.equal(cuenta(a, "data-rapida"), 9);
  assert.match(html(h(CartaConEstilo, { lista: lista("pizarra"), estilo: "pizarra", rapida })), /aria-haspopup="dialog"/);
});

test("carta: la galería de íconos cubre los doce y uno desconocido cae en los cubiertos", () => {
  assert.equal(Object.keys(ICONOS_PRECIOS).length, 12);
  for (const [k, v] of Object.entries(ICONOS_PRECIOS)) assert.equal(trazoDe(k), v.trazo, k);
  assert.equal(trazoDe("nada"), ICONOS_PRECIOS.cubiertos.trazo);
  assert.equal(trazoDe(undefined), ICONOS_PRECIOS.cubiertos.trazo);
  assert.equal(trazoDe("constructor"), ICONOS_PRECIOS.cubiertos.trazo);
  for (const icono of Object.keys(ICONOS_PRECIOS)) assert.match(html(h(PreciosLista, { lista: { ...LISTA_TABLA, icono: icono as never } })), /<svg aria-hidden="true"/, icono);
});

test("carta: la animación de la lista se pone por plato con retraso escalonado, y sin animación no se pone nada", () => {
  const con = html(h(PreciosLista, { lista: { ...lista(), animacion: "aparecer" } }));
  assert.equal(cuenta(con, "data-animado"), 3);
  assert.match(con, /animation:mk-ca-aparecer 0\.5s ease-out 0\.1s both/);
  assert.match(html(h(PreciosLista, { lista: { ...lista(), animacion: "flotar" } })), /animation:mk-ca-flotar 3\.4s ease-in-out 0\.0s infinite/);
  assert.ok(!/data-animado/.test(html(h(PreciosLista, { lista: lista() }))));
  assert.match(html(h(PreciosLista, { lista: { ...LISTA_TABLA, animacion: "aparecer" } })), /data-animado/);
});

test("carta: solo se anima transform y opacity, y con movimiento reducido se quita", () => {
  const css = estilosCarta();
  const claves = [...css.matchAll(/@keyframes\s+[\w-]+\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g)];
  assert.ok(claves.length >= 2);
  for (const k of claves) for (const decl of k[1].matchAll(/\{([^}]*)\}/g)) for (const d of decl[1].split(";").filter(Boolean)) assert.match(d.split(":")[0].trim(), /^(transform|opacity)$/, d);
  assert.match(css, /prefers-reduced-motion:\s*reduce\)\s*\{[^}]*\[data-animado\][^}]*animation:\s*none/);
  assert.ok(!/transition:/.test(css) || /transition:[^;}]*(transform|opacity)/.test(css));
});

test("carta: los casos largos se dibujan en cada estilo sin lanzar error ni dejar el nombre sin partir", () => {
  for (const e of [undefined, ...ESTILOS] as (EstiloCarta | undefined)[]) {
    const a = sinMomentos(h(PreciosLista, { lista: { ...LISTA_LARGA, ...(e ? { estilo: e } : {}) } }));
    assert.match(a, /Pastelería-artesanal/, String(e));
  }
  assert.match(estilosCarta(), /overflow-wrap:anywhere/);
});

test("carta: la fuente de la pizarra se pide con `alNecesitarLetra` (o, sin ella, se carga sola) y solo al montarse", () => {
  // En el servidor no hay efectos: no se pide nada y no falla.
  const pedidas: string[] = [];
  html(h(CartaConEstilo, { lista: lista("pizarra"), estilo: "pizarra", alNecesitarLetra: (f: string) => pedidas.push(f) }));
  assert.deepEqual(pedidas, []);
});

test("carta: nada de la carta trae Chakra ni lucide-react ni importa del front", () => {
  const archivos = [...readdirSync("src/bloques/carta").map((f) => `src/bloques/carta/${f}`), "src/entradas/carta.ts", "demo/Carta.tsx"];
  assert.ok(archivos.length >= 8);
  for (const f of archivos) {
    const t = readFileSync(f, "utf8").replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
    assert.ok(!/@chakra-ui|lucide-react|@la-mente|lamente-front/.test(t), f);
    assert.ok(!/chakra-|--chakra/.test(t.replace(/var\(--chakra-radii-[^)]*\)/g, "")) || f.endsWith("carta-css.ts"), f);
  }
});

test("carta: los colores se leen de --mk-* con respaldo --lm-*, como los bloques", () => {
  const css = estilosCarta();
  assert.match(css, /var\(--mk-acento,var\(--lm-acento/);
  assert.match(css, /var\(--mk-superficie,var\(--lm-superficie/);
  assert.ok(!/(?<!--mk-[\w-]+,)var\(--lm-[a-zA-Z]+\)/.test(css), "ningún --lm-* suelto, sin pasar por --mk-*");
});
