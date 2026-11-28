// La prueba visual de los bloques de la página (#bloques, motion-kit/bloques). Uso: npm run dev (en otra terminal) y
// después `node scripts/verificar-bloques.mjs [http://localhost:5173] [vitrina|disenos]`. Revisa, en cada caso de la
// vitrina: sin errores, sin correrse de lado en 390 px, enlaces y botones de 44 px o más, el texto de los botones en AA
// contra su fondo y, con movimiento reducido, nada que se mueva sin parar. Las capturas quedan en <tmp>/mk-bloques/.
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";

const base = process.argv.find((a) => /^https?:/.test(a)) ?? "http://localhost:5173";
const solo = process.argv.slice(2).find((a) => !/^https?:/.test(a));
let fallas = 0;
const revisar = (ok, texto) => {
  console.log(`${ok ? "✓" : "✗"} ${texto}`);
  if (!ok) fallas++;
};
const CAPTURAS = join(tmpdir(), "mk-bloques");
mkdirSync(CAPTURAS, { recursive: true });
const navegador = await chromium.launch();

async function abrir(ruta, { ancho = 390, reducido = false, tema = "" } = {}) {
  const ctx = await navegador.newContext({ viewport: { width: ancho, height: 844 }, reducedMotion: reducido ? "reduce" : "no-preference" });
  const pagina = await ctx.newPage();
  const errores = [];
  pagina.on("pageerror", (e) => errores.push(e.message));
  pagina.on("console", (m) => m.type() === "error" && errores.push(m.text()));
  await pagina.route(/fonts\.googleapis|fonts\.gstatic/, (r) => r.fulfill({ status: 200, contentType: "text/css", body: "" }));
  await pagina.goto(`${base}/#bloques${ruta}${tema}`);
  await pagina.waitForSelector("[data-prueba=bloques]", { timeout: 20000 });
  await pagina.waitForTimeout(600);
  return { ctx, pagina, errores };
}

/** Lo que se revisa dentro de la página: devuelve una lista de problemas por caso. */
const revisarCasos = () => {
  const lienzo = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  /** Cualquier color CSS (rgb, color(srgb…), oklab…) a [r, g, b, a] con un pixel de lienzo. */
  const rgba = (c) => {
    lienzo.clearRect(0, 0, 1, 1);
    lienzo.fillStyle = "#000";
    lienzo.fillStyle = c;
    lienzo.fillRect(0, 0, 1, 1);
    return [...lienzo.getImageData(0, 0, 1, 1).data];
  };
  const lum = ([r, g, b]) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const contraste = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  /** El fondo que se ve detrás de un elemento (el primero no transparente hacia arriba); null si hay una foto. */
  const fondoDe = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.backgroundImage && s.backgroundImage !== "none" && !/gradient/.test(s.backgroundImage)) return null;
      const c = rgba(s.backgroundColor);
      if (c[3] > 200) return c;
    }
    return [255, 255, 255, 255];
  };
  const ancho = document.documentElement.clientWidth;
  const problemas = [];
  for (const caso of document.querySelectorAll("[data-caso]")) {
    const id = caso.dataset.caso;
    const s = caso.querySelector("section[data-bloque]");
    if (!s) continue;
    if (s.scrollWidth > s.clientWidth + 1 || s.getBoundingClientRect().right > ancho + 1) problemas.push(`${id}: se corre de lado (${s.scrollWidth} > ${s.clientWidth})`);
    for (const el of s.querySelectorAll("a[href], button")) {
      const r = el.getBoundingClientRect();
      if (!r.width || getComputedStyle(el).visibility === "hidden") continue;
      if (r.height < 44 - 0.5) problemas.push(`${id}: «${el.textContent.trim().slice(0, 30)}» mide ${r.height.toFixed(0)} px de alto`);
      const fondo = fondoDe(el);
      if (!fondo || !el.textContent.trim()) continue;
      const c = contraste(rgba(getComputedStyle(el).color), fondo);
      if (c < 4.5) problemas.push(`${id}: «${el.textContent.trim().slice(0, 30)}» con contraste ${c.toFixed(2)}`);
    }
  }
  return { casos: document.querySelectorAll("[data-caso] section[data-bloque]").length, problemas, ancho: document.documentElement.scrollWidth <= ancho + 1 };
};

const TEMAS = [["", "clásico"], ["&tema=neon", "neón"], ["&tema=rustico", "rústico"]];

if (!solo || solo === "vitrina") {
  for (const [tema, nombre] of TEMAS) {
    const { ctx, pagina, errores } = await abrir("?v", { tema });
    const r = await pagina.evaluate(revisarCasos);
    revisar(r.ancho, `${nombre}: la página no se corre de lado en 390 px`);
    revisar(r.problemas.length === 0, `${nombre}: ${r.casos} casos sin problemas${r.problemas.length ? ":\n    " + r.problemas.slice(0, 25).join("\n    ") + (r.problemas.length > 25 ? `\n    (y ${r.problemas.length - 25} más)` : "") : ""}`);
    revisar(errores.length === 0, `${nombre}: sin errores${errores.length ? ": " + errores.slice(0, 3).join(" | ") : ""}`);
    await pagina.screenshot({ path: join(CAPTURAS, `vitrina-${nombre}.png`), fullPage: true });
    await ctx.close();
  }
  // En escritorio, tampoco se corre.
  {
    const { ctx, pagina, errores } = await abrir("?v", { ancho: 1280 });
    const r = await pagina.evaluate(revisarCasos);
    revisar(r.ancho && r.problemas.filter((p) => /se corre/.test(p)).length === 0, `escritorio: nada se corre de lado (${r.casos} casos)`);
    revisar(errores.length === 0, `escritorio: sin errores${errores.length ? ": " + errores.slice(0, 3).join(" | ") : ""}`);
    await ctx.close();
  }
  // Con movimiento reducido, nada queda moviéndose sin parar.
  {
    const { ctx, pagina } = await abrir("?v", { reducido: true });
    await pagina.waitForTimeout(1500);
    const sinFin = await pagina.evaluate(() =>
      document.getAnimations().filter((a) => a.playState === "running" && a.effect?.getComputedTiming().iterations === Infinity).map((a) => a.effect?.target?.closest?.("[data-caso]")?.dataset.caso ?? a.animationName ?? "?"),
    );
    revisar(sinFin.length === 0, `movimiento reducido: nada se mueve sin parar${sinFin.length ? ": " + [...new Set(sinFin)].join(", ") : ""}`);
    await ctx.close();
  }
}

if (!solo || solo === "disenos") {
  const { ctx, pagina, errores } = await abrir("?disenos");
  const r = await pagina.evaluate(() => ({ disenos: document.querySelectorAll("[data-diseno]").length, ancho: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1, bloques: document.querySelectorAll("[data-diseno] section[data-bloque]").length }));
  revisar(r.disenos === 29, `los 29 diseños de dev se dibujan (${r.disenos}, con ${r.bloques} bloques de motion-kit)`);
  revisar(r.ancho, "los diseños no se corren de lado en 390 px");
  revisar(errores.length === 0, `los diseños, sin errores${errores.length ? ": " + errores.slice(0, 3).join(" | ") : ""}`);
  await pagina.screenshot({ path: join(CAPTURAS, "disenos.png"), fullPage: true });
  await ctx.close();
}

await navegador.close();
console.log(fallas ? `\n${fallas} fallas` : "\nTodo bien.");
process.exit(fallas ? 1 : 0);
