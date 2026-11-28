// La vitrina del marco de cada bloque (#marco, fase 4 de «Un solo motor»): MarcoBloque con cada valor de cada ajuste,
// una paleta oscura de acento claro, valores que no existen y los diseños guardados de dev (pruebas/casos-diseno). Su
// prueba es scripts/verificar-marco.mjs.
import type { ReactNode } from "react";
import { LetrasTitulo, MarcoBloque, type AjustesMarco, type Franja } from "../src/entradas/pagina";
import { Tema } from "../src/entradas/temas";
import { AJUSTES } from "../src/diseno";
import foto from "./growshop/fotos/cultivo1.svg";

/** Los diseños guardados de dev, si ya llegaron (encargo ENCARGO_2026-11-28_muestra-disenos.md). */
const CASOS = Object.entries(import.meta.glob<{ default: Record<string, unknown> }>("../pruebas/casos-diseno/*.json", { eager: true })).map(([ruta, m]) => [ruta.split("/").pop()!.replace(".json", ""), (m.default.diseno ?? m.default) as { bloques?: Record<string, unknown>[] }] as const);

function Contenido({ titulo }: { titulo: string }) {
  return (
    <div data-encabezado-seccion="" style={{ display: "grid", gap: 8 }}>
      <h2 style={{ margin: 0, fontSize: "clamp(1.4rem,4vw,2rem)" }}>{titulo}</h2>
      <p style={{ margin: 0, opacity: 0.85 }}>Lo de adentro lo pone el bloque: la carta, la agenda, las reseñas.</p>
    </div>
  );
}

let n = 0;
function Bloque({ id, franja = n++ % 2 ? "superficie" : "fondo", ajustes, amplio, portadaUrl, titulo, aire }: { id: string; franja?: Franja; ajustes?: AjustesMarco; amplio?: boolean; portadaUrl?: string; titulo?: ReactNode; aire?: string }) {
  return (
    <MarcoBloque tipo={id} version="muestra" franja={franja} ajustes={ajustes} amplio={amplio} portadaUrl={portadaUrl} aire={aire as "normal"} data-prueba={id}>
      <Contenido titulo={String(titulo ?? id)} />
    </MarcoBloque>
  );
}

