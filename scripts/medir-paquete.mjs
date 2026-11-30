// Mide el peso comprimido (gzip) de cada entrada del paquete en dist/, como lo bajaría un teléfono: empaqueta la entrada
// con esbuild (minificada, con import() en archivos aparte, react afuera) y comprime con node:zlib.
// «Al cargar» es la entrada y lo que importa fijo; «perezoso» es lo que baja con import() (los efectos de fondo: solo
// el que se use). Corre después de `npm run build`.
// Uso: node scripts/medir-paquete.mjs            → muestra la tabla
//      node scripts/medir-paquete.mjs --revisar  → falla (código 1) si una entrada pasa su tope
import { build } from "esbuild";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const DIST = "dist";
const ENTRADAS = ["motion-kit", "encabezado", "pagina", "momentos", "escena", "receta", "director", "partitura", "luz", "interfaz", "comic", "temas", "marco", "bloques", "bloques-todos", "variables", "armazon", "armazon-interna", "temas-propios", "articulo", "piezas-pagina", "formulario", "vitrina", "carta"];
const CSS = ["estilos.css", "estilos-encabezado.css", "estilos-pagina.css", "estilos-momentos.css", "estilos-luz.css"];

/**
 * Topes en KB gzip de lo que baja al cargar (todas las exportaciones; la app que usa menos baja menos). Medido el
 * 23-11-2026: completo 63,7, encabezado 31,6, escena 14,0 y receta 8,4, con ~10 % de margen. Presupuesto del
 * encabezado al cargar en el celular: 250 KB (cerebro-aquiles/investigaciones/2026-11-23-pesos-web-y-movil.md).
 * Confirmados por Aquiles el 23-11-2026.
 */
