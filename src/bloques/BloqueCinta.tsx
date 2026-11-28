// La cinta: el lema del negocio en una franja fina. «Corre» lo pasa de lado a lado (CSS); «quieta», una vez; «viva», con
// el impulso de motion-kit/momentos (CintaConImpulso). El lema se lee una sola vez para el lector de pantalla: las copias
// que corren van escondidas. Se detiene con movimiento reducido y fuera de la pantalla (el front pone data-quieto). Del
// front: bloques/BloqueCinta.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { FUENTE_TITULO, MD, claseBloque, useEstilosBloques, versionDe } from "./comun";
import { ConVida } from "./ConVida";
import type { PropsBloque } from "./tipos";

export type DatosCinta = {
  lema: string;
  /** Cada palabra de «quieta» en su `span[data-mk-palabra]` (lo pide el relato «subtítulos» de motion-kit/pagina). */
  palabras?: boolean;
};
export type PropsCinta = PropsBloque<DatosCinta, Record<string, never>, Record<string, never>>;

const COPIAS_POR_MITAD = 4;
/** El margen a los lados del marco (MarcoBloque), para que la cinta corra de borde a borde. */
const MARGEN_LATERAL = "clamp(1.5rem,5cqi,5rem)";

let css: string | undefined;
const estilos = () =>
  (css ??= `
@keyframes mk-cinta-corre{to{transform:translateX(-50%)}}
.mk-bq-cinta-texto{margin:0;font-size:1.25rem;font-weight:800;font-family:${FUENTE_TITULO}}
${MD}{.mk-bq-cinta-texto{font-size:1.875rem}}
.mk-bq-cinta-quieta{text-align:center;letter-spacing:-.025em}
.mk-bq-cinta-lector{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.mk-bq-cinta-ventana{overflow:hidden;margin-inline:calc(-1 * ${MARGEN_LATERAL})}
.mk-bq-cinta-tira{display:flex;width:max-content;animation:mk-cinta-corre 28s linear infinite}
.mk-bq-cinta-tira>span{padding-inline:1.5rem;white-space:nowrap}
[data-quieto] .mk-bq-cinta-tira{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){[data-cinta-corre]{animation:none!important}}
`);

function Corre({ lema }: { lema: string }) {
  const mitad = (n: number) =>
    Array.from({ length: COPIAS_POR_MITAD }, (_, i) => (
      <span key={`${n}-${i}`} className="mk-bq-cinta-texto">
        {lema} ✦
      </span>
    ));
  return (
    <>
      <span className="mk-bq-cinta-lector">{lema}</span>
      <div className="mk-bq-cinta-ventana">
        {/* Dos mitades iguales: al llegar a la mitad, la animación vuelve al inicio sin que se note el salto. */}
        <div className="mk-bq-cinta-tira" data-cinta-corre="" aria-hidden="true">
          {mitad(1)}
          {mitad(2)}
        </div>
      </div>
    </>
  );
}

export function BloqueCinta({ version, datos, enlaces: _e, ejemplo: _ej, textos: _t, ...marco }: PropsCinta) {
  useEstilosBloques();
  useStyles("bloque-cinta", estilos());
  const v = versionDe("cinta", version);
  const { lema, palabras } = datos;
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="cinta" version={v} amplio delgado>
      {v === "quieta" ? (
        <p className="mk-bq-cinta-texto mk-bq-cinta-quieta" data-mk-parte="frase">
          {palabras ? lema.split(/(\s+)/).map((p, i) => (/^\s+$/.test(p) || !p ? p : <span key={i} data-mk-palabra="">{p}</span>)) : lema}
        </p>
      ) : v === "viva" ? (
        <ConVida pieza="CintaConImpulso" props={{ lema }} respaldo={<Corre lema={lema} />} />
      ) : (
        <Corre lema={lema} />
      )}
    </MarcoBloque>
  );
}
