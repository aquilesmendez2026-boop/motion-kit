// El CSS del encabezado (la portada) en sus once composiciones. Perezoso. Los cortes de pantalla (`md`, 48rem) son los
// del front; las dos columnas dependen del ancho de la página (container query, 40rem), como allá.
import { ACENTO, BORDE, FONDO, FUENTE_TITULO, MD, RADIO_BOTON, REDONDA, SOBRE_ACENTO, SUAVE, SUPERFICIE, TEXTO, esquina, ACENTO_TEXTO } from "./comun";

const COL = "@container (min-width:40rem)";
const MARGEN_LATERAL = "clamp(1.5rem,5cqi,5rem)";

/** Sin foto de portada, un fondo hecho con la paleta: nunca queda un hueco. */
export const SIN_FOTO = `radial-gradient(circle at 30% 35%,color-mix(in srgb,${ACENTO} 70%,transparent) 0 18%,transparent 19%),radial-gradient(circle at 70% 60%,color-mix(in srgb,${ACENTO} 35%,${SUPERFICIE}) 0 26%,transparent 27%),linear-gradient(135deg,${SUPERFICIE},color-mix(in srgb,${ACENTO} 18%,${SUPERFICIE}))`;

let css: string | undefined;
export const estilosEncabezado = () =>
  (css ??= `
.mk-bq-logo{display:block;box-sizing:border-box;width:var(--t);height:var(--t);max-width:100%;border:0;border-radius:${REDONDA};background:#fff;object-fit:cover}
${MD}{.mk-bq-logo{width:var(--t-md,var(--t));height:var(--t-md,var(--t))}}
.mk-bq-enc-nombre{margin:0;font-size:2.25rem;font-weight:900;line-height:1.05;letter-spacing:-.025em;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
${MD}{.mk-bq-enc-nombre{font-size:3.75rem}}
.mk-bq-enc-nombre{text-align:left}
.mk-bq-enc-nombre[data-centro]{text-align:center}
.mk-bq-enc-nombre[data-tamano]{font-size:var(--tamano)!important;line-height:.9}
.mk-bq-enc-botones{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:.5rem}
.mk-bq-enc-botones[data-centro]{justify-content:center}
.mk-bq-enc-boton{display:inline-flex;align-items:center;gap:6px;padding:.75rem 1.75rem;border:2px solid ${ACENTO};border-radius:${RADIO_BOTON};background:transparent;color:${ACENTO_TEXTO};font-weight:600;text-decoration:none}
.mk-bq-enc-boton[data-boton=lleno]{background:${ACENTO};color:${SOBRE_ACENTO}}
.mk-bq-enc-boton:hover{opacity:.88;text-decoration:none}
.mk-marco[data-franja=acento] .mk-bq-enc-boton{border-color:${SOBRE_ACENTO};color:${SOBRE_ACENTO}}
.mk-marco[data-franja=acento] .mk-bq-enc-boton[data-boton=lleno]{background:${SOBRE_ACENTO};color:${ACENTO}}
.mk-bq-enc-desc{margin:0;max-width:60ch;font-size:1.125rem;color:${SUAVE};white-space:pre-line}
.mk-bq-enc-desc[data-centro]{text-align:center}
.mk-bq-enc-desc[contenteditable]{min-width:12rem;border-radius:${esquina("md", ".375rem")};outline:1px dashed transparent;outline-offset:4px;cursor:text}
.mk-bq-enc-desc[contenteditable]:hover{outline-color:${BORDE}}
.mk-bq-enc-desc[contenteditable]:focus{outline-color:${ACENTO}}
.mk-bq-enc-desc[data-vacio]:empty::before{content:attr(data-vacio);opacity:.6}
.mk-bq-enc-foto{overflow:hidden;background-size:cover;background-position:center}
.mk-bq-enc-foto[data-redonda]{border-radius:${esquina("2xl", "1rem")}}
.mk-bq-enc-foto[data-llena]{position:absolute;inset:0}
.mk-bq-enc-pila{display:flex;flex-direction:column;gap:1rem}
.mk-bq-enc-pila[data-centro]{align-items:center;text-align:center}
.mk-bq-enc-velo{position:absolute;inset:0;background:linear-gradient(90deg,color-mix(in srgb,${FONDO} 92%,transparent) 0%,color-mix(in srgb,${FONDO} 70%,transparent) 45%,transparent 85%)}
.mk-bq-enc-v-foto{position:relative;justify-content:center;min-height:22rem;max-width:38rem}
${MD}{.mk-bq-enc-v-foto{min-height:30rem}}
.mk-bq-enc-v-logo{padding-block:.5rem}
${MD}{.mk-bq-enc-v-logo{padding-block:1.5rem}}
.mk-bq-enc-v-logo :where(h1){margin:0;font-size:1.5rem;font-weight:800;line-height:1.1;font-family:${FUENTE_TITULO}}
${MD}{.mk-bq-enc-v-logo :where(h1){font-size:1.875rem}}
.mk-bq-enc-v-minimo{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:1rem}
${MD}{.mk-bq-enc-v-minimo{align-items:flex-end}}
.mk-bq-enc-minimo-texto{display:flex;flex-direction:column;gap:.375rem;min-width:0}
.mk-bq-enc-v-minimo :where(h1){margin:0;font-size:1.5rem;font-weight:900;line-height:1.05;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
${MD}{.mk-bq-enc-v-minimo :where(h1){font-size:2.25rem}}
.mk-bq-enc-v-partido{display:grid;grid-template-columns:1fr;gap:2rem;align-items:center;padding-block:.5rem}
${MD}{.mk-bq-enc-v-partido{padding-block:1.5rem}}
${COL}{.mk-bq-enc-v-partido{grid-template-columns:1.1fr .9fr}}
.mk-bq-enc-orden2{order:2}
.mk-bq-enc-orden1{order:1}
${COL}{.mk-bq-enc-orden2{order:1}.mk-bq-enc-orden1{order:2}}
.mk-bq-enc-v-partido .mk-bq-enc-foto{min-height:12rem}
${MD}{.mk-bq-enc-v-partido .mk-bq-enc-foto{min-height:20rem}}
.mk-bq-enc-v-tarjeta{position:relative;display:flex;justify-content:center;align-items:center;min-height:22rem}
${MD}{.mk-bq-enc-v-tarjeta{min-height:28rem}}
.mk-bq-enc-tarjeta{box-sizing:border-box;max-width:34rem;padding:1.5rem;border-radius:${esquina("2xl", "1rem")};background:${FONDO};color:${TEXTO};box-shadow:0 20px 50px rgba(0,0,0,.18)}
${MD}{.mk-bq-enc-tarjeta{padding:2.5rem}}
.mk-marco[data-franja=acento] .mk-bq-enc-tarjeta{background:${SUPERFICIE}}
.mk-bq-enc-v-gigante{gap:1.25rem;justify-content:flex-end;padding-top:2.5rem;padding-bottom:1.5rem}
${MD}{.mk-bq-enc-v-gigante{gap:2rem;padding-top:5rem;padding-bottom:2.5rem;min-height:26rem}}
.mk-bq-enc-pie{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1.25rem;padding-top:1rem;border-top:2px solid ${TEXTO}}
.mk-bq-enc-v-banda{padding-block:1rem}
${MD}{.mk-bq-enc-v-banda{padding-block:2rem}}
.mk-bq-enc-banda{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(11rem,100%),1fr));gap:1px;margin-top:1.5rem;margin-inline:calc(-1 * ${MARGEN_LATERAL});border-top:1px solid ${BORDE};background:${BORDE}}
.mk-bq-enc-banda>div{padding:1rem ${MARGEN_LATERAL};background:${SUPERFICIE}}
.mk-bq-enc-banda p{margin:0}
.mk-bq-enc-banda p:first-child{font-weight:700;color:${TEXTO}}
.mk-bq-enc-banda p+p{font-size:.875rem;color:${SUAVE};white-space:pre-line}
.mk-bq-enc-v-editorial{display:grid;grid-template-columns:1fr;gap:1.25rem;align-items:center;padding-block:1rem}
${MD}{.mk-bq-enc-v-editorial{padding-block:2.5rem}}
${COL}{.mk-bq-enc-v-editorial{grid-template-columns:1fr auto;column-gap:3rem}}
@keyframes mk-enc-neon{0%{opacity:0}12%{opacity:1}18%{opacity:.25}26%{opacity:1}32%{opacity:.4}40%,100%{opacity:1}}
.mk-bq-enc-v-neon{position:relative;justify-content:center;min-height:24rem;padding-block:2rem}
${MD}{.mk-bq-enc-v-neon{min-height:32rem;gap:1.5rem}}
.mk-bq-enc-v-neon>*:not(.mk-bq-enc-halo):not(.mk-bq-enc-oculto){position:relative}
.mk-bq-enc-halo{position:absolute;top:42%;left:50%;width:min(22rem,90%);aspect-ratio:1;border-radius:9999px;transform:translate(-50%,-50%);background:radial-gradient(circle,color-mix(in srgb,${ACENTO} 30%,transparent) 0%,color-mix(in srgb,${ACENTO} 10%,transparent) 45%,transparent 70%);filter:blur(20px);pointer-events:none;animation:mk-enc-neon 1.6s cubic-bezier(.2,.8,.2,1) backwards}
${MD}{.mk-bq-enc-halo{width:36rem}}
.mk-bq-enc-letrero{animation:mk-enc-neon 1.6s cubic-bezier(.2,.8,.2,1) backwards}
div.mk-bq-enc-letrero{filter:drop-shadow(0 0 1.75rem color-mix(in srgb,${ACENTO} 50%,transparent))}
h1.mk-bq-enc-letrero{font-size:clamp(2.5rem,12cqi,6.5rem);text-shadow:0 0 .35em color-mix(in srgb,${ACENTO} 70%,transparent),0 0 1.2em color-mix(in srgb,${ACENTO} 40%,transparent)}
.mk-bq-enc-oculto{position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.mk-bq-enc-halo,[data-neon]{animation:none}}
.mk-bq-enc-v-directo{box-sizing:border-box;width:100%;padding-block:1.5rem}
${MD}{.mk-bq-enc-v-directo{padding-block:3rem;gap:1.25rem}}
.mk-bq-enc-directo-negocio{margin:0;font-size:.875rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${SUAVE}}
.mk-bq-enc-v-reserva{box-sizing:border-box;width:100%;padding-block:1.5rem}
${MD}{.mk-bq-enc-v-reserva{padding-block:3rem;gap:1.5rem}}
.mk-bq-enc-calendarios{display:flex;flex-wrap:wrap;justify-content:center;gap:.75rem;width:100%;margin-top:.5rem}
.mk-bq-enc-cal{display:flex;align-items:center;gap:.75rem;box-sizing:border-box;max-width:100%;min-height:44px;padding:.875rem 1.25rem;border:1.5px solid ${BORDE};border-radius:${esquina("2xl", "1rem")};background:${SUPERFICIE};color:${TEXTO};text-align:left;text-decoration:none;transition:transform .2s ease-out}
.mk-marco[data-franja=superficie] .mk-bq-enc-cal{background:${FONDO}}
.mk-bq-enc-cal:hover{border-color:${ACENTO};text-decoration:none}
.mk-bq-enc-cal-ico{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:2.25rem;height:2.25rem;border-radius:9999px;background:color-mix(in srgb,${ACENTO} 12%,transparent);color:${ACENTO_TEXTO}}
.mk-bq-enc-cal-texto{display:flex;flex-direction:column;min-width:0}
.mk-bq-enc-cal-texto>span:first-child{font-size:.875rem;font-weight:800;overflow-wrap:anywhere}
.mk-bq-enc-cal-texto>span:last-child{font-size:.75rem;color:${SUAVE}}
.mk-bq-enc-cal-flecha{display:inline-flex;flex-shrink:0;color:${ACENTO_TEXTO}}
@media (hover:hover) and (prefers-reduced-motion:no-preference){.mk-bq-enc-cal:hover{transform:translateY(-2px)}}
.mk-bq-enc-escena{width:14rem}
${MD}{.mk-bq-enc-escena{width:var(--escena-md,18rem)}}
`);
