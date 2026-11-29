// Prueba el paquete como lo usaría La Mente: lo empaqueta con `npm pack`, lo instala en un proyecto de prueba (en la
// caché, sin red) y compila una página que importa solo `motion-kit/encabezado` y su CSS. Revisa que los tipos
// resuelvan, que no se cuele nada del resto del kit y que el CSS exista.
// Uso: node scripts/probar-paquete.mjs   (después de npm run build)
import { build } from "esbuild";
import { gzipSync } from "node:zlib";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { CACHE } from "./ts.mjs";

const P = join(CACHE, "proyecto-prueba");
rmSync(P, { recursive: true, force: true });
mkdirSync(join(P, "node_modules"), { recursive: true });

// 1. npm pack (sin scripts: dist/ ya está construido) y desempacar como node_modules/motion-kit.
const tgz = execFileSync("npm", ["pack", "--ignore-scripts", "--silent", "--pack-destination", P], { encoding: "utf8" }).trim().split("\n").pop();
execFileSync("tar", ["-xzf", join(P, tgz), "-C", P]);
cpSync(join(P, "package"), join(P, "node_modules", "motion-kit"), { recursive: true });
for (const d of ["react", "react-dom", "@types/react", "@types/react-dom"]) {
  mkdirSync(join(P, "node_modules", d, ".."), { recursive: true });
  symlinkSync(resolve("node_modules", d), join(P, "node_modules", d));
}
// Su propio package.json: sin esto, «motion-kit/…» se resuelve al repo mismo (autorreferencia de Node) y no al
// paquete instalado, y la prueba no probaría nada.
writeFileSync(join(P, "package.json"), JSON.stringify({ name: "proyecto-prueba", private: true, type: "module" }));

