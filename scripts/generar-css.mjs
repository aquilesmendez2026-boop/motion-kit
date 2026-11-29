// Escribe dist/estilos.css con todo el CSS que motion-kit inserta como <style> (para usar con sinInyectarEstilos()).
// Busca en src/ cada `useStyles("id", CONSTANTE)` y cada efecto `<CapaEfecto nombre="x" css={CONSTANTE}>`, y saca el
// valor real de la constante empaquetando el módulo con esbuild (así las partes armadas con ${…} quedan resueltas).
// También escribe estilos-encabezado.css y estilos-pagina.css: solo lo que alcanza cada entrada (el del encabezado,
// con todos los efectos de fondo, porque la receta puede elegir cualquiera).
// Uso: node scripts/generar-css.mjs [--salida ruta]   (por defecto dist/estilos.css)
import { build } from "esbuild";
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { CACHE } from "./ts.mjs";

const i = process.argv.indexOf("--salida");
const SALIDA = i > 0 ? process.argv[i + 1] : "dist/estilos.css";

const archivos = (d) => readdirSync(d).flatMap((f) => {
  const r = join(d, f);
  return statSync(r).isDirectory() ? archivos(r) : /\.tsx?$/.test(f) ? [resolve(r)] : [];
});

// Los dos useStyles genéricos, que no se leen aquí: CapaEfecto (su CSS se junta por cada `<CapaEfecto nombre css>`) y
// los adornos de los temas (un CSS por tema, armado al vuelo; no va en estilos.css).
const GENERICOS = new Set(["src/efectos/CapaEfecto.tsx", "src/temas/adornos.ts"]);

