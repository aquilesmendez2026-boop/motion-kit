// Los bloques de la página en motion-kit (docs/superpowers/specs/2026-11-28-bloques-en-motion-kit-design.md): lo común,
// la entrada motion-kit/bloques y cada bloque, tanda por tanda.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { versionDe, enlaceDe, EncabezadoSeccion } from "../src/bloques/comun";
import { Icono, ICONOS, NOMBRES_ICONOS } from "../src/bloques/iconos";
import { ConVida, CargarMomentosBloques } from "../src/bloques/ConVida";
import { Bloque, cargarBloque } from "../src/bloques/Bloque";

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el);

test("bloques: una versión desconocida cae a la primera del catálogo", () => {
  assert.equal(versionDe("buzon", "x"), "boton");
  assert.equal(versionDe("buzon", undefined), "boton");
  assert.equal(versionDe("buzon", "viva"), "viva");
});

test("bloques: enlaceDe da un div sin enlace o de ejemplo, y una pestaña nueva segura si se pide", () => {
  assert.equal(enlaceDe(undefined).as, "div");
  assert.equal(enlaceDe("/b", true).as, "div");
  assert.equal(enlaceDe("/b").as, "a");
  assert.equal(enlaceDe("/b").props.href, "/b");
  const nueva = enlaceDe({ href: "/b", nuevaPestana: true });
  assert.equal(nueva.props.target, "_blank");
  assert.equal(nueva.props.rel, "noopener noreferrer");
});

test("bloques: EncabezadoSeccion dibuja etiqueta, título (h2 o h1) y frase", () => {
  const a = html(h(EncabezadoSeccion, { etiqueta: "BUZÓN", titulo: "Buzón de sugerencias", frase: "Cuéntanos." }));
  assert.match(a, /data-encabezado-seccion/);
  assert.match(a, /<h2[^>]*>Buzón de sugerencias<\/h2>/);
  assert.match(a, /Cuéntanos\./);
  assert.match(html(h(EncabezadoSeccion, { etiqueta: "X", titulo: "T", como: "h1" })), /<h1[^>]*>T<\/h1>/);
});

test("bloques: los 22 íconos dibujan un svg escondido para el lector", () => {
  assert.equal(NOMBRES_ICONOS.length, 22);
  for (const n of NOMBRES_ICONOS) assert.match(html(h(Icono, { trazo: ICONOS[n] })), /^<svg[^>]*aria-hidden="true"/, n);
});

test("bloques: un tipo que no existe no dibuja nada ni lanza error", async () => {
  assert.equal(html(h(Bloque, { tipo: "x", datos: {} } as never)), "");
  await assert.rejects(cargarBloque("x"));
});

test("bloques: ConVida dibuja el respaldo si motion-kit/momentos no carga", () => {
  const falla = () => Promise.reject(new Error("no"));
  const a = html(h(CargarMomentosBloques.Provider, { value: falla }, h(ConVida, { pieza: "X", props: {}, respaldo: h("p", null, "de siempre") })));
  assert.match(a, /de siempre/);
});

test("bloques: nada en src/bloques trae Chakra ni lucide-react", () => {
  for (const f of readdirSync("src/bloques", { recursive: true }) as string[]) {
    if (!/\.tsx?$/.test(f)) continue;
    const t = readFileSync(`src/bloques/${f}`, "utf8");
    assert.ok(!/@chakra-ui|lucide-react/.test(t.replace(/\/\/.*$/gm, "")), f);
  }
});

// ── Tanda 1: cotizaciones, buzón, encuestas, cinta y enlaces ─────────────────────────────────────────────────────────
import { BLOQUES } from "../src/diseno";
import { precargarBloques } from "../src/bloques/Bloque";
import { BloqueCotizaciones } from "../src/bloques/BloqueCotizaciones";
import { BloqueBuzon } from "../src/bloques/BloqueBuzon";
import { BloqueEncuestas } from "../src/bloques/BloqueEncuestas";
import { BloqueCinta } from "../src/bloques/BloqueCinta";
import { BloqueEnlaces } from "../src/bloques/BloqueEnlaces";
import { EJEMPLOS } from "../src/bloques/ejemplos";

const sinMomentos = (el: Parameters<typeof h>[0], props: Record<string, unknown>) =>
  html(h(CargarMomentosBloques.Provider, { value: () => Promise.reject(new Error("no")) }, h(el as never, props as never)));

