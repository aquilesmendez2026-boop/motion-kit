// El catálogo del diseño de página (fase 4 de «Un solo motor»): bloques con sus versiones, ajustes, fijos y lo de por
// defecto. Se importó del diseno.json del backend; desde ahí la fuente es src/diseno. Ver
// docs/superpowers/plans/2026-11-28-un-solo-motor-fase-4.md.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { AJUSTES, BLOQUES, FIJOS, POR_DEFECTO, valorDe } from "../src/diseno";

test("diseño: el catálogo trae los 22 bloques de diseno.json, más «envivo» (29-11), y los 13 ajustes", () => {
  assert.deepEqual(Object.keys(BLOQUES), [
    "encabezado", "precios", "contacto", "ubicacion", "agenda", "sellos", "pedidos", "buzon", "encuestas", "resenas", "sorteos",
    "eventos", "novedades", "enlaces", "episodios", "galeria", "secciones", "clases", "calendario", "cotizaciones", "avisos", "cinta",
    "envivo", "registro", "directorio",
  ]);
  assert.deepEqual(Object.keys(AJUSTES), ["fondo", "corte", "entrada", "botones", "aire", "alineacion", "ancho", "tarjetas", "espacio", "efecto", "alto", "letras", "botonFijo"]);
  assert.deepEqual(FIJOS, { arriba: ["avisos", "encabezado"], abajo: ["contacto", "ubicacion"] });
  assert.equal(POR_DEFECTO.paleta, "clasica");
});

test("diseño: la primera versión de cada bloque es la de hoy (la mínima, que nunca cambia)", () => {
  assert.equal(BLOQUES.precios[0], "boton");
  assert.equal(BLOQUES.encabezado[0], "centrado");
  assert.equal(AJUSTES.corte[0], "recto");
  assert.equal(AJUSTES.entrada[0], "ninguna");
});

test("diseño: valorDe deja pasar lo de la lista e ignora lo demás", () => {
  assert.equal(valorDe("corte", "ola"), "ola");
  assert.equal(valorDe("corte", "zigzag"), undefined);
  assert.equal(valorDe("efecto", 3), undefined);
  assert.equal(valorDe("efecto", undefined), undefined);
  assert.equal(valorDe("letras", "neon"), "neon");
});

// --- El contrato (tarea 3): misma forma que diseno.json del backend, para que lo cambie sin tocar sus lectores. ---

// Contra la copia del backend (diseno-motionkit.json, con su $origen) si ya la tiene; si no, contra su diseno.json.
const BACKEND = ["../lamente-backend/contrato/diseno-motionkit.json", "../lamente-backend/contrato/diseno.json"].find((f) => existsSync(f));
const sin = (o: Record<string, unknown>, ...claves: string[]) => Object.fromEntries(Object.entries(o).filter(([k]) => !claves.includes(k)));

test("diseño: el contrato es el del backend, salvo $comentario, $origen y version (mismo orden)", async (t) => {
  if (!BACKEND) return t.skip("no está el backend al lado");
  const { contratoDiseno } = await import("../src/diseno/contrato");
  const backend = JSON.parse(readFileSync(BACKEND, "utf8"));
  // El contrato solo suma: lo que motion-kit sumó y el backend todavía no copió (entre la etiqueta y la copia) se acepta.
  // Lo mismo con las versiones de un bloque: las del backend son el comienzo de las nuestras (se suman al final).
  const nuestro = contratoDiseno() as Record<string, unknown> & { bloques: Record<string, string[]> };
  const nuevas = Object.keys(nuestro).filter((k) => !(k in backend));
  // Y un tipo de bloque nuevo que el backend todavía no tiene (se suma al final de la lista de tipos).
  const bloques = Object.fromEntries(
    Object.entries(nuestro.bloques).filter(([tipo]) => tipo in (backend.bloques ?? {})).map(([tipo, vs]) => {
      const delBackend: string[] = backend.bloques[tipo];
      assert.deepEqual(vs.slice(0, delBackend.length), delBackend, `${tipo}: las versiones del backend van primero y en el mismo orden`);
      return [tipo, delBackend];
    }),
  );
  // El por defecto de esos tipos nuevos, igual (va al final, junto con el tipo).
  const pd = nuestro.porDefecto as { bloques: { tipo: string }[] };
  const porDefecto = { ...pd, bloques: pd.bloques.filter((b) => b.tipo in (backend.bloques ?? {})) };
  assert.equal(JSON.stringify(sin({ ...nuestro, bloques, porDefecto }, "$comentario", "$origen", "version", ...nuevas)),JSON.stringify(sin(backend, "$comentario", "$origen", "version")));
});