// archivo → [{ id, constante }]
const usos = new Map();
for (const a of archivos("src")) {
  const s = readFileSync(a, "utf8");
  const lista = [];
  // `useStyles("id", CSS)` o `useStyles("id", estilos())` (el CSS que se arma al montarse: aquí se llama la función).
  for (const m of s.matchAll(/useStyles\(\s*"([\w-]+)"\s*,\s*([A-Za-z_$][\w$]*)(?:\(\))?\s*\)/g)) lista.push({ id: m[1], constante: m[2] });
  for (const m of s.matchAll(/nombre="([\w-]+)"\s+css=\{([A-Za-z_$][\w$]*)\}/g)) lista.push({ id: `efecto-${m[1]}`, constante: m[2] });
  // Ningún useStyles se queda fuera del archivo: si aparece una forma que no se sabe leer (un id armado, un `?:`), el
  // armado se detiene. Se cuentan todas las llamadas, salvo la genérica de los dos archivos de GENERICOS.
  // En los genéricos, solo las de id fijo (la genérica se junta por otro camino).
  const llamadas = GENERICOS.has(relative(".", a)) ? [...s.matchAll(/useStyles\(\s*"[\w-]+"/g)].length : [...s.replace(/export function useStyles\(/g, "").matchAll(/useStyles\(/g)].length;
  const leidas = lista.filter((u) => !u.id.startsWith("efecto-")).length;
  if (llamadas !== leidas) throw new Error(`${a}: hay ${llamadas} useStyles y se leyeron ${leidas}. Revisa la forma en scripts/generar-css.mjs.`);
  if (lista.length) usos.set(a, lista);
}

// Un módulo de entrada que importa cada archivo y lee sus constantes, que el plugin deja exportadas.
const nombre = (c) => `__mk_css_${c}`;
let entrada = "";
const tabla = [];
[...usos.entries()].forEach(([a, lista], k) => {
  entrada += `import * as m${k} from ${JSON.stringify(a)};\n`;
  for (const u of lista) tabla.push(`[${JSON.stringify(u.id)}, m${k}.${nombre(u.constante)}]`);
});
entrada += `export const tabla = [${tabla.join(", ")}];\n`;

const exportar = {
  name: "exportar-css",
  setup(b) {
    b.onLoad({ filter: /[\\/]src[\\/].*\.tsx?$/ }, (args) => {
      const lista = usos.get(args.path);
      if (!lista) return undefined;
      const s = readFileSync(args.path, "utf8");
      const constantes = [...new Set(lista.map((u) => u.constante))];
      return { contents: `${s}\nexport { ${constantes.map((c) => `${c} as ${nombre(c)}`).join(", ")} };\n`, loader: args.path.endsWith("x") ? "tsx" : "ts" };
    });
  },
};

mkdirSync(CACHE, { recursive: true });
const salidaJs = join(CACHE, "estilos-css.mjs");
await build({
  stdin: { contents: entrada, resolveDir: resolve("."), loader: "ts" },
  outfile: salidaJs, bundle: true, format: "esm", platform: "node", packages: "external", jsx: "automatic",
  plugins: [exportar], logLevel: "error",
});
const { tabla: filas } = await import(pathToFileURL(salidaJs).href + `?t=${Date.now()}`);

/** Los ids de CSS que alcanza una entrada (los import() de los efectos se empaquetan adentro). */
async function idsDe(entrada) {
  const { metafile } = await build({
    entryPoints: [entrada], bundle: true, write: false, metafile: true, format: "esm",
    platform: "browser", packages: "external", jsx: "automatic", logLevel: "error",
  });
  const archivos = new Set(Object.keys(metafile.inputs).map((f) => resolve(f)));
  return new Set([...usos.entries()].filter(([a]) => archivos.has(a)).flatMap(([, l]) => l.map((u) => u.id)));
}
const idsEncabezado = await idsDe("src/entradas/encabezado.ts");
// La página va siempre con el encabezado: su CSS no repite lo que ya trae estilos-encabezado.css.
const idsPagina = new Set([...(await idsDe("src/entradas/pagina.ts"))].filter((id) => !idsEncabezado.has(id)));
// Los momentos van también sueltos (en una página de La Mente sin el encabezado del kit): su CSS completo.
const idsMomentos = await idsDe("src/entradas/momentos.ts");
// La luz va con cualquiera de las otras: solo lo suyo.
const idsLuz = new Set([...(await idsDe("src/entradas/luz.ts"))].filter((id) => id === "luz"));

// Un bloque por id (el mismo CSS se pide desde varios componentes). Primero la base de estilos, como en la página.
const bloques = new Map();
for (const [id, crudo] of filas) {
  const css = typeof crudo === "function" ? crudo() : crudo;
  if (typeof css !== "string") throw new Error(`No se pudo leer el CSS de «${id}».`);
  if (bloques.has(id) && bloques.get(id) !== css) throw new Error(`El id «${id}» tiene dos CSS distintos.`);
  bloques.set(id, css);
}
const ordenar = (xs) => xs.sort((a, b) => (a === "estilos" ? -1 : b === "estilos" ? 1 : a.localeCompare(b)));
function escribir(ruta, ids, que) {
  const texto = `/* motion-kit: ${que}. Generado por scripts/generar-css.mjs.
   Úsalo con sinInyectarEstilos() o con <meta name="motion-kit-estilos" content="archivo">. */\n` +
    ids.map((id) => `\n/* ${id} */\n${bloques.get(id).trim()}\n`).join("");
  mkdirSync(dirname(ruta), { recursive: true });
  writeFileSync(ruta, texto);
  console.log(`${ruta}: ${ids.length} bloques, ${(Buffer.byteLength(texto) / 1000).toFixed(1)} KB.`);
}
escribir(SALIDA, ordenar([...bloques.keys()]), "todo el CSS que la librería inserta como <style>");
escribir(join(dirname(SALIDA), "estilos-encabezado.css"), ordenar([...idsEncabezado]), "el CSS de motion-kit/encabezado");
escribir(join(dirname(SALIDA), "estilos-pagina.css"), ordenar([...idsPagina]), "el CSS de motion-kit/pagina");
escribir(join(dirname(SALIDA), "estilos-momentos.css"), ordenar([...idsMomentos]), "el CSS de motion-kit/momentos");
escribir(join(dirname(SALIDA), "estilos-luz.css"), ordenar([...idsLuz]), "el CSS de motion-kit/luz");
