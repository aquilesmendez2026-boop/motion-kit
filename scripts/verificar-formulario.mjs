// Verifica los formularios de página (motion-kit/formulario) en #formulario: en 390 y 1280, sin errores ni scroll de
// lado; 44 px en lo que se toca y 16 px en los controles; contraste AA en los cuatro temas (uno oscuro); el foco se ve;
// el buzón marca errores, se ocupa al enviar y avisa al terminar; la cantidad no pasa su tope; la reserva lleva el
// foco al título del paso; con movimiento reducido, nada gira.
// Uso: node scripts/verificar-formulario.mjs [url-base]   (necesita Playwright y la demo servida)
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:5173";
const TEMAS = ["clasico", "rock", "neon", "papel"];
const navegador = await chromium.launch();
let fallos = 0;
const ok = (c, m) => {
  console.log((c ? "ok   " : "FALLA") + " " + m);
  if (!c) fallos++;
};

/** Contraste del texto de cada elemento contra su fondo efectivo (el primero no transparente hacia arriba). */
const CONTRASTES = (raiz) => {
  const canal = (s) => {
    const m = /rgba?\(([^)]+)\)/.exec(s) || /color\(srgb ([^)]+)\)/.exec(s);
    if (!m) return null;
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    const esSrgb = s.startsWith("color(");
    const [r, g, b] = esSrgb ? p.slice(0, 3).map((x) => x * 255) : p.slice(0, 3);
    const a = p.length > 3 ? p[3] : 1;
    return { r, g, b, a };
  };
  const lum = ({ r, g, b }) => [r, g, b].map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0);
  const fondoDe = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const c = canal(getComputedStyle(e).backgroundColor);
      if (c && c.a > 0.5) return c;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };
  // Los bordes de lo que se completa o se toca (WCAG 1.4.11): 3:1 contra el fondo de alrededor (revisión final, 29-11).
  const bordes = [...raiz.querySelectorAll(".mk-fp-control, .mk-fp-opcion:not([data-elegida]):not([data-deshabilitada]), .mk-fp-cantidad")].map((el) => {
    const t = canal(getComputedStyle(el).borderTopColor);
    const f = fondoDe(el.parentElement);
    const [a, b] = [lum(t), lum(f)].sort((x, y) => y - x);
    return { que: "borde " + el.className.split(" ")[0], razon: (a + 0.05) / (b + 0.05), min: 3 };
  });
  const sel = ".mk-fp-boton[data-variante=principal], .mk-fp-boton[data-variante=secundario], .mk-fp-opcion:not([data-deshabilitada]), .mk-fp-etiqueta, .mk-fp-leyenda, .mk-fp-ayuda, .mk-fp-error, .mk-fp-control, .mk-fp-mensaje, .mk-fp-titulo, .mk-fp-numero, .mk-fp-pasos-texto";
  return [...raiz.querySelectorAll(sel)].map((el) => {
    const t = canal(getComputedStyle(el).color);
    const f = fondoDe(el);
    const [a, b] = [lum(t), lum(f)].sort((x, y) => y - x);
    return { que: el.className.split(" ")[0] + (el.dataset.variante ? `:${el.dataset.variante}` : "") + (el.hasAttribute("data-elegida") ? ":elegida" : ""), razon: (a + 0.05) / (b + 0.05), min: 4.5 };
  }).concat(bordes);
};

