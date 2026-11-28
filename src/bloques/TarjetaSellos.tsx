// La tarjeta de sellos: un círculo por sello, los llenos marcados, y el premio. La usan el bloque de sellos y la página de
// sellos del front. Del front: bloques/TarjetaSellos.tsx.
import { useStyles } from "../utils/styles";
import { ACENTO, BORDE, FONDO, SOBRE_ACENTO, SUAVE, SUPERFICIE, TEXTO, esquina } from "./comun";
import { Icono, icoCheck } from "./iconos";

export interface TarjetaSellosProps {
  /** Cuántos sellos completan el premio. */
  sellosPremio: number;
  premio: string;
  /** Círculos llenos; sin él, es una tarjeta de muestra con todos vacíos. */
  sellos?: number;
  /** Con la animación corta de llenado (se apaga con movimiento reducido). */
  animar?: boolean;
  /** El fondo de la tarjeta: la franja donde está decide cuál contrasta. */
  fondo?: "fondo" | "superficie";
}

let css: string | undefined;
const estilos = () =>
  (css ??= `
@keyframes mk-sello-llenar{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}
.mk-bq-sellos-tarjeta{padding:1.25rem;border:1px solid ${BORDE};border-radius:${esquina("2xl", "1rem")};box-shadow:0 4px 20px rgba(0,0,0,.08);background:${FONDO};color:${TEXTO}}
.mk-bq-sellos-tarjeta[data-fondo=superficie]{background:${SUPERFICIE}}
.mk-bq-sellos-circulos{display:flex;flex-wrap:wrap;justify-content:center;gap:.75rem}
.mk-bq-sello{display:flex;align-items:center;justify-content:center;width:2.75rem;height:2.75rem;box-sizing:border-box;border:2px solid ${SUAVE};border-radius:9999px;color:${SOBRE_ACENTO}}
.mk-bq-sello[data-sello=lleno]{border-color:${ACENTO};background:${ACENTO}}
.mk-bq-sello[data-anima]{animation:mk-sello-llenar .45s ease-out both}
.mk-bq-sellos-premio{margin:1rem 0 0;font-weight:600;text-align:center}
@media (prefers-reduced-motion:reduce){.mk-bq-sello[data-anima]{animation:none}}
`);

export function TarjetaSellos({ sellosPremio, premio, sellos, animar = false, fondo = "fondo" }: TarjetaSellosProps) {
  useStyles("tarjeta-sellos", estilos());
  const llenos = Math.max(0, Math.min(sellos ?? 0, sellosPremio));
  return (
    <div className="mk-bq-sellos-tarjeta" data-tarjeta-sellos="" data-tarjeta="" data-mk-parte="tarjeta" data-fondo={fondo}>
      <div className="mk-bq-sellos-circulos" role="img" aria-label={sellos === undefined ? `Tarjeta de ${sellosPremio} sellos` : `${llenos} de ${sellosPremio} sellos`}>
        {Array.from({ length: sellosPremio }, (_, i) => {
          const lleno = i < llenos;
          return (
            <div key={i} className="mk-bq-sello" data-sello={lleno ? "lleno" : "vacio"} data-anima={lleno && animar ? "" : undefined} style={lleno && animar ? { animationDelay: `${i * 80}ms` } : undefined}>
              {lleno && <Icono trazo={icoCheck} tamano={20} />}
            </div>
          );
        })}
      </div>
      <p className="mk-bq-sellos-premio">{premio}</p>
    </div>
  );
}