test("diseño: las paletas, los temas y las mezclas del contrato son los del contrato de temas", async () => {
  const { contratoDiseno } = await import("../src/diseno/contrato");
  const { contratoTemas } = await import("../src/temas/contrato");
  const d = contratoDiseno();
  const t = contratoTemas();
  assert.deepEqual(d.paletas, t.paletas.map((p) => p.id));
  assert.deepEqual(Object.keys(d.temas), t.temas.filter((x) => x.para.includes("pagina")).map((x) => x.id));
  assert.deepEqual(Object.keys(d.mezclas), t.mezclas.map((m) => m.id));
  assert.equal(d.version, 1);
});

test("diseño: el índice lista diseno-motionkit.json y el archivo está al día", async () => {
  const { contratoDiseno, textoContratoDiseno } = await import("../src/diseno/contrato");
  const { indiceContratos } = await import("../src/director/indice-contratos");
  assert.ok(indiceContratos("0.10.0").contratos.some((c) => c.archivo === "diseno-motionkit.json" && c.version === contratoDiseno().version));
  assert.equal(readFileSync("contrato/diseno-motionkit.json", "utf8"), textoContratoDiseno());
});

/** Lo que no cumple un diseño guardado contra el contrato (vacío si cumple). */
function incumple(diseno: Record<string, unknown>, c: { paletas: string[]; temas: Record<string, unknown>; bloques: Record<string, readonly string[]>; ajustes: Record<string, readonly string[]>; fijos: { arriba: readonly string[]; abajo: readonly string[] } }): string[] {
  const malas: string[] = [];
  if (diseno.tema !== undefined && !(String(diseno.tema) in c.temas)) malas.push(`tema «${diseno.tema}»`);
  if (diseno.paleta !== undefined && !c.paletas.includes(String(diseno.paleta))) malas.push(`paleta «${diseno.paleta}»`);
  const marca = (diseno.marca ?? {}) as Record<string, unknown>;
  for (const k of ["botones", "aire", "botonFijo"]) if (marca[k] !== undefined && !c.ajustes[k].includes(String(marca[k]))) malas.push(`marca.${k} «${marca[k]}»`);
  const bloques = (diseno.bloques ?? []) as Record<string, unknown>[];
  for (const [i, b] of bloques.entries()) {
    const tipo = String(b.tipo);
    if (!(tipo in c.bloques)) { malas.push(`bloque ${i}: tipo «${tipo}»`); continue; }
    if (!c.bloques[tipo].includes(String(b.version))) malas.push(`${tipo}: versión «${b.version}»`);
    for (const k of ["fondo", "corte", "entrada", "alineacion", "ancho", "tarjetas", "espacio", "efecto", "alto", "letras"]) {
      if (b[k] !== undefined && !c.ajustes[k].includes(String(b[k]))) malas.push(`${tipo}.${k} «${b[k]}»`);
    }
  }
  const tipos = bloques.map((b) => String(b.tipo));
  if (new Set(tipos).size !== tipos.length) malas.push("un bloque se repite");
  if (bloques.some((b) => b.tipo === "encabezado" && b.visible === false)) malas.push("el encabezado está oculto");
  // Como validarDiseno del backend: los fijos en su lugar solo se exigen con `tema` (el editor nuevo); un diseño del
  // formato de antes, sin tema, se acepta tal cual y se migra.
  if (diseno.tema !== undefined) {
    const arriba = c.fijos.arriba.filter((f) => tipos.includes(f));
    if (JSON.stringify(tipos.slice(0, arriba.length)) !== JSON.stringify(arriba)) malas.push(`los fijos de arriba no van primero (${tipos.slice(0, 3).join(", ")})`);
    const abajo = c.fijos.abajo.filter((f) => tipos.includes(f));
    if (abajo.length && JSON.stringify(tipos.slice(-abajo.length)) !== JSON.stringify(abajo)) malas.push("los fijos de abajo no van al final");
    const fijos = new Set([...c.fijos.arriba, ...c.fijos.abajo]);
    if (bloques.some((b) => fijos.has(String(b.tipo)) && b.junto)) malas.push("un fijo va al lado de otro");
  }
  return malas;
}

