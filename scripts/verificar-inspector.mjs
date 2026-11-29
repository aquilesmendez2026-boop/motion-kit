// Verifica el inspector del Estudio (#inspector): el oscuro completo de «lamente» con la densidad compacta, contraste AA,
// sin scroll de lado en el teléfono, y con el teclado: el menú (flechas, Escape y el foco de vuelta), el diálogo (el foco
// entra, queda atrapado, Escape cierra y el foco vuelve), las pestañas (las flechas activan) y la tabla con su propio
// desplazamiento. Con el dedo, 44 px.
// Uso: node scripts/verificar-inspector.mjs [url-base]   (necesita Playwright y la demo servida)
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:5173";
const navegador = await chromium.launch();
let fallos = 0;
const ok = (c, m) => {
  console.log((c ? "ok   " : "FALLA") + " " + m);
  if (!c) fallos++;
};

const CONTRASTES = (raiz) => {
  const canal = (s) => {
    const m = /rgba?\(([^)]+)\)/.exec(s) || /color\(srgb ([^)]+)\)/.exec(s);
    if (!m) return null;
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    const [r, g, b] = s.startsWith("color(") ? p.slice(0, 3).map((x) => x * 255) : p.slice(0, 3);
    return { r, g, b, a: p.length > 3 ? p[3] : 1 };
  };
  const lum = ({ r, g, b }) => [r, g, b].map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0);
  const fondo = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const c = canal(getComputedStyle(e).backgroundColor);
      if (c && c.a > 0.5) return c;
    }
    return { r: 255, g: 255, b: 255 };
  };
  return [...raiz.querySelectorAll(".mk-seccion-titulo, .mk-seccion-bajada, .mk-campo-etiqueta, .mk-campo-ayuda, .mk-pestana, .mk-tabla th, .mk-tabla td, .mk-bp, .mk-pastilla, [data-prueba=elegido]")]
    .filter((el) => el.getClientRects().length && !el.closest("[aria-disabled=true]"))
    .map((el) => {
      const [a, b] = [lum(canal(getComputedStyle(el).color)), lum(fondo(el))].sort((x, y) => y - x);
      return { que: el.className || el.tagName, razon: (a + 0.05) / (b + 0.05) };
    });
};

