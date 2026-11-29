// Eventos: los tres próximos con su fecha y sus cupos, y el acceso para ver todos e inscribirse. Del front:
// bloques/BloqueEventos.tsx. «Riel» (de cba y Ni Tan Mal): una agenda con las fechas en una columna y un riel que las
// une, hasta 6. «Destacado» (de cba): la próxima en grande, con su descripción y su lugar si vienen, y hasta 3 más en
// filas. Las filas no son enlaces: el botón del bloque lleva a los eventos.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { ACENTO, ACENTO_TEXTO, BORDE, BotonBloque, EncabezadoSeccion, FUENTE_TITULO, MD, MarcaEjemplo, SUAVE, claseBloque, conTextos, esquina, useEstilosBloques, versionDe } from "./comun";
import { cupos, diaYMes, etiquetaFechaHora, horaValida } from "./fechas";
import { Icono, icoCalendario, icoPin, icoReloj } from "./iconos";
import type { Enlace, PropsBloque } from "./tipos";

export type EventoProximo = {
  titulo: string;
  fecha: string;
  hora: string;
  libres: number;
  /** Opcionales: los muestran «riel» y «destacado» si el front los pasa (lo público del núcleo ya los trae). */
  descripcion?: string;
  lugar?: string;
};
export type DatosEventos = { proximos: EventoProximo[] };
export type EnlacesEventos = { eventos: Enlace };
export const TEXTOS_EVENTOS = { etiqueta: "EVENTOS", titulo: "Próximos eventos", frase: "Reserva tu cupo desde aquí.", boton: "Ver eventos", ejemplo: "Ejemplo", proxima: "La próxima" };
export type PropsEventos = PropsBloque<DatosEventos, EnlacesEventos, typeof TEXTOS_EVENTOS>;

const MAX = { lista: 3, riel: 6, destacado: 4 } as const;

let css: string | undefined;
export const estilos = () =>
  (css ??= `
.mk-bq-eventos{display:flex;flex-direction:column;gap:.75rem;margin:0;padding:0;list-style:none}
.mk-bq-evento{display:flex;flex-direction:column;gap:.125rem;padding:1rem}
.mk-bq-evento-cupos{margin:0;font-size:.875rem;font-weight:600}
.mk-bq-ev-meta{display:flex;flex-wrap:wrap;gap:.25rem 1rem;margin:0;color:${SUAVE};font-size:.875rem}
.mk-bq-ev-meta>span{display:inline-flex;align-items:center;gap:.375rem}
.mk-bq-ev-fecha{display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;box-sizing:border-box;border-radius:${esquina("xl", ".75rem")};line-height:1}
.mk-bq-ev-dia{font-weight:900;font-family:${FUENTE_TITULO}}
.mk-bq-ev-mes{margin-top:.25rem;font-size:.6875rem;font-weight:800;text-transform:uppercase;letter-spacing:.05em}
.mk-bq-ev-semana{margin:0;font-size:.75rem;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:${SUAVE}}
.mk-bq-ev-semana::before{content:"";display:inline-block;width:.5rem;height:.5rem;margin-right:.5rem;border-radius:9999px;background:${ACENTO};vertical-align:.05em}
.mk-bq-riel{display:flex;flex-direction:column;width:100%;max-width:48rem;margin:0 auto;padding:0;list-style:none}
.mk-bq-riel>li{display:flex;gap:1rem;align-items:stretch}
${MD}{.mk-bq-riel>li{gap:1.5rem}}
.mk-bq-riel-col{display:flex;flex-direction:column;align-items:center;flex-shrink:0;width:3.75rem}
${MD}{.mk-bq-riel-col{width:4.5rem}}
.mk-bq-riel .mk-bq-ev-fecha{width:100%;padding:.5rem 0;border:1px solid ${BORDE}}
.mk-bq-riel .mk-bq-ev-dia{font-size:1.5rem}
.mk-bq-riel-linea{flex:1;width:2px;margin:.25rem 0;background:${BORDE}}
.mk-bq-riel-texto{display:flex;flex-direction:column;gap:.375rem;min-width:0;padding-bottom:1.5rem}
.mk-bq-riel>li:last-child .mk-bq-riel-texto{padding-bottom:0}
.mk-bq-ev-titulo{margin:0;font-size:1.0625rem;font-weight:800;line-height:1.25;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
.mk-bq-ev-dest{display:grid;grid-template-columns:minmax(0,1fr);gap:1.25rem;width:100%;max-width:64rem;margin:0 auto;align-items:start}
${MD}{.mk-bq-ev-dest{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}}
.mk-bq-ev-grande{display:flex;flex-direction:column;gap:1rem;padding:1.5rem}
${MD}{.mk-bq-ev-grande{padding:2rem}}
.mk-bq-ev-grande-cabeza{display:flex;gap:1.25rem;align-items:flex-start}
.mk-bq-ev-grande .mk-bq-ev-fecha{padding:.75rem 1rem;background:color-mix(in srgb,${ACENTO} 12%,transparent);color:${ACENTO_TEXTO}}
.mk-bq-ev-grande .mk-bq-ev-dia{font-size:1.875rem}
.mk-bq-ev-grande .mk-bq-ev-titulo{font-size:1.5rem}
.mk-bq-ev-desc{margin:0;color:${SUAVE};line-height:1.6;overflow-wrap:anywhere}
.mk-bq-ev-filas{display:flex;flex-direction:column;gap:.625rem;margin:0;padding:0;list-style:none}
.mk-bq-ev-fila{display:flex;align-items:center;gap:1rem;padding:1rem 1.25rem}
.mk-bq-ev-fila .mk-bq-ev-fecha{width:2.75rem}
.mk-bq-ev-fila .mk-bq-ev-dia{font-size:1.125rem}
.mk-bq-ev-fila-texto{min-width:0}
.mk-bq-ev-fila-texto>p{margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mk-bq-ev-fila-texto>p.mk-bq-titulo-tarjeta{white-space:normal;overflow-wrap:anywhere}
.mk-bq-ev-boton{margin-top:1rem}
`);

