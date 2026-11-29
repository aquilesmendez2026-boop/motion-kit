// La prueba visual de los bloques de la página (#bloques, motion-kit/bloques). Uso: npm run dev (en otra terminal) y
// después `node scripts/verificar-bloques.mjs [http://localhost:5173] [vitrina|disenos|versiones|envivo]`. Revisa, en cada caso de la
// vitrina: sin errores, sin correrse de lado en 390 px, enlaces y botones de 44 px o más, el texto de los botones en AA
// contra su fondo y, con movimiento reducido, nada que se mueva sin parar. Las capturas quedan en <tmp>/mk-bloques/.
// La parte `carta` (`node scripts/verificar-bloques.mjs [url] carta`) prueba la carta de precios (#carta-precios,
// motion-kit/carta): sin errores, sin correrse de lado en 390 px, toques de 44 px, texto en AA, columnas, la ficha del
// plato, el editor y el movimiento reducido.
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

async function abrir(ruta, { ancho = 390, reducido = false, tema = "", vitrina = "bloques", marca = "bloques" } = {}) {
  const ctx = await navegador.newContext({ viewport: { width: ancho, height: 844 }, reducedMotion: reducido ? "reduce" : "no-preference" });
  const pagina = await ctx.newPage();
  const errores = [];
  pagina.on("pageerror", (e) => errores.push(e.message));
  pagina.on("console", (m) => m.type() === "error" && errores.push(m.text()));
  await pagina.route(/fonts\.googleapis|fonts\.gstatic/, (r) => r.fulfill({ status: 200, contentType: "text/css", body: "" }));
  await pagina.goto(`${base}/#${vitrina}${ruta}${tema}`);
  await pagina.waitForSelector(`[data-prueba=${marca}]`, { timeout: 20000 });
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
    const s = caso.querySelector("[data-bloque]");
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
  return { casos: document.querySelectorAll("[data-caso] [data-bloque]").length, problemas, ancho: document.documentElement.scrollWidth <= ancho + 1 };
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

/** Lo que se revisa dentro de la carta: devuelve una lista de problemas por caso (toques, AA y correrse de lado). */
const revisarCartas = () => {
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
  /** El fondo que se ve detrás de un elemento; null si hay una foto o un degradado oscuro de por medio (no se mide). */
  const fondoDe = (el) => {
    if (el.closest("[data-pizarra]")) return [29, 40, 34, 255];
    if (el.closest(".mk-ca-dest-pie, .mk-ca-dlg-boton")) return null;
    for (let e = el; e; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.backgroundImage && s.backgroundImage !== "none" && !/gradient/.test(s.backgroundImage)) return null;
      const c = rgba(s.backgroundColor);
      if (c[3] > 200) return c;
    }
    return [255, 255, 255, 255];
  };
  const ancho = document.documentElement.clientWidth;
  const dentroDeScroll = (el, tope) => {
    for (let e = el.parentElement; e && e !== tope; e = e.parentElement) if (/(auto|scroll)/.test(getComputedStyle(e).overflowX)) return true;
    return false;
  };
  const problemas = [];
  let textos = 0;
  for (const caso of document.querySelectorAll("[data-caso]")) {
    const id = caso.dataset.caso;
    // Correrse de lado: nada pasa del borde de la pantalla, salvo lo que está dentro de algo que se desliza a propósito.
    for (const el of caso.querySelectorAll("*")) {
      const r = el.getBoundingClientRect();
      if (r.width && (r.right > ancho + 1 || r.left < -1) && !dentroDeScroll(el, caso)) {
        problemas.push(`${id}: <${el.tagName.toLowerCase()} class="${String(el.className).slice(0, 40)}"> pasa del borde (${r.left.toFixed(0)}–${r.right.toFixed(0)} de ${ancho})`);
        break;
      }
    }
    // Toques de 44 px: enlaces, botones y todo lo que se toca como botón (los platos).
    for (const el of caso.querySelectorAll("a[href], button, [role=button]")) {
      const r = el.getBoundingClientRect();
      if (!r.width || getComputedStyle(el).visibility === "hidden") continue;
      if (r.height < 44 - 0.5) problemas.push(`${id}: «${el.textContent.trim().slice(0, 30)}» (${el.tagName.toLowerCase()}${el.getAttribute("role") ? "[role]" : ""}) mide ${r.height.toFixed(0)} px de alto`);
    }
    // AA: cada texto contra su fondo (4,5; 3 si es grande: desde 24 px, o 18,66 px en negrita).
    for (const el of caso.querySelectorAll("*")) {
      if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      if (!r.width || s.visibility === "hidden" || s.opacity === "0") continue;
      const fondo = fondoDe(el);
      if (!fondo) continue;
      textos++;
      const px = parseFloat(s.fontSize);
      const grande = px >= 24 || (px >= 18.66 && Number(s.fontWeight) >= 700);
      const c = contraste(rgba(s.color), fondo);
      if (c < (grande ? 3 : 4.5)) problemas.push(`${id}: «${el.textContent.trim().slice(0, 30)}» con contraste ${c.toFixed(2)}`);
    }
  }
  return { casos: document.querySelectorAll("[data-caso]").length, textos, problemas, ancho: document.documentElement.scrollWidth <= ancho + 1 };
};

