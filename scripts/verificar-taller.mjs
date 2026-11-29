// La prueba visual del taller de bloques (#taller, la demo). Uso: npm run dev (en otra terminal) y después
// `node scripts/verificar-taller.mjs [http://localhost:5173] [escritorio|telefono]`.
import { chromium } from "playwright";

const base = process.argv.find((a) => /^https?:/.test(a)) ?? "http://localhost:5173";
const solo = process.argv.slice(2).find((a) => !/^https?:/.test(a));
let fallas = 0;
const revisar = (ok, texto) => {
  console.log(`${ok ? "✓" : "✗"} ${texto}`);
  if (!ok) fallas++;
};
const navegador = await chromium.launch();
async function abrir(query = "", { ancho = 1280, alto = 900 } = {}) {
  const ctx = await navegador.newContext({ viewport: { width: ancho, height: alto }, reducedMotion: "reduce", permissions: ["clipboard-read", "clipboard-write"] });
  const pagina = await ctx.newPage();
  const errores = [];
  pagina.on("pageerror", (e) => errores.push(e.message));
  pagina.on("console", (m) => m.type() === "error" && errores.push(m.text()));
  await pagina.route(/fonts\.googleapis|fonts\.gstatic/, (r) => r.fulfill({ status: 200, contentType: "text/css", body: "" }));
  await pagina.goto(`${base}/#taller${query ? "?" + query : ""}`);
  await pagina.waitForSelector("[data-prueba=taller]", { state: "attached", timeout: 20000 });
  const vista = pagina.frameLocator("[data-taller-vista]");
  await vista.locator("[data-bloque=encabezado]").waitFor({ state: "attached", timeout: 20000 });
  await pagina.waitForTimeout(400);
  return { ctx, pagina, vista, errores };
}
const marco = (pagina) => pagina.frame({ url: /#taller\?vista/ });
/** Espera a que la vista cumpla algo (la barra le habla por postMessage). */
const esperar = (pagina, fn, arg) => marco(pagina).waitForFunction(fn, arg, { timeout: 5000 }).then(() => true, () => false);

if (!solo || solo === "escritorio") {
  const { ctx, pagina, vista, errores } = await abrir();
  const enBarra = await pagina.locator("[data-taller-bloque]").evaluateAll((l) => l.map((b) => b.getAttribute("data-taller-bloque")));
  const enVista = await vista.locator("[data-bloque]").evaluateAll((l) => l.map((b) => b.getAttribute("data-bloque")));
  revisar(enBarra.length > 10 && enVista.every((t) => enBarra.includes(t)), `la barra lista los bloques de la página (${enBarra.length} en la barra, ${enVista.length} en la vista)`);

  await pagina.locator("[data-taller-bloque=precios]").click();
  revisar(await esperar(pagina, () => document.querySelector("[data-bloque=precios][data-taller-elegido]")), "elegir «Precios» en la barra lo marca en la página");

  const versiones = await pagina.locator("[data-taller-ajuste=version] select option").evaluateAll((l) => l.map((o) => o.value));
  const otra = versiones.find((v) => v !== "boton" && v);
  await pagina.locator("[data-taller-ajuste=version] select").selectOption(otra);
  revisar(await esperar(pagina, (v) => document.querySelector(`[data-bloque=precios][data-version="${v}"]`), otra), `cambiar la versión de precios a «${otra}» cambia la página`);

  await pagina.locator("[data-taller-ajuste=fondo] select").selectOption("acento");
  revisar(await esperar(pagina, () => document.querySelector("[data-bloque=precios]")?.getAttribute("data-franja") === "acento"), "cambiar el fondo de precios a acento cambia la franja");

  await vista.locator("[data-bloque=contacto]").click({ position: { x: 8, y: 8 } });
  revisar(await pagina.locator("[data-taller-bloque=contacto][aria-pressed=true]").count().then((n) => n === 1), "tocar contacto en la página lo elige en la barra");

  const antes = marco(pagina).url();
  await vista.locator("[data-bloque=contacto] a").first().click().catch(() => undefined);
  await pagina.waitForTimeout(300);
  revisar(marco(pagina).url() === antes, "tocar un enlace dentro de la página no navega");

  await pagina.locator("[data-taller-ancho=telefono]").click();
  await pagina.waitForTimeout(300);
  const anchoVista = await pagina.locator("[data-taller-vista]").evaluate((f) => f.getBoundingClientRect().width);
  revisar(Math.abs(anchoVista - 390) < 1, `«Teléfono» deja la página en 390 px (${anchoVista})`);
  const menu = await esperar(pagina, () => getComputedStyle(document.querySelector("[data-barra] [aria-controls]")).display !== "none");
  revisar(menu, "en 390 px la página muestra el menú del teléfono");

  const direccion = pagina.url();
  revisar(/precios\.fondo=acento/.test(direccion) && /ancho=telefono/.test(direccion) && /b=contacto/.test(direccion), "la dirección guarda lo elegido");
  await pagina.reload();
  await pagina.frameLocator("[data-taller-vista]").locator("[data-bloque=encabezado]").waitFor({ state: "attached", timeout: 20000 });
  revisar(await esperar(pagina, (v) => document.querySelector(`[data-bloque=precios][data-version="${v}"]`)?.getAttribute("data-franja") === "acento", otra), "al recargar con esa dirección, la página queda igual");
  revisar((await pagina.locator("[data-taller-bloque=contacto][aria-pressed=true]").count()) === 1, "al recargar, el bloque elegido sigue elegido");

  await pagina.locator("[data-taller-volver]").click();
  revisar(await esperar(pagina, () => document.querySelector("[data-bloque=precios]")?.getAttribute("data-version") === "boton"), "«Volver a empezar» deja la página de siempre");

  const sinSalirse = await pagina.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
  revisar(sinSalirse, "la barra y la página caben sin scroll de lado");
  revisar(errores.length === 0, `sin errores${errores.length ? ": " + errores[0] : ""}`);
  await ctx.close();
}

await navegador.close();
console.log(fallas ? `\n${fallas} fallas` : "\nTodo bien.");
process.exit(fallas ? 1 : 0);
