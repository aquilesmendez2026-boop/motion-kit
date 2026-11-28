// La prueba visual del marco de cada bloque (#marco, fase 4 de «Un solo motor»): MarcoBloque de motion-kit/pagina, el
// Marco del front de La Mente sin Chakra. Uso: npm run dev (en otra terminal) y después
// `node scripts/verificar-marco.mjs [http://localhost:5173]`. Las capturas quedan en <tmp>/mk-marco/.
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";

const base = process.argv.find((a) => /^https?:/.test(a)) ?? "http://localhost:5173";
let fallas = 0;
const revisar = (ok, texto) => {
  console.log(`${ok ? "✓" : "✗"} ${texto}`);
  if (!ok) fallas++;
};
const CAPTURAS = join(tmpdir(), "mk-marco");
mkdirSync(CAPTURAS, { recursive: true });
const navegador = await chromium.launch();
const TAMANOS = [["teléfono", { width: 390, height: 844 }], ["escritorio", { width: 1280, height: 800 }]];

async function abrir(tamano, { reducido = false } = {}) {
  const ctx = await navegador.newContext({ viewport: tamano, reducedMotion: reducido ? "reduce" : "no-preference" });
  const pagina = await ctx.newPage();
  const errores = [];
  pagina.on("pageerror", (e) => errores.push(e.message));
  pagina.on("console", (m) => (m.type() === "error" || m.type() === "warning") && errores.push(m.text()));
  await pagina.route(/fonts\.googleapis|fonts\.gstatic/, (r) => r.fulfill({ status: 200, contentType: "text/css", body: "" }));
  await pagina.goto(`${base}/#marco`);
  await pagina.waitForSelector("[data-prueba=marco]", { timeout: 15000 });
  return { ctx, pagina, errores };
}
const bloque = (id) => `[data-prueba="${id}"]`;

