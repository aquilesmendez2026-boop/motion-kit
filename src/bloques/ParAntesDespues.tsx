// Un par «antes y después»: el AntesDespues de motion-kit/momentos (el corte que se arrastra entre las dos fotos),
// cargado aparte; mientras carga o si no carga, las dos fotos lado a lado con «Antes» y «Después». Del front:
// bloques/ParAntesDespues.tsx y antesDespues.ts.
import { useStyles } from "../utils/styles";
import { REDONDA, SUAVE, esquina } from "./comun";
import { ConVida } from "./ConVida";

export type FotoConPie = { url: string; pie?: string };
export type ParDeFotos<F extends FotoConPie> = { antes: F; despues: F; pie?: string };

/** Las fotos de un álbum «antes y después» en pares (1-2, 3-4…); la que sobra al final queda suelta. */
export function paresDe<F extends FotoConPie>(fotos: F[]): { pares: ParDeFotos<F>[]; suelta?: F } {
  const pares: ParDeFotos<F>[] = [];
  for (let i = 0; i + 1 < fotos.length; i += 2) {
    const antes = fotos[i];
    const despues = fotos[i + 1];
    const pie = despues.pie || antes.pie;
    pares.push({ antes, despues, ...(pie ? { pie } : {}) });
  }
  return fotos.length % 2 === 1 ? { pares, suelta: fotos[fotos.length - 1] } : { pares };
}

/** El nombre de un par para el lector: con su pie, o con su número si no tiene. */
export const nombreDelPar = (pie: string | undefined, n: number) => (pie ? `Antes y después: ${pie}` : `Antes y después ${n}`);

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-par{width:100%}
.mk-bq-par-fotos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}
.mk-bq-par-fotos figure{position:relative;margin:0}
.mk-bq-par-fotos img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:${esquina("lg", ".5rem")}}
.mk-bq-par-fotos figcaption{position:absolute;top:.5rem;left:.5rem;padding:.125rem .5rem;border-radius:${REDONDA};background:rgba(0,0,0,.64);color:#fff;font-size:.75rem;font-weight:700}
.mk-bq-par-pie{margin:.5rem 0 0;font-size:.875rem;text-align:center;color:${SUAVE}}
`);

export function ParAntesDespues({ antes, despues, pie, n = 1, etiquetas = ["Antes", "Después"] }: { antes: FotoConPie; despues: FotoConPie; pie?: string; n?: number; etiquetas?: [string, string] }) {
  useStyles("par-antes-despues", estilos());
  const sufijo = pie ? `: ${pie}` : "";
  const respaldo = (
    <div className="mk-bq-par-fotos">
      {([[etiquetas[0], antes], [etiquetas[1], despues]] as const).map(([etiqueta, f]) => (
        <figure key={etiqueta}>
          <img src={f.url} alt={`${etiqueta}${sufijo}`} loading="lazy" />
          <figcaption aria-hidden="true">{etiqueta}</figcaption>
        </figure>
      ))}
    </div>
  );
  return (
    <div className="mk-bq-par" role="group" aria-label={nombreDelPar(pie, n)}>
      <ConVida pieza="AntesDespues" props={{ antes: { url: antes.url, alt: `${etiquetas[0]}${sufijo}` }, despues: { url: despues.url, alt: `${etiquetas[1]}${sufijo}` }, etiquetas }} respaldo={respaldo} />
      {pie && <p className="mk-bq-par-pie">{pie}</p>}
    </div>
  );
}
