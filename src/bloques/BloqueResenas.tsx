// Reseñas: el promedio con sus estrellas, el total, las tres más nuevas y el acceso para ver todas y dejar una. «Viva»:
// ResenasPila de motion-kit/momentos. Del front: bloques/BloqueResenas.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { ACENTO, BotonBloque, EncabezadoSeccion, FUENTE_TITULO, MarcaEjemplo, claseBloque, useEstilosBloques, versionDe } from "./comun";
import { ConVida } from "./ConVida";
import { Icono, icoEstrella } from "./iconos";
import type { Enlace, PropsBloque } from "./tipos";

/** Una reseña publicada, como llega de lo público del núcleo. */
export type ResenaBloque = { resenaId: string; creado: string; estrellas: number; nombre: string; texto?: string; respuesta?: string };
/** `resenas`: las publicadas, más nuevas primero (el bloque muestra las tres primeras). `promedio`: null sin reseñas. */
export type DatosResenas = { promedio: number | null; total: number; resenas: ResenaBloque[] };
export type EnlacesResenas = { resenas: Enlace };
export const TEXTOS_RESENAS = { etiqueta: "RESEÑAS", titulo: "Lo que dicen nuestros clientes", vacio: "Sé el primero en dejar una reseña.", verTodas: "Ver todas y dejar la tuya", dejar: "Dejar una reseña", ejemplo: "Ejemplo" };
export type PropsResenas = PropsBloque<DatosResenas, EnlacesResenas, typeof TEXTOS_RESENAS>;

const EN_BLOQUE = 3;
/** «4,5»: con un decimal y coma, como se escribe en Chile. */
export const promedioLegible = (n: number) => n.toLocaleString("es-CL", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const totalLegible = (n: number) => (n === 1 ? "1 reseña" : `${n.toLocaleString("es-CL")} reseñas`);

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-estrellas{display:inline-flex;gap:.125rem;color:${ACENTO}}
.mk-bq-resenas-resumen{display:flex;align-items:center;gap:.75rem}
.mk-bq-resenas-promedio{margin:0;font-size:1.875rem;font-weight:800;font-family:${FUENTE_TITULO}}
.mk-bq-resenas-total{display:flex;flex-direction:column;gap:.125rem}
.mk-bq-resenas{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(16rem,100%),20rem));justify-content:center;gap:1rem;width:100%}
.mk-bq-resena{display:flex;flex-direction:column;gap:.5rem;padding:1.25rem}
.mk-bq-resena p{margin:0;overflow-wrap:anywhere}
.mk-bq-resena-texto{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;white-space:pre-line}
.mk-bq-resena-nombre{font-size:.875rem;font-weight:600}
.mk-bq-resenas-boton{padding-inline:1.5rem}
`);

/** Cinco estrellas, llenas hasta `valor` redondeado; para el lector, «4,5 de 5 estrellas». */
export function Estrellas({ valor, tamano = 16, etiqueta }: { valor: number; tamano?: number; etiqueta?: string }) {
  useStyles("bloque-resenas", estilos());
  const llenas = Math.round(valor);
  return (
    <span className="mk-bq-estrellas" role="img" aria-label={etiqueta ?? `${valor} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Icono key={n} trazo={icoEstrella} tamano={tamano} relleno={n <= llenas} />
      ))}
    </span>
  );
}

export function BloqueResenas({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsResenas) {
  useEstilosBloques();
  useStyles("bloque-resenas", estilos());
  const v = versionDe("resenas", version);
  const t = { ...TEXTOS_RESENAS, ...textos };
  const { promedio, total, resenas = [] } = datos;
  const hay = total > 0 && promedio !== null;
  const deSiempre = (
    <>
      {hay ? (
        <div className="mk-bq-resenas-resumen">
          <p className="mk-bq-resenas-promedio">{promedioLegible(promedio)}</p>
          <div className="mk-bq-resenas-total">
            <Estrellas valor={promedio} tamano={18} etiqueta={`${promedioLegible(promedio)} de 5 estrellas`} />
            <p className="mk-bq-suave mk-bq-chico">{totalLegible(total)}</p>
          </div>
        </div>
      ) : (
        <p className="mk-bq-suave">{t.vacio}</p>
      )}
      {resenas.length > 0 && (
        <div className="mk-bq-resenas">
          {resenas.slice(0, EN_BLOQUE).map((r) => (
            <div key={r.resenaId} className="mk-bq-tarjeta mk-bq-resena" data-tarjeta="" data-mk-parte="tarjeta">
              <Estrellas valor={r.estrellas} etiqueta={`${r.estrellas} de 5 estrellas`} />
              {r.texto && <p className="mk-bq-resena-texto">{r.texto}</p>}
              <p className="mk-bq-resena-nombre">{r.nombre}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="resenas" version={v} amplio>
      <div className="mk-bq-centro">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        {v === "viva" ? (
          <ConVida pieza="ResenasPila" props={{ promedio, total, resenas: resenas.slice(0, EN_BLOQUE).map((r) => ({ nombre: r.nombre, estrellas: r.estrellas, ...(r.texto ? { texto: r.texto } : {}) })) }} respaldo={deSiempre} />
        ) : (
          deSiempre
        )}
        <BotonBloque enlace={enlaces?.resenas} ejemplo={ejemplo} icono={<Icono trazo={icoEstrella} />} className="mk-bq-resenas-boton">
          {hay ? t.verTodas : t.dejar}
        </BotonBloque>
      </div>
    </MarcoBloque>
  );
}