// En el computador, con el teclado.
{
  const ctx = await navegador.newContext({ viewport: { width: 1280, height: 860 } });
  const p = await ctx.newPage();
  const errores = [];
  p.on("pageerror", (e) => errores.push(e.message));
  await p.goto(base + "/#inspector");
  await p.waitForSelector('[data-prueba="inspector"] .mk-tabla');

  const trazo = await p.$eval(".mk-seccion", (e) => getComputedStyle(e).borderTopWidth);
  ok(trazo === "1px", `la densidad compacta pone la línea fina (${trazo})`);
  const malos = (await p.$eval('[data-prueba="inspector"]', CONTRASTES)).filter((x) => x.razon < 4.5);
  ok(malos.length === 0, "contraste AA en el oscuro compacto" + (malos.length ? " → " + malos.slice(0, 3).map((m) => `${m.que} ${m.razon.toFixed(2)}`).join(", ") : ""));

  // El menú.
  const boton = p.getByRole("button", { name: "Acciones", exact: true });
  await boton.focus();
  await p.keyboard.press("ArrowDown");
  ok((await p.evaluate(() => document.activeElement?.textContent)) === "Duplicar", "flecha abajo abre el menú y enfoca la primera acción");
  await p.keyboard.press("ArrowDown");
  ok((await p.evaluate(() => document.activeElement?.textContent)) === "Borrar", "las flechas saltan la acción deshabilitada");
  await p.keyboard.press("Escape");
  ok((await p.locator('[role="menu"]').count()) === 0 && (await p.evaluate(() => document.activeElement?.textContent)) === "Acciones", "Escape cierra y el foco vuelve al botón");
  await boton.click();
  await p.getByRole("menuitem", { name: "Duplicar" }).click();
  ok((await p.locator('[data-prueba="elegido"]').textContent()) === "Elegiste: duplicar", "elegir una acción la avisa y cierra el menú");
  await boton.click();
  await p.mouse.click(1200, 800);
  ok((await p.locator('[role="menu"]').count()) === 0, "tocar afuera cierra el menú");

  // El botón presionado.
  await p.locator('[data-prueba="negrita"]').click();
  ok((await p.locator('[data-prueba="negrita"]').getAttribute("aria-pressed")) === "true", "el botón de ícono queda presionado");

  // Las pestañas.
  await p.getByRole("tab", { name: "Fondo" }).focus();
  await p.keyboard.press("ArrowRight");
  ok((await p.getByRole("tab", { name: "Letra" }).getAttribute("aria-selected")) === "true" && (await p.getByRole("tabpanel").textContent()) === "La letra del título.", "la flecha activa la pestaña siguiente y su panel");
  await p.keyboard.press("End");
  ok((await p.evaluate(() => document.activeElement?.textContent)) === "Movimiento", "Fin va a la última habilitada");

  // El diálogo.
  const abrir = p.locator('[data-prueba="abrir-dialogo"]');
  await abrir.click();
  await p.waitForSelector('[role="dialog"]');
  ok((await p.evaluate(() => document.activeElement?.getAttribute("data-prueba"))) === "nombre-dialogo", "al abrir, el foco entra al campo del diálogo");
  // El diálogo va al final del body: igual tiene que llevar los colores del tema de donde se abrió (captura del 29-11).
  const fondoDialogo = await p.$eval(".mk-dialogo", (e) => getComputedStyle(e).backgroundColor);
  const fondoSeccion = await p.$eval(".mk-seccion", (e) => getComputedStyle(e).backgroundColor);
  ok(fondoDialogo === fondoSeccion, `el diálogo lleva los colores del tema de donde se abrió (${fondoDialogo} y ${fondoSeccion})`);
  const malosDialogo = (await p.$eval(".mk-dialogo", CONTRASTES)).filter((x) => x.razon < 4.5);
  ok(malosDialogo.length === 0, "contraste AA dentro del diálogo" + (malosDialogo.length ? " → " + malosDialogo.slice(0, 3).map((m) => `${m.que} ${m.razon.toFixed(2)}`).join(", ") : ""));
  for (let i = 0; i < 6; i++) await p.keyboard.press("Tab");
  ok(await p.evaluate(() => Boolean(document.activeElement?.closest('[role="dialog"]'))), "con Tab, el foco no sale del diálogo");
  ok((await p.evaluate(() => document.body.style.overflow)) === "hidden", "la página de atrás no se desplaza");
  // Un menú dentro del diálogo: Escape cierra el menú y el diálogo sigue; Tab no saca el foco del diálogo.
  const mas = p.getByRole("button", { name: "Más" });
  await mas.focus();
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("Escape");
  ok((await p.locator('[role="menu"]').count()) === 0 && (await p.locator('[role="dialog"]').count()) === 1, "Escape en un menú dentro del diálogo cierra el menú, no el diálogo");
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("Tab");
  ok(await p.evaluate(() => Boolean(document.activeElement?.closest('[role="dialog"]'))), "Tab en un menú dentro del diálogo deja el foco en el diálogo");
  await p.locator('[data-prueba="nombre-dialogo"]').focus();
  await p.keyboard.press("Escape");
  ok((await p.locator('[role="dialog"]').count()) === 0, "Escape cierra el diálogo");
  ok((await p.evaluate(() => document.activeElement?.getAttribute("data-prueba"))) === "abrir-dialogo", "el foco vuelve al botón que lo abrió");
  ok((await p.evaluate(() => document.body.style.overflow)) === "", "la página vuelve a desplazarse");
  // Un diálogo que abre otro y se cierra (en otro orden): al final la página vuelve a desplazarse.
  await abrir.click();
  await p.locator('[data-prueba="cambiar-dialogo"]').click();
  await p.waitForSelector('[role="dialog"] >> text=Historial');
  ok((await p.evaluate(() => document.body.style.overflow)) === "hidden", "con el segundo diálogo abierto, la página de atrás sigue quieta");
  await p.keyboard.press("Escape");
  ok((await p.locator('[role="dialog"]').count()) === 0 && (await p.evaluate(() => document.body.style.overflow)) === "", "cerrados los dos, la página vuelve a desplazarse");
  // Un menú en la última fila de la tabla: se ve entero, no se recorta.
  await p.getByRole("button", { name: "Acciones de la versión" }).click();
  const entero = await p.evaluate(() => {
    const l = document.querySelector('[role="menu"]');
    const r = l.getBoundingClientRect();
    const e = document.elementFromPoint(r.left + r.width / 2, r.bottom - 8);
    return Boolean(e?.closest('[role="menu"]')) && r.right <= innerWidth && r.left >= 0;
  });
  ok(entero, "el menú de una fila de la tabla se ve entero, sin recortarse");
  await p.keyboard.press("Escape");
  ok(errores.length === 0, "sin errores en la página" + (errores.length ? ": " + errores[0] : ""));
  await ctx.close();
}

// En el teléfono, con el dedo.
{
  const ctx = await navegador.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const p = await ctx.newPage();
  await p.goto(base + "/#inspector");
  await p.waitForSelector('[data-prueba="inspector"] .mk-tabla');
  const lado = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  ok(lado <= 1, `390: sin scroll de lado (${lado} px de más)`);
  const cortadas = await p.$$eval(".mk-tabla .mk-pastilla", (l) => l.filter((e) => e.getClientRects().length > 1 || e.getBoundingClientRect().height > parseFloat(getComputedStyle(e).lineHeight) * 1.6).length);
  ok(cortadas === 0, `en la tabla, las pastillas no se cortan a mitad de palabra (${cortadas} cortadas)`);
  const tabla = await p.$eval(".mk-tabla-caja", (e) => ({ desborda: e.scrollWidth > e.clientWidth, region: e.getAttribute("role"), foco: e.tabIndex }));
  ok(tabla.region === "region" && tabla.foco === 0, `la tabla tiene su desplazamiento con nombre y enfocable (desborda: ${tabla.desborda})`);
  await p.getByRole("button", { name: "Acciones", exact: true }).tap();
  const chicos = await p.evaluate(() =>
    [...document.querySelectorAll(".mk-menu-item, .mk-pestana, .mk-bp, .mk-campo select, .mk-campo input")]
      .map((e) => e.getBoundingClientRect())
      .filter((r) => r.width > 0 && r.height < 44).length,
  );
  ok(chicos === 0, `con el dedo, todo lo que se toca mide 44 px de alto (${chicos} más chicos)`);
  const letra = await p.$$eval(".mk-campo select, .mk-campo input", (l) => l.map((e) => getComputedStyle(e).fontSize).filter((f) => f !== "16px").length);
  ok(letra === 0, "con el dedo, los controles chicos van en 16 px");
  await ctx.close();
}

await navegador.close();
console.log(fallos ? `\n${fallos} fallas` : "\ntodo bien");
process.exit(fallos ? 1 : 0);