test("diseño: cada caso de pruebas/casos-diseno cumple el contrato", async (t) => {
  const casos = existsSync("pruebas/casos-diseno") ? readdirSync("pruebas/casos-diseno").filter((f) => f.endsWith(".json")) : [];
  if (!casos.length) return t.skip("todavía no llega la muestra de diseños de dev (encargo ENCARGO_2026-11-28_muestra-disenos.md)");
  const { contratoDiseno } = await import("../src/diseno/contrato");
  const c = contratoDiseno();
  const malos = casos.flatMap((f) => {
    const crudo = JSON.parse(readFileSync(`pruebas/casos-diseno/${f}`, "utf8"));
    return incumple(crudo.diseno ?? crudo, c).map((m) => `${f}: ${m}`);
  });
  assert.deepEqual(malos, [], `casos que no cumplen:\n${malos.join("\n")}`);
});

test("diseño: la revisión de casos ataja lo que no está en el contrato", async () => {
  const { contratoDiseno } = await import("../src/diseno/contrato");
  const c = contratoDiseno();
  const malo = { tema: "ninguno", paleta: "clasica", bloques: [{ tipo: "encabezado", version: "centrado", visible: true }, { tipo: "precios", version: "boton", visible: true, corte: "zigzag" }, { tipo: "avisos", version: "franja", visible: true }] };
  assert.deepEqual(incumple(malo, c), ["tema «ninguno»", "precios.corte «zigzag»", "los fijos de arriba no van primero (encabezado, precios, avisos)"]);
  // Lo de por defecto no trae tema (formato de antes): cumple aunque los fijos de abajo no vayan al final.
  assert.deepEqual(incumple(c.porDefecto as unknown as Record<string, unknown>, c), []);
  assert.deepEqual(incumple({ ...c.porDefecto, tema: "clasico" } as unknown as Record<string, unknown>, c), ["los fijos de abajo no van al final"]);
});

// Tarea 5: el marco y sus efectos solo animan transform, translate, scale, rotate u opacity (regla de motion-kit).
test("diseño: el CSS del marco y de sus efectos no anima otras propiedades", async () => {
  const { estilosMarco, estilosLetras } = await import("../src/pagina/marco-css");
  const { ESTILOS_EFECTO } = await import("../src/pagina/EfectoMarco");
  const css = estilosMarco() + estilosLetras() + ESTILOS_EFECTO;
  const permitidas = new Set(["transform", "translate", "scale", "rotate", "opacity"]);
  const malas: string[] = [];
  for (const m of css.matchAll(/@keyframes ([\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*)\s*\}/g)) {
    for (const p of m[2].matchAll(/([a-z-]+)\s*:/g)) if (!permitidas.has(p[1])) malas.push(`${m[1]}: ${p[1]}`);
  }
  assert.ok(/@keyframes/.test(css), "no encontré los @keyframes");
  assert.deepEqual(malas, []);
});