/** Cada versión del catálogo se dibuja con su tipo y su versión. */
function cadaVersion(tipo: keyof typeof BLOQUES, C: unknown, props: Record<string, unknown>) {
  for (const v of BLOQUES[tipo]) {
    const a = sinMomentos(C as never, { franja: "fondo", version: v, ...props });
    assert.match(a, new RegExp(`data-bloque="${tipo}"`), `${tipo}/${v}`);
    assert.match(a, new RegExp(`data-version="${v}"`), `${tipo}/${v}`);
  }
}

test("tanda 1: cotizaciones lleva su enlace, sus textos y la marca de ejemplo", () => {
  cadaVersion("cotizaciones", BloqueCotizaciones, { datos: {}, enlaces: { cotizar: "/x/cotizar" } });
  const a = html(h(BloqueCotizaciones, { franja: "fondo", datos: {}, enlaces: { cotizar: "/x/cotizar" } }));
  assert.match(a, /href="\/x\/cotizar"/);
  assert.match(a, /Pedir presupuesto/);
  assert.match(a, /¿Necesitas un presupuesto\?/);
  const e = html(h(BloqueCotizaciones, { franja: "fondo", datos: {}, enlaces: { cotizar: "/x" }, ejemplo: true }));
  assert.ok(!/href=/.test(e) && />Ejemplo</.test(e));
  assert.match(html(h(BloqueCotizaciones, { franja: "fondo", datos: {}, textos: { titulo: "Cotiza" } })), /<h2[^>]*>Cotiza<\/h2>/);
});

test("tanda 1: el buzón lleva a /buzon (en otra pestaña si se pide) y en «viva» suma el llamado", () => {
  cadaVersion("buzon", BloqueBuzon, { datos: {}, enlaces: { buzon: "/x/buzon" } });
  const a = html(h(BloqueBuzon, { franja: "fondo", datos: {}, enlaces: { buzon: { href: "https://p/x/buzon", nuevaPestana: true } } }));
  assert.match(a, /href="https:\/\/p\/x\/buzon"[^>]*target="_blank"[^>]*rel="noopener noreferrer"|target="_blank"[^>]*rel="noopener noreferrer"[^>]*href/);
  assert.match(a, /Buzón de sugerencias/);
  assert.match(a, /Dejar un mensaje/);
  const viva = sinMomentos(BloqueBuzon, { franja: "fondo", version: "viva", datos: {}, enlaces: { buzon: "/b" } });
  assert.match(viva, /Dejar un mensaje/, "«viva» sin momentos: el botón de siempre");
});

test("tanda 1: la encuesta muestra la pregunta en su tarjeta y el botón Votar", () => {
  cadaVersion("encuestas", BloqueEncuestas, { datos: { pregunta: "¿Qué café?" }, enlaces: { votar: "/x/encuesta" } });
  const a = html(h(BloqueEncuestas, { franja: "superficie", datos: { pregunta: "¿Qué café?" }, enlaces: { votar: "/x/encuesta" } }));
  assert.match(a, /data-tarjeta=""[^>]*data-mk-parte="tarjeta"|data-mk-parte="tarjeta"[^>]*data-tarjeta=""/);
  assert.match(a, /¿Qué café\?/);
  assert.match(a, /href="\/x\/encuesta"/);
  assert.match(a, />Votar</);
});

test("tanda 1: la cinta corre con copias escondidas, quieta se lee una vez y «viva» cae a la que corre", () => {
  cadaVersion("cinta", BloqueCinta, { datos: { lema: "Envíos a todo Chile" } });
  const corre = html(h(BloqueCinta, { franja: "acento", version: "corre", datos: { lema: "Envíos" } }));
  assert.match(corre, /data-cinta-corre=""[^>]*aria-hidden="true"|aria-hidden="true"[^>]*data-cinta-corre=""/);
  assert.equal((corre.match(/Envíos ✦/g) ?? []).length, 8, "dos mitades de cuatro copias");
  const quieta = html(h(BloqueCinta, { franja: "acento", version: "quieta", datos: { lema: "Envíos a Chile", palabras: true } }));
  assert.equal((quieta.match(/data-mk-palabra=""/g) ?? []).length, 3);
  assert.match(sinMomentos(BloqueCinta, { franja: "acento", version: "viva", datos: { lema: "Envíos" } }), /data-cinta-corre/);
});

