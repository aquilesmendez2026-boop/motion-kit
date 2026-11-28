// Secciones: las secciones extra del negocio, una tras otra: preguntas en acordeón, el equipo en tarjetas, pasos
// numerados y texto en párrafos. Sin secciones, no se dibuja. «Viva»: SeccionesVivas de motion-kit/momentos. Del front:
// bloques/BloqueSecciones.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { ACENTO, EncabezadoSeccion, FUENTE_TITULO, MD, REDONDA, SOBRE_ACENTO, SUAVE, claseBloque, esquina, useEstilosBloques, versionDe, ACENTO_TEXTO } from "./comun";
import { ConVida } from "./ConVida";
import { Icono, icoAbajo } from "./iconos";
import type { PropsBloque } from "./tipos";

type Base = { seccionId: string; titulo: string };
/** Una sección visible, como llega de lo público del núcleo. */
export type SeccionBloque =
  | (Base & { tipo: "preguntas"; items: { pregunta: string; respuesta: string }[] })
  | (Base & { tipo: "equipo"; items: { nombre: string; cargo?: string; descripcion?: string }[] })
  | (Base & { tipo: "texto"; texto: string })
  | (Base & { tipo: "pasos"; items: { titulo: string; texto?: string }[] });
export type DatosSecciones = { secciones: SeccionBloque[] };
export const TEXTOS_SECCIONES = { preguntas: "PREGUNTAS", equipo: "EQUIPO", texto: "INFORMACIÓN", pasos: "PASO A PASO" };
export type PropsSecciones = PropsBloque<DatosSecciones, Record<string, never>, typeof TEXTOS_SECCIONES>;

