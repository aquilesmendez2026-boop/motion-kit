// El CSS del tema de la página (TemaArmazon): el fondo, la letra, los dibujos de los botones de la marca, los títulos del
// tema, el parpadeo de neón y la pausa. Del front: TemaPagina.tsx (MARCOS, los títulos, el neón). Solo se anima opacity
// y transform.
import { ACENTO, FONDO, TEXTO } from "../bloques/colores";

const mezcla = (color: string, pct: number) => `color-mix(in srgb,${color} ${pct}%,transparent)`;

let css: string | undefined;
export const estilosTemaArmazon = () =>
  (css ??= `
.mk-armazon{container-type:inline-size;box-sizing:border-box;min-height:100%;background:${FONDO};color:${TEXTO};font-family:var(--mk-fuente-texto);line-height:1.5;-webkit-font-smoothing:antialiased}
.mk-armazon[data-pantalla-completa]{min-height:100vh;min-height:100dvh}
.mk-armazon[data-pagina-interna]{display:flex;flex-direction:column}
.mk-armazon[data-pagina-interna]>.mk-ar-sello{margin-top:auto}
.mk-armazon[data-estilo] :is(h1,h2,h3){text-transform:var(--mk-titulo-mayusculas);letter-spacing:var(--mk-titulo-espaciado);font-weight:var(--mk-titulo-peso);text-shadow:var(--mk-titulo-brillo)}
.mk-armazon[data-botones=dura] [data-boton]{box-shadow:inset 0 0 0 2px ${TEXTO},.22em .22em 0 ${TEXTO};transition:transform .18s cubic-bezier(.2,.8,.2,1)}
.mk-armazon[data-botones=dura] [data-boton]:active{transform:translate(.12em,.12em)}
.mk-armazon[data-botones=doble] [data-boton]{outline:2px solid ${ACENTO};outline-offset:3px}
.mk-armazon[data-botones=neon] [data-boton]{box-shadow:inset 0 0 0 2px ${ACENTO},0 0 .9em ${mezcla(ACENTO, 55)},inset 0 0 .9em ${mezcla(ACENTO, 30)};text-shadow:0 0 .45em ${ACENTO}}
.mk-armazon[data-botones=sello] [data-boton]{position:relative}
.mk-armazon[data-botones=sello] [data-boton]::after{content:"";position:absolute;inset:4px;border:1.5px dashed currentColor;border-radius:4px;opacity:.55;pointer-events:none}
.mk-armazon[data-botones=subrayado] [data-boton]:not([data-boton=fijo]){background:transparent!important;color:${TEXTO}!important;border-color:transparent!important;box-shadow:inset 0 -3px 0 ${ACENTO};padding-inline:.15em!important}
@keyframes mk-armazon-parpadeo{0%,92%,100%{opacity:1}93%,96%{opacity:.35}}
.mk-armazon[data-tema=neon] [data-acento]{animation:mk-armazon-parpadeo 4s steps(1) infinite;text-shadow:0 0 18px ${ACENTO},0 0 40px ${ACENTO}}
.mk-armazon [data-quieto] *{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){.mk-armazon *{animation:none!important;transition:none!important}}
`);