test("tanda 1: enlaces dibuja un botón por enlace con su red escrita; sin enlaces, nada", () => {
  const enlaces = [{ enlaceId: "e1", red: "instagram", titulo: "Síguenos", url: "https://instagram.com/x" }, { enlaceId: "e2", red: "otra", titulo: "Web", url: "https://x.cl" }];
  cadaVersion("enlaces", BloqueEnlaces, { datos: { enlaces } });
  const a = html(h(BloqueEnlaces, { franja: "fondo", datos: { enlaces } }));
  assert.equal((a.match(/data-boton=""/g) ?? []).length, 2);
  assert.match(a, /href="https:\/\/instagram\.com\/x"[^>]*target="_blank"|target="_blank"[^>]*href="https:\/\/instagram\.com\/x"/);
  assert.match(a, />Instagram</);
  assert.equal(html(h(BloqueEnlaces, { franja: "fondo", datos: { enlaces: [] } })), "");
  assert.ok(!/href=/.test(html(h(BloqueEnlaces, { franja: "fondo", datos: { enlaces }, ejemplo: true }))));
});

test("tanda 1: Bloque los dibuja en el primer render después de precargar, y cada uno tiene su muestra", async () => {
  await precargarBloques(["buzon", "cotizaciones", "encuestas", "cinta", "enlaces"]);
  for (const t of ["buzon", "cotizaciones", "encuestas", "cinta", "enlaces"]) {
    assert.ok(EJEMPLOS[t], `${t} sin muestra`);
    assert.match(html(h(Bloque, { tipo: t, franja: "fondo", ...EJEMPLOS[t] } as never)), new RegExp(`data-bloque="${t}"`));
  }
});

// ── Tanda 2: episodios, sellos, eventos, novedades y sorteos ─────────────────────────────────────────────────────────
import { BloqueEpisodios } from "../src/bloques/BloqueEpisodios";
import { BloqueSellos } from "../src/bloques/BloqueSellos";
import { BloqueEventos } from "../src/bloques/BloqueEventos";
import { BloqueNovedades } from "../src/bloques/BloqueNovedades";
import { BloqueSorteos } from "../src/bloques/BloqueSorteos";
import { duracionLegible, etiquetaFechaHora, textoGanador, cupos } from "../src/bloques/fechas";

test("tanda 2: los textos de fechas, duraciones, cupos y ganador son los del front", () => {
  assert.equal(etiquetaFechaHora("2026-11-28", "11:00"), "sábado 28 de noviembre, 11:00");
  assert.equal(etiquetaFechaHora("2026-11-28", "x"), "sábado 28 de noviembre");
  assert.equal(etiquetaFechaHora("2026-02-31", "11:00"), "");
  assert.equal(duracionLegible(2730), "46 min");
  assert.equal(duracionLegible(3723), "1 h 2 min");
  assert.equal(duracionLegible(3600), "1 h");
  assert.equal(textoGanador("Camila P."), "Ganó Camila P. ¡Felicitaciones!");
  assert.equal(textoGanador("Camila"), "Ganó Camila. ¡Felicitaciones!");
  assert.deepEqual([cupos(0), cupos(1), cupos(6)], ["Sin cupos", "Queda 1 cupo", "Quedan 6 cupos"]);
});

const EPIS = [
  { episodioId: "p1", titulo: "Cómo empezamos", fecha: "2026-11-20", audio: "https://f/1.mp3", duracion: 1830 },
  { episodioId: "p2", titulo: "Las plantas", audio: "https://f/2.mp3" },
  { episodioId: "p3", titulo: "Tres", audio: "https://f/3.mp3" },
  { episodioId: "p4", titulo: "Cuatro", audio: "https://f/4.mp3" },
];

test("tanda 2: episodios muestra los 3 primeros con su reproductor y «Ver todos»; sin episodios, nada", () => {
  cadaVersion("episodios", BloqueEpisodios, { datos: { episodios: EPIS }, enlaces: { todos: "/x/episodios" } });
  const a = html(h(BloqueEpisodios, { franja: "fondo", datos: { podcast: "Ni tan mal", episodios: EPIS }, enlaces: { todos: "/x/episodios" } }));
  assert.equal((a.match(/<audio/g) ?? []).length, 3);
  assert.match(a, /Ni tan mal/);
  assert.match(a, /20 de noviembre · 31 min/);
  assert.match(a, /href="\/x\/episodios"[^>]*>Ver todos</);
  assert.ok(!/<audio/.test(html(h(BloqueEpisodios, { franja: "fondo", datos: { episodios: EPIS }, ejemplo: true }))), "de ejemplo, sin reproductor");
  assert.equal(html(h(BloqueEpisodios, { franja: "fondo", datos: { episodios: [] } })), "");
});

