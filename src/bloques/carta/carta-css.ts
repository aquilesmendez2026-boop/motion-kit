// El CSS de la carta de precios (la lista clásica, la tabla y los estilos de «Carta con fotos»). Perezoso, como todo el de
// motion-kit. Rehecho del front (CartaEstilos.tsx, PreciosLista.tsx, FichaProducto.tsx, LoMasPedido.tsx) sin Chakra: los
// tokens van como valores (letras: xs .75rem, sm .875, lg 1.125, xl 1.25, 2xl 1.5, 3xl 1.875; espacio: n × .25rem; el
// corte md = 48rem). Los títulos van con :where(h2/h3) para que las reglas del tema manden, como en el front.
import { ACENTO, BORDE, FONDO, FUENTE_TITULO, MD, REDONDA, SOBRE_ACENTO, SUAVE, SUPERFICIE, TEXTO, esquina, ACENTO_TEXTO } from "../comun";

const SOMBRA = "0 1px 2px rgba(40,30,10,.06),0 6px 20px rgba(40,30,10,.08)";
const XL = esquina("xl", ".75rem");
const XL2 = esquina("2xl", "1rem");
const LG = esquina("lg", ".5rem");
const MDR = esquina("md", ".375rem");
const XL3 = esquina("3xl", "1.5rem");
/** El corte de la carta cuando la página es ancha (container query, como en el front): dos o cuatro columnas. */
const C48 = "@container (min-width:48rem)";
const C72 = "@container (min-width:72rem)";

