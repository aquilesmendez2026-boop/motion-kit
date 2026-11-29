// El taller de bloques (#taller): la página entera en un iframe (#taller?vista&…) y una barra lateral para cambiar el
// tema, la paleta, el ancho y, de cada bloque, su versión y sus ajustes. Todo sale del contrato (src/diseno): una versión
// nueva aparece sola. Lo elegido queda en la dirección. En una pantalla angosta, la barra va en una hoja («Ajustar»).
// Diseño: docs/superpowers/specs/2026-11-28-taller-bloques-design.md. Prueba: scripts/verificar-taller.mjs.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Copiar, Interruptor, Selector } from "../src/entradas/interfaz";
import { BottomSheet } from "../src/components/BottomSheet";
import { PALETAS, TEMAS, Tema } from "../src/entradas/temas";
import { AJUSTES, BLOQUES, type Ajuste } from "../src/diseno";
import { NOMBRES } from "../src/armazon/componer";
import { useStyles } from "../src/utils/styles";
import { DISENOS, TEMAS_PAGINA } from "./datos-muestra";
import { AJUSTES_BLOQUE, BOTONES_MARCA, cambiar, cambiarMarca, disenoDelTaller, escribirEstado, esFijo, leerEstado, type EstadoTaller } from "./taller/estado";
import { baseDe, type MensajeTaller } from "./taller/Vista";

const TEMA_BARRA = TEMAS.find((t) => t.para.includes("panel"))!;

/** El nombre de cada ajuste en la barra. */
const NOMBRE_AJUSTE: Record<string, string> = {
  fondo: "Fondo", corte: "Corte", entrada: "Entrada", alineacion: "Alineación", ancho: "Ancho", tarjetas: "Tarjetas",
  espacio: "Espacio", efecto: "Efecto", alto: "Alto", letras: "Letras del título", botones: "Botones", aire: "Aire",
  botonFijo: "Botón fijo del teléfono",
};

const CSS = `
.tl{display:grid;grid-template-columns:minmax(18rem,22rem) 1fr;height:100dvh;background:#e5e7eb;color:#111827;font-family:Inter,system-ui,sans-serif}
.tl-barra{overflow:auto;background:#fff;border-right:1px solid #d1d5db;padding:16px;display:flex;flex-direction:column;gap:16px}
.tl-barra h1{font-size:1.15rem;margin:0}
.tl-demo{display:inline-flex;align-items:center;min-height:44px;color:#1d4ed8}
.tl-barra h2{font-size:.95rem;margin:0;color:#111827}
.tl-grupo{display:flex;flex-direction:column;gap:10px}
.tl-fila{display:flex;gap:8px;flex-wrap:wrap}
.tl-boton{min-height:44px;padding:0 14px;border-radius:10px;border:1px solid #9ca3af;background:#fff;color:#111827;font:inherit;cursor:pointer}
.tl-boton[aria-pressed=true]{background:#1e3a8a;border-color:#1e3a8a;color:#fff}
.tl-boton:focus-visible,.tl-bloque:focus-visible{outline:3px solid #2563eb;outline-offset:2px}
.tl-bloques{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
.tl-bloque{width:100%;min-height:44px;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:0 12px;border-radius:10px;border:1px solid transparent;background:#f3f4f6;color:#111827;font:inherit;text-align:left;cursor:pointer}
.tl-bloque[aria-pressed=true]{border-color:#1e3a8a;background:#dbeafe}
.tl-bloque small{color:#4b5563}
.tl-ajustes{display:flex;flex-direction:column;gap:10px;padding:12px 4px 16px 12px;margin-left:8px;border-left:3px solid #1e3a8a}
.tl-bloque[data-escondido] span{text-decoration:line-through;color:#4b5563}
.tl-vista{display:flex;justify-content:center;overflow:hidden}
.tl-vista iframe{border:0;height:100%;width:100%;background:#fff}
.tl-vista[data-ancho=telefono] iframe{width:390px;box-shadow:0 0 0 1px #9ca3af,0 12px 40px rgb(0 0 0 / .18)}
.tl-volver{align-self:flex-start}
.tl-ajustar{display:none}
@media (max-width:47.99rem){
  .tl{grid-template-columns:1fr}
  .tl>.tl-barra{display:none}
  .tl-ancho{display:none}
  .tl-vista[data-ancho=telefono] iframe{width:100%;box-shadow:none}
  .tl-ajustar{display:inline-flex;align-items:center;position:fixed;right:16px;bottom:calc(92px + env(safe-area-inset-bottom,0px));z-index:5;min-height:48px;padding:0 20px;border-radius:999px;border:0;background:#1e3a8a;color:#fff;font:600 1rem Inter,system-ui,sans-serif;box-shadow:0 6px 20px rgb(0 0 0 / .25);cursor:pointer}
  .tl-hoja .tl-barra{border:0;padding:0 16px 24px;overflow:visible;font-family:Inter,system-ui,sans-serif;color:#111827}
}
`;

