// Calendario: las próximas cinco cosas (actividades y eventos) con su día y su hora, y el acceso al mes completo.
// «Viva»: FechasQueVienen de motion-kit/momentos. Del front: bloques/BloqueCalendario.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { ACENTO, BotonBloque, EncabezadoSeccion, MarcaEjemplo, SOBRE_ACENTO, SUAVE, TEXTO, claseBloque, esquina, useEstilosBloques, versionDe, ACENTO_TEXTO } from "./comun";
import { ConVida } from "./ConVida";
import { etiquetaDia, hoyEnChile } from "./fechas";
import { Icono, icoCalendario } from "./iconos";
import type { Enlace, PropsBloque } from "./tipos";

/** Una cosa próxima: una actividad propia (con su tipo) o un evento. `hora` sin dar: de todo el día. */
export type ProximaBloque = { titulo: string; fecha: string; hora?: string; tipo: "actividad" | "cerrado" | "promocion" | "evento" };
/** `hoy`: la fecha de hoy en Chile (`AAAA-MM-DD`), para «viva»; sin ella, la del navegador en Chile. */
export type DatosCalendario = { proximas: ProximaBloque[]; hoy?: string };
export type EnlacesCalendario = { calendario: Enlace };
export const TEXTOS_CALENDARIO = {
  etiqueta: "CALENDARIO",
  titulo: "Lo que viene",
  frase: "Actividades, eventos y días cerrados.",
  boton: "Ver el calendario",
  vacio: "No hay nada próximo por ahora.",
  lista: "Lo que viene",
  todoElDia: "Todo el día",
  ejemplo: "Ejemplo",
  cerrado: "Cerrado",
  promocion: "Promoción",
  evento: "Evento",
};
export type PropsCalendario = PropsBloque<DatosCalendario, EnlacesCalendario, typeof TEXTOS_CALENDARIO>;

const MAX = 5;
const orden = (a: ProximaBloque, b: ProximaBloque) => a.fecha.localeCompare(b.fecha) || (a.hora ?? "").localeCompare(b.hora ?? "") || a.titulo.localeCompare(b.titulo);

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-cal{display:flex;flex-direction:column;gap:1rem}
.mk-bq-cal-lista{display:flex;flex-direction:column;gap:.5rem;margin:0;padding:0;list-style:none}
.mk-bq-cal-linea{display:flex;align-items:center;gap:.75rem;padding:.75rem 1rem;border-radius:${esquina("xl", ".75rem")};color:${TEXTO}}
.mk-bq-cal-cuando{flex-shrink:0;min-width:4.5rem}
.mk-bq-cal-cuando p{margin:0;font-size:.875rem}
.mk-bq-cal-dia{font-weight:700}
.mk-bq-cal-linea[data-tipo=cerrado] .mk-bq-cal-dia{text-decoration:line-through}
.mk-bq-cal-hora{font-variant-numeric:tabular-nums;color:${SUAVE}}
.mk-bq-cal-titulo{flex:1;min-width:0;margin:0;font-weight:600;overflow-wrap:anywhere}
.mk-bq-cal-marca{flex-shrink:0;margin:0;font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.025em;color:${ACENTO_TEXTO}}
.mk-bq-cal-linea[data-tipo=cerrado] .mk-bq-cal-marca{color:${SUAVE}}
.mk-marco[data-franja=acento] .mk-bq-cal-marca{color:${SOBRE_ACENTO}}
.mk-bq-cal-vacio{margin:0;text-align:center;color:${SUAVE}}
.mk-marco[data-franja=acento] .mk-bq-cal-vacio{color:inherit}
`);

export function BloqueCalendario({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsCalendario) {
  useEstilosBloques();
  useStyles("bloque-calendario", estilos());
  const v = versionDe("calendario", version);
  const t = { ...TEXTOS_CALENDARIO, ...textos };
  const marcas: Partial<Record<ProximaBloque["tipo"], string>> = { cerrado: t.cerrado, promocion: t.promocion, evento: t.evento };
  const lista = [...(datos.proximas ?? [])].sort(orden).slice(0, MAX);
  const deSiempre =
    lista.length === 0 ? (
      <p className="mk-bq-cal-vacio">{t.vacio}</p>
    ) : (
      <ul className="mk-bq-cal-lista" aria-label={t.lista}>
        {lista.map((p, i) => (
          <li key={`${p.fecha}#${p.hora ?? ""}#${i}`} className="mk-bq-tarjeta mk-bq-cal-linea" data-tipo={p.tipo} data-tarjeta="" data-mk-parte="linea">
            <div className="mk-bq-cal-cuando">
              <p className="mk-bq-cal-dia">{etiquetaDia(p.fecha)}</p>
              <p className="mk-bq-cal-hora">{p.hora ?? t.todoElDia}</p>
            </div>
            <p className="mk-bq-cal-titulo">{p.titulo}</p>
            {marcas[p.tipo] && <p className="mk-bq-cal-marca">{marcas[p.tipo]}</p>}
          </li>
        ))}
      </ul>
    );
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="calendario" version={v} amplio>
      <div className="mk-bq-cal mk-bq-col">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} frase={t.frase} sobreAcento={marco.franja === "acento"} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        {v === "viva" ? (
          <ConVida pieza="FechasQueVienen" props={{ fechas: lista.map(({ titulo, fecha, hora, tipo }) => ({ titulo, fecha, ...(hora ? { hora } : {}), tipo })), hoy: datos.hoy ?? hoyEnChile() }} respaldo={deSiempre} />
        ) : (
          deSiempre
        )}
        <BotonBloque enlace={enlaces?.calendario} ejemplo={ejemplo} icono={<Icono trazo={icoCalendario} />} invertirEnAcento>
          {t.boton}
        </BotonBloque>
      </div>
    </MarcoBloque>
  );
}