test("tanda 2: sellos, de botón o de tarjeta con un círculo por sello y el premio", () => {
  cadaVersion("sellos", BloqueSellos, { datos: { sellosPremio: 8, premio: "un café" }, enlaces: { tarjeta: "/x/sellos" } });
  const boton = html(h(BloqueSellos, { franja: "fondo", version: "boton", datos: { sellosPremio: 8, premio: "un café" }, enlaces: { tarjeta: "/x/sellos" } }));
  assert.match(boton, /Junta 8 sellos y llévate un café\./);
  assert.match(boton, /href="\/x\/sellos"/);
  const tarjeta = html(h(BloqueSellos, { franja: "fondo", version: "tarjeta", datos: { sellosPremio: 8, premio: "un café" }, enlaces: { tarjeta: "/x/sellos" } }));
  assert.equal((tarjeta.match(/data-sello="vacio"/g) ?? []).length, 8);
  assert.match(tarjeta, /aria-label="Tarjeta de 8 sellos"/);
  assert.match(tarjeta, /aria-label="Ver mi tarjeta"/);
});

test("tanda 2: eventos muestra hasta 3 con su fecha y sus cupos, y el botón Ver eventos", () => {
  const proximos = [{ titulo: "Cata", fecha: "2026-12-05", hora: "18:00", libres: 6 }, { titulo: "Taller", fecha: "2026-12-12", hora: "11:00", libres: 0 }];
  cadaVersion("eventos", BloqueEventos, { datos: { proximos }, enlaces: { eventos: "/x/eventos" } });
  const a = html(h(BloqueEventos, { franja: "fondo", datos: { proximos }, enlaces: { eventos: "/x/eventos" } }));
  assert.match(a, /sábado 5 de diciembre, 18:00/);
  assert.match(a, /Quedan 6 cupos/);
  assert.match(a, /Sin cupos/);
  assert.match(a, /href="\/x\/eventos"/);
  assert.equal((a.match(/<li/g) ?? []).length, 2);
});

test("tanda 2: novedades enlaza cada entrada y «Ver todas»; sin entradas, nada", () => {
  const entradas = [{ entradaId: "e1", titulo: "Pan de masa madre", publicada: "2026-11-20T12:00:00Z", resumen: "Llegó." }, { entradaId: "e2", titulo: "Horario", publicada: "2026-11-10T12:00:00Z", portadaUrl: "https://f/p.jpg" }];
  cadaVersion("novedades", BloqueNovedades, { datos: { entradas }, enlaces: { todas: "/x/novedades" } });
  const a = html(h(BloqueNovedades, { franja: "fondo", datos: { entradas }, enlaces: { todas: "/x/novedades", entrada: (id: string) => `/x/novedades/${id}` } }));
  assert.match(a, /href="\/x\/novedades\/e1"/);
  assert.match(a, /20 de noviembre/);
  assert.match(a, /<img[^>]*src="https:\/\/f\/p\.jpg"/);
  assert.match(a, /href="\/x\/novedades"[^>]*>Ver todas</);
  assert.equal(html(h(BloqueNovedades, { franja: "fondo", datos: { entradas: [] } })), "");
});

test("tanda 2: sorteos invita a participar o, con ganador, lo felicita (sin el encabezado)", () => {
  cadaVersion("sorteos", BloqueSorteos, { datos: { titulo: "Sorteo", premio: "Una torta" }, enlaces: { participar: "/x/sorteo" } });
  const a = html(h(BloqueSorteos, { franja: "fondo", datos: { titulo: "Sorteo", premio: "Una torta" }, enlaces: { participar: "/x/sorteo" } }));
  assert.match(a, /Premio: Una torta/);
  assert.match(a, /href="\/x\/sorteo"/);
  assert.match(a, /Participa y gana/);
  const g = sinMomentos(BloqueSorteos, { franja: "fondo", version: "viva", datos: { titulo: "Sorteo", premio: "Una torta", ganador: "Camila" } });
  assert.match(g, /Ganó Camila\. ¡Felicitaciones!/);
  assert.ok(!/Participa y gana/.test(g));
});

// ── Tanda 3: galería, agenda, pedidos, calendario, ubicación y clases ────────────────────────────────────────────────
import { BloqueGaleria, paresDe } from "../src/bloques/BloqueGaleria";
import { BloqueAgenda } from "../src/bloques/BloqueAgenda";
import { BloquePedidos } from "../src/bloques/BloquePedidos";
import { BloqueCalendario } from "../src/bloques/BloqueCalendario";
import { BloqueUbicacion } from "../src/bloques/BloqueUbicacion";
import { BloqueClases, cuposLegible } from "../src/bloques/BloqueClases";
import { esLinkResenaGoogle } from "../src/bloques/BotonResenaGoogle";

const fotos = (n: number, pref = "f") => Array.from({ length: n }, (_, i) => ({ url: `https://x/${pref}${i}.jpg` }));