if (!solo || solo === "carta") {
  for (const [tema, nombre] of TEMAS) {
    const { ctx, pagina, errores } = await abrir("?v", { tema, vitrina: "carta-precios", marca: "carta" });
    await pagina.waitForSelector("[data-caso=estilo-libro] [class*=mk-m-libro]", { timeout: 10000 }).catch(() => {});
    const r = await pagina.evaluate(revisarCartas);
    revisar(r.ancho, `carta · ${nombre}: la página no se corre de lado en 390 px`);
    revisar(r.problemas.length === 0, `carta · ${nombre}: ${r.casos} casos y ${r.textos} textos sin problemas de lado, 44 px ni AA${r.problemas.length ? ":\n    " + r.problemas.slice(0, 25).join("\n    ") + (r.problemas.length > 25 ? `\n    (y ${r.problemas.length - 25} más)` : "") : ""}`);
    revisar(errores.length === 0, `carta · ${nombre}: sin errores${errores.length ? ": " + errores.slice(0, 3).join(" | ") : ""}`);
    if (nombre === "clásico") {
      // El libro se arma de verdad (motion-kit/momentos) dentro de la carta.
      revisar((await pagina.$$("[data-caso=estilo-libro] [class*=mk-m-libro]")).length > 0, "carta · el libro se arma con motion-kit/momentos");
      // En 390 px: dos tarjetas por fila en «fotos»; una columna en «fila» y en la clásica.
      const col = (sel) => pagina.$eval(sel, (e) => getComputedStyle(e).gridTemplateColumns.split(" ").length).catch(() => -1);
      revisar((await col("[data-caso=estilo-fotos] .mk-ca-malla")) === 2, "carta · 390 px: «fotos» a dos columnas");
      revisar((await col("[data-caso=estilo-fila] .mk-ca-filas")) === 1, "carta · 390 px: «fila» a una columna");
      revisar((await pagina.evaluate(() => [...document.querySelectorAll("[data-caso=estilo-clasica] section")].map((s) => Math.round(s.getBoundingClientRect().left)).every((x, _, a) => x === a[0]))), "carta · 390 px: la clásica a una columna");
      await pagina.screenshot({ path: join(CAPTURAS, "carta-clasico.png"), fullPage: true });
    }
    await ctx.close();
  }
  // En escritorio: nada se corre de lado y las columnas son las del front (container query: 4 tarjetas, 2 filas, 3 grupos).
  {
    const { ctx, pagina, errores } = await abrir("?v", { ancho: 1280, vitrina: "carta-precios", marca: "carta" });
    const r = await pagina.evaluate(revisarCartas);
    revisar(r.ancho && r.problemas.filter((p) => /pasa del borde/.test(p)).length === 0, `carta · escritorio: nada se corre de lado (${r.casos} casos)`);
    revisar(r.problemas.filter((p) => /contraste|px de alto/.test(p)).length === 0, `carta · escritorio: 44 px y AA${r.problemas.length ? ":\n    " + r.problemas.slice(0, 10).join("\n    ") : ""}`);
    const col = (sel) => pagina.$eval(sel, (e) => getComputedStyle(e).gridTemplateColumns.split(" ").length).catch(() => -1);
    revisar((await col("[data-caso=estilo-fotos] .mk-ca-malla")) === 4, "carta · 1280 px: «fotos» a cuatro columnas");
    revisar((await col("[data-caso=estilo-fila] .mk-ca-filas")) === 2, "carta · 1280 px: «fila» a dos columnas");
    revisar((await col("[data-caso=estilo-revista] .mk-ca-rev-grid")) === 2, "carta · 1280 px: los destacados de la revista a dos columnas");
    const tres = await pagina.evaluate(() => {
      const s = [...document.querySelectorAll("[data-caso=estilo-clasica] section")].map((e) => Math.round(e.getBoundingClientRect().top));
      return s.length === 3 && s.every((t) => t === s[0]);
    });
    revisar(tres, "carta · 1280 px: la clásica reparte sus tres grupos en una fila");
    revisar(errores.length === 0, `carta · escritorio: sin errores${errores.length ? ": " + errores.slice(0, 3).join(" | ") : ""}`);
    await pagina.screenshot({ path: join(CAPTURAS, "carta-escritorio.png"), fullPage: true });
    await ctx.close();
  }
  // La ficha del plato: se abre al tocar, con botones de 44 px, pasa de plato con las flechas y se cierra con Escape.
  {
    const { ctx, pagina, errores } = await abrir("?v", { vitrina: "carta-precios", marca: "carta" });
    const plato = "[data-caso=estilo-fotos] [data-plato='0-1']";
    await pagina.locator(plato).scrollIntoViewIfNeeded();
    await pagina.locator(plato).click();
    await pagina.waitForSelector("[data-ficha-plato]", { timeout: 3000 }).catch(() => {});
    const abierta = await pagina.evaluate(() => {
      const d = document.querySelector("[data-ficha-plato]");
      if (!d) return null;
      return { nombre: d.getAttribute("aria-label"), botones: [...d.querySelectorAll("button")].map((b) => [b.getAttribute("aria-label"), Math.round(b.getBoundingClientRect().width), Math.round(b.getBoundingClientRect().height)]), enfocado: document.activeElement?.getAttribute("aria-label"), ficha: d.querySelectorAll("[data-ficha]").length };
    });
    revisar(abierta?.nombre === "Capuchino", `carta · tocar un plato abre su ficha (${abierta?.nombre})`);
    revisar(abierta?.botones.length === 3 && abierta.botones.every(([, w, h]) => w >= 44 && h >= 44), `carta · los botones de la ficha miden 44 px o más (${JSON.stringify(abierta?.botones)})`);
    revisar(abierta?.enfocado === "Cerrar", "carta · al abrir la ficha, el foco va a «Cerrar»");
    revisar(abierta?.ficha === 1, "carta · la ficha en grande trae sus etiquetas y alérgenos");
    await pagina.screenshot({ path: join(CAPTURAS, "carta-ficha.png") });
    await pagina.keyboard.press("ArrowRight");
    revisar((await pagina.getAttribute("[data-ficha-plato]", "aria-label")) === "Latte de avena", "carta · la flecha pasa al plato siguiente");
    await pagina.keyboard.press("Escape");
    revisar((await pagina.$("[data-ficha-plato]")) === null, "carta · Escape cierra la ficha");
    revisar(await pagina.evaluate(() => document.activeElement?.getAttribute("data-plato") === "1-3" || document.activeElement?.getAttribute("data-plato") === "0-2" || Boolean(document.activeElement?.getAttribute("data-plato"))), "carta · al cerrar, el foco vuelve a un plato");
    // Tocar afuera también cierra, y la acción de Pedidos va al pie de la ficha.
    await pagina.locator("[data-caso=con-accion] [data-plato='0-0']").first().scrollIntoViewIfNeeded();
    await pagina.locator("[data-caso=con-accion] [data-plato='0-0']").first().click();
    revisar((await pagina.locator("[data-ficha-plato] >> text=Agregar al pedido").count()) === 1, "carta · la acción de la ficha (Pedidos) va al pie");
    await pagina.locator("[data-ficha-plato] >> text=Agregar al pedido").click();
    revisar((await pagina.$("[data-ficha-plato]")) === null, "carta · la acción puede cerrar la ficha");
    revisar(errores.length === 0, `carta · la ficha, sin errores${errores.length ? ": " + errores.slice(0, 3).join(" | ") : ""}`);
    await ctx.close();
  }
  // El editor: tocar un plato lo marca (y no abre ficha).
  {
    const { ctx, pagina } = await abrir("?v", { vitrina: "carta-precios", marca: "carta" });
    const sel = "[data-caso=editor-fotos] [data-plato='1-0']";
    await pagina.locator(sel).scrollIntoViewIfNeeded();
    await pagina.locator(sel).click();
    revisar((await pagina.getAttribute(sel, "aria-pressed")) === "true", "carta · en el editor, tocar un plato lo marca");
    revisar((await pagina.$("[data-ficha-plato]")) === null, "carta · en el editor no se abre la ficha");
    await pagina.locator(sel).focus();
    await pagina.keyboard.press("Enter");
    revisar((await pagina.$$("[data-caso=editor-fotos] [aria-pressed=true]")).length === 1, "carta · en el editor, con una tecla también (un solo plato marcado)");
    await ctx.close();
  }
  // Con movimiento reducido, ninguna animación de la carta corre; con movimiento, la de «flotar» sí.
  {
    const normal = await abrir("?v", { vitrina: "carta-precios", marca: "carta" });
    await normal.pagina.waitForTimeout(800);
    const corre = await normal.pagina.evaluate(() => document.getAnimations().filter((a) => /^mk-ca-/.test(a.animationName ?? "") && a.playState === "running").length);
    revisar(corre > 0, `carta · con movimiento, las animaciones de la lista corren (${corre})`);
    await normal.ctx.close();
    const { ctx, pagina } = await abrir("?v", { reducido: true, vitrina: "carta-precios", marca: "carta" });
    await pagina.waitForTimeout(1200);
    const sinFin = await pagina.evaluate(() => document.getAnimations().filter((a) => /^mk-ca-/.test(a.animationName ?? "")).length);
    revisar(sinFin === 0, `carta · movimiento reducido: ninguna animación de la carta${sinFin ? ` (${sinFin})` : ""}`);
    const todo = await pagina.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.effect?.getComputedTiming().iterations === Infinity).map((a) => a.effect?.target?.closest?.("[data-caso]")?.dataset.caso ?? a.animationName ?? "?"));
    revisar(todo.length === 0, `carta · movimiento reducido: nada se mueve sin parar${todo.length ? ": " + [...new Set(todo)].join(", ") : ""}`);
    await ctx.close();
  }
}

