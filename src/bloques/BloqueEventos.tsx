// Eventos: los tres próximos con su fecha y sus cupos, y el acceso para ver todos e inscribirse. Del front:
// bloques/BloqueEventos.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { BotonBloque, EncabezadoSeccion, MarcaEjemplo, claseBloque, useEstilosBloques, versionDe } from "./comun";
import { cupos, etiquetaFechaHora } from "./fechas";
import { Icono, icoCalendario } from "./iconos";
import type { Enlace, PropsBloque } from "./tipos";

export type EventoProximo = { titulo: string; fecha: string; hora: string; libres: number };
export type DatosEventos = { proximos: EventoProximo[] };
export type EnlacesEventos = { eventos: Enlace };
export const TEXTOS_EVENTOS = { etiqueta: "EVENTOS", titulo: "Próximos eventos", frase: "Reserva tu cupo desde aquí.", boton: "Ver eventos", ejemplo: "Ejemplo" };
export type PropsEventos = PropsBloque<DatosEventos, EnlacesEventos, typeof TEXTOS_EVENTOS>;

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-eventos{display:flex;flex-direction:column;gap:.75rem;margin:0;padding:0;list-style:none}
.mk-bq-evento{display:flex;flex-direction:column;gap:.125rem;padding:1rem}
.mk-bq-evento-cupos{margin:0;font-size:.875rem;font-weight:600}
`);

export function BloqueEventos({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsEventos) {
  useEstilosBloques();
  useStyles("bloque-eventos", estilos());
  const v = versionDe("eventos", version);
  const t = { ...TEXTOS_EVENTOS, ...textos };
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="eventos" version={v} amplio>
      <div className="mk-bq-pila mk-bq-col">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} frase={t.frase} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        <ul className="mk-bq-eventos">
          {(datos.proximos ?? []).slice(0, 3).map((e, i) => {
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
        <BotonBloque enlace={enlaces?.eventos} ejemplo={ejemplo} icono={<Icono trazo={icoCalendario} />}>
          {t.boton}
        </BotonBloque>
      </div>
    </MarcoBloque>
  );
}