export function MarcoVitrina() {
  n = 0;
  return (
    <div data-prueba="marco" style={{ containerType: "inline-size", fontFamily: "Inter, system-ui, sans-serif", background: "#fff", color: "#1c1a22" }}>
      {/* Las tarjetas llevan su borde por clase, como en el front (Chakra), no en línea: así el marco lo puede cambiar. */}
      <style>{`.mv-tarjeta{padding:16px;border-radius:12px;border:1px solid #ddd;background:#fff}`}</style>
      <Tema tema="clasico" para="pagina" paleta="clasica">
        <header style={{ padding: "20px 16px" }}>
          <a href="#">← Demo</a>
          <h1 style={{ margin: ".3em 0 .2em" }}>El marco de cada bloque</h1>
          <p style={{ margin: 0, maxWidth: "60ch" }}>MarcoBloque (motion-kit/pagina): la franja, el corte, el dibujo, el aire, el ancho, el alto, la alineación y la entrada de cada bloque de la página.</p>
        </header>
        <Bloque id="franja-fondo" franja="fondo" />
        <Bloque id="franja-superficie" franja="superficie" />
        <Bloque id="franja-acento" franja="acento" />
        <Bloque id="foto-sin-portada" franja="foto" />
        <Bloque id="foto-con-portada" franja="foto" portadaUrl={foto} />
        {/* Cada corte va sobre un bloque de otro color, para que se vea. */}
        {AJUSTES.corte.filter((c) => c !== "recto").map((c, i) => <Bloque key={c} id={`corte-${c}`} franja={i % 2 ? "fondo" : "acento"} ajustes={{ corte: c }} />)}
        {AJUSTES.fondo.filter((f) => !["liso", "superficie", "acento", "foto"].includes(f)).map((f) => <Bloque key={f} id={`dibujo-${f}`} ajustes={{ dibujo: f }} />)}
        <Bloque id="ancho-angosto" ajustes={{ ancho: "angosto" }} amplio />
        <Bloque id="ancho-completo" ajustes={{ ancho: "completo" }} />
        <Bloque id="alto-media" ajustes={{ alto: "media" }} />
        <Bloque id="alto-pantalla" ajustes={{ alto: "pantalla" }} />
        {AJUSTES.alineacion.map((a) => <Bloque key={a} id={`alineacion-${a}`} ajustes={{ alineacion: a }} amplio />)}
        {AJUSTES.espacio.map((e) => <Bloque key={e} id={`espacio-${e}`} ajustes={{ espacio: e }} />)}
        {["destellos", "barrido", "aurora", "rayos", "foco", "letras", "flotar"].map((e) => (
          <MarcoBloque key={e} tipo={`efecto-${e}`} version="muestra" franja="superficie" ajustes={{ efecto: e }} amplio data-prueba={`efecto-${e}`}>
            <div data-encabezado-seccion="" style={{ display: "grid", gap: 8 }}>
              <h2 style={{ margin: 0, fontSize: "clamp(1.4rem,4vw,2rem)" }}>Efecto «{e}»</h2>
              {e === "flotar" && <img src={foto} alt="" width={160} height={120} style={{ borderRadius: 12 }} />}
            </div>
          </MarcoBloque>
        ))}
        {/* v0.10.1: el efecto «letras» sobre una foto o un dibujo, sin el rectángulo del color de la franja. */}
        <MarcoBloque tipo="letras-sobre-foto" version="muestra" franja="foto" portadaUrl={foto} ajustes={{ efecto: "letras" }} data-prueba="letras-sobre-foto">
          <h2 style={{ margin: 0, fontSize: "clamp(1.4rem,4vw,2rem)" }}>Efecto «letras» sobre la foto</h2>
        </MarcoBloque>
        <MarcoBloque tipo="letras-sobre-dibujo" version="muestra" franja="fondo" ajustes={{ efecto: "letras", dibujo: "malla" }} data-prueba="letras-sobre-dibujo">
          <h2 style={{ margin: 0, fontSize: "clamp(1.4rem,4vw,2rem)" }}>Efecto «letras» sobre un dibujo</h2>
        </MarcoBloque>
        {AJUSTES.letras.filter((l) => l !== "ninguno").map((l) => (
          <MarcoBloque key={l} tipo={`letras-${l}`} version="muestra" franja="fondo" ajustes={{ letras: l }} data-prueba={`letras-${l}`}>
            <h2 style={{ margin: 0, fontSize: "clamp(1.8rem,7vw,3rem)" }}>
              <LetrasTitulo texto="Café de la Esquina" letras={l} />
            </h2>
          </MarcoBloque>
        ))}
        {AJUSTES.tarjetas.map((v) => (
          <MarcoBloque key={v} tipo={`tarjetas-${v}`} version="muestra" franja="superficie" ajustes={{ tarjetas: v }} amplio data-prueba={`tarjetas-${v}`}>
            <h2 style={{ margin: "0 0 12px" }}>Tarjetas «{v}»</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(12rem,100%),1fr))", gap: 12 }}>
              {["Latte", "Cortado"].map((n) => (
                <article key={n} data-tarjeta="" className="mv-tarjeta">
                  <strong>{n}</strong>
                </article>
              ))}
            </div>
          </MarcoBloque>
        ))}
        <Bloque id="aire-raro" titulo="Un aire que no existe (queda normal)" aire="enorme" />
        <MarcoBloque tipo="acento-palabra" version="muestra" franja="acento" data-prueba="acento-palabra">
          <h2 style={{ margin: 0, fontSize: "clamp(1.8rem,7vw,3rem)" }}>
            <LetrasTitulo texto="Café de la Esquina" />
          </h2>
        </MarcoBloque>
        <Bloque id="desconocido" titulo="Valores que no existen (se ignoran)" ajustes={{ corte: "zigzag", efecto: "lluvia", letras: "garabato" }} />
      </Tema>
      <Tema tema="clasico" para="pagina" paleta="noche">
        <MarcoBloque tipo="acento-oscuro" version="muestra" franja="acento" data-prueba="acento-oscuro">
          <Contenido titulo="Paleta oscura, acento claro" />
          <p data-prueba="lee-mk" style={{ color: "var(--mk-texto)" }}>Texto que lee --mk-texto.</p>
          <p data-prueba="lee-lm" style={{ color: "var(--lm-texto)" }}>Texto que lee --lm-texto (el contenido del front).</p>
        </MarcoBloque>
      </Tema>
      <Tema tema="clasico" para="pagina" paleta="clasica">
        {CASOS.map(([nombre, diseno]) => (
          <section key={nombre} data-prueba={`caso-${nombre}`}>
            {(diseno.bloques ?? []).map((b, i) => (
              <MarcoBloque key={i} tipo={String(b.tipo)} version={String(b.version)} franja={i % 2 ? "superficie" : "fondo"} ajustes={{ ...b, dibujo: b.fondo } as AjustesMarco}>
                <Contenido titulo={`${nombre}: ${String(b.tipo)} (${String(b.version)})`} />
              </MarcoBloque>
            ))}
          </section>
        ))}
        <div style={{ height: "120vh" }} aria-hidden="true" />
        <Bloque id="entrada-suave" ajustes={{ entrada: "suave" }} titulo="Entra al llegar a la pantalla" />
        <MarcoBloque tipo="entrada-corta" version="muestra" franja="acento" delgado ajustes={{ entrada: "suave" }} data-prueba="entrada-corta">
          <small>Una cinta corta al final de la página, con entrada.</small>
        </MarcoBloque>
      </Tema>
    </div>
  );
}