test("tanda 3: galería, hasta 6 fotos (portadas primero) y el primer par «antes y después» arriba; sin fotos, nada", () => {
  const albumes = [{ albumId: "a", titulo: "A", fotos: fotos(5, "a") }, { albumId: "b", titulo: "B", fotos: fotos(3, "b") }];
  cadaVersion("galeria", BloqueGaleria, { datos: { albumes }, enlaces: { galeria: "/x/galeria" } });
  const a = html(h(BloqueGaleria, { franja: "fondo", datos: { albumes }, enlaces: { galeria: "/x/galeria" } }));
  const urls = [...a.matchAll(/src="https:\/\/x\/([ab]\d)\.jpg"/g)].map((m) => m[1]);
  assert.deepEqual(urls, ["a0", "b0", "a1", "a2", "a3", "a4"]);
  assert.match(a, /href="\/x\/galeria"[^>]*>Ver galería</);
  const conPar = html(h(BloqueGaleria, { franja: "fondo", datos: { albumes: [{ albumId: "p", titulo: "P", antesDespues: true, fotos: [{ url: "https://x/1.jpg", pie: "Corte" }, { url: "https://x/2.jpg" }] }] } }));
  assert.match(conPar, /aria-label="Antes y después: Corte"/);
  assert.match(conPar, />Antes</);
  assert.equal(html(h(BloqueGaleria, { franja: "fondo", datos: { albumes: [] } })), "");
  assert.deepEqual(paresDe(fotos(3)).suelta, { url: "https://x/f2.jpg" });
});

test("tanda 3: agenda, un botón o un calendario por tarjeta; sin calendarios, nada", () => {
  const calendarios = [{ calendarioId: "c1", nombre: "Cortes", descripcion: "30 min" }, { calendarioId: "c2", nombre: "Barba" }];
  const enlaces = { reservar: "/x/reservar", calendario: (id: string) => `/x/reservar/${id}` };
  cadaVersion("agenda", BloqueAgenda, { datos: { calendarios }, enlaces });
  assert.match(html(h(BloqueAgenda, { franja: "fondo", version: "boton", datos: { calendarios }, enlaces })), /href="\/x\/reservar"[^>]*>.*Reservar hora/);
  const c = html(h(BloqueAgenda, { franja: "fondo", version: "calendarios", datos: { calendarios }, enlaces }));
  assert.match(c, /href="\/x\/reservar\/c1"/);
  assert.match(c, /30 min/);
  assert.equal(html(h(BloqueAgenda, { franja: "fondo", datos: { calendarios: [] } })), "");
});

test("tanda 3: pedidos, el botón con su aviso, o destacado con el estado", () => {
  cadaVersion("pedidos", BloquePedidos, { datos: {}, enlaces: { pedido: "/x/pedido" } });
  const b = html(h(BloquePedidos, { franja: "fondo", datos: { aviso: "Cerrado ahora · abrimos a las 19:00" }, enlaces: { pedido: "/x/pedido" } }));
  assert.match(b, /Haz tu pedido/);
  assert.match(b, /Cerrado ahora · abrimos a las 19:00/);
  const d = html(h(BloquePedidos, { franja: "acento", version: "destacado", datos: { abierto: true }, enlaces: { pedido: "/x/pedido" } }));
  assert.match(d, /<h2[^>]*>Pide en línea<\/h2>/);
  assert.match(d, /Abierto ahora/);
  assert.match(d, /data-boton=""/);
});

test("tanda 3: calendario, las 5 próximas en orden, el cerrado tachado, y un texto si no hay nada", () => {
  const proximas = [
    { titulo: "C", fecha: "2026-12-08", tipo: "cerrado" as const },
    { titulo: "A", fecha: "2026-12-05", hora: "18:00", tipo: "evento" as const },
    ...Array.from({ length: 5 }, (_, i) => ({ titulo: `Z${i}`, fecha: "2026-12-20", tipo: "actividad" as const })),
  ];
  cadaVersion("calendario", BloqueCalendario, { datos: { proximas }, enlaces: { calendario: "/x/calendario" } });
  const a = html(h(BloqueCalendario, { franja: "fondo", datos: { proximas }, enlaces: { calendario: "/x/calendario" } }));
  assert.equal((a.match(/<li/g) ?? []).length, 5);
  assert.ok(a.indexOf(">A<") < a.indexOf(">C<"));
  assert.match(a, /data-tipo="cerrado"/);
  assert.match(a, />Todo el día</);
  assert.match(a, />Evento</);
  assert.match(html(h(BloqueCalendario, { franja: "fondo", datos: { proximas: [] } })), /No hay nada próximo por ahora\./);
});

