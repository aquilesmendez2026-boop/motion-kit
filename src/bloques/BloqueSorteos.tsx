// Sorteos: el sorteo abierto con su premio y el acceso para participar o, si ya hay ganador, la felicitación. En «viva»
// y con ganador, el raspe de motion-kit/momentos (SorteoRaspe). Del front: bloques/BloqueSorteos.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { BotonBloque, EncabezadoSeccion, FUENTE_TITULO, MarcaEjemplo, claseBloque, useEstilosBloques, versionDe } from "./comun";
import { ConVida } from "./ConVida";
import { textoGanador } from "./fechas";
import { Icono, icoRegalo } from "./iconos";
import type { Enlace, PropsBloque } from "./tipos";

/** `ganador`: si ya lo hay («Camila P.»), se felicita en vez de invitar. `semilla`: la del raspe de «viva». */
export type DatosSorteos = { titulo: string; premio: string; ganador?: string; semilla?: string };
export type EnlacesSorteos = { participar: Enlace };
export const TEXTOS_SORTEOS = { etiqueta: "SORTEO", titulo: "Participa y gana", frase: "Déjanos tus datos y entras al sorteo.", premio: "Premio: ", boton: "Participar", ejemplo: "Ejemplo" };
export type PropsSorteos = PropsBloque<DatosSorteos, EnlacesSorteos, typeof TEXTOS_SORTEOS>;

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-sorteo{display:flex;flex-direction:column;gap:.75rem;padding:1.25rem}
.mk-bq-sorteo-titulo{margin:0;font-size:1.125rem;font-weight:700;text-align:center;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
.mk-bq-sorteo-texto{margin:0;text-align:center;overflow-wrap:anywhere}
.mk-bq-sorteo-ganador{font-weight:600}
`);

export function BloqueSorteos({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsSorteos) {
  useEstilosBloques();
  useStyles("bloque-sorteos", estilos());
  const v = versionDe("sorteos", version);
  const t = { ...TEXTOS_SORTEOS, ...textos };
  const { titulo, premio, ganador, semilla } = datos;
  const tarjeta = (
    <div className="mk-bq-tarjeta mk-bq-sorteo" data-tarjeta="" data-mk-parte="tarjeta">
      <p className="mk-bq-sorteo-titulo">{titulo}</p>
      {ganador ? (
        <p className="mk-bq-sorteo-texto mk-bq-sorteo-ganador">{textoGanador(ganador)}</p>
      ) : (
        <>
          <p className="mk-bq-sorteo-texto mk-bq-suave">{`${t.premio}${premio}`}</p>
          <BotonBloque enlace={enlaces?.participar} ejemplo={ejemplo} icono={<Icono trazo={icoRegalo} />}>
            {t.boton}
          </BotonBloque>
        </>
      )}
    </div>
  );
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="sorteos" version={v} amplio>
      <div className="mk-bq-pila mk-bq-col">
        {!ganador && <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} frase={t.frase} />}
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        {v === "viva" && ganador ? <ConVida pieza="SorteoRaspe" props={{ titulo, premio, ganador, semilla: semilla ?? "", celebracion: "fuegos" }} respaldo={tarjeta} /> : tarjeta}
      </div>
    </MarcoBloque>
  );
}
