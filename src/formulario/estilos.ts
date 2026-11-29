// Los estilos de las piezas de formulario de página (motion-kit/formulario): leen los colores de la página (--mk-*, con
// respaldo --lm-* mientras el front tenga su puente), como los bloques. 16 px en los controles (el teléfono no se
// acerca), 48 px de alto en lo que se toca, foco visible y movimiento reducido. Solo se anima transform y opacity.
import { ACENTO, BORDE, FONDO, FUENTE_TITULO, SOBRE_ACENTO, SUAVE, SUPERFICIE, TEXTO, col } from "../bloques/colores";

const RADIO = "var(--mk-radio-campo,var(--mk-esquina,.75rem))";
const RADIO_BOTON = "var(--mk-radio-boton,var(--lm-boton,.75rem))";
const MAL = col("mal", "mal", "#b42318");
const BIEN = col("bien", "bien", "#15803d");
const FOCO = `outline:3px solid ${ACENTO};outline-offset:2px`;
/** El borde de lo que se completa o se toca: sale del texto (3:1 sobre el fondo, WCAG 1.4.11), no del borde suave. */
const BORDE_CONTROL = `color-mix(in srgb,${TEXTO} 62%,${FONDO})`;

let css: string | undefined;
export const estilosFormulario = () =>
  (css ??= `
.mk-fp-form{display:flex;flex-direction:column;gap:1rem;min-width:0}
.mk-fp-campo{display:grid;gap:6px;min-width:0}
.mk-fp-etiqueta,.mk-fp-leyenda{font-size:.875rem;font-weight:600;color:${TEXTO}}
.mk-fp-ayuda{margin:0;font-size:.85rem;color:${SUAVE}}
.mk-fp-error{margin:0;font-size:.875rem;font-weight:700;color:${MAL}}
.mk-fp-control{box-sizing:border-box;width:100%;min-height:48px;padding:.625rem .875rem;font:inherit;font-size:16px;line-height:1.4;color:${TEXTO};background:${FONDO};border:2px solid ${BORDE_CONTROL};border-radius:${RADIO}}
.mk-fp-control::placeholder{color:${SUAVE};opacity:.8}
.mk-fp-control:hover:not(:disabled){border-color:${TEXTO}}
.mk-fp-control:focus-visible{${FOCO};border-color:${ACENTO}}
.mk-fp-control[aria-invalid=true]{border-color:${MAL}}
.mk-fp-control:disabled{border-style:dashed;color:${SUAVE};cursor:not-allowed}
textarea.mk-fp-control{min-height:7.5rem;resize:vertical}
.mk-fp-selector{padding-inline-end:2.25rem;cursor:pointer}
.mk-fp-elegir{margin:0;padding:0;border:0;min-width:0;display:grid;gap:8px}
.mk-fp-leyenda{padding:0;margin-bottom:2px}
.mk-fp-leyenda[data-oculta]{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.mk-fp-opciones{display:flex;flex-wrap:wrap;gap:8px}
.mk-fp-elegir[data-como=filas] .mk-fp-opciones{flex-direction:column;flex-wrap:nowrap}
.mk-fp-opcion{position:relative;box-sizing:border-box;display:flex;align-items:center;gap:.625rem;min-height:48px;padding:.5rem 1rem;cursor:pointer;color:${TEXTO};background:${FONDO};border:2px solid ${BORDE_CONTROL};border-radius:${RADIO_BOTON};transition:transform 120ms ease-out}
.mk-fp-elegir[data-como=filas] .mk-fp-opcion{border-radius:${RADIO};padding:.75rem 1rem}
.mk-fp-opcion input{position:absolute;opacity:0;width:1px;height:1px;margin:0;pointer-events:none}
.mk-fp-opcion:has(input:focus-visible){${FOCO}}
.mk-fp-opcion:active:not([data-deshabilitada]){transform:translateY(1px)}
.mk-fp-opcion[data-elegida]{background:${ACENTO};color:${SOBRE_ACENTO};border-color:${ACENTO}}
.mk-fp-opcion[data-deshabilitada]{cursor:not-allowed;opacity:.55;border-style:dashed}
.mk-fp-marca{flex:none;display:inline-grid;place-items:center;width:1.25rem;height:1.25rem;border:2px solid currentColor;border-radius:999px;font-size:.75rem;line-height:1}
.mk-fp-elegir[data-multiple] .mk-fp-marca{border-radius:.3rem}
.mk-fp-opcion[data-elegida] .mk-fp-marca::after{content:"✓"}
.mk-fp-texto{display:grid;gap:2px;min-width:0;overflow-wrap:anywhere}
.mk-fp-detalle{font-size:.85rem;opacity:.85}
.mk-fp-extra{margin-inline-start:auto;font-size:.9rem;white-space:nowrap}
.mk-fp-boton{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:.5rem;min-height:48px;padding:.625rem 1.25rem;font:inherit;font-weight:700;font-size:1rem;text-decoration:none;cursor:pointer;border:2px solid ${ACENTO};border-radius:${RADIO_BOTON};transition:transform 120ms ease-out,opacity 120ms ease-out}
.mk-fp-boton:focus-visible{${FOCO}}
.mk-fp-boton:active:not([aria-disabled=true]){transform:translateY(1px)}
.mk-fp-boton[data-variante=principal]{background:${ACENTO};color:${SOBRE_ACENTO}}
.mk-fp-boton[data-variante=secundario]{background:transparent;color:${TEXTO}}
.mk-fp-boton[data-variante=texto]{background:transparent;color:${TEXTO};border-color:transparent;text-decoration:underline;text-underline-offset:3px;padding-inline:.5rem}
.mk-fp-boton[data-completo]{width:100%}
.mk-fp-boton[aria-disabled=true]{opacity:.55;cursor:not-allowed}
.mk-fp-boton[aria-busy=true]{opacity:.85;cursor:progress}
.mk-fp-girando{width:1rem;height:1rem;border:2px solid currentColor;border-right-color:transparent;border-radius:999px;animation:mk-fp-girar 700ms linear infinite}
@keyframes mk-fp-girar{to{transform:rotate(360deg)}}
.mk-fp-cantidad{display:inline-flex;align-items:center;gap:.25rem;border:2px solid ${BORDE_CONTROL};border-radius:${RADIO_BOTON};background:${FONDO}}
.mk-fp-cantidad button{display:inline-grid;place-items:center;min-width:44px;min-height:44px;padding:0;font:inherit;font-size:1.25rem;font-weight:700;color:${TEXTO};background:transparent;border:0;border-radius:${RADIO_BOTON};cursor:pointer;transition:transform 120ms ease-out}
.mk-fp-cantidad button:focus-visible{${FOCO}}
.mk-fp-cantidad button:active:not([aria-disabled=true]){transform:scale(.92)}
.mk-fp-cantidad button[aria-disabled=true]{opacity:.4;cursor:not-allowed}
.mk-fp-cantidad output,.mk-fp-numero{min-width:2ch;text-align:center;font-weight:700;color:${TEXTO}}
.mk-fp-titulo{margin:0;font-family:${FUENTE_TITULO};font-size:1.25rem;line-height:1.2;text-align:center;color:${TEXTO};outline:none;scroll-margin-top:4.5rem;overflow-wrap:anywhere}
.mk-fp-titulo:focus-visible{${FOCO}}
.mk-fp-pasos{display:grid;gap:8px}
.mk-fp-pasos-texto{margin:0;font-size:.875rem;font-weight:600;color:${SUAVE};text-align:center}
.mk-fp-pasos ol{display:flex;gap:6px;margin:0;padding:0;list-style:none}
.mk-fp-pasos li{flex:1;height:6px;border-radius:999px;background:${BORDE};overflow:hidden;font-size:0;color:transparent}
.mk-fp-pasos li[data-hecho],.mk-fp-pasos li[aria-current=step]{background:${ACENTO}}
.mk-fp-mensaje{display:flex;gap:.75rem;align-items:flex-start;margin:0;padding:.75rem 1rem;color:${TEXTO};background:${SUPERFICIE};border:2px solid ${BORDE};border-inline-start-width:6px;border-radius:${RADIO}}
.mk-fp-mensaje[data-tono=error]{border-color:${MAL}}
.mk-fp-mensaje[data-tono=bien]{border-color:${BIEN}}
.mk-fp-mensaje[data-tono=info]{border-color:${ACENTO}}
.mk-fp-mensaje-icono{flex:none;font-weight:800}
.mk-fp-mensaje-texto{display:grid;gap:2px;min-width:0;overflow-wrap:anywhere}
.mk-fp-mensaje-titulo{font-weight:700}
.mk-fp-tarjeta{box-sizing:border-box;display:flex;flex-direction:column;gap:1rem;padding:1.25rem;color:${TEXTO};background:${SUPERFICIE};border:1px solid ${BORDE};border-radius:var(--mk-esquina,1rem);min-width:0}
@media (prefers-reduced-motion:reduce){.mk-fp-opcion,.mk-fp-boton,.mk-fp-cantidad button{transition:none}.mk-fp-opcion:active,.mk-fp-boton:active,.mk-fp-cantidad button:active{transform:none}.mk-fp-girando{animation:none;border-right-color:currentColor;opacity:.6}}`);
