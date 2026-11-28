// El CSS del bloque de precios (sus nueve versiones). Perezoso, como todo el de motion-kit.
import { ACENTO, BORDE, FONDO, FUENTE_TITULO, MD, RADIO_BOTON, REDONDA, SOBRE_ACENTO, SUPERFICIE, TEXTO, esquina, ACENTO_TEXTO } from "./comun";

const tarjeta = (pct: number, fondo: string) => `color-mix(in srgb,${ACENTO} ${pct}%,${fondo})`;

let css: string | undefined;
export const estilosPrecios = () =>
  (css ??= `
.mk-bq-precios{display:flex;flex-direction:column;gap:1rem}
.mk-bq-precios[data-gap=grande]{gap:1.25rem}
.mk-bq-precios[data-centro]{align-items:center}
.mk-bq-precios a,.mk-bq-precios a:hover{text-decoration:none}
.mk-bq-pr-indice{margin:0;padding:0;list-style:none}
.mk-bq-pr-indice li{padding-block:.5rem}
.mk-bq-pr-indice a,.mk-bq-pr-indice div{display:flex;align-items:center;gap:.75rem;padding-block:10px;margin-block:-10px;font-weight:600;color:${TEXTO}}
.mk-bq-pr-filas{margin:0;padding:0;list-style:none;border-top:1px solid ${BORDE}}
.mk-bq-pr-filas li{border-bottom:1px solid ${BORDE}}
.mk-bq-pr-fila{display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:1rem .25rem;font-weight:600;color:${TEXTO}}
a.mk-bq-pr-fila:hover{color:${ACENTO_TEXTO}}
.mk-bq-pr-con-icono{display:flex;align-items:center;gap:.75rem}
.mk-bq-pr-con-icono[data-gap=chico]{gap:.625rem}
.mk-bq-pr-mosaico{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(12rem,100%),1fr));gap:.75rem;width:100%;max-width:56rem;margin-inline:auto}
.mk-bq-pr-baldosa{display:flex;flex-direction:column;justify-content:space-between;min-height:9rem;padding:1.25rem;box-sizing:border-box;border:1px solid ${BORDE};border-radius:${esquina("2xl", "1rem")};color:${TEXTO};background:linear-gradient(140deg,${tarjeta(16, SUPERFICIE)},${SUPERFICIE})}
.mk-marco[data-franja=superficie] .mk-bq-pr-baldosa{background:linear-gradient(140deg,${tarjeta(16, FONDO)},${FONDO})}
a.mk-bq-pr-baldosa:hover,a.mk-bq-pr-tarjeta:hover,a.mk-bq-pr-chica:hover{border-color:${ACENTO}}
.mk-bq-pr-baldosa-icono{display:flex;color:${ACENTO}}
.mk-bq-pr-baldosa-pie{display:flex;align-items:center;justify-content:space-between;font-size:1.125rem;font-weight:700}
.mk-bq-pr-pestanas{display:flex;flex-wrap:wrap;justify-content:center;gap:.5rem}
.mk-bq-pr-pestana{display:flex;align-items:center;gap:.5rem;padding:.625rem 1.25rem;border:2px solid ${ACENTO};border-radius:${RADIO_BOTON};background:transparent;color:${ACENTO_TEXTO};font-weight:600}
.mk-bq-pr-pestana[data-primera]{background:${ACENTO};color:${SOBRE_ACENTO}}
a.mk-bq-pr-pestana:hover{opacity:.88}
.mk-marco[data-franja=acento] .mk-bq-pr-pestana{border-color:${SOBRE_ACENTO};color:${SOBRE_ACENTO}}
.mk-marco[data-franja=acento] .mk-bq-pr-pestana[data-primera]{background:${SOBRE_ACENTO};color:${ACENTO}}
.mk-bq-pr-carta{display:flex;flex-direction:column;gap:.75rem}
.mk-bq-pr-renglon{display:flex;align-items:baseline;gap:.75rem;padding-block:7px;margin-block:-7px;color:${TEXTO}}
a.mk-bq-pr-renglon:hover{color:${ACENTO_TEXTO}}
.mk-bq-pr-renglon :where(h3){min-width:0;margin:0;font-size:1.25rem;font-weight:700;line-height:1.875rem;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
.mk-bq-pr-puntos{flex:1;border-bottom:2px dotted ${BORDE};transform:translateY(-4px)}
.mk-bq-pr-ver{font-size:.875rem;font-weight:600;white-space:nowrap;color:${ACENTO_TEXTO}}
.mk-marco[data-franja=acento] .mk-bq-pr-ver{color:${SOBRE_ACENTO}}
.mk-bq-pr-destacada{display:grid;grid-template-columns:1fr;gap:.75rem;width:100%;max-width:56rem;margin-inline:auto}
@container (min-width:40rem){.mk-bq-pr-destacada[data-resto]{grid-template-columns:1.4fr 1fr}}
.mk-bq-pr-grande{display:flex;flex-direction:column;justify-content:flex-end;gap:.5rem;min-height:12rem;padding:1.5rem;box-sizing:border-box;border:1px solid ${ACENTO};border-radius:${esquina("2xl", "1rem")};background:${ACENTO};color:${SOBRE_ACENTO}}
a.mk-bq-pr-grande:hover{opacity:.94}
.mk-bq-pr-grande-pie{display:flex;align-items:center;justify-content:space-between;font-size:1.5rem;font-weight:800;font-family:${FUENTE_TITULO}}
.mk-bq-pr-resto{display:flex;flex-direction:column;gap:.75rem}
.mk-bq-pr-chica{display:flex;flex:1;align-items:center;justify-content:space-between;gap:.75rem;padding:1rem;color:${TEXTO};font-weight:600}
.mk-bq-pr-iconos{display:flex;flex-wrap:wrap;justify-content:center;gap:1.25rem}
${MD}{.mk-bq-pr-iconos{gap:2rem}}
.mk-bq-pr-app{display:flex;flex-direction:column;align-items:center;gap:.5rem;width:6.5rem;color:${TEXTO}}
a.mk-bq-pr-app:hover{color:${ACENTO_TEXTO}}
.mk-bq-pr-circulo{display:flex;align-items:center;justify-content:center;width:4.5rem;height:4.5rem;border:1px solid ${BORDE};border-radius:${REDONDA};background:${tarjeta(14, SUPERFICIE)};color:${ACENTO}}
.mk-marco[data-franja=superficie] .mk-bq-pr-circulo{background:${tarjeta(14, FONDO)}}
.mk-bq-pr-app p{margin:0;font-size:.875rem;font-weight:600;text-align:center}
.mk-bq-pr-tarjetas{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(16rem,100%),20rem));justify-content:center;gap:1rem}
.mk-bq-pr-tarjeta{display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:1.25rem;box-shadow:0 4px 20px rgba(0,0,0,.08);color:${TEXTO};font-weight:600}
`);
