// Novedades: las tres entradas más nuevas, cada una con su enlace, y «Ver todas». Sin publicadas, no se dibuja.
// «Viva»: NovedadesQueLlegan de motion-kit/momentos. Del front: bloques/BloqueNovedades.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { EncabezadoSeccion, MarcaEjemplo, VerTodos, claseBloque, enlaceDe, useEstilosBloques, versionDe } from "./comun";
import { ConVida } from "./ConVida";
import { fechaCorta } from "./fechas";
import type { Enlace, PropsBloque } from "./tipos";

/** Una entrada publicada, como llega de lo público del núcleo (sin sus bloques). */
export type EntradaBloque = { entradaId: string; titulo: string; resumen?: string; portadaUrl?: string; publicada: string };
/** `entradas`: las publicadas, más nuevas primero (el bloque muestra las tres primeras). */
export type DatosNovedades = { entradas: EntradaBloque[] };
export type EnlacesNovedades = { todas: Enlace; entrada: (entradaId: string) => Enlace };
export const TEXTOS_NOVEDADES = { etiqueta: "NOVEDADES", titulo: "Lo nuevo", todas: "Ver todas", ejemplo: "Ejemplo" };
export type PropsNovedades = PropsBloque<DatosNovedades, EnlacesNovedades, typeof TEXTOS_NOVEDADES>;

const EN_BLOQUE = 3;

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-novedades{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(16rem,100%),20rem));justify-content:center;gap:1rem;width:100%}
.mk-bq-novedad{display:block;overflow:hidden;color:inherit;text-decoration:none}
a.mk-bq-novedad:hover{opacity:.92;text-decoration:none}
.mk-bq-novedad img{display:block;width:100%;height:10rem;object-fit:cover}
.mk-bq-novedad-texto{display:flex;flex-direction:column;gap:.25rem;padding:1rem}
.mk-bq-novedad-fecha{font-size:.75rem}
.mk-bq-novedad-resumen{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow-wrap:anywhere}
`);

export function BloqueNovedades({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsNovedades) {
  useEstilosBloques();
  useStyles("bloque-novedades", estilos());
  const lista = (datos.entradas ?? []).slice(0, EN_BLOQUE);
  if (lista.length === 0) return null;
  const v = versionDe("novedades", version);
  const t = { ...TEXTOS_NOVEDADES, ...textos };
  const deSiempre = (
    <div className="mk-bq-novedades">
      {lista.map((e) => {
        const { as: Como, props } = enlaceDe(enlaces?.entrada?.(e.entradaId), ejemplo);
        return (
          <Como key={e.entradaId} className="mk-bq-tarjeta mk-bq-novedad" data-tarjeta="" data-mk-parte="tarjeta" {...props}>
            {e.portadaUrl && <img data-mk-parte="foto" src={e.portadaUrl} alt="" />}
            <div className="mk-bq-novedad-texto">
              <p className="mk-bq-suave mk-bq-novedad-fecha">{fechaCorta(e.publicada)}</p>
              <p className="mk-bq-titulo-tarjeta">{e.titulo}</p>
              {e.resumen && <p className="mk-bq-suave mk-bq-chico mk-bq-novedad-resumen">{e.resumen}</p>}
            </div>
          </Como>
        );
      })}
    </div>
  );
  const href = (id: string) => {
    const e = enlaces?.entrada?.(id);
    return ejemplo || !e ? "#" : typeof e === "string" ? e : e.href;
  };
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="novedades" version={v} amplio>
      <div className="mk-bq-centro">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        {v === "viva" ? (
          <ConVida pieza="NovedadesQueLlegan" props={{ entradas: lista.map((e) => ({ titulo: e.titulo, ...(e.resumen ? { resumen: e.resumen } : {}), ...(e.portadaUrl ? { foto: e.portadaUrl } : {}), publicada: e.publicada, href: href(e.entradaId) })) }} respaldo={deSiempre} />
        ) : (
          deSiempre
        )}
        <VerTodos enlace={enlaces?.todas} ejemplo={ejemplo}>
          {t.todas}
        </VerTodos>
      </div>
    </MarcoBloque>
  );
}
