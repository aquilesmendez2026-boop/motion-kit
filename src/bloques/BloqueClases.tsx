// Clases: las de hoy y de mañana con sus cupos, y el acceso al horario de la semana para reservar. «Viva»: ClasesDeHoy
// de motion-kit/momentos. Del front: bloques/BloqueClases.tsx.
import { useId } from "react";
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { ACENTO, BotonBloque, EncabezadoSeccion, MarcaEjemplo, SOBRE_ACENTO, SUAVE, claseBloque, esquina, useEstilosBloques, versionDe, ACENTO_TEXTO } from "./comun";
import { ConVida } from "./ConVida";
import { sumarDias } from "./fechas";
import { Icono, icoCalendario } from "./iconos";
import type { Enlace, PropsBloque } from "./tipos";

/** Una clase en una fecha. `espera`: «no» (quedan cupos), «abierta» (lleno, con lista de espera) o «llena». */
export type SesionBloque = { claseId: string; nombre: string; profesor?: string; hora: string; fecha: string; libres: number; espera: "no" | "abierta" | "llena" };
/** `hoy`: la fecha de hoy en Chile (`AAAA-MM-DD`). */
export type DatosClases = { sesiones: SesionBloque[]; hoy: string };
export type EnlacesClases = { horario: Enlace };
export const TEXTOS_CLASES = { etiqueta: "CLASES", titulo: "Horario de clases", frase: "Mira los cupos y reserva el tuyo.", boton: "Ver el horario", hoy: "Hoy", manana: "Mañana", vacio: "No hay clases hoy ni mañana.", con: "Con", ejemplo: "Ejemplo" };
export type PropsClases = PropsBloque<DatosClases, EnlacesClases, typeof TEXTOS_CLASES>;

/** «Quedan 3», «Queda 1», «Lleno · lista de espera» o «Lleno». */
export const cuposLegible = (s: Pick<SesionBloque, "libres" | "espera">) =>
  s.libres > 1 ? `Quedan ${s.libres}` : s.libres === 1 ? "Queda 1" : s.espera === "abierta" ? "Lleno · lista de espera" : "Lleno";

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-clases{display:flex;flex-direction:column;gap:1rem}
.mk-bq-clases-dia{display:flex;flex-direction:column;gap:.5rem}
.mk-bq-clases-dia>p{margin:0;font-size:.875rem;font-weight:700;text-transform:uppercase;letter-spacing:.025em;color:${SUAVE}}
.mk-bq-clases-dia ul{display:flex;flex-direction:column;gap:.5rem;margin:0;padding:0;list-style:none}
.mk-bq-clase{display:flex;align-items:center;gap:.75rem;padding:.75rem 1rem;border-radius:${esquina("xl", ".75rem")}}
.mk-bq-clase-hora{flex-shrink:0;margin:0;font-weight:700;font-variant-numeric:tabular-nums}
.mk-bq-clase-que{flex:1;min-width:0}
.mk-bq-clase-que p{margin:0;overflow-wrap:anywhere}
.mk-bq-clase-que p:first-child{font-weight:600}
.mk-bq-clase-cupos{flex-shrink:0;margin:0;font-size:.875rem;font-weight:600;text-align:end;color:${SUAVE}}
.mk-bq-clase-cupos[data-libres]{color:${ACENTO_TEXTO}}
.mk-marco[data-franja=acento] .mk-bq-clase-cupos[data-libres]{color:${SOBRE_ACENTO}}
.mk-bq-clases-vacio{margin:0;text-align:center;color:${SUAVE}}
`);

function Dia({ titulo, sesiones, con }: { titulo: string; sesiones: SesionBloque[]; con: string }) {
  const id = useId();
  return (
    <div className="mk-bq-clases-dia">
      <p id={id}>{titulo}</p>
      <ul aria-labelledby={id}>
        {sesiones.map((s) => (
          <li key={`${s.fecha}#${s.claseId}`} className="mk-bq-tarjeta mk-bq-clase" data-tarjeta="" data-mk-parte="linea">
            <p className="mk-bq-clase-hora">{s.hora}</p>
            <div className="mk-bq-clase-que">
              <p>{s.nombre}</p>
              {s.profesor && <p className="mk-bq-suave mk-bq-chico">{`${con} ${s.profesor}`}</p>}
            </div>
            <p className="mk-bq-clase-cupos" data-libres={s.libres > 0 ? "" : undefined}>
              {cuposLegible(s)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BloqueClases({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsClases) {
  useEstilosBloques();
  useStyles("bloque-clases", estilos());
  const v = versionDe("clases", version);
  const t = { ...TEXTOS_CLASES, ...textos };
  const { sesiones = [], hoy } = datos;
  const manana = sumarDias(hoy, 1);
  const orden = (a: SesionBloque, b: SesionBloque) => a.hora.localeCompare(b.hora) || a.nombre.localeCompare(b.nombre);
  const deHoy = sesiones.filter((s) => s.fecha === hoy).sort(orden);
  const deManana = sesiones.filter((s) => s.fecha === manana).sort(orden);
  const deSiempre = (
    <>
      {deHoy.length > 0 && <Dia titulo={t.hoy} sesiones={deHoy} con={t.con} />}
      {deManana.length > 0 && <Dia titulo={t.manana} sesiones={deManana} con={t.con} />}
      {deHoy.length === 0 && deManana.length === 0 && <p className="mk-bq-clases-vacio">{t.vacio}</p>}
    </>
  );
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="clases" version={v} amplio>
      <div className="mk-bq-clases mk-bq-col">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} frase={t.frase} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        {v === "viva" ? <ConVida pieza="ClasesDeHoy" props={{ sesiones: [...deHoy, ...deManana].map(({ claseId: _c, ...s }) => s), hoy }} respaldo={deSiempre} /> : deSiempre}
        <BotonBloque enlace={enlaces?.horario} ejemplo={ejemplo} icono={<Icono trazo={icoCalendario} />}>
          {t.boton}
        </BotonBloque>
      </div>
    </MarcoBloque>
  );
}