for (const [d, tamano] of TAMANOS) {
  const { ctx, pagina, errores } = await abrir(tamano);

  // El corte: su SVG arriba, pintado con el color de su franja.
  for (const c of ["ola", "diagonal", "rasgado"]) {
    const r = await pagina.$eval(bloque(`corte-${c}`), (s) => {
      const p = s.querySelector(`svg[data-corte] path`);
      return { corte: s.querySelector("svg[data-corte]")?.dataset.corte, fill: p && getComputedStyle(p).fill, fondo: getComputedStyle(s).backgroundColor };
    }).catch(() => null);
    revisar(r?.corte === c && r.fill === r.fondo, `${d}: el corte «${c}» se dibuja con el color de su franja (${r?.fill} / ${r?.fondo})`);
  }
  // El dibujo: su capa detrás del contenido.
  const dibujos = await pagina.$$eval("[data-prueba^=dibujo-]", (l) => l.map((s) => [s.dataset.prueba, getComputedStyle(s.querySelector("[data-capa-dibujo]") ?? s).backgroundImage]));
  revisar(dibujos.length === 6 && dibujos.every(([, img]) => img && img !== "none"), `${d}: los 6 dibujos ponen su capa (${dibujos.filter(([, i]) => !i || i === "none").map(([p]) => p).join(", ") || "todos"})`);
  // La franja: fondo, superficie y acento con los colores del tema; foto sin portada queda fondo.
  const franjas = await pagina.evaluate(() => {
    // Los colores del <Tema> que envuelve los bloques (ahí se declaran las --mk-*).
    const tema = document.querySelector("[data-prueba=franja-acento]").closest("[data-mk-tema]");
    const raiz = getComputedStyle(tema);
    const fondo = (id) => getComputedStyle(document.querySelector(`[data-prueba="${id}"]`)).backgroundColor;
    const color = (v) => {
      const e = document.createElement("i");
      e.style.color = raiz.getPropertyValue(v);
      tema.append(e);
      const c = getComputedStyle(e).color;
      e.remove();
      return c;
    };
    return { acento: fondo("franja-acento") === color("--mk-acento"), superficie: fondo("franja-superficie") === color("--mk-superficie"), foto: document.querySelector("[data-prueba=foto-sin-portada]").dataset.franja };
  });
  revisar(franjas.acento && franjas.superficie, `${d}: las franjas toman los colores del tema (${JSON.stringify(franjas)})`);
  revisar(franjas.foto === "fondo", `${d}: «foto» sin foto de portada queda como «fondo» (${franjas.foto})`);
  // Sobre el acento con la paleta «noche» (oscura, acento claro): el título se lee (AA).
  const contraste = await pagina.$eval(bloque("acento-oscuro"), (s) => {
    const rgb = (c) => c.match(/[\d.]+/g).slice(0, 3).map(Number);
    const lum = ([r, g, b]) => [r, g, b].map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }).reduce((a, x, i) => a + x * [0.2126, 0.7152, 0.0722][i], 0);
    const a = lum(rgb(getComputedStyle(s.querySelector("h2")).color));
    const b = lum(rgb(getComputedStyle(s).backgroundColor));
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  });
  revisar(contraste >= 4.5, `${d}: sobre el acento de una paleta oscura, el título se lee (${contraste.toFixed(2)})`);
  // Revisión de la v0.10.0: lo de adentro que lee --mk-texto o --lm-texto (el contenido del front) también se lee, y la
  // palabra en acento del título no desaparece sobre una franja de acento.
  const contrastes = await pagina.evaluate(() => {
    const rgb = (c) => c.match(/[\d.]+/g).slice(0, 3).map(Number);
    const lum = ([r, g, b]) => [r, g, b].map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }).reduce((a, x, i) => a + x * [0.2126, 0.7152, 0.0722][i], 0);
    const cr = (el, fondo) => { const a = lum(rgb(getComputedStyle(el).color)); const b = lum(rgb(getComputedStyle(fondo).backgroundColor)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
    const q = (s) => document.querySelector(s);
    return { mk: cr(q("[data-prueba=lee-mk]"), q("[data-prueba=acento-oscuro]")), lm: cr(q("[data-prueba=lee-lm]"), q("[data-prueba=acento-oscuro]")), palabra: cr(q("[data-prueba=acento-palabra] [data-acento]"), q("[data-prueba=acento-palabra]")) };
  });
  revisar(contrastes.mk >= 4.5 && contrastes.lm >= 4.5, `${d}: sobre el acento, lo que lee --mk-texto y --lm-texto se lee (${contrastes.mk.toFixed(2)}, ${contrastes.lm.toFixed(2)})`);
  revisar(contrastes.palabra >= 4.5, `${d}: sobre una franja de acento, la palabra en acento del título se lee (${contrastes.palabra.toFixed(2)})`);
  // Un aire que no existe se ignora: el bloque queda con el aire normal, no sin relleno.
  const aires = await pagina.evaluate(() => [getComputedStyle(document.querySelector("[data-prueba=aire-raro]")).paddingTop, getComputedStyle(document.querySelector("[data-prueba=franja-fondo]")).paddingTop]);
  revisar(aires[0] === aires[1], `${d}: un aire que no existe queda como el normal (${aires.join(" / ")})`);
  // Ancho, alto, alineación y espacio.
  const medidas = await pagina.evaluate(() => {
    const q = (id) => document.querySelector(`[data-prueba="${id}"]`);
    return {
      angosto: q("ancho-angosto").querySelector("[data-ancho]").getBoundingClientRect().width,
      completo: q("ancho-completo").querySelector("[data-ancho]").getBoundingClientRect().width,
      pantalla: q("alto-pantalla").getBoundingClientRect().height,
      media: q("alto-media").getBoundingClientRect().height,
      derecha: getComputedStyle(q("alineacion-derecha")).textAlign,
      espacios: ["compacto", "normal", "amplio"].map((e) => parseFloat(getComputedStyle(q(`espacio-${e}`)).paddingTop)),
      alto: innerHeight,
      ancho: document.documentElement.clientWidth,
    };
  });
  revisar(medidas.angosto <= 480.5, `${d}: angosto es la columna de 30rem (${Math.round(medidas.angosto)} px)`);
  revisar(medidas.completo >= medidas.ancho - 100, `${d}: completo va de lado a lado (${Math.round(medidas.completo)} de ${medidas.ancho} px)`);
  revisar(medidas.pantalla >= medidas.alto - 1 && medidas.media >= medidas.alto * 0.6 - 1, `${d}: el alto «pantalla» y «media» (${Math.round(medidas.pantalla)}, ${Math.round(medidas.media)} de ${medidas.alto})`);
  revisar(medidas.derecha === "right", `${d}: la alineación a la derecha (${medidas.derecha})`);
  const [c, n, a] = medidas.espacios;
  revisar(c < n && n < a, `${d}: el espacio compacto, normal y amplio crece (${medidas.espacios.join(", ")})`);
  // Lo desconocido se ignora: no sale como data-* ni dibuja nada.
  const raro = await pagina.$eval(bloque("desconocido"), (s) => ({ corte: s.querySelector("svg[data-corte]") !== null, efecto: s.dataset.efecto ?? null, letras: s.dataset.letras ?? null }));
  revisar(!raro.corte && raro.efecto === null && raro.letras === null, `${d}: un corte, un efecto o unas letras que no existen se ignoran (${JSON.stringify(raro)})`);
  // La entrada suave: abajo de la pantalla no se ve todavía; al bajar hasta él, aparece.
  const antes = await pagina.$eval(bloque("entrada-suave"), (s) => [s.hasAttribute("data-visto"), getComputedStyle(s).opacity]);
  await pagina.$eval(bloque("entrada-suave"), (s) => s.scrollIntoView({ block: "center" }));
  await pagina.waitForTimeout(900);
  const despues = await pagina.$eval(bloque("entrada-suave"), (s) => [s.hasAttribute("data-visto"), getComputedStyle(s).opacity]);
  revisar(!antes[0] && antes[1] === "0" && despues[0] && despues[1] === "1", `${d}: con entrada suave, el bloque aparece al llegar a él (${antes.join("/")} → ${despues.join("/")})`);
  // Tarea 5: los efectos del bloque. Cada uno pone su capa (o mueve el contenido) y solo anima transform u opacity.
  const SOLO = new Set(["transform", "opacity", "translate", "scale", "rotate", "offset", "easing", "composite", "computedOffset"]);
  const efectos = await pagina.evaluate((solo) => {
    const permitido = new Set(solo);
    return ["destellos", "barrido", "aurora", "rayos", "foco", "letras", "flotar"].map((e) => {
      const s = document.querySelector(`[data-prueba="efecto-${e}"]`);
      const anims = document.getAnimations().filter((a) => s && s.contains(a.effect?.target));
      const malas = anims.flatMap((a) => a.effect.getKeyframes().flatMap((k) => Object.keys(k).filter((p) => !permitido.has(p))));
      return { e, capa: Boolean(s?.querySelector(`[data-capa-efecto="${e}"]`)), anims: anims.length, malas: [...new Set(malas)] };
    });
  }, [...SOLO]);
  for (const r of efectos) {
    const conCapa = ["destellos", "barrido", "aurora", "rayos", "foco"].includes(r.e);
    const mueve = r.e !== "foco";
    revisar((!conCapa || r.capa) && (!mueve || r.anims > 0) && r.malas.length === 0, `${d}: el efecto «${r.e}» ${conCapa ? "pone su capa y " : ""}${mueve ? "se mueve " : ""}solo con transform u opacity (${r.anims} anim.${r.malas.length ? `, anima ${r.malas.join(", ")}` : ""})`);
  }
  // v0.10.1: sobre una foto o un dibujo, el efecto «letras» no tapa con un rectángulo liso: el título entra solo.
  const sobreFoto = await pagina.evaluate(() => ["letras-sobre-foto", "letras-sobre-dibujo"].map((id) => {
    const h = document.querySelector(`[data-prueba="${id}"] h2`);
    const capa = getComputedStyle(h, "::after");
    const anims = document.getAnimations().filter((a) => a.effect?.target === h);
    return { id, capa: capa.content !== "none" && capa.display !== "none", anims: anims.length };
  }));
  revisar(sobreFoto.every((r) => !r.capa && r.anims > 0), `${d}: sobre una foto o un dibujo, «letras» entra sin rectángulo (${JSON.stringify(sobreFoto)})`);
  // Las letras del título: las que se mueven, se mueven; las quietas cambian su dibujo.
  const letras = await pagina.evaluate(() => ["suben", "maquina", "onda", "brillo", "neon", "falla", "contorno", "sombra", "degradado"].map((l) => {
    const s = document.querySelector(`[data-prueba="letras-${l}"]`);
    const t = s?.querySelector("[data-letras-texto]");
    const c = t ? getComputedStyle(t) : null;
    return { l, anims: document.getAnimations().filter((a) => s?.contains(a.effect?.target)).length, color: c?.color, trazo: c?.webkitTextStrokeWidth, sombra: c?.textShadow, recorte: c?.backgroundClip ?? c?.webkitBackgroundClip };
  }));
  for (const r of letras) {
    const ok = { contorno: r.trazo && r.trazo !== "0px", sombra: r.sombra && r.sombra !== "none", degradado: r.recorte === "text" }[r.l] ?? r.anims > 0;
    revisar(Boolean(ok), `${d}: las letras «${r.l}» ${["contorno", "sombra", "degradado"].includes(r.l) ? "cambian su dibujo" : "se mueven"} (${JSON.stringify(r)})`);
  }
  // Las tarjetas del bloque ([data-tarjeta]): plano, borde, sombra.
  const tarjetas = await pagina.evaluate(() => Object.fromEntries(["plano", "borde", "sombra"].map((v) => {
    const c = getComputedStyle(document.querySelector(`[data-prueba="tarjetas-${v}"] [data-tarjeta]`));
    return [v, { borde: c.borderTopWidth, color: c.borderTopColor, sombra: c.boxShadow }];
  })));
  revisar(tarjetas.plano.sombra === "none" && /0\)$|transparent/.test(tarjetas.plano.color) && tarjetas.borde.borde === "2px" && tarjetas.sombra.sombra !== "none", `${d}: las tarjetas plano, borde y sombra (${JSON.stringify(tarjetas)})`);
  if (tamano.width >= 1024) {
    await pagina.$eval('[data-prueba="tarjetas-inclinacion"]', (s) => s.scrollIntoView({ block: "center" }));
    await pagina.hover('[data-prueba="tarjetas-inclinacion"] [data-tarjeta]');
    await pagina.waitForTimeout(400);
    const giro = await pagina.$eval('[data-prueba="tarjetas-inclinacion"] [data-tarjeta]', (t) => getComputedStyle(t).transform);
    revisar(giro !== "none", `${d}: con «inclinacion», la tarjeta se inclina al pasar (${giro.slice(0, 30)})`);
  }
  // Teléfono primero: nada se corre de lado (la vitrina no recorta: un desborde llega al documento).
  revisar((await pagina.evaluate(() => document.scrollingElement.scrollWidth)) <= tamano.width, `${d}: no se corre de lado`);
  const anchos = await pagina.$$eval("[data-bloque]", (l, w) => l.filter((s) => s.getBoundingClientRect().right > w + 0.5 || s.scrollWidth > s.clientWidth + 1).map((s) => s.dataset.prueba ?? s.dataset.bloque), tamano.width);
  revisar(anchos.length === 0, `${d}: ningún bloque pasa el ancho de la ventana (${anchos.join(", ") || "ninguno"})`);
  // Una cinta corta con entrada al final de la página también aparece (no queda invisible por el margen del observador).
  await pagina.evaluate(() => window.scrollTo(0, document.scrollingElement.scrollHeight));
  await pagina.waitForTimeout(900);
  const corta = await pagina.$eval("[data-prueba=entrada-corta]", (s) => [s.hasAttribute("data-visto"), getComputedStyle(s).opacity]);
  revisar(corta[0] && corta[1] === "1", `${d}: una cinta corta con entrada al final de la página aparece (${corta.join("/")})`);
  await pagina.screenshot({ path: join(CAPTURAS, `marco-${tamano.width}.png`), fullPage: true });
  revisar(errores.length === 0, `${d}: sin errores ni avisos${errores.length ? ` (${errores[0]})` : ""}`);
  await ctx.close();
}