test("tanda 3: ubicación, dirección con su mapa, horario y la reseña de Google (solo con un link válido)", () => {
  const datos = { direccion: "Av. Italia 1234", mapsUrl: "https://maps.google.com/?q=x", horario: "Lunes a sábado\n8 a 20" };
  cadaVersion("ubicacion", BloqueUbicacion, { datos });
  const a = html(h(BloqueUbicacion, { franja: "fondo", datos: { ...datos, resenaGoogle: "https://g.page/r/abcd/review" } }));
  assert.match(a, /href="https:\/\/maps\.google\.com\/\?q=x"/);
  assert.match(a, /Déjanos tu reseña en Google/);
  assert.ok(!/reseña en Google/.test(html(h(BloqueUbicacion, { franja: "fondo", datos: { ...datos, resenaGoogle: "https://otra.cl" } }))));
  assert.match(html(h(BloqueUbicacion, { franja: "fondo", version: "tarjeta", datos })), /Cómo llegar/);
  assert.equal(html(h(BloqueUbicacion, { franja: "fondo", datos: {} })), "");
  assert.equal(esLinkResenaGoogle("https://search.google.com/local/writereview?placeid=ChIJ1234567890abcdefghij"), true);
});

test("tanda 3: clases de hoy y de mañana con sus cupos; sin clases, un texto", () => {
  const sesiones = [
    { claseId: "c1", nombre: "Yoga", hora: "09:00", fecha: "2026-11-25", libres: 3, espera: "no" as const, profesor: "Ana" },
    { claseId: "c2", nombre: "Pilates", hora: "19:00", fecha: "2026-11-26", libres: 0, espera: "abierta" as const },
    { claseId: "c3", nombre: "Lejos", hora: "19:00", fecha: "2026-11-30", libres: 2, espera: "no" as const },
  ];
  cadaVersion("clases", BloqueClases, { datos: { sesiones, hoy: "2026-11-25" }, enlaces: { horario: "/x/clases" } });
  const a = html(h(BloqueClases, { franja: "fondo", datos: { sesiones, hoy: "2026-11-25" }, enlaces: { horario: "/x/clases" } }));
  assert.match(a, />Hoy</);
  assert.match(a, />Mañana</);
  assert.match(a, /Con Ana/);
  assert.match(a, /Lleno · lista de espera/);
  assert.ok(!/Lejos/.test(a));
  assert.deepEqual([cuposLegible({ libres: 1, espera: "no" }), cuposLegible({ libres: 0, espera: "llena" })], ["Queda 1", "Lleno"]);
  assert.match(html(h(BloqueClases, { franja: "fondo", datos: { sesiones: [], hoy: "2026-11-25" } })), /No hay clases hoy ni mañana\./);
});

// ── Tanda 4: reseñas, avisos, contacto y secciones ───────────────────────────────────────────────────────────────────
import { BloqueResenas, promedioLegible, totalLegible } from "../src/bloques/BloqueResenas";
import { BloqueAvisos } from "../src/bloques/BloqueAvisos";
import { BloqueContacto, enlacesDeContacto, numeroLegible } from "../src/bloques/BloqueContacto";
import { BloqueSecciones } from "../src/bloques/BloqueSecciones";

test("tanda 4: reseñas, el promedio con coma, las estrellas, hasta 3 tarjetas y el botón", () => {
  const resenas = [1, 2, 3, 4].map((i) => ({ resenaId: `r${i}`, creado: "2026-11-20", estrellas: 5 - (i % 2), nombre: `N${i}`, texto: `T${i}` }));
  cadaVersion("resenas", BloqueResenas, { datos: { promedio: 4.6, total: 3, resenas }, enlaces: { resenas: "/x/resenas" } });
  const a = html(h(BloqueResenas, { franja: "fondo", datos: { promedio: 4.6, total: 3, resenas }, enlaces: { resenas: "/x/resenas" } }));
  assert.match(a, />4,6</);
  assert.match(a, /aria-label="4,6 de 5 estrellas"/);
  assert.match(a, /3 reseñas/);
  assert.equal((a.match(/data-mk-parte="tarjeta"/g) ?? []).length, 3);
  assert.match(a, /Ver todas y dejar la tuya/);
  const vacia = html(h(BloqueResenas, { franja: "fondo", datos: { promedio: null, total: 0, resenas: [] } }));
  assert.match(vacia, /Sé el primero en dejar una reseña\./);
  assert.match(vacia, /Dejar una reseña/);
  assert.deepEqual([promedioLegible(4), totalLegible(1), totalLegible(1200)], ["4,0", "1 reseña", "1.200 reseñas"]);
});