for (const [ancho, alto] of [
  [390, 844],
  [1280, 860],
]) {
  const ctx = await navegador.newContext({ viewport: { width: ancho, height: alto } });
  const p = await ctx.newPage();
  const errores = [];
  p.on("pageerror", (e) => errores.push(e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic/, (r) => r.fulfill({ status: 200, contentType: "text/css", body: "" }));
  await p.goto(base + "/#formulario");
  await p.waitForSelector('[data-prueba="tema-papel"] [data-prueba="reserva"]');
  await p.waitForTimeout(300);

  const lado = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  ok(lado <= 1, `${ancho}: sin scroll de lado (${lado} px de más)`);

  const chicos = await p.evaluate(() =>
    [...document.querySelectorAll(".mk-fp-boton, .mk-fp-opcion, .mk-fp-cantidad button")]
      .map((e) => e.getBoundingClientRect())
      .filter((r) => r.width > 0 && (r.width < 44 || r.height < 44)).length,
  );
  ok(chicos === 0, `${ancho}: todo lo que se toca mide al menos 44 × 44 (${chicos} más chicos)`);
  const letra = await p.evaluate(() => [...document.querySelectorAll(".mk-fp-control")].map((e) => getComputedStyle(e).fontSize).filter((f) => f !== "16px").length);
  ok(letra === 0, `${ancho}: los controles van en 16 px`);

  if (ancho === 390) {
    // Elegir algo en cada tema, para medir también el contraste de lo elegido.
    for (const t of TEMAS) {
      const r = await p.$eval(`[data-prueba="tema-${t}"]`, CONTRASTES);
      const malos = r.filter((x) => x.razon < x.min);
      ok(r.length > 20 && malos.length === 0, `${t}: contraste AA en ${r.length} textos y bordes${malos.length ? " → " + malos.slice(0, 3).map((m) => `${m.que} ${m.razon.toFixed(2)}`).join(", ") : ""}`);
    }

    // El foco se ve: la primera opción del buzón, con el teclado.
    const buzon = p.locator('[data-prueba="tema-clasico"] [data-prueba="buzon"]');
    await buzon.locator("input[type=radio]").first().focus();
    await p.keyboard.press("ArrowRight");
    const foco = await buzon.evaluate((b) => {
      const l = b.querySelector(".mk-fp-opcion:has(input:focus-visible)");
      return l ? getComputedStyle(l).outlineStyle : "ninguno";
    });
    ok(foco !== "none" && foco !== "ninguno", `el foco de una opción se ve con el teclado (${foco})`);

    // El buzón: sin datos marca los dos errores; con datos, se ocupa y avisa.
    const v = buzon.locator("textarea");
    await v.fill("");
    await buzon.locator('[data-prueba="enviar"]').click();
    const alertas = await buzon.locator('[role="alert"]').count();
    ok(alertas >= 1, `el buzón marca lo que falta (${alertas} avisos)`);
    await buzon.locator("label", { hasText: "Reclamo" }).click();
    ok((await buzon.locator('label[data-elegida]', { hasText: "Reclamo" }).count()) === 1, "la opción tocada queda marcada");
    await v.fill("Llegó frío el café.");
    await buzon.locator('[data-prueba="enviar"]').click();
    ok((await buzon.locator('[data-prueba="enviar"][aria-busy="true"]').count()) === 1, "al enviar, el botón queda ocupado");
    await buzon.locator('[role="status"]').waitFor({ timeout: 3000 });
    ok(true, "al terminar, avisa con calma (status)");

    // La cantidad no pasa su tope.
    const pedido = p.locator('[data-prueba="tema-clasico"] [data-prueba="pedido"]');
    const mas = pedido.getByRole("button", { name: "Agregar uno de Café con leche" });
    // aria-disabled deja el botón enfocable: Playwright no lo toca solo, así que se fuerza el toque.
    for (let i = 0; i < 6; i++) await mas.click({ force: true });
    const numero = await pedido.locator(".mk-fp-numero").first().textContent();
    ok(numero === "5" && (await mas.getAttribute("aria-disabled")) === "true", `la cantidad llega a su tope y no pasa (${numero})`);

    // La reserva: sin hora no avanza; con hora, el foco va al título del paso.
    const reserva = p.locator('[data-prueba="tema-clasico"] [data-prueba="reserva"]');
    await reserva.locator('[data-prueba="siguiente"]').click({ force: true });
    ok((await reserva.locator(".mk-fp-titulo").textContent()) === "Elige tu hora", "sin hora, «Siguiente» no avanza");
    await reserva.locator("label", { hasText: "10:30" }).click();
    await reserva.locator('[data-prueba="siguiente"]').click();
    await p.waitForTimeout(100);
    const enfocado = await p.evaluate(() => document.activeElement?.textContent);
    ok(enfocado === "Tus datos", `al avanzar, el foco va al título del paso («${enfocado}»)`);
    ok((await reserva.locator('li[aria-current="step"]').count()) === 1, "los pasos marcan el actual");
  }
  ok(errores.length === 0, `${ancho}: sin errores en la página` + (errores.length ? ": " + errores[0] : ""));
  await ctx.close();
}

// Con movimiento reducido, el botón ocupado no gira.
{
  const ctx = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.goto(base + "/#formulario?tema=clasico");
  const buzon = p.locator('[data-prueba="buzon"]');
  await buzon.locator("label", { hasText: "Sugerir" }).click();
  await buzon.locator("textarea").fill("Más mesas afuera.");
  await buzon.locator('[data-prueba="enviar"]').click();
  const giro = await buzon.locator(".mk-fp-girando").evaluate((e) => getComputedStyle(e).animationName);
  ok(giro === "none", `con movimiento reducido, nada gira (${giro})`);
  await ctx.close();
}

await navegador.close();
console.log(fallos ? `\n${fallos} fallas` : "\ntodo bien");
process.exit(fallos ? 1 : 0);