// 23-11-2026: momentos 12 (diseño de momentos por bloque, aprobado por Aquiles).
// 23-11-2026: pagina 17 (mide 15,8 sola; sobre el encabezado suma ~7,5), con «hace todo» de Aquiles; motion-kit 80
// (era 70; con los relatos y la biblioteca mide 72,7), elegido por Aquiles.
// 24-11-2026: momentos 13 (era 12; con la segunda tanda mide 12,5: nueve piezas que se bajan aparte, y lo que queda al
// cargar son sus nueve cargadores). Aquiles aprobó hasta 14 como máximo en el diseño de la segunda tanda; se sube solo
// lo que hace falta.
// 24-11-2026: director 10 (entrada nueva del motor de animación; tope del diseño de la fase 1, aprobado por Aquiles).
// 24-11-2026: partitura 9 (entrada nueva: el lenguaje en español y lo de quien crea; no viaja a las páginas públicas).
// Lo fijó Aquiles («tope en 9»); el diseño de la fase 2 del Director proponía 8 y la entrada quedó en 8,1.
// 24-11-2026: luz 8 (entrada nueva: la luz de página y sus superficies, con su CSS adentro). Lo fijó Aquiles al aprobar
// el diseño de «Luz y materia».
// 24-11-2026: momentos 17 (era 13). Lo fijó Aquiles («sube el tope a 17») al aprobar el diseño de «Con el dedo»
// (cuatro piezas más que se bajan aparte; al cargar quedan sus cargadores).
// 25-11-2026: motion-kit 90 (era 80; con los hilos y el encabezado dentro de una partitura mide 80,3). Lo fijó Aquiles
// («sube el tope a 90»).
// 25-11-2026: interfaz 14 (entrada nueva: las piezas de interfaz, para el panel; encargo del front). Y lo que importa el
// panel, `{ Accordion, CountUp }`, menos de 5 KB: el criterio del encargo.
// 26-11-2026: interfaz 20 (decisión de Aquiles: «sí, apruebo el diseño y el tope de 20 KB»; suma las piezas del panel:
// SubirImagen, avisos, Cargando y lo que llega).
// 27-11-2026 (decisiones de Aquiles: «1 sí, 2 sí»): motion-kit 105 (nadie en La Mente importa el paquete entero), interfaz
// 28 (el grupo 1: botón que guarda, copiar, confirmar, campo) y comic 14 (la entrada nueva con el cómic del panel).
export const TOPES_KB = { "motion-kit": 109.7, encabezado: 35, pagina: 22.7, momentos: 17, escena: 16, receta: 10, director: 10, partitura: 9, luz: 8, interfaz: 30.9, comic: 14, temas: 8.8, marco: 6.3, bloques: 4.7, "bloques-todos": 66.4, variables: 1.2, armazon: 18.3, "armazon-interna": 6.1, "temas-propios": 7.6, articulo: 2.6, "piezas-pagina": 6.3, formulario: 4.1, vitrina: 15.7, carta: 14.4 }; // bloques: el cargador liviano (sube con cada tanda, por la lista de import()); bloques-todos: todos por su nombre (sube con cada bloque) // temas: el catálogo, aprobado por Aquiles el 28-11; 8,8 por el oscuro completo de «lamente» (Aquiles, 29-11: «Subir a 8,8»). Fase 4: pagina 17 → 22,5 y motion-kit 105 → 108,5 por el marco de bloque (lo medido + 0,3, como dice el plan); marco, la entrada liviana del marco // carta: la carta de precios (entrada nueva, 28-11-2026): medido 14,1 + 0,3 // armazon: medido 18,0 tras la revisión final (nombres del menú, encabezado siempre, pantalla completa) + 0,3 // armazon-interna: el tema, la barra y el pie de las páginas internas (pedido del front, 28-11): medido 5,8 + 0,3 // versiones tanda 1 (29-11): bloques 3,7 → 4,0 (medido 3,72 + 0,3) y bloques-todos 51 → 55,1 (medido 54,8 + 0,3); tanda 2: bloques-todos 58,7 (medido 58,36 + 0,3); en vivo: bloques 4,4 (4,02 + 0,3) y bloques-todos 62,6 (62,23 + 0,3); membresía: bloques-todos 63,5 (63,11 + 0,3); bloques sueltos: bloques 4,7 (4,41 + 0,3), bloques-todos 66,4 (66,08 + 0,3), articulo 2,6 (2,26 + 0,3); temas-propios (entrada nueva, la revisión de los temas creados en el Estudio): 7,6 (7,28 + 0,3); piezas-pagina (entrada nueva, las piezas sueltas de la página, 29-11): 5,8 (5,5 + 0,3); formulario (entrada nueva, los formularios de las páginas internas, 29-11): 4,1 (3,8 + 0,3)
/** Lo que importa el panel desde `motion-kit/interfaz`, con su tope (KB gzip, al cargar y con lo que no usa descartado). */
const USOS = [
  { nombre: "motion-kit/interfaz { Accordion, CountUp }", entrada: "interfaz", piezas: ["Accordion", "CountUp"], tope: 5 },
  { nombre: "motion-kit/interfaz { SubirImagen }", entrada: "interfaz", piezas: ["SubirImagen"], tope: 4.8 }, // 4 en el diseño; 4,2 por el ADN (Aquiles, 28-11); 4,8 por las conductas del panel (fase 3)
  { nombre: "motion-kit/interfaz { ToastProvider, useToast }", entrada: "interfaz", piezas: ["ToastProvider", "useToast"], tope: 3.6 }, // 3 en el diseño; 3,1 tras la revisión (Aquiles, 26-11); 3,2 por el ADN (Aquiles, 28-11); 3,6 — tanda 4 de la alineación (29-11): BotonPanel suma ícono, fantasma, texto y presionado (lo medido + 0,3; Toast y Copiar con el OK de Aquiles, 29-11: «Sí, subirlos»)
  { nombre: "motion-kit/interfaz { Cargando }", entrada: "interfaz", piezas: ["Cargando"], tope: 2.1 }, // 2 en el diseño; 2,1 por decisión de Aquiles (27-11), al sumarse la entrada comic
  { nombre: "motion-kit/interfaz { ListaViva, Contador, Interruptor }", entrada: "interfaz", piezas: ["ListaViva", "Contador", "Interruptor"], tope: 4 },
  { nombre: "motion-kit/interfaz { BotonQueGuarda }", entrada: "interfaz", piezas: ["BotonQueGuarda"], tope: 2.4 }, // 2,4 — tanda 4 de la alineación (29-11): BotonPanel suma ícono, fantasma, texto y presionado (lo medido + 0,3; Toast y Copiar con el OK de Aquiles, 29-11: «Sí, subirlos»)
  { nombre: "motion-kit/interfaz { Copiar }", entrada: "interfaz", piezas: ["Copiar"], tope: 2.1 }, // 1,5 en el diseño; 1,7 (Aquiles, 27-11); 1,8 por el ADN (Aquiles, 28-11: «si, sube los topes»); 2,1 — tanda 4 de la alineación (29-11): BotonPanel suma ícono, fantasma, texto y presionado (lo medido + 0,3; Toast y Copiar con el OK de Aquiles, 29-11: «Sí, subirlos»)
  { nombre: "motion-kit/interfaz { Campo }", entrada: "interfaz", piezas: ["Campo"], tope: 2.3 }, // 1,5; 2,1 por las conductas del panel (fase 3); 2,3 por el control suelto .mk-control (v0.9.2)
  { nombre: "motion-kit/interfaz { Confirmar }", entrada: "interfaz", piezas: ["Confirmar"], tope: 4 },
  { nombre: "motion-kit/interfaz { BotonPanel }", entrada: "interfaz", piezas: ["BotonPanel"], tope: 2 }, // fase 3 de «Un solo motor»; 2 — tanda 4 de la alineación (29-11): BotonPanel suma ícono, fantasma, texto y presionado (lo medido + 0,3; Toast y Copiar con el OK de Aquiles, 29-11: «Sí, subirlos»)
  { nombre: "motion-kit/interfaz { IconoCaja, Pastilla }", entrada: "interfaz", piezas: ["IconoCaja", "Pastilla"], tope: 1.5 },
  { nombre: "motion-kit/interfaz { TarjetaFila }", entrada: "interfaz", piezas: ["TarjetaFila"], tope: 2.5 },
  { nombre: "motion-kit/interfaz { CabezaSeccion, Seccion, GrillaTarjetas, Selector }", entrada: "interfaz", piezas: ["CabezaSeccion", "Seccion", "GrillaTarjetas", "Selector"], tope: 3.6 }, // 3; 3,1 por la cabecera en el teléfono y el espacio de la sección (fase 3); 3,3 por el control suelto (v0.9.2, Selector trae Campo); 3,6 por la sección densa y el campo chico (alineación, 29-11: 3,3 + 0,3)
  { nombre: "motion-kit/marco { MarcoBloque }", entrada: "marco", piezas: ["MarcoBloque"], tope: 5.6 }, // fase 4: el marco solo (los efectos y las letras van aparte)
  { nombre: "motion-kit/marco { MarcoBloque, LetrasTitulo }", entrada: "marco", piezas: ["MarcoBloque", "LetrasTitulo"], tope: 7.2 }, // 7,2 por los menores de la v0.10.1 (letras sobre foto o dibujo)
  { nombre: "motion-kit/interfaz { BarraLateral }", entrada: "interfaz", piezas: ["BarraLateral"], tope: 3.5 }, // 3,5 — tanda 4 de la alineación (29-11): BotonPanel suma ícono, fantasma, texto y presionado (lo medido + 0,3; Toast y Copiar con el OK de Aquiles, 29-11: «Sí, subirlos»); con IconoCaja (0,8 de eso); 3 por insignia, nombre corto, atributos y la receta del front (fase 3)
  // Los bloques de la página, cada uno solo (con el marco y lo común): lo medido + 0,3.
  { nombre: "motion-kit/bloques: BloqueCotizaciones (solo)", fuente: "src/bloques/BloqueCotizaciones.tsx", tope: 9.3 },
  { nombre: "motion-kit/bloques: BloqueBuzon (solo)", fuente: "src/bloques/BloqueBuzon.tsx", tope: 9.2 }, // vuelve a 9,2 (29-11): ya no lleva los íconos que no usa (mide 7,9)
  { nombre: "motion-kit/bloques: BloqueEncuestas (solo)", fuente: "src/bloques/BloqueEncuestas.tsx", tope: 9.4 },
  { nombre: "motion-kit/bloques: BloqueCinta (solo)", fuente: "src/bloques/BloqueCinta.tsx", tope: 7.9 }, // 7,6 → 7,9 (29-11): las líneas del contrato de los tipos nuevos (7,62 + 0,3)
  { nombre: "motion-kit/bloques: BloqueEnVivo (solo)", fuente: "src/bloques/BloqueEnVivo.tsx", tope: 9.2 }, // en vivo (29-11): medido 8,87 + 0,3
  { nombre: "motion-kit/bloques: BloqueEnlaces (solo)", fuente: "src/bloques/BloqueEnlaces.tsx", tope: 10.5 }, // 7,8 → 9,9 (29-11): marquesina y redes, medido 9,54 + 0,3; → 10,5 con la marca «En vivo» (10,18 + 0,3)
  { nombre: "motion-kit/bloques: BloqueEpisodios (solo)", fuente: "src/bloques/BloqueEpisodios.tsx", tope: 8.4 },
  { nombre: "motion-kit/bloques: BloqueSellos (solo)", fuente: "src/bloques/BloqueSellos.tsx", tope: 10.0 },
  { nombre: "motion-kit/bloques: BloqueEventos (solo)", fuente: "src/bloques/BloqueEventos.tsx", tope: 9.6 },
  { nombre: "motion-kit/bloques: BloqueNovedades (solo)", fuente: "src/bloques/BloqueNovedades.tsx", tope: 8.5 },
  { nombre: "motion-kit/bloques: BloqueSorteos (solo)", fuente: "src/bloques/BloqueSorteos.tsx", tope: 9.6 },
  { nombre: "motion-kit/bloques: BloqueGaleria (solo)", fuente: "src/bloques/BloqueGaleria.tsx", tope: 8.7 },
  { nombre: "motion-kit/bloques: BloqueAgenda (solo)", fuente: "src/bloques/BloqueAgenda.tsx", tope: 9.8 },
  { nombre: "motion-kit/bloques: BloquePedidos (solo)", fuente: "src/bloques/BloquePedidos.tsx", tope: 9.9 },
  { nombre: "motion-kit/bloques: BloqueCalendario (solo)", fuente: "src/bloques/BloqueCalendario.tsx", tope: 10.2 },
  { nombre: "motion-kit/bloques: BloqueUbicacion (solo)", fuente: "src/bloques/BloqueUbicacion.tsx", tope: 10.1 },
  { nombre: "motion-kit/bloques: BloqueClases (solo)", fuente: "src/bloques/BloqueClases.tsx", tope: 10.2 },
  { nombre: "motion-kit/bloques: BloqueResenas (solo)", fuente: "src/bloques/BloqueResenas.tsx", tope: 10.1 },
  { nombre: "motion-kit/bloques: BloqueAvisos (solo)", fuente: "src/bloques/BloqueAvisos.tsx", tope: 4.2 },
  { nombre: "motion-kit/bloques: BloqueContacto (solo)", fuente: "src/bloques/BloqueContacto.tsx", tope: 10.0 },
  { nombre: "motion-kit/bloques: BloqueSecciones (solo)", fuente: "src/bloques/BloqueSecciones.tsx", tope: 10.1 },
  { nombre: "motion-kit/bloques: BloquePrecios (solo)", fuente: "src/bloques/BloquePrecios.tsx", tope: 13.7 }, // 11 → 12,7 (29-11): cartel, medido 12,42 + 0,3; → 13,7 con «plan» (13,38 + 0,3)
  { nombre: "motion-kit/bloques: BloqueEncabezado (solo)", fuente: "src/bloques/BloqueEncabezado.tsx", tope: 15.6 }, // 13,2 → 13,7 (29-11): neón, medido 13,39 + 0,3; → 14,3 con la reserva (medido 14,0 + 0,3); → 15,6 con «directo» (15,23 + 0,3)
  { nombre: "motion-kit/comic { Mano }", entrada: "comic", piezas: ["Mano"], tope: 3 },
  { nombre: "motion-kit/comic { Vacio }", entrada: "comic", piezas: ["Vacio"], tope: 4 },
  { nombre: "motion-kit/comic { Guia }", entrada: "comic", piezas: ["Guia"], tope: 7 },
  { nombre: "motion-kit/comic { useCelebrar }", entrada: "comic", piezas: ["useCelebrar"], tope: 4 },
];

