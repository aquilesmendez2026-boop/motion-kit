// La encuesta abierta: su pregunta en una tarjeta y el acceso para votar (/<slug>/encuesta). Del front:
// bloques/BloqueEncuestas.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { BORDE, BotonBloque, EncabezadoSeccion, FONDO, FUENTE_TITULO, MarcaEjemplo, SUPERFICIE, claseBloque, esquina, useEstilosBloques, versionDe } from "./comun";
import { Llamado } from "./ConVida";
import { Icono, icoVotar } from "./iconos";
import type { Enlace, PropsBloque } from "./tipos";

export type DatosEncuestas = { pregunta: string };
export type EnlacesEncuestas = { votar: Enlace };
export const TEXTOS_ENCUESTAS = { etiqueta: "ENCUESTA", titulo: "Tu opinión cuenta", frase: "Vota en un toque y mira cómo va.", boton: "Votar", ejemplo: "Ejemplo" };
export type PropsEncuestas = PropsBloque<DatosEncuestas, EnlacesEncuestas, typeof TEXTOS_ENCUESTAS>;

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-encuesta{max-width:36rem;margin-inline:auto}
.mk-bq-encuesta-tarjeta{display:flex;flex-direction:column;gap:1rem;padding:1.25rem;border:1px solid ${BORDE};border-radius:${esquina("2xl", "1rem")};background:${SUPERFICIE}}
.mk-marco[data-franja=superficie] .mk-bq-encuesta-tarjeta{background:${FONDO}}
.mk-bq-encuesta-pregunta{margin:0;font-size:1.125rem;font-weight:700;text-align:center;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
`);

export function BloqueEncuestas({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsEncuestas) {
  useEstilosBloques();
  useStyles("bloque-encuestas", estilos());
  const v = versionDe("encuestas", version);
  const t = { ...TEXTOS_ENCUESTAS, ...textos };
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="encuestas" version={v} amplio>
      {v === "viva" && <Llamado escena="encuestas" />}
      <div className="mk-bq-pila mk-bq-encuesta">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} frase={t.frase} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        <div className="mk-bq-encuesta-tarjeta" data-tarjeta="" data-mk-parte="tarjeta">
          <p className="mk-bq-encuesta-pregunta">{datos.pregunta}</p>
          <BotonBloque enlace={enlaces?.votar} ejemplo={ejemplo} icono={<Icono trazo={icoVotar} />}>
            {t.boton}
          </BotonBloque>
        </div>
      </div>
    </MarcoBloque>
  );
}
