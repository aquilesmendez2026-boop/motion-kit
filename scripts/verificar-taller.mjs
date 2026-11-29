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
  const ventanas = [];
  ctx.on("page", (p) => ventanas.push(p.url()));
  await vista.locator("[data-bloque=contacto] a[target=_blank]").first().click();
  await vista.locator("[data-barra] nav a[href^='#']").first().click();
  await pagina.waitForTimeout(400);
  revisar(marco(pagina).url() === antes && ventanas.length === 0, `tocar un enlace dentro de la página no navega ni abre pestañas (${ventanas.length} pestañas)`);
  const bloqueado = await marco(pagina).evaluate(() => {
    let prevenido;
    const oir = (ev) => (prevenido = ev.defaultPrevented);
    addEventListener("click", oir);
    document.querySelector("[data-bloque=precios] h2").click();
    removeEventListener("click", oir);
    return prevenido;
  });
  revisar(bloqueado === false, "un toque fuera de un enlace no se bloquea (preguntas, casillas)");

  await pagina.locator("[data-taller-ajuste=fondo] select").first().waitFor();
  await pagina.locator("[data-taller-bloque=precios]").click();
  await pagina.locator("[data-taller-ajuste=fondo] select").selectOption("superficie");
  await pagina.locator(".tl > .tl-barra button:has-text('Copiar el enlace')").click();
  const copiado = await pagina.evaluate(() => navigator.clipboard.readText()).catch(() => "");
  revisar(/precios\.fondo=superficie/.test(copiado), `«Copiar el enlace» copia lo último elegido (${copiado.split("#")[1] ?? copiado})`);
  await pagina.locator("[data-taller-ajuste=fondo] select").selectOption("acento");
  await pagina.locator("[data-taller-bloque=contacto]").click();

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

  // Partir de un diseño que esconde bloques: «Se ve» los enciende.
  await pagina.locator(".tl > .tl-barra select").first().selectOption("comida-3");
  await pagina.waitForTimeout(400);
  const escondido = await pagina.locator("[data-taller-bloque][data-escondido]").first().getAttribute("data-taller-bloque");
  await pagina.locator(`[data-taller-bloque=${escondido}]`).click();
  await pagina.locator(".tl > .tl-barra [data-taller-ajustes] [role=switch]").first().click();
  revisar(await esperar(pagina, (t) => document.querySelector(`[data-bloque=${t}]`), escondido), `con «comida-3», «Se ve» enciende ${escondido}, que el diseño escondía`);
  await pagina.locator("[data-taller-volver]").click();

  const sinSalirse = await pagina.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
  revisar(sinSalirse, "la barra y la página caben sin scroll de lado");
  revisar(errores.length === 0, `sin errores${errores.length ? ": " + errores[0] : ""}`);
  await ctx.close();
}

if (!solo || solo === "escritorio") {
  const { ctx, pagina, vista, errores } = await abrir("d=constructor&m.constructor=x&m.toString=x&tema=nada");
  const n = await vista.locator("[data-bloque]").count();
  revisar(n > 10 && errores.length === 0, `una dirección rara (d=constructor, m.constructor) no rompe la página (${n} bloques${errores.length ? ", " + errores[0] : ""})`);
  await ctx.close();
}