// Movimiento reducido: todo se ve desde el comienzo (nada espera una entrada).
{
  const { ctx, pagina } = await abrir(TAMANOS[1][1], { reducido: true });
  const ocultos = await pagina.$$eval("[data-bloque]", (l) => l.filter((s) => getComputedStyle(s).opacity !== "1").map((s) => s.dataset.prueba));
  revisar(ocultos.length === 0, `reducido: todos los bloques se ven desde el comienzo (${ocultos.join(", ") || "todos"})`);
  await pagina.waitForTimeout(500);
  // Las tarjetas con «inclinacion» no giran al pasar.
  await pagina.$eval('[data-prueba="tarjetas-inclinacion"]', (s) => s.scrollIntoView({ block: "center" }));
  await pagina.hover('[data-prueba="tarjetas-inclinacion"] [data-tarjeta]');
  await pagina.waitForTimeout(300);
  const giro = await pagina.$eval('[data-prueba="tarjetas-inclinacion"] [data-tarjeta]', (t) => getComputedStyle(t).transform);
  revisar(giro === "none", `reducido: las tarjetas con «inclinacion» no giran al pasar (${giro.slice(0, 30)})`);
  const quietos = await pagina.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.effect?.target?.closest?.("[data-efecto],[data-letras]")).map((a) => a.animationName ?? "?"));
  revisar(quietos.length === 0, `reducido: ningún efecto ni letra se mueve (${[...new Set(quietos)].join(", ") || "todo quieto"})`);
  await ctx.close();
}

await navegador.close();
console.log(fallas ? `\n${fallas} revisión(es) fallaron.` : `\nTodo bien. Capturas en ${CAPTURAS}`);
process.exit(fallas ? 1 : 0);