// Revisión de la v0.10.0: con movimiento reducido, la regla que muestra el bloque tiene que ganarle a la que lo esconde
// esperando su entrada (sin depender del JS), y las tarjetas con «inclinacion» no giran al pasar.
test("diseño: con movimiento reducido el marco muestra el bloque y no inclina las tarjetas (solo con CSS)", async () => {
  const { estilosMarco } = await import("../src/pagina/marco-css");
  const css = estilosMarco();
  const reducido = css.slice(css.lastIndexOf("@media (prefers-reduced-motion:reduce)"));
  assert.match(reducido, /\.mk-marco\[data-entrada\]:not\(\[data-visto\]\)\{[^}]*opacity:1/);
  assert.match(reducido, /\.mk-marco\[data-tarjetas=inclinacion\] \[data-tarjeta\]:hover\{[^}]*transform:none/);
});

test("diseño: la carta según el look (encargo del 28-11): estilos, sin fotos y con fotos, una sola fuente", async () => {
  const { CARTA } = await import("../src/diseno");
  const { ESTILOS_CARTA } = await import("../src/bloques/carta/tipos");
  assert.deepEqual([...CARTA.estilos], ["clasica", "fotos", "fila", "revista", "carrusel", "pizarra", "libro"]);
  assert.deepEqual([...CARTA.sinFotos], ["clasica", "fila", "pizarra"]);
  assert.deepEqual([...CARTA.conFotos], ["fotos", "revista", "carrusel", "libro"]);
  assert.deepEqual([...CARTA.sinFotos, ...CARTA.conFotos].sort(), [...CARTA.estilos].sort(), "cada estilo está en una sola de las dos");
  assert.deepEqual([...ESTILOS_CARTA], [...CARTA.estilos]);
  const contrato = JSON.parse(readFileSync("contrato/diseno-motionkit.json", "utf8"));
  assert.deepEqual(contrato.carta, { estilos: [...CARTA.estilos], sinFotos: [...CARTA.sinFotos], conFotos: [...CARTA.conFotos] });
});

// ── El por defecto trae cada tipo (pedido del backend, 29-11) ────────────────────────────────────────────────────────
test("diseño: el por defecto trae cada tipo del catálogo, con su primera versión; «registro» oculto (Aquiles, 29-11)", () => {
  const bloques = POR_DEFECTO.bloques as readonly { tipo: string; version: string; visible: boolean }[];
  assert.deepEqual(bloques.map((b) => b.tipo).sort(), Object.keys(BLOQUES).sort());
  for (const b of bloques) assert.equal(b.version, (BLOQUES as unknown as Record<string, string[]>)[b.tipo][0], b.tipo);
  assert.deepEqual(bloques.slice(-3).map((b) => [b.tipo, b.visible]), [["envivo", true], ["registro", false], ["directorio", true]]);
});

// ── Lo que el front escribía a mano (alineación, 29-11) ──────────────────────────────────────────────────────────────
test("diseño: el contrato dice qué ajustes van por bloque y cuáles por marca, y qué encabezados llevan escena", async () => {
  const { contratoDiseno } = await import("../src/diseno/contrato");
  const c = contratoDiseno() as unknown as { ajustes: Record<string, unknown>; ajustesDe: { bloque: string[]; marca: string[] }; conEscena: { tema: string; entrada: string; versiones: string[] } };
  assert.deepEqual(c.ajustesDe.marca, ["botones", "aire", "botonFijo"]);
  assert.deepEqual([...c.ajustesDe.bloque, ...c.ajustesDe.marca].sort(), Object.keys(c.ajustes).sort());
  assert.deepEqual(c.conEscena, { tema: "hamburgueseria", entrada: "escena", versiones: ["centrado", "editorial", "partido"] });
});

test("diseño: la escena del encabezado sale solo en las versiones del contrato", async () => {
  const { createElement: h } = await import("react");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const { BloqueEncabezado } = await import("../src/bloques/BloqueEncabezado");
  const con = (version: string) => renderToStaticMarkup(h(BloqueEncabezado, { franja: "fondo", version, tema: "hamburgueseria", ajustes: { entrada: "escena" }, datos: { nombre: "N" } } as never));
  assert.match(con("centrado"), /mk-bq-enc-escena|data-escena|hamburguesa/i);
  assert.doesNotMatch(con("gigante"), /mk-bq-enc-escena/);
});