if (!solo || solo === "telefono") {
  const { ctx, pagina, vista, errores } = await abrir("", { ancho: 390, alto: 844 });
  revisar(await pagina.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "teléfono: sin scroll de lado");
  const anchoVista = await pagina.locator("[data-taller-vista]").evaluate((f) => f.getBoundingClientRect().width);
  revisar(Math.abs(anchoVista - 390) < 1, `teléfono: la página ocupa el ancho (${anchoVista})`);
  const ajustar = pagina.locator("[data-taller-ajustar]");
  const caja = await ajustar.boundingBox();
  revisar(caja && caja.height >= 44 && caja.width >= 44, `teléfono: «Ajustar» se ve y mide 44 px (${caja?.width}×${caja?.height})`);
  const fijo = await vista.locator("[data-boton=fijo]").boundingBox().catch(() => null);
  revisar(Boolean(fijo) && caja.y + caja.height <= fijo.y, `teléfono: «Ajustar» no tapa el botón fijo de la página`);
  await ajustar.click();
  const hoja = pagina.locator("[role=dialog]");
  revisar(await hoja.waitFor({ state: "visible", timeout: 3000 }).then(() => true, () => false), "teléfono: «Ajustar» abre la hoja");
  await pagina.waitForTimeout(500);
  const malos = await hoja.evaluate((h) => {
    const lum = (c) => {
      const m = c.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0];
      const f = (x) => ((x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
      return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]);
    };
    const fondoDe = (el) => {
      for (let x = el; x; x = x.parentElement) {
        const c = getComputedStyle(x).backgroundColor;
        if (c && !/rgba\(.*,\s*0\)$|transparent/.test(c)) return c;
      }
      return "rgb(255,255,255)";
    };
    const r = [];
    for (const el of h.querySelectorAll("button, select, a, [role=switch], input")) {
      const b = el.getBoundingClientRect();
      if (!b.width || getComputedStyle(el).visibility === "hidden") continue;
      if (b.height < 43.5) r.push(`${el.tagName.toLowerCase()} «${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 20)}» mide ${Math.round(b.height)} px`);
      const [a, c] = [lum(getComputedStyle(el).color), lum(fondoDe(el))];
      const contraste = (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05);
      if (el.textContent.trim() && contraste < 4.5) r.push(`«${el.textContent.trim().slice(0, 20)}» con contraste ${contraste.toFixed(2)}`);
    }
    return r;
  });
  revisar(malos.length === 0, `teléfono: los controles de la hoja miden 44 px y cumplen AA${malos.length ? ": " + malos.slice(0, 5).join("; ") : ""}`);
  await pagina.keyboard.press("Escape");
  const cerrada = await hoja.waitFor({ state: "detached", timeout: 3000 }).then(() => true, () => false);
  const foco = await pagina.evaluate(() => document.activeElement?.hasAttribute("data-taller-ajustar"));
  revisar(cerrada && foco, `teléfono: Escape cierra la hoja y el foco vuelve a «Ajustar» (${cerrada}, ${foco})`);
  await vista.locator("[data-bloque=precios]").click({ position: { x: 8, y: 8 } });
  const abierta = await hoja.waitFor({ state: "visible", timeout: 3000 }).then(() => true, () => false);
  revisar(abierta && (await hoja.locator("[data-taller-bloque=precios][aria-pressed=true]").count()) === 1 && (await hoja.locator("[data-taller-ajustes]").count()) === 1, "teléfono: tocar un bloque abre la hoja con ese bloque y sus controles");
  const conTema = await hoja.locator("[data-taller-barra-hoja]").evaluate((h) => Boolean(h.closest("[data-mk-para=panel]")) && /Inter/.test(getComputedStyle(h).fontFamily));
  revisar(conTema, "teléfono: la hoja lleva el mismo tema y letra que la barra");
  await pagina.waitForTimeout(400);
  const malosBloque = await hoja.locator("[data-taller-ajustes]").evaluate((h) => [...h.querySelectorAll("select, [role=switch]")].filter((el) => el.getBoundingClientRect().height < 43.5).map((el) => `${el.tagName.toLowerCase()} ${Math.round(el.getBoundingClientRect().height)} px`));
  revisar(malosBloque.length === 0, `teléfono: los controles del bloque miden 44 px${malosBloque.length ? ": " + malosBloque.join(", ") : ""}`);
  revisar(errores.length === 0, `teléfono: sin errores${errores.length ? ": " + errores[0] : ""}`);
  await ctx.close();
}

await navegador.close();
console.log(fallas ? `\n${fallas} fallas` : "\nTodo bien.");
process.exit(fallas ? 1 : 0);