const kb = (b) => b / 1000;
const gz = (x) => gzipSync(x, { level: 9 }).length;

/** Empaqueta una entrada como lo haría la app que la usa y separa lo que baja al cargar de lo perezoso. */
async function medir(entrada) {
  const r = await build({
    entryPoints: [entrada], bundle: true, splitting: true, format: "esm", minify: true, write: false, metafile: true,
    outdir: "salida", platform: "browser", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
  });
  const textos = new Map(r.outputFiles.map((f) => [f.path.slice(f.path.indexOf("salida")), f.contents]));
  const salidas = Object.entries(r.metafile.outputs).filter(([k]) => k.endsWith(".js"));
  // Ojo: esbuild marca como entryPoint también cada import(); la raíz es la de esta entrada.
  const raiz = salidas.find(([, o]) => o.entryPoint === entrada)[0];
  const fijos = new Set();
  const pendientes = [raiz];
  while (pendientes.length) {
    const k = pendientes.pop();
    if (fijos.has(k)) continue;
    fijos.add(k);
    for (const i of r.metafile.outputs[k].imports) if (i.kind === "import-statement" && !i.external) pendientes.push(i.path);
  }
  const suma = (ks) => ks.reduce((t, k) => t + gz(textos.get(k.slice(k.indexOf("salida")))), 0);
  return { alCargar: suma([...fijos]), perezoso: suma(salidas.map(([k]) => k).filter((k) => !fijos.has(k))) };
}