let css: string | undefined;
export const estilosCarta = () =>
  (css ??= `
@keyframes mk-ca-aparecer{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes mk-ca-flotar{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){.mk-ca[data-animado],.mk-ca [data-animado]{animation:none!important}}
.mk-ca{line-height:1.5}
.mk-ca[data-estilo-carta]{width:100%}
:where(.mk-ca *){box-sizing:border-box}
.mk-ca [role=button]{cursor:pointer}
.mk-ca-pila{display:flex;flex-direction:column;gap:2rem}
.mk-ca-pila[data-gap=grande]{gap:2.5rem}
.mk-ca-seccion{min-width:0}
.mk-ca-tg:where(h2){margin:0 0 .75rem;font-size:1.25rem;font-weight:700;line-height:1.875rem}
.mk-ca-tg[data-linea]{border-bottom:2px solid ${TEXTO};padding-bottom:.4rem}
.mk-ca-suave{color:${SUAVE}}

/* Las pastillas: «Recomendado» y «Agotado» (con texto, nunca solo color). */
.mk-ca-pill{font-size:.625rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:.125rem .5rem;border-radius:${REDONDA};background:${ACENTO};color:${SOBRE_ACENTO}}
.mk-ca-pill[data-agotado]{white-space:nowrap;border:1px solid currentColor;background:none;color:inherit}
.mk-ca-ing{margin:0;font-size:.75rem;font-style:italic;line-height:1.35;color:${SUAVE}}
.mk-ca-ing[data-claro]{color:rgba(255,255,255,.82)}
.mk-ca-ing[data-en=lista]{margin:.125rem 0 0 1.5rem}
.mk-ca-ing[data-en=fotos]{padding:.125rem .75rem 0}
.mk-ca-ing[data-en=carrusel]{margin-top:-.5rem;padding:0 .75rem .75rem}
.mk-ca-desc{margin:0;font-size:.875rem;color:${SUAVE}}
.mk-ca-desc[data-en=lista]{margin:.125rem 0 0 1.5rem}
.mk-ca-clamp{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.mk-ca-precio{margin:0;font-weight:700;white-space:nowrap;color:${ACENTO_TEXTO}}
.mk-ca-precio[data-tab]{font-variant-numeric:tabular-nums}
.mk-ca-precio[data-grande]{font-size:1.125rem}
.mk-ca-nombre{margin:0;font-weight:700;line-height:1.25;overflow-wrap:anywhere}
.mk-ca-solo{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

/* La ficha del producto. */
.mk-ca-ficha{display:flex;flex-direction:column;gap:.375rem;margin-top:.375rem}
.mk-ca-ficha-lista{display:flex;flex-wrap:wrap;gap:.375rem;margin:0;padding:0;list-style:none}
.mk-ca-pastilla{display:flex;align-items:center;gap:.25rem;padding:.125rem .5rem;border-radius:${REDONDA};font-size:.75rem;font-weight:600;background:${SUPERFICIE};color:${TEXTO};border:1px solid ${BORDE}}
.mk-ca-ficha-texto{margin:0;font-size:.75rem;color:${SUAVE}}
.mk-ca-ital{font-style:italic}
.mk-ca-ficha-en{margin-left:1.5rem}

/* La lista clásica y la tabla. */
.mk-ca-grupos{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:1.5rem;--mk-ca-hueco:1.5rem}
.mk-ca-grupos>section{flex:0 0 100%;min-width:0}
${C48}{.mk-ca-grupos>section{flex-basis:calc((100% - var(--mk-ca-hueco))/2)}}
${C72}{.mk-ca-grupos>section{flex-basis:calc((100% - 2*var(--mk-ca-hueco))/3)}}
.mk-ca-g{padding:1rem;border:1px solid ${BORDE};border-radius:${XL}}
${MD}{.mk-ca-g{padding:1.25rem}}
.mk-ca-tc:where(h2){margin:0 0 .75rem;font-size:1.125rem;font-weight:600;line-height:1.875rem}
.mk-ca-items{display:flex;flex-direction:column;gap:.75rem;margin:0;padding:0;list-style:none}
.mk-ca-items>li[role=button]{padding-block:10px;margin-block:-10px}
.mk-ca-linea{display:flex;align-items:baseline;gap:.5rem}
.mk-ca-linea-icono{align-self:center;display:flex;color:${SUAVE}}
.mk-ca-linea-nombre{margin:0;font-weight:500;overflow-wrap:anywhere}
.mk-ca-puntos{flex:1;margin-inline:.25rem;border-bottom:1px dotted ${BORDE}}
.mk-ca-linea-precio{margin:0;font-weight:600;white-space:nowrap}
.mk-ca-tabla-caja{width:100%;overflow-x:auto}
.mk-ca-tabla{width:100%;border-collapse:collapse;text-align:start;font-size:.875rem;line-height:1.25rem;font-variant-numeric:lining-nums tabular-nums}
.mk-ca-tabla th,.mk-ca-tabla td{padding:.5rem;border-bottom:1px solid ${BORDE}}
.mk-ca-tabla th{font-weight:600;text-align:center;color:${TEXTO}}
.mk-ca-tabla td{text-align:center}
.mk-ca-tabla tbody tr,.mk-ca-tabla thead tr{background:${FONDO}}
.mk-ca-tabla td:first-child{font-weight:600;text-align:start}
.mk-ca-fila-nombre{display:flex;align-items:center;gap:.5rem}
.mk-ca-fila-icono{display:flex;color:${SUAVE}}

/* Las fotos. */
.mk-ca-foto{display:block;max-width:100%;height:auto;flex-shrink:0;object-fit:cover;background:${SUPERFICIE}}
.mk-ca-foto-vacia{display:flex;align-items:center;justify-content:center;max-width:100%;flex-shrink:0;color:${SUAVE};background:color-mix(in srgb,${ACENTO} 10%,${SUPERFICIE})}
.mk-ca-rel{position:relative}
.mk-ca-esquina{position:absolute;top:.5rem;left:.5rem}
.mk-ca-abs{position:absolute;inset:0}
.mk-ca-abs-foto{position:absolute;inset:0}
.mk-ca-abs-foto>*{width:100%!important;height:100%!important;aspect-ratio:auto!important}

/* Tarjetas (fotos). */
.mk-ca-malla{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.75rem}
${C48}{.mk-ca-malla{grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem}}
.mk-ca-tarjeta{display:grid;grid-template-rows:auto 1fr;overflow:hidden;border-radius:${XL};background:${SUPERFICIE};box-shadow:${SOMBRA}}
.mk-ca-tarjeta-nombre{margin:0;padding:.625rem .75rem 0;font-weight:600;line-height:1.25;overflow-wrap:anywhere}
.mk-ca-pie{display:flex;align-items:center;justify-content:space-between;align-self:end;gap:.5rem;padding:.25rem .75rem .75rem}

/* Con foto (fila). */
.mk-ca-filas{display:grid;grid-template-columns:minmax(0,1fr);gap:.75rem;margin:0;padding:0;list-style:none}
${C48}{.mk-ca-filas{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mk-ca-filas>li{min-width:0}
.mk-ca-fila{display:flex;align-items:center;gap:.75rem;height:100%;padding:.625rem;border-radius:${XL};background:${SUPERFICIE};box-shadow:${SOMBRA}}
.mk-ca-fila-toque{display:flex;align-items:center;gap:.875rem;flex:1;min-width:0}
.mk-ca-fila-foto{flex-shrink:0;overflow:hidden;border-radius:${LG}}
.mk-ca-det{display:flex;flex-direction:column;gap:.25rem;flex:1;min-width:0}
.mk-ca-det-linea{display:flex;align-items:baseline;justify-content:space-between;gap:.5rem}
.mk-ca-fila-nom{margin:0;min-width:0;font-weight:600;line-height:1.25;overflow-wrap:anywhere}
.mk-ca-det-nom{margin:0;font-size:1rem;font-weight:700;line-height:1.25;overflow-wrap:anywhere}
.mk-ca-det-nom[data-grande]{font-size:1.125rem}

/* Revista. */
.mk-ca-rev-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:.875rem}
${C48}{.mk-ca-rev-grid[data-varios]{grid-template-columns:1.4fr 1fr;grid-template-rows:1fr 1fr}}
.mk-ca-dest{position:relative;min-height:200px;overflow:hidden;border-radius:${XL2};background:${SUPERFICIE};box-shadow:${SOMBRA}}
.mk-ca-dest[data-primero]{min-height:300px}
${C48}{.mk-ca-dest[data-primero][data-varios]{grid-row:span 2}}
.mk-ca-dest-etiqueta{position:absolute;top:.75rem;left:.75rem;padding:.25rem .5rem;border-radius:${MDR};font-size:.625rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;background:${ACENTO};color:${SOBRE_ACENTO}}
.mk-ca-dest-pie{position:absolute;inset-inline:0;bottom:0;display:flex;flex-direction:column;gap:.125rem;padding:2.5rem 1rem .875rem;background:linear-gradient(to top,rgba(15,12,8,.86),rgba(15,12,8,0));color:#fff}
.mk-ca-dest-nombre{margin:0;font-size:1.25rem;font-weight:800;line-height:1.1;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
.mk-ca-dest[data-primero] .mk-ca-dest-nombre{font-size:1.5rem}
.mk-ca-dest-desc{margin:0;font-size:.875rem;opacity:.85}
.mk-ca-dest-precio{margin:0;font-weight:700;font-variant-numeric:tabular-nums}
.mk-ca-dest-accion{position:absolute;right:.75rem;bottom:.75rem}
.mk-ca-rev-resto{display:grid;grid-template-columns:1fr;gap:2rem}
${C48}{.mk-ca-rev-resto{grid-template-columns:1fr 1fr;column-gap:3rem}}
.mk-ca-rev-lista{display:flex;flex-direction:column;gap:1rem}
.mk-ca-rev-item{display:flex;align-items:center;gap:.75rem}
.mk-ca-rev-item>.mk-ca-toque{flex:1;min-width:0}
.mk-ca-rev-item[role=button],.mk-ca-toque[role=button]{padding-block:12px;margin-block:-12px}

/* Carrusel. */
.mk-ca-carrusel{display:grid;grid-auto-flow:column;grid-auto-columns:min(72%,15rem);gap:.75rem;margin:0;padding:0 .25rem .75rem;list-style:none;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin}
${C48}{.mk-ca-carrusel{grid-auto-columns:calc((100% - 2.25rem)/4)}}
.mk-ca-carrusel>li{scroll-snap-align:start}
.mk-ca-carta-c{display:flex;flex-direction:column;height:100%;overflow:hidden;border:1px solid ${BORDE};border-radius:${XL};background:${SUPERFICIE}}
.mk-ca-carta-c-datos{display:flex;align-items:baseline;justify-content:space-between;gap:.5rem;padding:.75rem}
.mk-ca-carta-c-datos[data-accion]{padding-bottom:.25rem}
.mk-ca-carta-c-datos .mk-ca-nombre{min-width:0}
.mk-ca-carta-c-agotado{padding:0 .75rem .5rem}
.mk-ca-carta-c-accion{display:flex;justify-content:flex-end;margin-top:auto;padding:0 .75rem .75rem}

/* Pizarra: la carta en tiza sobre un pizarrón con marco de madera. Sus colores son los de una pizarra, no los de la
   paleta (se lee igual en cualquier página); el acento es una tiza amarilla. */
.mk-ca-pizarra{--mk-texto:#f1ede4;--mk-suave:#cdc6b6;--mk-superficie:rgba(255,255,255,.08);--mk-borde:rgba(255,255,255,.22);--mk-acento:#f4d35e;--mk-sobre-acento:#1f2a24;--lm-texto:#f1ede4;--lm-textoSuave:#cdc6b6;--lm-superficie:rgba(255,255,255,.08);--lm-borde:rgba(255,255,255,.22);--lm-acento:#f4d35e;--lm-sobreAcento:#1f2a24;margin:.75rem;padding:1.5rem 1.25rem;border-radius:${MDR};background:radial-gradient(120% 90% at 30% 20%,#2c3b33,#1d2822);color:#f1ede4;box-shadow:0 0 0 10px #6b4a2e,0 0 0 12px #4c3420,0 18px 40px -12px rgba(0,0,0,.5)}
${MD}{.mk-ca-pizarra{padding:2.25rem 2.5rem}}
.mk-ca-pizarra [role=button]{padding-block:10px;margin-block:-10px}
.mk-ca-pizarra-malla{display:grid;grid-template-columns:1fr;gap:2rem}
${C48}{.mk-ca-pizarra [role=button]{padding-block:10px;margin-block:-10px}
.mk-ca-pizarra-malla{grid-template-columns:1fr 1fr;column-gap:3rem}}
.mk-ca-tiza{font-family:'Caveat','Comic Sans MS',cursive}
.mk-ca-pizarra .mk-ca-tg:where(h2){margin:0 0 .75rem;font-size:2.1rem;font-weight:700;text-align:center;color:${ACENTO};font-family:'Caveat','Comic Sans MS',cursive}
.mk-ca-pizarra-nom{margin:0;font-size:1.55rem;font-weight:700;line-height:1.1;overflow-wrap:anywhere}
.mk-ca-pizarra-precio{margin:0;font-size:1.5rem;font-weight:700;white-space:nowrap}
.mk-ca-pizarra-puntos{flex:1;border-bottom:2px dotted rgba(255,255,255,.3)}
.mk-ca-pizarra-accion{display:flex;justify-content:flex-end;margin-top:.25rem}

/* La ficha del plato, en grande. */
.mk-ca-dlg{position:fixed;inset:0;z-index:1400;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.64)}
${MD}{.mk-ca-dlg{align-items:center}}
.mk-ca-dlg-caja{width:100%;max-width:32rem;max-height:92dvh;overflow-y:auto;border-radius:${XL3} ${XL3} 0 0;background:${FONDO};color:${TEXTO}}
${MD}{.mk-ca-dlg-caja{border-radius:${XL3}}}
.mk-ca-dlg-foto{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}
.mk-ca-dlg-boton{position:absolute;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:999px;background:rgba(15,12,8,.6);color:#fff;cursor:pointer}
.mk-ca-dlg-boton[data-lado=cerrar]{top:12px;right:12px}
.mk-ca-dlg-boton[data-lado=anterior]{left:12px;top:calc(50% - 22px)}
.mk-ca-dlg-boton[data-lado=siguiente]{right:12px;top:calc(50% - 22px)}
.mk-ca-dlg-boton:focus-visible{outline:2px solid #fff;outline-offset:2px}
.mk-ca-dlg-cuerpo{display:flex;flex-direction:column;gap:.75rem;padding:1.25rem}
.mk-ca-dlg-titulo-fila{display:flex;align-items:baseline;justify-content:space-between;gap:.75rem}
.mk-ca-dlg-cuerpo :where(h3){margin:0;font-size:1.5rem;font-weight:600;line-height:1.875rem;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
.mk-ca-dlg-precio{margin:0;flex-shrink:0;font-size:1.125rem;font-weight:700;color:${ACENTO_TEXTO}}
.mk-ca-dlg-texto{margin:0;color:${SUAVE}}

/* Lo más pedido. */
.mk-ca-lmp{padding-block:2rem;background:${FONDO}}
${MD}{.mk-ca-lmp{padding-block:2.5rem}}
.mk-ca-lmp-caja{max-width:72rem;margin-inline:auto;padding-inline:1rem}
${MD}{.mk-ca-lmp-caja{padding-inline:2rem}}
.mk-ca-lmp :where(h2){margin:0 0 1.25rem;font-size:1.5rem;font-weight:600;line-height:1.875rem;font-family:${FUENTE_TITULO};color:${TEXTO}}
${MD}{.mk-ca-lmp :where(h2){font-size:1.875rem}}
.mk-ca-lmp-fila{display:flex;gap:1rem;padding-bottom:.5rem;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin}
.mk-ca-lmp-tarjeta{flex-shrink:0;width:15rem;overflow:hidden;scroll-snap-align:start;border:1px solid ${BORDE};border-radius:18px;background:${SUPERFICIE};color:${TEXTO};text-decoration:none}
.mk-ca-lmp-tarjeta img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}
.mk-ca-lmp-datos{display:flex;align-items:baseline;justify-content:space-between;gap:.75rem;padding:1rem}
.mk-ca-lmp-nombre{margin:0;font-weight:700;line-height:1.25;overflow-wrap:anywhere}
.mk-ca-lmp-precio{margin:0;flex-shrink:0;font-weight:700;color:${ACENTO_TEXTO}}
`);
