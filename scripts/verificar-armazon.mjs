// La prueba visual del armazón de la página (#armazon, motion-kit/armazon). Uso: npm run dev (en otra terminal) y
// después `node scripts/verificar-armazon.mjs [http://localhost:5173] [barra|fijo|relatos|front|interna|vitrina]`.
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
    revisar((await boton.getAttribute("aria-expanded")) === "false" && /#precios$/.test(pagina.url()), `teléfono: elegir una sección cierra el menú y lleva a ella (${pagina.url().split("#").pop()})`);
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

// Los pedidos del front (28-11): los atributos de soporte llegan a la barra, al encabezado (también al del equipo) y al
// pie, y el encabezado del equipo se carga con el cargador del contexto (CargarEncabezadoArmazon).
if (!solo || solo === "front") {
  const { readdirSync } = await import("node:fs");
  const d = readdirSync("pruebas/casos-diseno").filter((f) => f.endsWith(".json"))[0].replace(".json", "");
  {
    const { ctx, pagina, errores } = await abrir(`?d=${d}&soporte`);
    const r = await pagina.evaluate(() => ["header[data-barra]", "[data-bloque=encabezado]", "footer"].map((s) => document.querySelector(s)?.getAttribute("data-soporte")));
    revisar(r.join() === "pagina.barra,pagina.encabezado,pagina.sello", `soporte: la barra, el encabezado y el pie llevan su data-soporte (${r.join(", ")})`);
    revisar(errores.length === 0, `soporte: sin errores${errores.length ? ": " + errores[0] : ""}`);
    await ctx.close();
  }
  {
    const { ctx, pagina, errores } = await abrir(`?d=${d}&soporte&equipo`);
    const listo = await pagina.waitForSelector("[data-bloque=encabezado][data-del-equipo]", { timeout: 8000 }).then(() => true, () => false);
    const r = await pagina.evaluate(() => ({ soporte: document.querySelector("[data-del-equipo]")?.getAttribute("data-soporte"), contexto: Boolean(window.__mkEncabezadoPorContexto), uno: document.querySelectorAll("[data-bloque=encabezado]").length }));
    revisar(listo && r.soporte === "pagina.encabezado" && r.uno === 1, `equipo: el encabezado del equipo lleva su data-soporte (${listo}, ${r.soporte}, ${r.uno} encabezado)`);
    revisar(r.contexto, "equipo: se cargó con el cargador del contexto (CargarEncabezadoArmazon)");
    revisar(errores.length === 0, `equipo: sin errores${errores.length ? ": " + errores[0] : ""}`);
    await ctx.close();
  }
}

// Una página interna (motion-kit/armazon-interna): la barra, lo propio y el pie, con el tema; 44 px, sin correrse de lado.
if (!solo || solo === "interna") {
  for (const ancho of [390, 1280]) {
    const { ctx, pagina, errores } = await abrir("?interna", { ancho });
    const r = await pagina.evaluate(() => {
      const raiz = document.querySelector("[data-pagina-interna]");
      const orden = [...raiz.children].map((e) => e.tagName.toLowerCase()).join(",");
      const toques = [...raiz.querySelectorAll("a[href], button")].filter((a) => a.getBoundingClientRect().width && !a.closest("[hidden]")).map((a) => a.getBoundingClientRect().height);
      return { orden, chicos: toques.filter((x) => x < 43.5).length, toques: toques.length, lado: document.documentElement.scrollWidth - document.documentElement.clientWidth, fija: getComputedStyle(raiz.querySelector("[data-barra]")).position, tema: raiz.getAttribute("data-mk-tema") };
    });
    revisar(r.orden === "header,main,footer" && r.tema === "clasico", `${ancho} px: barra, lo propio y pie, con el tema (${r.orden}, ${r.tema})`);
    revisar(r.fija === "sticky", `${ancho} px: la barra queda fija arriba (${r.fija})`);
    revisar(r.toques > 3 && r.chicos === 0, `${ancho} px: los ${r.toques} enlaces y botones miden 44 px (${r.chicos} chicos)`);
    revisar(r.lado <= 1, `${ancho} px: sin correrse de lado (${r.lado})`);
    revisar(errores.length === 0, `${ancho} px: sin errores${errores.length ? ": " + errores[0] : ""}`);
    await ctx.close();
  }
}

// El artículo de una novedad (motion-kit/articulo), dentro de una página interna. El video no se baja.
if (!solo || solo === "articulo") {
  for (const ancho of [390, 1280]) {
    const ctx = await navegador.newContext({ viewport: { width: ancho, height: 844 } });
    const pagina = await ctx.newPage();
    const errores = [];
    pagina.on("pageerror", (e) => errores.push(e.message));
    pagina.on("console", (m) => m.type() === "error" && errores.push(m.text()));
    await pagina.route(/youtube-nocookie|fonts\.g/, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<html></html>" }));
    await pagina.goto(`${base}/#armazon?articulo`);
    await pagina.waitForSelector("[data-articulo]", { timeout: 20000 });
    await pagina.waitForTimeout(400);
    const r = await pagina.evaluate(() => {
      const a = document.querySelector("[data-articulo]");
      const toques = [...a.querySelectorAll("a[href]")].map((x) => x.getBoundingClientRect().height);
      const i = a.querySelector("iframe");
      return { lado: document.documentElement.scrollWidth - document.documentElement.clientWidth, toques, parrafos: a.querySelectorAll("[data-parrafo]").length, lazy: i?.getAttribute("loading"), src: i?.getAttribute("src") ?? "" };
    });
    revisar(r.lado <= 1, `artículo ${ancho}: sin correrse de lado (${r.lado})`);
    revisar(r.toques.length > 0 && r.toques.every((x) => x >= 43.5), `artículo ${ancho}: «Volver» mide 44 px (${r.toques.map((x) => x.toFixed(0)).join(", ")})`);
    revisar(r.parrafos === 3 && r.lazy === "lazy" && /youtube-nocookie/.test(r.src), `artículo ${ancho}: párrafos y video sin cookies, perezoso (${r.parrafos}, ${r.lazy})`);
    revisar(errores.length === 0, `artículo ${ancho}: sin errores${errores.length ? ": " + errores[0] : ""}`);
    await ctx.close();
  }
}

if (!solo || solo === "vitrina") {
  const { readdirSync } = await import("node:fs");
  const disenos = readdirSync("pruebas/casos-diseno").filter((f) => f.endsWith(".json")).map((f) => f.replace(".json", ""));
  /** Lo que se revisa en cada página: se corre de lado, 44 px y AA en enlaces y botones visibles (fuera de fotos). */
  const revisarPagina = () => {
    const lienzo = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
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
    const fondoDe = (el) => {
      for (let e = el; e; e = e.parentElement) {
        const s = getComputedStyle(e);
        if (s.backgroundImage && s.backgroundImage !== "none" && !/gradient/.test(s.backgroundImage)) return null;
        const c = rgba(s.backgroundColor);
        if (c[3] > 200) return c;
      }
      return [255, 255, 255, 255];
    };
    const problemas = [];
    const ancho = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth > ancho + 1) problemas.push(`se corre de lado (${document.documentElement.scrollWidth} > ${ancho})`);
    for (const el of document.querySelectorAll("[data-prueba=armazon] a[href], [data-prueba=armazon] button")) {
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      if (!r.width || s.visibility === "hidden" || el.closest("[hidden],[data-encabezado-cargando],[data-boton-fijo]")) continue;
      if (r.height < 43.5) problemas.push(`«${el.textContent.trim().slice(0, 24)}» mide ${r.height.toFixed(0)} px`);
      // Lo que se ve: la píldora de adentro (data-boton) si el enlace solo da el toque.
      const visto = el.querySelector("[data-boton]") ?? el;
      const fondo = fondoDe(visto);
      if (fondo && el.textContent.trim()) {
        const c = contraste(rgba(getComputedStyle(visto).color), fondo);
        if (c < 4.5) problemas.push(`«${el.textContent.trim().slice(0, 24)}» con contraste ${c.toFixed(2)}`);
      }
    }
    return problemas;
  };
  const malos = [];
  for (const [ancho, variantes] of [[390, ["", "&v=largo", "&v=vacio"]], [1280, [""]]]) {
    const { ctx, pagina, errores } = await abrir(`?d=${disenos[0]}`, { ancho });
    for (const d of disenos)
      for (const v of variantes) {
        await pagina.goto(`${base}/#armazon?d=${d}${v}`);
        await pagina.reload();
        await pagina.waitForSelector("[data-prueba=armazon] [data-barra]", { timeout: 20000 }).catch(() => {});
        await pagina.waitForTimeout(400);
        const p = await pagina.evaluate(revisarPagina);
        if (p.length) malos.push(`${d}${v} (${ancho}): ${[...new Set(p)].slice(0, 4).join("; ")}`);
      }
    revisar(errores.length === 0, `${ancho} px: los ${disenos.length} diseños sin errores${errores.length ? ": " + [...new Set(errores)].slice(0, 2).join(" | ") : ""}`);
    await ctx.close();
  }
  revisar(malos.length === 0, `los diseños se ven bien (sin correrse, 44 px, AA)${malos.length ? ":\n    " + malos.slice(0, 200).join("\n    ") + (malos.length > 15 ? `\n    (y ${malos.length - 15} más)` : "") : ""}`);
}

await navegador.close();
console.log(fallas ? `\n${fallas} fallas` : "\nTodo bien.");
process.exit(fallas ? 1 : 0);