// Las versiones nuevas (tanda 1, v0.20.0): lo que el HTML solo no muestra de la marquesina.
if (!solo || solo === "versiones") {
  const tira = 'section[data-version=marquesina] [data-marq-corre]';
  const pos = (p) => p.evaluate((sel) => new DOMMatrix(getComputedStyle(document.querySelector(sel)).transform).m41, tira);
  {
    const { ctx, pagina, errores } = await abrir("?tipo=enlaces");
    await pagina.locator("section[data-version=marquesina]").first().scrollIntoViewIfNeeded();
    const a = await pos(pagina);
    await pagina.waitForTimeout(700);
    const b = await pos(pagina);
    revisar(Math.abs(b - a) > 2, `marquesina: la banda corre (${a.toFixed(0)} → ${b.toFixed(0)} px)`);
    const boton = pagina.locator("section[data-version=marquesina] .mk-bq-marq-pausa").first();
    await boton.click();
    await pagina.waitForTimeout(150);
    const c = await pos(pagina);
    await pagina.waitForTimeout(700);
    const d = await pos(pagina);
    revisar((await boton.getAttribute("aria-pressed")) === "true" && Math.abs(d - c) < 0.5, `marquesina: «Pausar» la para (${c.toFixed(1)} → ${d.toFixed(1)} px)`);
    await boton.click();
    await pagina.waitForTimeout(1500);
    // Con el teclado: el primer enlace (no copia) enfocado tiene que verse dentro de la ventana.
    await pagina.locator("section[data-version=marquesina] .mk-bq-marq-pildora:not([aria-hidden])").first().focus();
    await pagina.waitForTimeout(300);
    const r = await pagina.evaluate(() => {
      const el = document.activeElement;
      const v = el.closest(".mk-bq-marq-ventana").getBoundingClientRect();
      const e = el.getBoundingClientRect();
      return { dentro: e.left >= v.left - 1 && e.right <= v.right + 1, izq: Math.round(e.left - v.left) };
    });
    revisar(r.dentro, `marquesina: el enlace enfocado con el teclado se ve dentro de la banda (a ${r.izq} px del borde)`);
    revisar(errores.length === 0, `versiones: sin errores${errores.length ? ": " + errores[0] : ""}`);
    await ctx.close();
  }
  {
    const { ctx, pagina } = await abrir("?tipo=enlaces", { reducido: true });
    const r = await pagina.evaluate(() => {
      const m = document.querySelector("section[data-version=marquesina]");
      const iconos = [...m.querySelectorAll(".mk-bq-marq-pildora:not([aria-hidden]) svg")].map((s) => s.getBoundingClientRect().width);
      return { iconos, copias: [...m.querySelectorAll(".mk-bq-marq-pildora[aria-hidden]")].filter((x) => x.getBoundingClientRect().width).length, pausa: m.querySelector(".mk-bq-marq-pausa").getBoundingClientRect().width };
    });
    revisar(r.iconos.length > 0 && r.iconos.every((w) => w > 0) && r.copias === 0 && r.pausa === 0, `marquesina con movimiento reducido: quieta, sin copias ni «Pausar», con sus íconos (${r.iconos.join(", ")}; copias ${r.copias})`);
    await ctx.close();
  }
}