const consulta = () => location.hash.split("?").slice(1).join("?");

function Grupo({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="tl-grupo" aria-label={titulo}>
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}

function Controles({ e, poner, elegir }: { e: EstadoTaller; poner: (e: EstadoTaller, traer?: boolean) => void; elegir: (tipo: string) => void }) {
  const diseno = disenoDelTaller(e, baseDe(e.d) as never);
  const b = e.elegido ? diseno.bloques.find((x) => x.tipo === e.elegido) : undefined;
  const cambio = e.elegido ? (e.cambios[e.elegido] ?? {}) : {};
  const tipo = b?.tipo as keyof typeof BLOQUES | undefined;
  /** El bloque como viene en el diseño de partida (sin los cambios del taller). */
  const base = (t: string) => (baseDe(e.d).bloques.find((x) => x.tipo === t) ?? { visible: true, junto: false }) as { visible: boolean; junto?: boolean };
  const q = escribirEstado(e);
  const enlace = `${location.origin}${location.pathname}#taller${q ? "?" + q : ""}`;
  return (
    <>
      <div>
        <a className="tl-demo" href="#">← Demo</a>
        <h1>Taller de bloques</h1>
      </div>
      <Grupo titulo="La página">
        <Selector etiqueta="Partir de" value={e.d && Object.prototype.hasOwnProperty.call(DISENOS, e.d) ? e.d : ""} onChange={(x) => {
          const d = x.target.value || undefined;
          const base = d ? DISENOS[d] : undefined;
          poner({ ...leerEstado(""), ancho: e.ancho, ...(d ? { d } : {}), tema: base?.tema ?? "clasico", ...(base?.paleta ? { paleta: base.paleta } : {}) });
        }}>
          <option value="">La página de siempre</option>
          {Object.keys(DISENOS).map((d) => <option key={d} value={d}>{d}</option>)}
        </Selector>
        <Selector etiqueta="Tema" value={e.tema} onChange={(x) => poner({ ...e, tema: x.target.value })}>
          {TEMAS_PAGINA.map((t) => <option key={t.id} value={t.id}>{t.nombre}</option>)}
        </Selector>
        <Selector etiqueta="Paleta" value={e.paleta ?? ""} onChange={(x) => poner({ ...e, paleta: x.target.value || undefined })}>
          <option value="">La del tema</option>
          {PALETAS.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
        </Selector>
        <div className="tl-fila tl-ancho" role="group" aria-label="Ancho de la vista">
          {(["telefono", "escritorio"] as const).map((a) => (
            <button key={a} type="button" className="tl-boton" data-taller-ancho={a} aria-pressed={e.ancho === a} onClick={() => poner({ ...e, ancho: a })}>
              {a === "telefono" ? "Teléfono" : "Escritorio"}
            </button>
          ))}
        </div>
      </Grupo>
      <Grupo titulo="Los bloques">
        <ul className="tl-bloques">
          {diseno.bloques.map((x) => (
            <li key={x.tipo}>
              <button type="button" className="tl-bloque" data-taller-bloque={x.tipo} aria-pressed={x.tipo === e.elegido} data-escondido={x.visible ? undefined : ""} onClick={() => elegir(x.tipo)}>
                <span>{NOMBRES[x.tipo as keyof typeof NOMBRES] ?? x.tipo}</span>
                <small>{x.visible ? x.version : "no se ve"}</small>
              </button>
              {b && tipo && x.tipo === tipo && (
                <div className="tl-ajustes" data-taller-ajustes="" role="group" aria-label={`${NOMBRES[tipo]}: cómo se ve`}>
          <div data-taller-ajuste="version">
            <Selector etiqueta="Versión" value={b.version} onChange={(x) => poner(cambiar(e, tipo, "version", x.target.value))}>
              {BLOQUES[tipo].map((v) => <option key={v} value={v}>{v}</option>)}
            </Selector>
          </div>
          {AJUSTES_BLOQUE.map((k) => (
            <div key={k} data-taller-ajuste={k}>
              <Selector etiqueta={NOMBRE_AJUSTE[k]} value={(cambio[k] as string | undefined) ?? ""} onChange={(x) => poner(cambiar(e, tipo, k, x.target.value || undefined))}>
                <option value="">El de siempre{b[k] && !cambio[k] ? ` (${b[k]})` : ""}</option>
                {AJUSTES[k as Ajuste].map((v) => <option key={v} value={v}>{v}</option>)}
              </Selector>
            </div>
          ))}
          {tipo !== "encabezado" && <Interruptor etiqueta="Se ve" activo={b.visible} alCambiar={(v) => poner(cambiar(e, tipo, "visible", v === base(tipo).visible ? undefined : v))} />}
          {!esFijo(tipo) && <Interruptor etiqueta="Junto al siguiente" activo={Boolean(b.junto)} alCambiar={(v) => poner(cambiar(e, tipo, "junto", v === Boolean(base(tipo).junto) ? undefined : v))} />}
                </div>
              )}
            </li>
          ))}
        </ul>
      </Grupo>
      <Grupo titulo="La marca">
        {([["botones", BOTONES_MARCA], ["aire", AJUSTES.aire], ["botonFijo", AJUSTES.botonFijo]] as const).map(([k, valores]) => (
          <div key={k} data-taller-marca={k}>
            <Selector etiqueta={NOMBRE_AJUSTE[k]} value={e.marca[k] ?? ""} onChange={(x) => poner(cambiarMarca(e, k, x.target.value || undefined))}>
              <option value="">La del diseño</option>
              {valores.map((v) => <option key={v} value={v}>{v}</option>)}
            </Selector>
          </div>
        ))}
      </Grupo>
      <div className="tl-fila">
        <Copiar className="tl-boton" texto={enlace} aviso="Enlace copiado">Copiar el enlace</Copiar>
        <button type="button" className="tl-boton tl-volver" data-taller-volver="" onClick={() => poner({ ...leerEstado(""), ancho: e.ancho })}>
          Volver a empezar
        </button>
      </div>
    </>
  );
}

export function Taller() {
  useStyles("demo-taller", CSS);
  const [e, setE] = useState(() => leerEstado(consulta()));
  const [hoja, setHoja] = useState(false);
  const iframe = useRef<HTMLIFrameElement>(null);
  const lista = useRef(false);
  const traer = useRef(false);
  const src = useRef(`#taller?vista${consulta() ? "&" + consulta() : ""}`);

  const poner = (nuevo: EstadoTaller, traerla = false) => {
    traer.current = traerla;
    setE(nuevo);
  };
  const elegir = (tipo: string) => poner({ ...e, elegido: tipo }, true);

  // La dirección y la vista siguen al estado.
  useEffect(() => {
    const q = escribirEstado(e);
    history.replaceState(null, "", `#taller${q ? "?" + q : ""}`);
    if (lista.current) iframe.current?.contentWindow?.postMessage({ taller: "estado", query: q, traer: traer.current } satisfies MensajeTaller, location.origin);
    traer.current = false;
  }, [e]);

  // La vista avisa cuando está lista y qué bloque se tocó (en una pantalla angosta, abre la hoja).
  const estado = useRef(e);
  estado.current = e;
  useEffect(() => {
    const alMensaje = (m: MessageEvent<MensajeTaller>) => {
      if (m.origin !== location.origin || m.source !== iframe.current?.contentWindow) return;
      if (m.data?.taller === "lista") {
        lista.current = true;
        iframe.current?.contentWindow?.postMessage({ taller: "estado", query: escribirEstado(estado.current), traer: true } satisfies MensajeTaller, location.origin);
      } else if (m.data?.taller === "elegir") {
        const tipo = m.data.tipo;
        setE((x) => ({ ...x, elegido: tipo }));
        requestAnimationFrame(() => document.querySelector(`.tl > .tl-barra [data-taller-bloque="${tipo}"]`)?.scrollIntoView({ block: "start" }));
        if (matchMedia("(max-width: 47.99rem)").matches) setHoja(true);
      }
    };
    addEventListener("message", alMensaje);
    return () => removeEventListener("message", alMensaje);
  }, []);

  const controles = <Controles e={e} poner={poner} elegir={elegir} />;
  return (
    <Tema tema={TEMA_BARRA.id} para="panel" className="tl" data-prueba="taller">
      <aside className="tl-barra" data-taller-barra="" aria-label="Cómo se ve la página">
        {controles}
      </aside>
      <main className="tl-vista" data-ancho={e.ancho}>
        <iframe ref={iframe} data-taller-vista="" title="La página" src={src.current} />
      </main>
      <button type="button" className="tl-ajustar" data-taller-ajustar="" aria-haspopup="dialog" onClick={() => setHoja(true)}>
        Ajustar
      </button>
      <BottomSheet open={hoja} onClose={() => setHoja(false)} label="Cómo se ve la página" maxHeight="85dvh" className="tl-hoja">
        {/* La hoja va en un portal (fuera de .tl): lleva su propio tema y su letra. */}
        <Tema tema={TEMA_BARRA.id} para="panel" className="tl-barra" data-taller-barra-hoja="">
          {controles}
        </Tema>
      </BottomSheet>
    </Tema>
  );
}