// 2. Una página que usa solo el encabezado.
writeFileSync(join(P, "pagina.tsx"), `
import { createRoot } from "react-dom/client";
import { Encabezado, EstiloLaMente, recetaAProps, validarReceta, sinInyectarEstilos, type RecetaEncabezado } from "motion-kit/encabezado";
import { PaginaRelato, Relato, validarPagina, FIGURA_IDS, figuraDeRubro, type FiguraId } from "motion-kit/pagina";
import { SellosEstampa, CuentaRegresiva, FechasQueVienen, LlamadoConVida, FuegosArtificiales, CarruselGiratorio, LibroQueSeAbre, CuponQueSeArranca, StickerQueSeDespega, SellosConTimbre, RuletaDePremios, type RuletaDePremiosProps, type FechaQueViene, type EscenaLlamado, type LibroQueSeAbreProps } from "motion-kit/momentos";
import { ConPartitura, validarPartitura, type Partitura } from "motion-kit/director";
import { leerPartitura, escribirPartitura, subirPartitura } from "motion-kit/partitura";
import { Luz, luzDeLaHora, type LuzProps } from "motion-kit/luz";
import "motion-kit/estilos-luz.css";
import "motion-kit/estilos-encabezado.css";
import "motion-kit/estilos-pagina.css";
import "motion-kit/estilos-momentos.css";

sinInyectarEstilos();
const r = validarReceta({ version: 1, estilo: "neon", titulo: "Smash *burgers*", botones: [{ texto: "Pedir", href: "#pedir" }], efecto: "constelacion", iman: true });
const receta: RecetaEncabezado | null = r.ok ? r.receta : null;
const fondo = validarReceta({ version: 2, estilo: "neon", titulo: "Hola", efecto: "bandada" });
const fechas: FechaQueViene[] = [{ fecha: "2026-12-24", titulo: "Cerramos a las 14:00", tipo: "cerrado" }];
const escena: EscenaLlamado = "agenda";
const hojas: LibroQueSeAbreProps["hojas"] = [{ titulo: "Cafés", lineas: [{ texto: "Cortado", precio: "$2.400", agotado: true }] }];
const partitura: Partitura = { version: 1, escenas: [{ con: "verse", pasos: [{ actor: "titulo", por: "palabra", mascara: true, de: { y: "135%" } }] }] };
const vale = validarPartitura(partitura);
const luz: LuzProps = { sigue: ["puntero", "hora"], rango: 0.3, desde: { x: -0.4, y: -0.8 } };
const ruleta: RuletaDePremiosProps = { premios: ["Café gratis", { texto: "10 % menos" }], alGirar: async () => 1, alTerminar: (premio: number | null) => void premio, celebracion: "fuegos" };
// El lenguaje en español: se lee, se escribe y da lo mismo; y una partitura de la versión 0 se sube.
const leida = leerPartitura("al verse:\\n  titulo desde abajo 135%, por palabra, con máscara");
const escrita: string = leida.ok ? escribirPartitura(leida.partitura) : "";
const subida = validarPartitura(subirPartitura({ version: 0, escenas: [{ con: "puntero", pasos: [{ actor: "tarjeta", x: 8 }] }] }));
const p = validarPagina({ version: 1, encabezado: { version: 1, estilo: "neon", titulo: "Hola" }, relato: "carrete", relatoPagina: "figura", figura: figuraDeRubro("cafeteria"), semilla: "cafe-luna", estela: true });
const figuras: FiguraId[] = FIGURA_IDS;
if (receta && p.ok && fondo.ok && vale.ok && leida.ok && escrita && subida.ok) createRoot(document.getElementById("raiz")!).render(
  <EstiloLaMente tema="hamburgueseria" paleta="bosque" base={receta.estilo}>
    <PaginaRelato relato={p.pagina.relato} relatoPagina={p.pagina.relatoPagina} estela={p.pagina.estela} figura={p.pagina.figura ?? figuras[0]} semilla={p.pagina.semilla}>
      <Encabezado {...recetaAProps(receta)} />
      <Relato modo="cuento"><p data-mk-parte="linea">Había una vez…</p></Relato>
      <SellosEstampa total={10} llenos={3} premio="Café gratis" semilla="cafe" />
      <CuentaRegresiva titulo="Noche de vinilos" fecha="2026-12-01" hora="20:00" />
      <FechasQueVienen fechas={fechas} hoy="2026-11-24" respaldo={<p>Fechas</p>} />
      <LlamadoConVida escena={escena} />
      <FuegosArtificiales semilla={7} rafagas={2} alTerminar={() => {}} />
      <CarruselGiratorio etiqueta="Lo más pedido" fichas={[{ titulo: "Cortado", url: "/f.jpg", precio: "$2.400", href: "/carta" }]} respaldo={<p>Carrusel</p>} />
      <LibroQueSeAbre tapa={{ titulo: "La carta" }} hojas={hojas} />
      <CuponQueSeArranca titulo="2×1 en cafés" codigo="CAFE2X1" vence="2026-12-31" alArrancar={() => {}} />
      <StickerQueSeDespega debajo={<b>Un café gratis</b>} forma="cuadrado" alDespegar={() => {}}>Despégame</StickerQueSeDespega>
      <SellosConTimbre total={10} llenos={4} nuevos={1} premio="Café gratis" semilla="cafe" />
      <RuletaDePremios {...ruleta} />
      <ConPartitura partitura={partitura}><h2 data-mk-parte="titulo">Hola</h2></ConPartitura>
      <Luz {...luz}><p>Con luz a las {luzDeLaHora(new Date()).fuerza}</p></Luz>
    </PaginaRelato>
  </EstiloLaMente>
);
`);
// 2b. Un panel que usa solo dos piezas de interfaz (lo que pidió el front de La Mente).
writeFileSync(join(P, "panel-comic.tsx"), `
import { createRoot } from "react-dom/client";
import { BotonQueGuarda } from "motion-kit/interfaz";
import { Guia } from "motion-kit/comic";

createRoot(document.getElementById("raiz")!).render(
  <>
    <BotonQueGuarda alGuardar={() => Promise.resolve()}>Guardar</BotonQueGuarda>
    <Guia abierta pasos={[{ objetivo: "button", texto: "Aquí guardas." }]} />
  </>,
);
`);
// 2c. Un panel con un tema del catálogo (fase 2 de «Un solo motor»).
writeFileSync(join(P, "panel-temas.tsx"), `
import { createRoot } from "react-dom/client";
import { Tema, variablesDeTema } from "motion-kit/temas";

const cuerpo: Record<string, string> = variablesDeTema("taller", { para: "panel" });
createRoot(document.getElementById("raiz")!).render(
  <Tema tema="taller" para="panel"><p data-mk-parte="titulo">{cuerpo["--mk-trazo"]}</p></Tema>,
);
`);
writeFileSync(join(P, "panel-piezas.tsx"), `
import { createRoot } from "react-dom/client";
import { BarraLateral, BotonPanel, TarjetaFila } from "motion-kit/interfaz";

createRoot(document.getElementById("raiz")!).render(
  <>
    <BarraLateral grupos={[{ nombre: "Tu página", color: "#8b5cf6", secciones: [{ id: "precios", nombre: "Precios", icono: "🏷️", insignia: "2" }] }]} actual="precios" alElegir={() => {}} />
    <TarjetaFila titulo="Carta de verano" estado={{ texto: "Publicada", tono: "verde" }} acciones={<BotonPanel tamano="chico">Editar</BotonPanel>} />
    <BotonPanel>Nueva lista</BotonPanel>
  </>,
);
`);
writeFileSync(join(P, "panel-estilos-boton.tsx"), `
import { createRoot } from "react-dom/client";
import { useEstilosBotonPanel } from "motion-kit/interfaz";

function Enlace() {
  useEstilosBotonPanel();
  return <a className="mk-bp" data-tamano="chico" href="mailto:hola@lamente.cl">Escríbenos</a>;
}
createRoot(document.getElementById("raiz")!).render(<Enlace />);
`);
writeFileSync(join(P, "panel-control.tsx"), `
import { createRoot } from "react-dom/client";
import { useEstilosControl } from "motion-kit/interfaz";

function Precio() {
  useEstilosControl();
  return <input className="mk-control" aria-label="Precio" defaultValue="2800" />;
}
createRoot(document.getElementById("raiz")!).render(<Precio />);
`);
writeFileSync(join(P, "pagina-marco.tsx"), `
import { createRoot } from "react-dom/client";
import { LetrasTitulo, MarcoBloque } from "motion-kit/marco";

createRoot(document.getElementById("raiz")!).render(
  <MarcoBloque tipo="precios" version="carta" franja="superficie" ajustes={{ corte: "ola", efecto: "destellos", letras: "suben" }}>
    <h2><LetrasTitulo texto="Nuestra carta" letras="suben" /></h2>
  </MarcoBloque>,
);
`);
writeFileSync(join(P, "pagina-bloques.tsx"), `
import { createRoot } from "react-dom/client";
import { Bloque, precargarBloques } from "motion-kit/bloques";

precargarBloques(["buzon"]).then(() =>
  createRoot(document.getElementById("raiz")!).render(<Bloque tipo={"buzon" as never} franja="fondo" datos={{}} />),
);
`);
writeFileSync(join(P, "pagina-variables.tsx"), `
import { variablesDe } from "motion-kit/variables";

console.log(variablesDe({ id: "x", nombre: "X", para: ["pagina"], colores: { acento: "#123456" } }, { para: "pagina" }));
`);
writeFileSync(join(P, "pagina-armazon.tsx"), `
import { createRoot } from "react-dom/client";
import { Pagina, precargarPagina } from "motion-kit/armazon";

const diseno = { bloques: [{ tipo: "encabezado", version: "centrado", visible: true }, { tipo: "buzon", version: "boton", visible: true }, { tipo: "cotizaciones", version: "boton", visible: true }] };
precargarPagina(diseno as never).then(() =>
  createRoot(document.getElementById("raiz")!).render(<Pagina diseno={diseno as never} estilo={{ tema: { id: "clasico", nombre: "C", para: ["pagina"] } }} negocio={{ nombre: "C", slug: "c" }} bloques={{ buzon: { datos: {} }, cotizaciones: { datos: {} } }} />),
);
`);
writeFileSync(join(P, "pagina-interna.tsx"), `
import { createRoot } from "react-dom/client";
import { PaginaInterna } from "motion-kit/armazon-interna";

createRoot(document.getElementById("raiz")!).render(
  <PaginaInterna estilo={{ tema: { id: "clasico", nombre: "C", para: ["pagina"] } }} barra={{ nombre: "C", enlaces: [] }} pie={{}} pantallaCompleta>
    <main>Reserva tu hora</main>
  </PaginaInterna>,
);
`);
writeFileSync(join(P, "pagina-destacados.tsx"), `
import { createRoot } from "react-dom/client";
import { Pagina, cargarLetra, destacadosDe } from "motion-kit/armazon";

cargarLetra(undefined);
const destacados = destacadosDe([]);
createRoot(document.getElementById("raiz")!).render(<Pagina diseno={{ bloques: [] } as never} estilo={{ tema: { id: "clasico", nombre: "C", para: ["pagina"] } }} negocio={{ nombre: "C", slug: "c" }} destacados={destacados} />);
`);
writeFileSync(join(P, "panel-completo.tsx"), `
import { createRoot } from "react-dom/client";
import { Cargando, SubirImagen, ToastProvider, useToast } from "motion-kit/interfaz";

function Vista() {
  const toast = useToast();
  return (
    <Cargando listo forma="tarjeta">
      <SubirImagen etiqueta="Logo" forma="redonda" alElegir={() => toast("Guardado", { tipo: "bien" })} />
    </Cargando>
  );
}
createRoot(document.getElementById("raiz")!).render(<ToastProvider><Vista /></ToastProvider>);
`);
writeFileSync(join(P, "panel.tsx"), `
import { createRoot } from "react-dom/client";
import { Accordion, CountUp, type AccordionItem } from "motion-kit/interfaz";

const preguntas: AccordionItem[] = [{ title: "¿Cómo va el mes?", content: "Bien" }];
createRoot(document.getElementById("raiz")!).render(<><CountUp to={128} /><Accordion items={preguntas} /></>);
`);
writeFileSync(join(P, "tsconfig.json"), JSON.stringify({
  compilerOptions: { target: "ES2020", lib: ["ES2020", "DOM"], module: "ESNext", moduleResolution: "bundler", jsx: "react-jsx", strict: true, noEmit: true, skipLibCheck: false },
  files: ["pagina.tsx", "panel.tsx", "panel-completo.tsx", "panel-comic.tsx", "panel-temas.tsx"],
}));