if (!existsSync(join(DIST, "motion-kit.js"))) {
  console.error("Falta dist/: corre primero npm run build.");
  process.exit(1);
}
const filas = [];
let pasados = 0;
for (const e of ENTRADAS) {
  const { alCargar, perezoso } = await medir(join(DIST, `${e}.js`));
  const tope = TOPES_KB[e];
  const pasa = kb(alCargar) > tope;
  if (pasa) pasados++;
  filas.push([`motion-kit${e === "motion-kit" ? "" : "/" + e}`, `${kb(alCargar).toFixed(1)} KB`, `${kb(perezoso).toFixed(1)} KB`, `${tope} KB${pasa ? "  ← se pasa" : ""}`]);
}
// Lo que usa de verdad una app que importa solo algunas piezas (el resto se descarta).
for (const u of USOS) {
  // Un bloque de la página, solo y desde su fuente: con el marco y lo común; lo que se baja aparte (import(): los momentos
  // de «viva») no cuenta.
  if (u.fuente) {
    const r = await build({
      entryPoints: [u.fuente], bundle: true, format: "esm", minify: true, write: false, platform: "browser", logLevel: "error",
      external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"],
      plugins: [{ name: "aparte", setup: (b) => b.onResolve({ filter: /entradas\/momentos$/ }, (a) => ({ path: a.path, external: true })) }],
    });
    const peso = gz(r.outputFiles[0].contents);
    const pasa = kb(peso) > u.tope;
    if (pasa) pasados++;
    filas.push([u.nombre, `${kb(peso).toFixed(1)} KB`, "—", `${u.tope} KB${pasa ? "  ← se pasa" : ""}`]);
    continue;
  }
  const r = await build({
    stdin: { contents: `import { ${u.piezas.join(", ")} } from "./${DIST}/${u.entrada}.js";\nconsole.log(${u.piezas.join(", ")});`, resolveDir: process.cwd() },
    bundle: true, format: "esm", minify: true, write: false, platform: "browser", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
  });
  const peso = gz(r.outputFiles[0].contents);
  const pasa = kb(peso) > u.tope;
  if (pasa) pasados++;
  filas.push([u.nombre, `${kb(peso).toFixed(1)} KB`, "—", `${u.tope} KB${pasa ? "  ← se pasa" : ""}`]);
}
for (const c of CSS) if (existsSync(join(DIST, c))) filas.push([`motion-kit/${c}`, `${kb(gz(readFileSync(join(DIST, c)))).toFixed(1)} KB`, "—", "—"]);

const encabezados = ["Entrada", "Al cargar (gzip)", "Perezoso (gzip)", "Tope"];
const anchos = encabezados.map((h, i) => Math.max(h.length, ...filas.map((f) => f[i].length)));
const linea = (f) => f.map((x, i) => x.padEnd(anchos[i])).join("  ");
console.log(linea(encabezados));
for (const f of filas) console.log(linea(f));
if (process.argv.includes("--revisar") && pasados) {
  console.error(`\n${pasados} entrada(s) pasan su tope.`);
  process.exit(1);
}
