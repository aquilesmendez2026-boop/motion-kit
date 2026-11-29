// Directorio: tarjetas con imagen, título, descripción y enlace, para lo que el dueño quiera listar (los podcasts de una
// red, los canales de un streamer, las marcas de un influencer, los locales de una cadena). De Ni Tan Mal (PodcastsPage).
// Hasta 24, en grilla. Un enlace solo si es http(s); los de afuera, en otra pestaña. Sin tarjetas, no se dibuja.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { BORDE, EncabezadoSeccion, FONDO, FUENTE_TITULO, MD, MarcaEjemplo, SUAVE, SUPERFICIE, claseBloque, conTextos, esquina, useEstilosBloques, versionDe } from "./comun";
import type { PropsBloque } from "./tipos";

export type TarjetaDirectorio = { tarjetaId: string; titulo: string; descripcion?: string; imagenUrl?: string; url?: string };
export type DatosDirectorio = { tarjetas: TarjetaDirectorio[] };
export const TEXTOS_DIRECTORIO = { etiqueta: "DIRECTORIO", titulo: "Conoce más", ejemplo: "Ejemplo" };
export type PropsDirectorio = PropsBloque<DatosDirectorio, Record<string, never>, typeof TEXTOS_DIRECTORIO>;

const MAX = 24;
const esWeb = (u?: string) => !!u && /^https?:\/\//i.test(u);

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-dir{display:grid;grid-template-columns:minmax(0,1fr);gap:1rem;width:100%;max-width:64rem;margin:0 auto;padding:0;list-style:none}
@media (min-width:30rem){.mk-bq-dir{grid-template-columns:repeat(2,minmax(0,1fr))}}
${MD}{.mk-bq-dir{grid-template-columns:repeat(3,minmax(0,1fr));gap:1.25rem}}
.mk-bq-dir-tarjeta{display:flex;flex-direction:column;height:100%;box-sizing:border-box;overflow:hidden;border:1px solid ${BORDE};border-radius:${esquina("2xl", "1rem")};background:${SUPERFICIE};color:inherit;text-decoration:none}
.mk-marco[data-franja=superficie] .mk-bq-dir-tarjeta{background:${FONDO}}
a.mk-bq-dir-tarjeta{transition:transform .2s ease-out}
@media (hover:hover) and (prefers-reduced-motion:no-preference){a.mk-bq-dir-tarjeta:hover{transform:translateY(-3px)}}
.mk-bq-dir-tarjeta img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:${BORDE}}
.mk-bq-dir-texto{display:flex;flex-direction:column;gap:.375rem;padding:1rem 1.125rem 1.25rem}
.mk-bq-dir-titulo{margin:0;font-size:1.0625rem;font-weight:800;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
.mk-bq-dir-desc{margin:0;color:${SUAVE};font-size:.9375rem;line-height:1.5;overflow-wrap:anywhere}
`);

export function BloqueDirectorio({ version, datos, enlaces: _e, ejemplo, textos, ...marco }: PropsDirectorio) {
  useEstilosBloques();
  useStyles("bloque-directorio", estilos());
  const v = versionDe("directorio", version);
  const t = conTextos(TEXTOS_DIRECTORIO, textos);
  const tarjetas = (Array.isArray(datos?.tarjetas) ? datos.tarjetas : []).filter((x): x is TarjetaDirectorio => !!x && typeof x === "object" && typeof x.titulo === "string").slice(0, MAX);
  if (tarjetas.length === 0) return null;
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="directorio" version={v} amplio>
      <div className="mk-bq-pila">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        <ul className="mk-bq-dir">
          {tarjetas.map((x, i) => {
            const cuerpo = (
              <>
                {x.imagenUrl && <img src={x.imagenUrl} alt="" loading="lazy" />}
                <span className="mk-bq-dir-texto">
                  <span className="mk-bq-dir-titulo">{x.titulo}</span>
                  {x.descripcion && <span className="mk-bq-dir-desc">{x.descripcion}</span>}
                </span>
              </>
            );
            return (
              <li key={`${i}-${x.tarjetaId ?? ""}`}>
                {esWeb(x.url) && !ejemplo ? (
                  <a className="mk-bq-dir-tarjeta" data-directorio-tarjeta="" data-tarjeta="" href={x.url} target="_blank" rel="noopener noreferrer">
                    {cuerpo}
                  </a>
                ) : (
                  <div className="mk-bq-dir-tarjeta" data-directorio-tarjeta="" data-tarjeta="">
                    {cuerpo}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </MarcoBloque>
  );
}