// «En vivo» (v0.23.0): el encabezado «directo», el bloque envivo y la marca de los enlaces, en el taller con el reloj de
// la demo. El video no se baja (YouTube responde una página vacía): se revisa su iframe.
if (!solo || solo === "envivo") {
  const abrirVivo = async (ev, { ancho = 390, reducido = false } = {}) => {
    const ctx = await navegador.newContext({ viewport: { width: ancho, height: 844 }, reducedMotion: reducido ? "reduce" : "no-preference" });
    const pagina = await ctx.newPage();
    const errores = [];
    pagina.on("pageerror", (e) => errores.push(e.message));
    pagina.on("console", (m) => m.type() === "error" && errores.push(m.text()));
    await pagina.route(/youtube-nocookie|player\.twitch|player\.kick|fonts\.g/, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<html></html>" }));
    await pagina.goto(`${base}/#taller?vista&encabezado.version=directo&envivo=${ev}`);
    await pagina.waitForSelector("[data-bloque=envivo]", { timeout: 20000 });
    await pagina.waitForTimeout(500);
    return { ctx, pagina, errores };
  };
  const medir = () => {
    const toques = [...document.querySelectorAll("[data-bloque=encabezado] a, [data-bloque=envivo] a, [data-bloque=envivo] button, [data-bloque=enlaces] a")].filter((a) => a.getBoundingClientRect().width && !a.closest("[aria-hidden=true]"));
    return { lado: document.documentElement.scrollWidth - document.documentElement.clientWidth, chicos: toques.filter((a) => a.getBoundingClientRect().height < 43.5).map((a) => a.textContent.trim().slice(0, 20)) };
  };
  for (const ancho of [390, 1280]) {
    {
      const { ctx, pagina, errores } = await abrirVivo("proxima", { ancho });
      const r = await pagina.evaluate(medir);
      const seg = () => pagina.evaluate(() => document.querySelector("[data-bloque=envivo] [data-cuenta] .mk-bq-cuenta-cajas > div:last-child > span:first-child").textContent);
      const a = await seg();
      await pagina.waitForTimeout(1200);
      const b = await seg();
      revisar(r.lado <= 1 && r.chicos.length === 0, `envivo próxima ${ancho}: sin correrse de lado (${r.lado}) y 44 px (${r.chicos.join(", ") || "todos"})`);
      revisar(a !== b, `envivo próxima ${ancho}: la cuenta corre (${a} → ${b})`);
      revisar(errores.length === 0, `envivo próxima ${ancho}: sin errores${errores.length ? ": " + errores[0] : ""}`);
      await ctx.close();
    }
    {
      const { ctx, pagina, errores } = await abrirVivo("vivo", { ancho });
      const r = await pagina.evaluate(medir);
      const f = await pagina.evaluate(() => {
        const i = document.querySelector("[data-bloque=envivo] iframe");
        return { lazy: i?.getAttribute("loading"), src: i?.getAttribute("src") ?? "", marca: document.querySelectorAll("[data-bloque=enlaces] [data-en-vivo]").length, pildora: Boolean(document.querySelector("[data-bloque=encabezado] [data-vivo]")) };
      });
      revisar(r.lado <= 1 && r.chicos.length === 0, `envivo en vivo ${ancho}: sin correrse de lado (${r.lado}) y 44 px (${r.chicos.join(", ") || "todos"})`);
      revisar(f.lazy === "lazy" && /youtube-nocookie\.com\/embed\//.test(f.src) && !/autoplay/.test(f.src), `envivo en vivo ${ancho}: video perezoso, sin cookies y sin reproducir solo (${f.src})`);
      revisar(f.pildora && f.marca === 1, `envivo en vivo ${ancho}: píldora en la portada y la marca en el enlace de YouTube (${f.marca})`);
      revisar(errores.length === 0, `envivo en vivo ${ancho}: sin errores${errores.length ? ": " + errores[0] : ""}`);
      await ctx.close();
    }
  }
  {
    const { ctx, pagina } = await abrirVivo("vivo", { reducido: true });
    const anim = await pagina.evaluate(() => [...document.querySelectorAll(".mk-bq-vivo-punto")].map((p) => getComputedStyle(p).animationName));
    revisar(anim.length > 0 && anim.every((a) => a === "none"), `envivo con movimiento reducido: los puntos no laten (${[...new Set(anim)].join(", ")})`);
    await ctx.close();
  }
}

if (!solo || solo === "roto") {
  // Un bloque que falla al dibujarse (un dato que falta) no tumba la página: el resto sigue.
  const ctx = await navegador.newContext({ viewport: { width: 390, height: 844 } });
  const pagina = await ctx.newPage();
  const sueltos = [];
  pagina.on("pageerror", (e) => sueltos.push(e.message));
  await pagina.goto(`${base}/#bloques?roto`);
  await pagina.waitForTimeout(1500);
  const buzon = await pagina.locator("[data-caso=roto-buzon] section[data-bloque=buzon]").count();
  revisar(buzon === 1 && sueltos.length === 0, `un bloque con un dato que falta no tumba la página (buzón: ${buzon}; errores sin atrapar: ${sueltos.length})`);
  await ctx.close();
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
