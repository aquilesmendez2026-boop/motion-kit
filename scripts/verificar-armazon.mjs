// La prueba visual del armazón de la página (#armazon, motion-kit/armazon). Uso: npm run dev (en otra terminal) y
// después `node scripts/verificar-armazon.mjs [http://localhost:5173] [barra|fijo|relatos|vitrina]`.
import { chromium } from "playwright";

const base = process.argv.find((a) => /^https?:/.test(a)) ?? "http://localhost:5173";
const solo = process.argv.slice(2).find((a) => !/^https?:/.test(a));
let fallas = 0;
const revisar = (ok, texto) => {
  console.log(`${ok ? "✓" : "✗"} ${texto}`);
  if (!ok) fallas++;
};
const navegador = await chromium.launch();
async function abrir(ruta, { ancho = 390, alto = 844, reducido = true } = {}) {
  const ctx = await navegador.newContext({ viewport: { width: ancho, height: alto }, reducedMotion: reducido ? "reduce" : "no-preference" });
  const pagina = await ctx.newPage();
  const errores = [];
  pagina.on("pageerror", (e) => errores.push(e.message));
  pagina.on("console", (m) => m.type() === "error" && errores.push(m.text()));
  await pagina.route(/fonts\.googleapis|fonts\.gstatic/, (r) => r.fulfill({ status: 200, contentType: "text/css", body: "" }));
  await pagina.goto(`${base}/#armazon${ruta}`);
  await pagina.waitForSelector("[data-prueba=armazon]", { state: "attached", timeout: 20000 });
  await pagina.waitForTimeout(500);
  return { ctx, pagina, errores };
}

if (!solo || solo === "barra") {
  {
    const { ctx, pagina, errores } = await abrir("?piezas", { ancho: 1280 });
    const r = await pagina.evaluate(() => ({ nav: getComputedStyle(document.querySelector("[data-barra] nav")).display, boton: getComputedStyle(document.querySelector("[data-barra] [aria-controls]")).display }));
    revisar(r.nav !== "none" && r.boton === "none", `escritorio: el nav se ve y el botón del menú no (${r.nav} / ${r.boton})`);
    const alto = await pagina.$$eval("[data-barra] a", (l) => l.filter((a) => a.getBoundingClientRect().width).map((a) => a.getBoundingClientRect().height));
    revisar(alto.length > 0 && alto.every((x) => x >= 43.5), `escritorio: los enlaces de la barra miden 44 px de toque (${alto.map((x) => x.toFixed(0)).join(", ")})`);
    revisar(errores.length === 0, `escritorio: sin errores${errores.length ? ": " + errores[0] : ""}`);
    await ctx.close();
  }
  {
    const { ctx, pagina, errores } = await abrir("?piezas");
    const boton = pagina.locator("[data-barra] button[aria-controls]");
    revisar((await pagina.evaluate(() => getComputedStyle(document.querySelector("[data-barra] nav")).display)) === "none" && (await boton.isVisible()), "teléfono: el nav no se ve y el botón del menú sí");
    await boton.focus();
    await pagina.keyboard.press("Enter");
    const abierto = await boton.getAttribute("aria-expanded");
    const enlacesVisibles = await pagina.locator("[data-barra] [data-menu] a").evaluateAll((l) => l.filter((a) => a.getBoundingClientRect().height >= 43.5).length);
    revisar(abierto === "true" && enlacesVisibles >= 3, `teléfono: Enter abre el menú con sus enlaces de 44 px (${abierto}, ${enlacesVisibles})`);
    await pagina.keyboard.press("Escape");
    const foco = await pagina.evaluate(() => document.activeElement?.getAttribute("aria-controls") !== null && document.activeElement?.tagName === "BUTTON");
    revisar((await boton.getAttribute("aria-expanded")) === "false" && foco, "teléfono: Escape cierra el menú y el foco vuelve al botón");
    await boton.click();
    await pagina.locator("[data-barra] [data-menu] a").first().click();
    revisar((await boton.getAttribute("aria-expanded")) === "false" && /#/.test(pagina.url()), `teléfono: elegir una sección cierra el menú y lleva a ella (${pagina.url().split("#").pop()})`);
    await boton.click();
    await pagina.mouse.click(200, 700);
    revisar((await boton.getAttribute("aria-expanded")) === "false", "teléfono: tocar afuera cierra el menú");
    revisar(errores.length === 0, `teléfono: sin errores${errores.length ? ": " + errores[0] : ""}`);
    await ctx.close();
  }
}

if (!solo || solo === "fijo") {
  {
    const { ctx, pagina, errores } = await abrir("?piezas");
    await pagina.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await pagina.waitForTimeout(300);
    const r = await pagina.evaluate(() => {
      const b = document.querySelector("[data-boton-fijo] [data-boton=fijo]").getBoundingClientRect();
      const pie = document.querySelector("[data-sello-la-mente]");
      const ultimo = [...pie.querySelectorAll("a,p,span")].pop().getBoundingClientRect();
      return { abajo: Math.round(innerHeight - b.bottom), alto: Math.round(b.height), tapa: ultimo.bottom > b.top };
    });
    revisar(r.abajo <= 16 && r.alto >= 44, `teléfono: el botón fijo queda pegado abajo al bajar (a ${r.abajo} px del borde, ${r.alto} px de alto)`);
    revisar(!r.tapa, "teléfono: el botón fijo no tapa el pie");
    revisar(errores.length === 0, `teléfono: sin errores${errores.length ? ": " + errores[0] : ""}`);
    await ctx.close();
  }
  {
    const { ctx, pagina } = await abrir("?piezas", { ancho: 1280 });
    const visible = await pagina.locator("[data-boton-fijo]").isVisible();
    revisar(!visible, "escritorio: el botón fijo no aparece");
    await ctx.close();
  }
}

if (!solo || solo === "relatos") {
  const { ctx, pagina, errores } = await abrir("?d=comida-3&relato=hilo", { reducido: false });
  await pagina.waitForTimeout(3000);
  const r = await pagina.evaluate(() => ({ relatos: document.querySelectorAll("[data-mk-relato], [data-mk-relato-pagina], .mk-relato").length, bloques: document.querySelectorAll("[data-bloque]").length }));
  revisar(r.bloques > 3 && r.relatos > 0, `con un relato en la receta, la página carga los relatos (${r.relatos}) y dibuja sus bloques (${r.bloques})`);
  revisar(errores.length === 0, `relatos: sin errores${errores.length ? ": " + errores[0] : ""}`);
  await ctx.close();
}

await navegador.close();
console.log(fallas ? `\n${fallas} fallas` : "\nTodo bien.");
process.exit(fallas ? 1 : 0);