/** El día grande y el mes; con una fecha que no existe, el ícono del calendario. */
function Fecha({ fecha }: { fecha: string }) {
  const f = diaYMes(fecha);
  return (
    <span className="mk-bq-ev-fecha">
      {f ? (
        <>
          <span className="mk-bq-ev-dia">{f.dia}</span>
          <span className="mk-bq-ev-mes">{f.mes}</span>
        </>
      ) : (
        <Icono trazo={icoCalendario} />
      )}
    </span>
  );
}

/** La hora, el lugar y los cupos, cada uno con su ícono (lo que venga). */
function Meta({ e }: { e: EventoProximo }) {
  return (
    <p className="mk-bq-ev-meta">
      {horaValida(e.hora) && (
        <span>
          <Icono trazo={icoReloj} tamano={14} />
          {e.hora}
        </span>
      )}
      {e.lugar && (
        <span>
          <Icono trazo={icoPin} tamano={14} />
          {e.lugar}
        </span>
      )}
      <span>{cupos(e.libres)}</span>
    </p>
  );
}

function Riel({ lista }: { lista: EventoProximo[] }) {
  return (
    <ol className="mk-bq-riel">
      {lista.map((e, i) => {
        const semana = diaYMes(e.fecha)?.semana;
        return (
          <li key={i} data-riel-evento="" data-mk-parte="linea">
            <div className="mk-bq-riel-col">
              <Fecha fecha={e.fecha} />
              {i < lista.length - 1 && <span className="mk-bq-riel-linea" data-riel-linea="" aria-hidden="true" />}
            </div>
            <div className="mk-bq-riel-texto">
              {semana && <p className="mk-bq-ev-semana">{semana}</p>}
              <p className="mk-bq-ev-titulo">{e.titulo}</p>
              <Meta e={e} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function Destacado({ lista, proxima }: { lista: EventoProximo[]; proxima: string }) {
  const [primero, ...resto] = lista;
  if (!primero) return null;
  const semana = diaYMes(primero.fecha)?.semana;
  return (
    <div className="mk-bq-ev-dest">
      <article className="mk-bq-tarjeta mk-bq-ev-grande" data-tarjeta="" data-evento-destacado="" data-mk-parte="linea">
        <p className="mk-bq-ev-semana">{semana ? `${proxima} · ${semana}` : proxima}</p>
        <div className="mk-bq-ev-grande-cabeza">
          <Fecha fecha={primero.fecha} />
          <p className="mk-bq-ev-titulo">{primero.titulo}</p>
        </div>
        {primero.descripcion && <p className="mk-bq-ev-desc">{primero.descripcion}</p>}
        <Meta e={primero} />
      </article>
      {resto.length > 0 && (
        <ul className="mk-bq-ev-filas">
          {resto.map((e, i) => (
            <li key={i} className="mk-bq-tarjeta mk-bq-ev-fila" data-tarjeta="" data-evento-fila="" data-mk-parte="linea">
              <Fecha fecha={e.fecha} />
              <div className="mk-bq-ev-fila-texto">
                <p className="mk-bq-titulo-tarjeta">{e.titulo}</p>
                <p className="mk-bq-suave mk-bq-chico">{[horaValida(e.hora) ? e.hora : "", cupos(e.libres)].filter(Boolean).join(" · ")}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function BloqueEventos({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsEventos) {
  useEstilosBloques();
  useStyles("bloque-eventos", estilos());
  const v = versionDe("eventos", version);
  const t = conTextos(TEXTOS_EVENTOS, textos);
  const lista = (datos.proximos ?? []).slice(0, MAX[v as keyof typeof MAX] ?? MAX.lista);
  const boton = (
    <BotonBloque enlace={enlaces?.eventos} ejemplo={ejemplo} icono={<Icono trazo={icoCalendario} />}>
      {t.boton}
    </BotonBloque>
  );
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="eventos" version={v} amplio>
      <div className={v === "lista" ? "mk-bq-pila mk-bq-col" : "mk-bq-pila"}>
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} frase={t.frase} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        {v === "riel" ? (
          <Riel lista={lista} />
        ) : v === "destacado" ? (
          <Destacado lista={lista} proxima={t.proxima} />
        ) : (
          <ul className="mk-bq-eventos">
            {lista.map((e, i) => {
              const cuando = etiquetaFechaHora(e.fecha, e.hora);
              return (
                <li key={i} className="mk-bq-tarjeta mk-bq-evento" data-tarjeta="" data-mk-parte="linea">
                  {cuando && <p className="mk-bq-suave mk-bq-chico">{cuando}</p>}
                  <p className="mk-bq-titulo-tarjeta">{e.titulo}</p>
                  <p className="mk-bq-evento-cupos">{cupos(e.libres)}</p>
                </li>
              );
            })}
          </ul>
        )}
        {v === "lista" ? boton : <div className="mk-bq-col mk-bq-ev-boton">{boton}</div>}
      </div>
    </MarcoBloque>
  );
}
