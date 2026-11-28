// Agenda: el acceso a la reserva de horas. «boton» (y «viva», con el llamado), un botón; «calendarios», una tarjeta por
// calendario. Sin calendarios no se dibuja. Del front: bloques/BloqueAgenda.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { ACENTO, BotonBloque, EncabezadoSeccion, MarcaEjemplo, TEXTO, claseBloque, enlaceDe, useEstilosBloques, versionDe } from "./comun";
import { Llamado } from "./ConVida";
import { Icono, icoCalendario, icoDerecha } from "./iconos";
import type { Enlace, PropsBloque } from "./tipos";

export type CalendarioBloque = { calendarioId: string; nombre: string; descripcion?: string };
export type DatosAgenda = { calendarios: CalendarioBloque[] };
export type EnlacesAgenda = { reservar: Enlace; calendario: (calendarioId: string) => Enlace };
export const TEXTOS_AGENDA = { etiqueta: "AGENDA", titulo: "Reserva tu hora", frase: "Elige un calendario para ver las horas disponibles.", boton: "Reservar hora", ejemplo: "Ejemplo" };
export type PropsAgenda = PropsBloque<DatosAgenda, EnlacesAgenda, typeof TEXTOS_AGENDA>;

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-agenda{display:flex;flex-direction:column;gap:1rem}
.mk-bq-agenda-grilla{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(16rem,100%),20rem));justify-content:center;gap:1rem}
.mk-bq-calendario{display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:1.25rem;box-shadow:0 4px 20px rgba(0,0,0,.08);color:${TEXTO};text-decoration:none}
a.mk-bq-calendario:hover{border-color:${ACENTO};text-decoration:none}
.mk-bq-calendario-nombre{display:flex;align-items:center;gap:.625rem;min-width:0}
.mk-bq-calendario-nombre>div{min-width:0}
.mk-bq-calendario-nombre p:first-child{margin:0;font-weight:600}
`);

export function BloqueAgenda({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsAgenda) {
  useEstilosBloques();
  useStyles("bloque-agenda", estilos());
  const calendarios = datos.calendarios ?? [];
  if (calendarios.length === 0) return null;
  const v = versionDe("agenda", version);
  const t = { ...TEXTOS_AGENDA, ...textos };
  const encabezado = <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} frase={t.frase} />;
  if (v === "calendarios") {
    return (
      <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="agenda" version={v} amplio>
        <div className="mk-bq-agenda">
          {encabezado}
          {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
          <div className="mk-bq-agenda-grilla" data-columnas="agenda">
            {calendarios.map((c) => {
              const { as: Como, props } = enlaceDe(enlaces?.calendario?.(c.calendarioId), ejemplo);
              return (
                <Como key={c.calendarioId} className="mk-bq-tarjeta mk-bq-calendario" data-tarjeta="" data-mk-parte="tarjeta" {...props}>
                  <span className="mk-bq-calendario-nombre">
                    <Icono trazo={icoCalendario} />
                    <div>
                      <p>{c.nombre}</p>
                      {c.descripcion && <p className="mk-bq-suave mk-bq-chico">{c.descripcion}</p>}
                    </div>
                  </span>
                  <Icono trazo={icoDerecha} />
                </Como>
              );
            })}
          </div>
        </div>
      </MarcoBloque>
    );
  }
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="agenda" version={v}>
      {v === "viva" && <Llamado escena="agenda" />}
      <div className="mk-bq-pila">
        {encabezado}
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        <BotonBloque enlace={enlaces?.reservar} ejemplo={ejemplo} icono={<Icono trazo={icoCalendario} />}>
          {t.boton}
        </BotonBloque>
      </div>
    </MarcoBloque>
  );
}