let fallos = 0;
const ok = (c, m) => { console.log((c ? "ok   " : "FALLA") + " " + m); if (!c) fallos++; };

// 3. Tipos: el proyecto compila contra los .d.ts publicados.
try {
  execFileSync(resolve("node_modules/.bin/tsc"), ["-p", P], { encoding: "utf8", stdio: "pipe" });
  ok(true, "los tipos de motion-kit/encabezado, motion-kit/pagina y motion-kit/momentos resuelven");
} catch (e) {
  ok(false, "los tipos de motion-kit/encabezado, motion-kit/pagina y motion-kit/momentos resuelven:\n" + (e.stdout || e.message));
}

// 4. Empaquetar como lo haría la app (react afuera) y revisar qué entró.
const r = await build({
  entryPoints: [join(P, "pagina.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"],
  loader: { ".css": "css" }, logLevel: "error",
});
const entradas = Object.keys(r.metafile.inputs);
if (process.env.VER) console.log(entradas.join("\n"));
const delKit = entradas.filter((f) => f.includes("node_modules/motion-kit/"));
const fuera = delKit.filter((f) => /\/motion-kit\.js$|\/escena\.js$/.test(f));
ok(delKit.length > 0 && fuera.length === 0, "solo entra motion-kit/encabezado (no el paquete completo ni la escena)" + (fuera.length ? ": " + fuera.join(", ") : ""));
console.log("     archivos del kit que entran: " + delKit.map((f) => f.split("/").pop()).join(", "));
const css = Object.keys(r.metafile.outputs).find((f) => f.endsWith(".css"));
ok(Boolean(css) && r.metafile.outputs[css].bytes > 10_000, "el CSS del encabezado viaja como archivo");
ok(Boolean(css) && readFileSync(join(P, css), "utf8").includes(".mk-relato"), "el CSS de la página viaja como archivo");
ok(Boolean(css) && readFileSync(join(P, css), "utf8").includes(".mk-m-sellos-lista"), "el CSS de los momentos viaja como archivo");
const js = Object.entries(r.metafile.outputs).filter(([f]) => f.endsWith(".js")).map(([f]) => f);
const todo = js.map((f) => readFileSync(join(P, f), "utf8")).join("");
for (const pieza of ["mk-peso-barra", "mk-pag-precio"]) ok(!todo.includes(pieza), `no se cuela «${pieza}»`);
ok(existsSync(join(P, "node_modules/motion-kit/contrato/encabezado-motionkit.json")), "el contrato viaja en el paquete");

// 5. El panel: solo entra motion-kit/interfaz, liviano y sin ningún efecto de fondo.
const panel = await build({
  entryPoints: [join(P, "panel.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida-panel"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
});
const delKitPanel = Object.keys(panel.metafile.inputs).filter((f) => f.includes("node_modules/motion-kit/"));
const ajenos = delKitPanel.filter((f) => /\/(motion-kit|encabezado|pagina|escena|momentos|director|partitura|luz)\.js$/.test(f));
ok(delKitPanel.length > 0 && ajenos.length === 0, "el panel solo trae motion-kit/interfaz" + (ajenos.length ? ": " + ajenos.join(", ") : ""));
// Lo que baja al cargar el panel: su archivo y lo que importa de entrada. Un import() que quedó en un trozo compartido
// (el efecto «descifrar» de TextoCinetico) sale como archivo aparte, pero solo baja si alguien usa ese efecto.
const salidasPanel = panel.metafile.outputs;
const raizPanel = Object.keys(salidasPanel).find((f) => salidasPanel[f].entryPoint?.endsWith("panel.tsx"));
const alCargar = new Set();
for (const pendientes = [raizPanel]; pendientes.length; ) {
  const f = pendientes.pop();
  if (alCargar.has(f)) continue;
  alCargar.add(f);
  for (const i of salidasPanel[f].imports) if (i.kind === "import-statement" && !i.external) pendientes.push(i.path);
}
const jsPanel = [...alCargar].map((f) => readFileSync(join(P, f)));
const pesoPanel = jsPanel.reduce((t, x) => t + gzipSync(x, { level: 9 }).length, 0) / 1000;
ok(pesoPanel < 5, `el panel con Accordion y CountUp pesa ${pesoPanel.toFixed(1)} KB comprimidos al cargar (menos de 5)`);
// Ningún archivo del panel (ni los perezosos) trae clases de los fondos, escenas, encabezados o relatos.
const textoPanel = Object.keys(salidasPanel).filter((f) => f.endsWith(".js")).map((f) => readFileSync(join(P, f), "utf8")).join("");
for (const pieza of ["mk-lienzo", "mk-capa", "mk-escena", "mk-enc", "mk-relato"]) ok(!textoPanel.includes(pieza), `no se cuela «${pieza}» en el panel`);

// 6. El panel con las piezas nuevas (imágenes, avisos y cargas): también solo motion-kit/interfaz y nada pesado.
const completo = await build({
  entryPoints: [join(P, "panel-completo.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida-panel-completo"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
});
const delKitCompleto = Object.keys(completo.metafile.inputs).filter((f) => f.includes("node_modules/motion-kit/"));
const ajenosCompleto = delKitCompleto.filter((f) => /\/(motion-kit|encabezado|pagina|escena|momentos|director|partitura|luz)\.js$/.test(f));
ok(delKitCompleto.length > 0 && ajenosCompleto.length === 0, "el panel con imágenes, avisos y cargas solo trae motion-kit/interfaz" + (ajenosCompleto.length ? ": " + ajenosCompleto.join(", ") : ""));
const textoCompleto = Object.keys(completo.metafile.outputs).filter((f) => f.endsWith(".js")).map((f) => readFileSync(join(P, f), "utf8")).join("");
for (const pieza of ["mk-lienzo", "mk-capa", "mk-escena", "mk-enc", "mk-relato"]) ok(!textoCompleto.includes(pieza), `no se cuela «${pieza}» en el panel con imágenes, avisos y cargas`);
const pesoCompleto = Object.keys(completo.metafile.outputs).filter((f) => f.endsWith(".js")).reduce((t, f) => t + gzipSync(readFileSync(join(P, f)), { level: 9 }).length, 0) / 1000;
ok(pesoCompleto < 10, `el panel con imágenes, avisos y cargas pesa ${pesoCompleto.toFixed(1)} KB comprimidos (menos de 10)`);

// 7. El panel con el cómic: BotonQueGuarda (interfaz) y Guia (comic), sin nada pesado.
const comic = await build({
  entryPoints: [join(P, "panel-comic.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida-panel-comic"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
});
const delKitComic = Object.keys(comic.metafile.inputs).filter((f) => f.includes("node_modules/motion-kit/"));
const ajenosComic = delKitComic.filter((f) => /\/(motion-kit|encabezado|pagina|escena|momentos|director|partitura|luz)\.js$/.test(f));
ok(delKitComic.some((f) => f.endsWith("/comic.js")) && ajenosComic.length === 0, "el panel con el cómic solo trae motion-kit/interfaz y motion-kit/comic" + (ajenosComic.length ? ": " + ajenosComic.join(", ") : ""));
const textoComic = Object.keys(comic.metafile.outputs).filter((f) => f.endsWith(".js")).map((f) => readFileSync(join(P, f), "utf8")).join("");
for (const pieza of ["mk-lienzo", "mk-capa", "mk-escena", "mk-enc", "mk-relato"]) ok(!textoComic.includes(pieza), `no se cuela «${pieza}» en el panel con el cómic`);
const pesoComic = Object.keys(comic.metafile.outputs).filter((f) => f.endsWith(".js")).reduce((s, f) => s + gzipSync(readFileSync(join(P, f)), { level: 9 }).length, 0) / 1000;
ok(pesoComic < 10, `el panel con el botón que guarda y la guía pesa ${pesoComic.toFixed(1)} KB comprimidos (menos de 10)`);

// 8. El panel con un tema: solo motion-kit/temas (y lo poco de interfaz que usa), sin nada pesado; la firma va aparte.
const temas = await build({
  entryPoints: [join(P, "panel-temas.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida-panel-temas"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
});
const delKitTemas = Object.keys(temas.metafile.inputs).filter((f) => f.includes("node_modules/motion-kit/"));
const ajenosTemas = delKitTemas.filter((f) => /\/(motion-kit|encabezado|pagina|escena|momentos|director|partitura|luz|comic)\.js$/.test(f));
ok(delKitTemas.some((f) => f.endsWith("/temas.js")) && ajenosTemas.length === 0, "el panel con un tema solo trae motion-kit/temas" + (ajenosTemas.length ? ": " + ajenosTemas.join(", ") : ""));
const entradaTemas = Object.entries(temas.metafile.outputs).find(([, o]) => o.entryPoint)?.[0];
const pesoTemas = gzipSync(readFileSync(join(P, entradaTemas)), { level: 9 }).length / 1000;
ok(pesoTemas < 9, `el panel con un tema pesa ${pesoTemas.toFixed(1)} KB comprimidos al cargar (menos de 9; la firma se baja aparte)`);

// 9. El panel con las piezas del panel (fase 3): BotonPanel, TarjetaFila y BarraLateral solo traen motion-kit/interfaz.
const piezas = await build({
  entryPoints: [join(P, "panel-piezas.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida-panel-piezas"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
});
const delKitPiezas = Object.keys(piezas.metafile.inputs).filter((f) => f.includes("node_modules/motion-kit/"));
const ajenosPiezas = delKitPiezas.filter((f) => /\/(motion-kit|encabezado|pagina|escena|momentos|director|partitura|luz|comic|temas)\.js$/.test(f));
ok(delKitPiezas.some((f) => f.endsWith("/interfaz.js")) && ajenosPiezas.length === 0, "el panel con BotonPanel, TarjetaFila y BarraLateral solo trae motion-kit/interfaz" + (ajenosPiezas.length ? ": " + ajenosPiezas.join(", ") : ""));
const textoPiezas = Object.keys(piezas.metafile.outputs).filter((f) => f.endsWith(".js")).map((f) => readFileSync(join(P, f), "utf8")).join("");
for (const pieza of ["mk-lienzo", "mk-capa", "mk-escena", "mk-enc", "mk-relato", "mk-subir", "mk-confirmar"]) ok(!textoPiezas.includes(pieza), `no se cuela «${pieza}» en el panel con las piezas del panel`);
const pesoPiezas = Object.keys(piezas.metafile.outputs).filter((f) => f.endsWith(".js")).reduce((s, f) => s + gzipSync(readFileSync(join(P, f)), { level: 9 }).length, 0) / 1000;
ok(pesoPiezas < 6, `el panel con las piezas del panel pesa ${pesoPiezas.toFixed(1)} KB comprimidos (menos de 6)`);

// 10. Solo los estilos de BotonPanel (v0.9.1): trae su CSS y nada más de interfaz.
const estilosBoton = await build({
  entryPoints: [join(P, "panel-estilos-boton.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida-estilos-boton"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
});
const textoEstilosBoton = Object.keys(estilosBoton.metafile.outputs).filter((f) => f.endsWith(".js")).map((f) => readFileSync(join(P, f), "utf8")).join("");
ok(textoEstilosBoton.includes(".mk-bp[data-tamano=chico]"), "useEstilosBotonPanel trae el CSS del botón chico");
for (const pieza of ["mk-barra", "mk-tarjeta-fila", "mk-subir", "mk-confirmar"]) ok(!textoEstilosBoton.includes(pieza), `useEstilosBotonPanel no trae «${pieza}»`);

// 11. Solo los estilos de Campo para un control suelto (v0.9.2): trae su CSS y nada más de interfaz.
const control = await build({
  entryPoints: [join(P, "panel-control.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida-control"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
});
const textoControl = Object.keys(control.metafile.outputs).filter((f) => f.endsWith(".js")).map((f) => readFileSync(join(P, f), "utf8")).join("");
ok(textoControl.includes(".mk-control"), "useEstilosControl trae el CSS del control suelto");
for (const pieza of ["mk-barra", "mk-tarjeta-fila", "mk-subir", "mk-confirmar", "mk-bp"]) ok(!textoControl.includes(pieza), `useEstilosControl no trae «${pieza}»`);

// 12. Una página que solo usa el marco de bloque (fase 4): trae motion-kit/marco, liviano, sin relatos ni lo demás.
const marco = await build({
  entryPoints: [join(P, "pagina-marco.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida-marco"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
});
const delKitMarco = Object.keys(marco.metafile.inputs).filter((f) => f.includes("node_modules/motion-kit/"));
const ajenosMarco = delKitMarco.filter((f) => /\/(motion-kit|encabezado|pagina|escena|momentos|director|partitura|luz|interfaz|comic|temas)\.js$/.test(f));
ok(delKitMarco.some((f) => f.endsWith("/marco.js")) && ajenosMarco.length === 0, "una página con el marco solo trae motion-kit/marco" + (ajenosMarco.length ? ": " + ajenosMarco.join(", ") : ""));
// Lo que se baja al cargar: todos los trozos menos el de los efectos (EfectoMarco), que va perezoso.
const trozosMarco = Object.keys(marco.metafile.outputs).filter((f) => f.endsWith(".js") && !Object.keys(marco.metafile.outputs[f].inputs).some((i) => /EfectoMarco/.test(i)));
const textoMarco = trozosMarco.map((f) => readFileSync(join(P, f), "utf8")).join("");
for (const pieza of ["mk-relato", "mk-enc", "mk-escena", "mk-bp", "mk-campo"]) ok(!textoMarco.includes(pieza), `no se cuela «${pieza}» en una página con el marco`);
const pesoMarco = gzipSync(textoMarco, { level: 9 }).length / 1000;
ok(pesoMarco < 7.5, `una página con el marco y las letras pesa ${pesoMarco.toFixed(1)} KB comprimidos al cargar (menos de 7,5; los efectos se bajan aparte)`);
// esbuild marca cada import() como entrada: lo que importa es que los efectos vayan en un trozo sin el marco.
ok(Object.values(marco.metafile.outputs).some((o) => Object.keys(o.inputs).some((i) => /EfectoMarco/.test(i)) && !Object.keys(o.inputs).some((i) => /\/marco\.js$/.test(i))), "los efectos del bloque se bajan aparte (EfectoMarco)");

// 13. Una página con bloques (motion-kit/bloques): al cargar trae solo el cargador; cada bloque se baja aparte.
const bloques = await build({
  entryPoints: [join(P, "pagina-bloques.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida-bloques"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
});
const salidasB = bloques.metafile.outputs;
const raizB = Object.keys(salidasB).find((f) => salidasB[f].entryPoint?.endsWith("pagina-bloques.tsx"));
const alCargarB = new Set([raizB]);
for (const pend = [raizB]; pend.length; ) for (const i of salidasB[pend.pop()].imports) if (i.kind === "import-statement" && !i.external && !alCargarB.has(i.path)) alCargarB.add(i.path), pend.push(i.path);
const entradasB = [...alCargarB].flatMap((f) => Object.keys(salidasB[f].inputs));
const delKitB = entradasB.filter((f) => f.includes("node_modules/motion-kit/"));
ok(delKitB.length > 0 && !delKitB.some((f) => /\/(bloques-todos|motion-kit|momentos|pagina|interfaz|encabezado)\.js$/.test(f)), "una página con bloques trae motion-kit/bloques, sin bloques-todos ni lo demás");
ok(!delKitB.some((f) => /\/Bloque[A-Z][A-Za-z]*-[^/]*\.js$/.test(f)), "ningún bloque se baja al cargar: cada uno va aparte" + delKitB.filter((f) => /\/Bloque[A-Z]/.test(f)).join(", "));
// Y el buzón se baja aparte, en su propio pedazo, solo cuando se pide.
const perezososB = Object.keys(salidasB).filter((f) => !alCargarB.has(f) && f.endsWith(".js"));
ok(perezososB.some((f) => Object.keys(salidasB[f].inputs).some((i) => /\/BloqueBuzon-[^/]*\.js$/.test(i))), "el buzón se baja aparte, en su propio pedazo");
const pesoB = gzipSync([...alCargarB].map((f) => readFileSync(join(P, f), "utf8")).join(""), { level: 9 }).length / 1000;
ok(pesoB < 2, `una página con bloques pesa ${pesoB.toFixed(1)} KB comprimidos al cargar, sin los bloques (menos de 2)`);

// 14. variablesDe (motion-kit/variables): las variables de un tema sin los datos de los temas.
const vars = await build({
  entryPoints: [join(P, "pagina-variables.tsx")], absWorkingDir: P, bundle: true, format: "esm", minify: true, write: false,
  external: ["react", "react-dom", "react/jsx-runtime"], logLevel: "error",
});
const textoVars = vars.outputFiles[0].text;
ok(!/Hamburguesería|Clásica|Bosque/.test(textoVars), "motion-kit/variables no trae los datos de los temas");
const pesoVars = gzipSync(textoVars, { level: 9 }).length / 1000;
ok(pesoVars < 1.5, `variablesDe pesa ${pesoVars.toFixed(1)} KB comprimidos (menos de 1,5)`);

// 15. Una página entera (motion-kit/armazon): al cargar trae el armazón; los bloques, el encabezado del equipo, los
// relatos y la carta se bajan aparte.
const arm = await build({
  entryPoints: [join(P, "pagina-armazon.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida-armazon"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
});
const salA = arm.metafile.outputs;
const raizA = Object.keys(salA).find((f) => salA[f].entryPoint?.endsWith("pagina-armazon.tsx"));
const alCargarA = new Set([raizA]);
for (const pend = [raizA]; pend.length; ) for (const i of salA[pend.pop()].imports) if (i.kind === "import-statement" && !i.external && !alCargarA.has(i.path)) alCargarA.add(i.path), pend.push(i.path);
const delKitA = [...alCargarA].flatMap((f) => Object.keys(salA[f].inputs)).filter((f) => f.includes("node_modules/motion-kit/"));
ok(delKitA.length > 0 && !delKitA.some((f) => /\/(bloques-todos|momentos|encabezado|pagina|carta|temas)\.js$|\/Bloque[A-Z][A-Za-z]*-[^/]*\.js$/.test(f)), "una página entera trae el armazón; los bloques, los momentos, el encabezado, los relatos y la carta van aparte" + delKitA.filter((f) => /\/(bloques-todos|momentos|encabezado|pagina|carta|temas)\.js$|\/Bloque[A-Z]/.test(f)).join(", "));
const pesoA = gzipSync([...alCargarA].map((f) => readFileSync(join(P, f), "utf8")).join(""), { level: 9 }).length / 1000;
console.log(`      (una página entera con el armazón pesa ${pesoA.toFixed(1)} KB comprimidos al cargar, sin los bloques)`);

// 16. Una página interna (motion-kit/armazon-interna): el tema, la barra y el pie, sin la página ni los bloques; y el
// mismo pedazo que usa motion-kit/armazon (la pública y las internas no lo bajan dos veces).
const int = await build({
  entryPoints: [join(P, "pagina-interna.tsx"), join(P, "pagina-armazon.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida-interna"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
});
const salI = int.metafile.outputs;
const fijoDe = (entrada) => {
  const raiz = Object.keys(salI).find((f) => salI[f].entryPoint?.endsWith(entrada));
  const vistos = new Set([raiz]);
  for (const pend = [raiz]; pend.length; ) for (const i of salI[pend.pop()].imports) if (i.kind === "import-statement" && !i.external && !vistos.has(i.path)) vistos.add(i.path), pend.push(i.path);
  return vistos;
};
const alCargarI = fijoDe("pagina-interna.tsx");
const delKitI = [...alCargarI].flatMap((f) => Object.keys(salI[f].inputs)).filter((f) => f.includes("node_modules/motion-kit/"));
ok(delKitI.length > 0 && !delKitI.some((f) => /\/(armazon|bloques|bloques-todos|carta)\.js$|\/Bloque-[^/]*\.js$/.test(f)), "una página interna trae el tema, la barra y el pie, sin la página ni los bloques" + delKitI.filter((f) => /\/(armazon|bloques|carta)\.js$|\/Bloque-/.test(f)).join(", "));
const pesoI = gzipSync([...alCargarI].map((f) => readFileSync(join(P, f), "utf8")).join(""), { level: 9 }).length / 1000;
ok(pesoI < 6.5, `una página interna pesa ${pesoI.toFixed(1)} KB comprimidos al cargar (menos de 6,5)`);
const conBarra = (f) => Object.keys(salI[f].inputs).some((x) => /node_modules\/motion-kit\/dist\/PaginaInterna-[^/]*\.js$/.test(x));
const deLaPublica = fijoDe("pagina-armazon.tsx");
ok([...alCargarI].filter(conBarra).some((f) => deLaPublica.has(f)), "la pública y las internas comparten el pedazo de la barra, el pie y el tema");

// 17. La página principal arma «lo más pedido» con destacadosDe (de motion-kit/armazon) y el componente LoMasPedido
// sigue bajando aparte (pedido del front del 29-11: antes, destacadosDe lo arrastraba al cargar).
const des = await build({
  entryPoints: [join(P, "pagina-destacados.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida-destacados"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
});
const salD = des.metafile.outputs;
const raizD = Object.keys(salD).find((f) => salD[f].entryPoint?.endsWith("pagina-destacados.tsx"));
const alCargarD = new Set([raizD]);
for (const pend = [raizD]; pend.length; ) for (const i of salD[pend.pop()].imports) if (i.kind === "import-statement" && !i.external && !alCargarD.has(i.path)) alCargarD.add(i.path), pend.push(i.path);
const conLoMas = [...alCargarD].flatMap((f) => Object.keys(salD[f].inputs)).filter((f) => /LoMasPedido/.test(f));
ok(conLoMas.length === 0, "destacadosDe y cargarLetra (de motion-kit/armazon) no traen LoMasPedido al cargar" + conLoMas.join(", "));

// 18. Las piezas sueltas de la página (motion-kit/piezas-pagina, alineación con el front del 29-11): al cargar no traen
// los bloques, la página ni la carta (la versión viva y el encabezado del equipo bajan aparte, con import()).
writeFileSync(join(P, "piezas-pagina.tsx"), `
import { createRoot } from "react-dom/client";
import { TarjetaSellos, EncabezadoSeccion, ParAntesDespues, fechaCorta, esLinkResenaGoogle, EncabezadoDelEquipo } from "motion-kit/piezas-pagina";

createRoot(document.getElementById("raiz")!).render(
  <main>
    <EncabezadoSeccion etiqueta="Sellos" titulo={fechaCorta("2026-11-29")} />
    <TarjetaSellos sellosPremio={8} premio="un café" sellos={3} />
    <ParAntesDespues antes={{ url: "a.jpg" }} despues={{ url: "b.jpg" }} />
    <EncabezadoDelEquipo receta={{ titulo: "Hola" }} respaldo={<p>{String(esLinkResenaGoogle("x"))}</p>} mientrasCarga="respaldo" />
  </main>,
);
`);
const pie = await build({
  entryPoints: [join(P, "piezas-pagina.tsx")], absWorkingDir: P, bundle: true, splitting: true, format: "esm", minify: true,
  outdir: join(P, "salida-piezas"), metafile: true, write: true, jsx: "automatic", external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"], logLevel: "error",
});
const salP = pie.metafile.outputs;
const raizP = Object.keys(salP).find((f) => salP[f].entryPoint?.endsWith("piezas-pagina.tsx"));
const alCargarP = new Set([raizP]);
for (const pend = [raizP]; pend.length; ) for (const i of salP[pend.pop()].imports) if (i.kind === "import-statement" && !i.external && !alCargarP.has(i.path)) alCargarP.add(i.path), pend.push(i.path);
const delKitP = [...alCargarP].flatMap((f) => Object.keys(salP[f].inputs)).filter((f) => f.includes("node_modules/motion-kit/"));
const deMas = delKitP.filter((f) => /\/(armazon|bloques|bloques-todos|carta|momentos|encabezado)\.js$|\/Bloque[A-Z][A-Za-z]*-[^/]*\.js$/.test(f));
ok(delKitP.length > 0 && deMas.length === 0, "las piezas sueltas de la página no traen los bloques, la página, la carta, los momentos ni el encabezado al cargar" + deMas.join(", "));
const pesoP = gzipSync([...alCargarP].map((f) => readFileSync(join(P, f), "utf8")).join(""), { level: 9 }).length / 1000;
console.log(`      (las piezas sueltas pesan ${pesoP.toFixed(1)} KB comprimidos al cargar)`);

console.log(fallos ? `\n${fallos} fallas` : "\ntodo bien");
process.exit(fallos ? 1 : 0);