test("tanda 4: avisos, una franja que se cierra y avisa a quien la usa; sin aviso, nada", () => {
  const aviso = { avisoId: "a1", texto: "Hoy cerramos a las 18:00", tono: "importante" as const, hasta: "2026-12-01" };
  cadaVersion("avisos", BloqueAvisos, { datos: { aviso } });
  const a = html(h(BloqueAvisos, { datos: { aviso }, enlaces: { verMas: "/x/reservar" } }));
  assert.match(a, /<aside[^>]*aria-label="Aviso"/);
  assert.match(a, /data-tono="importante"/);
  assert.match(a, /href="\/x\/reservar"[^>]*>Ver más</);
  assert.match(a, /aria-label="Cerrar aviso"/);
  assert.equal(html(h(BloqueAvisos, { datos: { aviso: null } })), "");
  assert.ok(!/href=/.test(html(h(BloqueAvisos, { datos: { aviso }, enlaces: { verMas: "/x" }, ejemplo: true }))));
});

test("tanda 4: contacto, los canales en orden con su enlace y el número legible; sin ninguno, nada", () => {
  const contacto = { correo: "hola@x.cl", whatsapp: "+56912345678", instagram: "cafe", telefono: "+56222222222" };
  cadaVersion("contacto", BloqueContacto, { datos: contacto });
  const e = enlacesDeContacto(contacto);
  assert.deepEqual(e.map((x) => x.tipo), ["whatsapp", "instagram", "telefono", "correo"]);
  assert.equal(e[0].href, "https://wa.me/56912345678");
  const p = html(h(BloqueContacto, { franja: "fondo", version: "partido", datos: contacto }));
  assert.match(p, /\+56 9 1234 5678/);
  assert.match(p, /@cafe/);
  assert.match(p, /href="mailto:hola@x\.cl"/);
  assert.equal(numeroLegible("+56322123456"), "+56 32 212 3456");
  assert.equal(html(h(BloqueContacto, { franja: "fondo", datos: {} })), "");
});

test("tanda 4: secciones, preguntas en acordeón, equipo con inicial, pasos numerados y texto en párrafos", () => {
  const secciones = [
    { seccionId: "s1", titulo: "Preguntas", tipo: "preguntas" as const, items: [{ pregunta: "¿Abren?", respuesta: "Sí.\n\nTodos los días." }] },
    { seccionId: "s2", titulo: "Equipo", tipo: "equipo" as const, items: [{ nombre: "ana", cargo: "Barista" }] },
    { seccionId: "s3", titulo: "Cómo", tipo: "pasos" as const, items: [{ titulo: "Elige" }, { titulo: "Paga" }] },
    { seccionId: "s4", titulo: "Info", tipo: "texto" as const, texto: "Uno.\n\nDos." },
  ];
  cadaVersion("secciones", BloqueSecciones, { datos: { secciones } });
  const a = html(h(BloqueSecciones, { franja: "fondo", datos: { secciones } }));
  assert.match(a, /<details/);
  assert.match(a, /<summary/);
  assert.match(a, /aria-hidden="true"[^>]*>A</);
  assert.match(a, />01</);
  assert.match(a, />02</);
  assert.equal((a.match(/data-mk-parte="linea"/g) ?? []).length, 4, "dos párrafos de la respuesta y dos del texto");
  assert.match(a, /id="s1"/);
  assert.equal(html(h(BloqueSecciones, { franja: "fondo", datos: { secciones: [] } })), "");
});

test("tanda 4: el aviso no pasa al <aside> lo del marco que trae Bloque (franja, portada, ajustes)", () => {
  const a = html(h(BloqueAvisos, { datos: { aviso: { avisoId: "a", texto: "Hola", tono: "info" } }, franja: "fondo", portadaUrl: "x", ajustes: {}, aire: "normal" } as never));
  assert.ok(!/portada|franja=|ajustes|aire=/i.test(a), a);
});

// ── Tanda 5: precios ─────────────────────────────────────────────────────────────────────────────────────────────────
import { BloquePrecios } from "../src/bloques/BloquePrecios";