/** Los párrafos de un texto, separados por una línea en blanco. Siempre como texto: nada se lee como HTML. */
const parrafos = (t: string) => t.split(/\n[ \t]*\n/).map((p) => p.trim()).filter(Boolean);

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-secciones{display:flex;flex-direction:column;gap:3rem}
${MD}{.mk-bq-secciones{gap:4rem}}
.mk-bq-seccion{scroll-margin-top:4.5rem}
.mk-bq-parrafos{display:flex;flex-direction:column;gap:.75rem}
.mk-bq-parrafos p{margin:0;overflow-wrap:anywhere;white-space:pre-line}
.mk-bq-ancho-parrafo{width:100%;max-width:60ch;margin-inline:auto}
.mk-bq-preguntas{display:flex;flex-direction:column;gap:.75rem}
.mk-bq-pregunta{border-radius:${esquina("xl", ".75rem")}}
.mk-bq-pregunta summary{display:flex;align-items:center;gap:.75rem;padding:1rem 1.25rem;font-weight:600;list-style:none;cursor:pointer}
.mk-bq-pregunta summary::-webkit-details-marker{display:none}
.mk-bq-pregunta summary>span:first-child{flex:1;overflow-wrap:anywhere}
.mk-bq-flecha{display:inline-flex;transition:transform .2s}
.mk-bq-pregunta[open] .mk-bq-flecha{transform:rotate(180deg)}
.mk-bq-pregunta-respuesta{padding:0 1.25rem 1rem}
.mk-bq-pregunta-respuesta p{color:${SUAVE}}
.mk-bq-equipo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(16rem,100%),20rem));justify-content:center;gap:1rem;width:100%;margin:0;padding:0;list-style:none}
.mk-bq-persona{display:flex;flex-direction:column;align-items:center;gap:.5rem;padding:1.25rem;text-align:center}
.mk-bq-persona p,.mk-bq-persona :where(h3){margin:0;overflow-wrap:anywhere}
.mk-bq-inicial{display:flex;align-items:center;justify-content:center;width:3.5rem;height:3.5rem;border-radius:${REDONDA};background:${ACENTO};color:${SOBRE_ACENTO};font-size:1.25rem;font-weight:800;font-family:${FUENTE_TITULO}}
.mk-bq-persona :where(h3){font-size:1rem;font-weight:700;line-height:1.875rem}
.mk-bq-persona-cargo{font-size:.875rem;font-weight:600;color:${ACENTO_TEXTO}}
.mk-marco[data-franja=acento] .mk-bq-persona-cargo{color:inherit}
.mk-bq-pasos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(13rem,100%),1fr));gap:1.25rem;margin:0;padding:0;list-style:none}
.mk-bq-paso{display:flex;flex-direction:column;gap:.375rem}
.mk-bq-paso p,.mk-bq-paso span{margin:0;overflow-wrap:anywhere}
.mk-bq-paso-n{font-size:2.25rem;font-weight:900;line-height:1;font-family:${FUENTE_TITULO};color:${ACENTO}}
.mk-marco[data-franja=acento] .mk-bq-paso-n{color:${SOBRE_ACENTO}}
.mk-bq-paso-titulo{font-size:1.125rem;font-weight:700}
.mk-bq-paso-texto{font-size:.875rem;color:${SUAVE}}
.mk-marco[data-franja=acento] .mk-bq-paso-texto{color:inherit}
@media (prefers-reduced-motion:reduce){.mk-bq-flecha{transition:none}}
`);

function Parrafos({ texto }: { texto: string }) {
  return (
    <div className="mk-bq-parrafos">
      {parrafos(texto).map((p, i) => (
        <p key={i} data-mk-parte="linea">
          {p}
        </p>
      ))}
    </div>
  );
}

export function BloqueSecciones({ version, datos, enlaces: _e, ejemplo: _ej, textos, ...marco }: PropsSecciones) {
  useEstilosBloques();
  useStyles("bloque-secciones", estilos());
  const secciones = datos.secciones ?? [];
  if (secciones.length === 0) return null;
  const v = versionDe("secciones", version);
  const t = { ...TEXTOS_SECCIONES, ...textos };
  const deSiempre = (
    <div className="mk-bq-secciones">
      {secciones.map((s) => (
        <div key={s.seccionId} id={s.seccionId} className="mk-bq-seccion" data-seccion={s.tipo}>
          <EncabezadoSeccion etiqueta={t[s.tipo]} titulo={s.titulo} sobreAcento={marco.franja === "acento"} />
          {s.tipo === "preguntas" && (
            <div className="mk-bq-preguntas mk-bq-ancho-parrafo">
              {s.items.map((p, i) => (
                <details key={i} className="mk-bq-tarjeta mk-bq-pregunta" data-tarjeta="" data-mk-parte="tarjeta">
                  <summary>
                    <span>{p.pregunta}</span>
                    <span className="mk-bq-flecha" aria-hidden="true">
                      <Icono trazo={icoAbajo} />
                    </span>
                  </summary>
                  <div className="mk-bq-pregunta-respuesta">
                    <Parrafos texto={p.respuesta} />
                  </div>
                </details>
              ))}
            </div>
          )}
          {s.tipo === "equipo" && (
            <ul className="mk-bq-equipo">
              {s.items.map((p, i) => (
                <li key={i} className="mk-bq-tarjeta mk-bq-persona" data-tarjeta="" data-mk-parte="tarjeta">
                  <span className="mk-bq-inicial" aria-hidden="true">
                    {p.nombre.trim().charAt(0).toUpperCase()}
                  </span>
                  <h3>{p.nombre}</h3>
                  {p.cargo && <p className="mk-bq-persona-cargo">{p.cargo}</p>}
                  {p.descripcion && <p className="mk-bq-suave mk-bq-chico">{p.descripcion}</p>}
                </li>
              ))}
            </ul>
          )}
          {s.tipo === "pasos" && (
            <ol className="mk-bq-pasos">
              {s.items.map((paso, k) => (
                <li key={k} className="mk-bq-paso">
                  <span className="mk-bq-paso-n" aria-hidden="true">
                    {String(k + 1).padStart(2, "0")}
                  </span>
                  <p className="mk-bq-paso-titulo">{paso.titulo}</p>
                  {paso.texto && <p className="mk-bq-paso-texto">{paso.texto}</p>}
                </li>
              ))}
            </ol>
          )}
          {s.tipo === "texto" && (
            <div className="mk-bq-ancho-parrafo">
              <Parrafos texto={s.texto} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="secciones" version={v} amplio>
      {v === "viva" ? <ConVida pieza="SeccionesVivas" props={{ secciones }} respaldo={deSiempre} /> : deSiempre}
    </MarcoBloque>
  );
}
