// Ubicación: la dirección (con su mapa), el horario y el botón para dejar reseña en Google. Sin ninguno de los tres no
// se dibuja. «simple», en filas con ícono; «tarjeta», en columnas sobre la franja; «viva», MapaDibujado de
// motion-kit/momentos. Del front: bloques/Ubicacion.tsx.
import type { ReactNode } from "react";
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { ACENTO, EncabezadoSeccion, RADIO_BOTON, SOBRE_ACENTO, SUAVE, TEXTO, claseBloque, useEstilosBloques, versionDe } from "./comun";
import { BotonResenaGoogle, esLinkResenaGoogle } from "./BotonResenaGoogle";
import { ConVida } from "./ConVida";
import { Icono, icoNavegar, icoPin, icoReloj } from "./iconos";
import type { PropsBloque } from "./tipos";

/** `mapsUrl`: el link del mapa de la dirección. `resenaGoogle`: el link de Google para escribir una reseña. */
export type DatosUbicacion = { direccion?: string; mapsUrl?: string; horario?: string; resenaGoogle?: string };
export const TEXTOS_UBICACION = { etiqueta: "UBICACIÓN", titulo: "Dónde estamos", direccion: "Dirección", horario: "Horario", comoLlegar: "Cómo llegar", resena: "Déjanos tu reseña en Google" };
export type PropsUbicacion = PropsBloque<DatosUbicacion, Record<string, never>, typeof TEXTOS_UBICACION>;

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-ubic{display:flex;flex-direction:column;gap:1.25rem}
.mk-bq-ubic-fila{display:flex;align-items:flex-start;gap:.75rem}
.mk-bq-ubic-icono{margin-top:.125rem;color:${SUAVE}}
.mk-bq-ubic-rotulo{margin:0;font-size:.875rem;font-weight:500;color:${SUAVE}}
.mk-bq-ubic-valor{margin-top:.125rem}
.mk-bq-ubic-valor p,.mk-bq-ubic-col p{margin:0}
.mk-bq-ubic-mapa{display:inline-flex;padding-block:10px;margin-block:-10px;color:${TEXTO};text-decoration:underline}
.mk-bq-ubic-horario{white-space:pre-line}
.mk-bq-ubic-tarjeta{display:grid;grid-template-columns:1fr;gap:1.5rem;align-items:start}
@container (min-width:48rem){.mk-bq-ubic-tarjeta{grid-template-columns:repeat(3,minmax(0,1fr));column-gap:3rem}}
.mk-bq-ubic-col-rotulo{font-size:.875rem;font-weight:600;opacity:.85}
.mk-bq-ubic-col-dir{font-size:1.25rem;font-weight:600}
.mk-bq-ubic-llegar{display:inline-flex;align-self:start;align-items:center;gap:.5rem;padding:.625rem 1.25rem;border-radius:${RADIO_BOTON};background:${SOBRE_ACENTO};color:${ACENTO};font-weight:600;text-decoration:none}
.mk-bq-ubic-llegar:hover{opacity:.9;text-decoration:none}
`);

function Fila({ icono, titulo, children }: { icono: ReactNode; titulo: string; children: ReactNode }) {
  return (
    <div className="mk-bq-ubic-fila">
      <div className="mk-bq-ubic-icono" aria-hidden="true">
        {icono}
      </div>
      <div>
        <p className="mk-bq-ubic-rotulo">{titulo}</p>
        <div className="mk-bq-ubic-valor">{children}</div>
      </div>
    </div>
  );
}

export function BloqueUbicacion({ version, datos, enlaces: _e, ejemplo: _ej, textos, ...marco }: PropsUbicacion) {
  useEstilosBloques();
  useStyles("bloque-ubicacion", estilos());
  const { direccion, mapsUrl, horario, resenaGoogle } = datos;
  if (!direccion && !horario && !esLinkResenaGoogle(resenaGoogle)) return null;
  const v = versionDe("ubicacion", version);
  const t = { ...TEXTOS_UBICACION, ...textos };
  if (v === "tarjeta") {
    return (
      <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="ubicacion" version={v} amplio>
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} sobreAcento />
        <div className="mk-bq-ubic-tarjeta">
          {direccion && (
            <div className="mk-bq-ubic-col">
              <p className="mk-bq-ubic-col-rotulo">{t.direccion}</p>
              <p className="mk-bq-ubic-col-dir">{direccion}</p>
            </div>
          )}
          {horario && (
            <div className="mk-bq-ubic-col">
              <p className="mk-bq-ubic-col-rotulo">{t.horario}</p>
              <p className="mk-bq-ubic-horario">{horario}</p>
            </div>
          )}
          {direccion && mapsUrl && (
            <a className="mk-bq-ubic-llegar" data-boton="" href={mapsUrl} target="_blank" rel="noopener noreferrer">
              <Icono trazo={icoNavegar} tamano={16} />
              {t.comoLlegar}
            </a>
          )}
          <BotonResenaGoogle url={resenaGoogle} relleno texto={t.resena} />
        </div>
      </MarcoBloque>
    );
  }
  const deSiempre = (
    <div className="mk-bq-ubic">
      {direccion && (
        <Fila icono={<Icono trazo={icoPin} />} titulo={t.direccion}>
          {mapsUrl ? (
            <a className="mk-bq-ubic-mapa" href={mapsUrl} target="_blank" rel="noopener noreferrer">
              {direccion}
            </a>
          ) : (
            <p>{direccion}</p>
          )}
        </Fila>
      )}
      {horario && (
        <Fila icono={<Icono trazo={icoReloj} />} titulo={t.horario}>
          <p className="mk-bq-ubic-horario">{horario}</p>
        </Fila>
      )}
      <BotonResenaGoogle url={resenaGoogle} texto={t.resena} />
    </div>
  );
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="ubicacion" version={v}>
      <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} />
      {v === "viva" && direccion ? <ConVida pieza="MapaDibujado" props={{ direccion, ...(mapsUrl ? { mapsUrl } : {}) }} respaldo={deSiempre} /> : deSiempre}
    </MarcoBloque>
  );
}