test("tanda 5: precios, sus 9 versiones llevan a cada lista; el botón, a la lista sola o al índice; sin listas, nada", () => {
  const listas = [{ listaId: "cafes", titulo: "Cafés", formato: "lista" as const }, { listaId: "tortas", titulo: "Tortas", formato: "tabla" as const }];
  const enlaces = { precios: "/x/precios", lista: (id: string) => `/x/precios/${id}` };
  cadaVersion("precios", BloquePrecios, { datos: { listas }, enlaces });
  for (const v of ["tarjetas", "lista", "mosaico", "pestanas", "carta", "destacada", "iconos"]) {
    const a = html(h(BloquePrecios, { franja: "fondo", version: v, datos: { listas }, enlaces }));
    assert.match(a, /href="\/x\/precios\/cafes"/, v);
    assert.match(a, /href="\/x\/precios\/tortas"/, v);
  }
  assert.match(html(h(BloquePrecios, { franja: "fondo", version: "boton", datos: { listas }, enlaces })), /href="\/x\/precios"[^>]*>.*Ver precios/);
  assert.match(html(h(BloquePrecios, { franja: "fondo", version: "boton", datos: { listas: listas.slice(0, 1) }, enlaces })), /href="\/x\/precios\/cafes"/);
  assert.match(html(h(BloquePrecios, { franja: "fondo", version: "carta", datos: { listas }, enlaces })), /LA CARTA/);
  assert.match(html(h(BloquePrecios, { franja: "fondo", version: "pestanas", datos: { listas }, enlaces })), /<nav[^>]*aria-label="Listas de precios"/);
  assert.match(html(h(BloquePrecios, { franja: "fondo", version: "destacada", datos: { listas }, enlaces })), /data-destacada=""/);
  assert.equal(html(h(BloquePrecios, { franja: "fondo", datos: { listas: [] } })), "");
  assert.ok(!/href=/.test(html(h(BloquePrecios, { franja: "fondo", version: "mosaico", datos: { listas }, enlaces, ejemplo: true }))));
});

// ── Tanda 6: encabezado, CapaTema y EscenaHamburguesa ────────────────────────────────────────────────────────────────
import { BloqueEncabezado } from "../src/bloques/BloqueEncabezado";
import { CapaTema, TEMAS_CON_CAPA } from "../src/bloques/CapaTema";
import { EscenaHamburguesa } from "../src/bloques/EscenaHamburguesa";
import { estilosCapaTema } from "../src/bloques/capa-css";

const ENC = { nombre: "Café La Esquina", logoUrl: "https://x/logo.png", descripcion: "Café de especialidad.", acciones: [{ texto: "Ver la carta", href: "#precios" }, { texto: "Escríbenos", href: "https://wa.me/569", externo: true }], banda: [{ titulo: "Horario", texto: "8 a 20" }] };

test("tanda 6: el encabezado, sus 9 versiones con el nombre en un h1, la última palabra en acento y hasta dos botones", () => {
  cadaVersion("encabezado", BloqueEncabezado, { datos: ENC });
  for (const v of BLOQUES.encabezado) {
    const a = html(h(BloqueEncabezado, { franja: "fondo", version: v, datos: ENC }));
    assert.match(a, /<h1/, v);
    assert.match(a, /Esquina/, v);
  }
  const c = html(h(BloqueEncabezado, { franja: "fondo", version: "centrado", datos: ENC }));
  assert.match(c, /data-boton="lleno"[^>]*>Ver la carta|href="#precios"[^>]*data-boton="lleno"/);
  assert.match(c, /target="_blank"[^>]*>Escríbenos|Escríbenos/);
  assert.match(c, /alt="Logo de Café La Esquina"/);
  assert.match(html(h(BloqueEncabezado, { franja: "fondo", version: "banda", datos: ENC })), /data-banda=""[\s\S]*Horario/);
  assert.match(html(h(BloqueEncabezado, { franja: "fondo", version: "foto", datos: ENC, portadaUrl: "https://x/p.jpg" })), /data-portada-foto=""[^>]*style="[^"]*p\.jpg/);
  const ed = html(h(BloqueEncabezado, { franja: "fondo", datos: { nombre: "X" }, alEditarDescripcion: () => {} }));
  assert.match(ed, /contenteditable="true"/i);
});

test("tanda 6: la capa de cada tema existe y solo anima transform, translate, rotate, scale u opacity", () => {
  for (const t of TEMAS_CON_CAPA) assert.match(html(h(CapaTema, { tema: t, nombre: "Café" })), new RegExp(`data-capa="${t}"`), t);
  assert.equal(html(h(CapaTema, { tema: "clasico", nombre: "Café" })), "");
  const keyframes = estilosCapaTema().match(/@keyframes[^{]+\{([^@]*?\}\s*)\}/g) ?? [];
  assert.ok(keyframes.length >= 5);
  for (const k of keyframes) {
    const props = [...k.matchAll(/([a-z-]+)\s*:/g)].map((m) => m[1]);
    assert.deepEqual(props.filter((p) => !["transform", "translate", "rotate", "scale", "opacity"].includes(p)), [], k);
  }
  assert.match(html(h(EscenaHamburguesa)), /aria-label="Una hamburguesa"/);
});
