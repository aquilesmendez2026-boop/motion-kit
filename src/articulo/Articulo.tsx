// El artículo de una novedad, para su página interna (de Ni Tan Mal, BlogPostPage): el título, la fecha, el resumen, la
// portada y los bloques que el backend ya guarda (texto, imagen con pie y video de YouTube), en una columna de lectura.
// El video va sin cookies, perezoso y sin reproducir solo (como «en vivo»). Un bloque que no se conoce, un video sin id
// válido o una imagen sin url se saltan. Sirve a cualquier creador (influencer, podcast, streamer) y a cualquier local.
import type { HTMLAttributes } from "react";
import { useStyles } from "../utils/styles";
import { ACENTO_TEXTO, BORDE, FUENTE_TITULO, SUAVE, TEXTO } from "../bloques/colores";
import { enlaceDe } from "../bloques/comun";
import { fechaCorta } from "../bloques/fechas";
import { incrustable } from "../bloques/envivo";
import type { Enlace } from "../bloques/tipos";

export type BloqueArticulo = { tipo: "texto"; texto: string } | { tipo: "imagen"; url?: string; pie?: string } | { tipo: "video"; youtube?: string };
export type EntradaArticulo = { titulo: string; resumen?: string; fecha?: string; portadaUrl?: string; bloques: BloqueArticulo[] };
export const TEXTOS_ARTICULO = { volver: "Volver", video: "Video de YouTube" };
export interface ArticuloProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  entrada: EntradaArticulo;
  /** A dónde lleva «Volver» (la lista de novedades); sin él, no va. */
  volver?: Enlace;
  textos?: Partial<typeof TEXTOS_ARTICULO>;
}

let css: string | undefined;
export const estilosArticulo = () =>
  (css ??= `
.mk-art{box-sizing:border-box;width:100%;max-width:42rem;margin:0 auto;padding:2rem clamp(1.25rem,5cqi,2rem) 3rem;color:${TEXTO};line-height:1.7}
.mk-art-volver{display:inline-flex;align-items:center;min-height:44px;color:${SUAVE};text-decoration:underline}
.mk-art h1{margin:.5rem 0 .25rem;font-size:clamp(1.75rem,6cqi,2.5rem);font-weight:900;line-height:1.1;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
.mk-art-fecha{margin:0;color:${SUAVE};font-size:.875rem}
.mk-art-resumen{margin:1rem 0 0;font-size:1.125rem;color:${SUAVE}}
.mk-art-portada{display:block;width:100%;margin:1.5rem 0 0;aspect-ratio:16/9;object-fit:cover;border-radius:1rem;background:${BORDE}}
.mk-art-cuerpo{display:flex;flex-direction:column;gap:1.25rem;margin-top:1.75rem}
.mk-art-cuerpo p{margin:0;white-space:pre-line;overflow-wrap:anywhere}
.mk-art-cuerpo figure{margin:0}
.mk-art-cuerpo figure img{display:block;width:100%;border-radius:.75rem;background:${BORDE}}
.mk-art-cuerpo figcaption{margin-top:.5rem;color:${SUAVE};font-size:.875rem}
.mk-art-video{width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:.75rem;background:#000}
.mk-art-video iframe{display:block;width:100%;height:100%;border:0}
.mk-art a{color:${ACENTO_TEXTO}}
`);

/** Una fecha que se pueda leer, o nada. */
const fechaLegible = (f?: string) => {
  if (!f || Number.isNaN(Date.parse(f))) return "";
  try {
    return fechaCorta(f);
  } catch {
    return "";
  }
};

export function Articulo({ entrada, volver, textos, className, ...resto }: ArticuloProps) {
  useStyles("articulo", estilosArticulo());
  const t = { ...TEXTOS_ARTICULO, ...textos };
  const { as: Como, props } = enlaceDe(volver);
  const fecha = fechaLegible(entrada.fecha);
  return (
    <article {...resto} className={className ? `mk-art ${className}` : "mk-art"} data-articulo="">
      {volver && Como === "a" && (
        <a className="mk-art-volver" {...props}>
          <span aria-hidden="true">←</span> {t.volver}
        </a>
      )}
      <h1>{entrada.titulo}</h1>
      {fecha && <p className="mk-art-fecha">{fecha}</p>}
      {entrada.resumen && <p className="mk-art-resumen">{entrada.resumen}</p>}
      {entrada.portadaUrl && <img className="mk-art-portada" src={entrada.portadaUrl} alt="" />}
      <div className="mk-art-cuerpo">
        {(Array.isArray(entrada.bloques) ? entrada.bloques : []).flatMap((b, i) => {
          if (!b || typeof b !== "object") return [];
          if (b.tipo === "texto" && typeof b.texto === "string")
            return b.texto
              .split(/(?:\r?\n){2,}/)
              .map((p) => p.trim())
              .filter(Boolean)
              .map((p, j) => (
                <p key={`${i}-${j}`} data-parrafo="">
                  {p}
                </p>
              ));
          if (b.tipo === "imagen" && b.url)
            return [
              <figure key={i}>
                {/* El pie ya lo dice el figcaption: alt vacío para no leerlo dos veces. */}
                <img src={b.url} alt="" loading="lazy" />
                {b.pie && <figcaption>{b.pie}</figcaption>}
              </figure>,
            ];
          if (b.tipo === "video") {
            const src = b.youtube ? incrustable({ plataforma: "youtube", url: "", videoId: b.youtube }, "") : undefined;
            return src
              ? [
                  <div key={i} className="mk-art-video">
                    <iframe src={src} title={t.video} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen />
                  </div>,
                ]
              : [];
          }
          return [];
        })}
      </div>
    </article>
  );
}
