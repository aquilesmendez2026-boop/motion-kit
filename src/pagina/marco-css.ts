// El CSS del marco de cada bloque (MarcoBloque): el de `bloques/comun.tsx` y `TemaPagina.tsx` del front de La Mente,
// sin Chakra. Los colores leen --mk-* (motion-kit) con respaldo --lm-* (el front, mientras dure la transición; ver
// docs/un-solo-motor/tabla-de-nombres.md). Solo se mueven transform, translate y opacity.

/** Un color del tema: `--mk-<mk>`, si no `--lm-<lm>`, si no el respaldo. */
export const col = (mk: string, lm: string, respaldo: string) => `var(--mk-${mk},var(--lm-${lm},${respaldo}))`;
export const FONDO = col("fondo", "fondo", "#fff");
export const SUPERFICIE = col("superficie", "superficie", "#f7f7f8");
export const TEXTO = col("texto", "texto", "#1c1a22");
export const ACENTO = col("acento", "acento", "#09090b");
export const SOBRE_ACENTO = col("sobre-acento", "sobreAcento", "#fff");
const mezcla = (c: string, pct: number) => `color-mix(in srgb,${c} ${pct}%,transparent)`;
const GRANO =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.2 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/**
 * Sobre el acento, lo de adentro pide texto, suave, borde y superficie (el suave, al 95 %: con 78 %, en rock y en la
 * paleta bosque no llegaba a AA; revisión del 28-11): el bloque los cambia por los de sobre el acento
 * (en --mk-* y en --lm-*, porque el contenido del front todavía lee los suyos). El acento no se toca: haría un ciclo.
 */
const SOBRE = `--mk-texto:${SOBRE_ACENTO};--mk-suave:color-mix(in srgb,${SOBRE_ACENTO} 95%,${ACENTO});--mk-borde:color-mix(in srgb,${SOBRE_ACENTO} 35%,${ACENTO});--mk-superficie:color-mix(in srgb,${SOBRE_ACENTO} 8%,${ACENTO});--lm-texto:${SOBRE_ACENTO};--lm-textoSuave:color-mix(in srgb,${SOBRE_ACENTO} 95%,${ACENTO});--lm-borde:color-mix(in srgb,${SOBRE_ACENTO} 35%,${ACENTO});--lm-superficie:color-mix(in srgb,${SOBRE_ACENTO} 8%,${ACENTO})`;

let css: string | undefined;
export const estilosMarco = () =>
  (css ??= `
.mk-marco{position:relative;isolation:isolate;box-sizing:border-box;width:100%;scroll-margin-top:4.5rem;padding-inline:clamp(1.5rem,5cqi,5rem)}
.mk-marco[data-mk-completo]{padding-inline:clamp(1rem,2.5cqi,2.5rem)}
.mk-marco[data-franja=fondo],.mk-marco[data-franja=foto]{--mk-marco-fondo:${FONDO};background-color:${FONDO};color:${TEXTO}}
.mk-marco[data-franja=superficie]{--mk-marco-fondo:${SUPERFICIE};background-color:${SUPERFICIE};color:${TEXTO}}
.mk-marco[data-franja=acento]{--mk-marco-fondo:${ACENTO};background-color:${ACENTO};color:${SOBRE_ACENTO};${SOBRE}}
.mk-marco[data-mk-aire=compacto]{padding-block:1.5rem}
.mk-marco[data-mk-aire=normal]{padding-block:2.5rem}
.mk-marco[data-mk-aire=amplio]{padding-block:3.5rem}
.mk-marco[data-mk-aire=delgado]{padding-block:1rem}
@media (min-width:48rem){.mk-marco[data-mk-aire=compacto]{padding-block:2rem}.mk-marco[data-mk-aire=normal]{padding-block:3.5rem}.mk-marco[data-mk-aire=amplio]{padding-block:6rem}.mk-marco[data-mk-aire=delgado]{padding-block:1.25rem}}
.mk-marco[data-mk-pegado]{padding-bottom:0}
.mk-marco[data-alto]{display:flex;flex-direction:column;justify-content:center}
.mk-marco[data-alto=media]{min-height:60vh}
.mk-marco[data-alto=pantalla]{min-height:100vh}
.mk-marco-corte{position:absolute;left:0;top:-39px;display:block;width:100%;height:40px;pointer-events:none}
.mk-marco-capa{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
.mk-marco-contenido{width:100%}
.mk-marco-contenido[data-ancho=angosto]{max-width:30rem;margin-inline:auto}
.mk-marco[data-alineacion=izquierda]{text-align:left}
.mk-marco[data-alineacion=centro]{text-align:center}
.mk-marco[data-alineacion=derecha]{text-align:right}
.mk-marco[data-alineacion=izquierda] [data-encabezado-seccion]{text-align:left;align-items:flex-start}
.mk-marco[data-alineacion=centro] [data-encabezado-seccion]{text-align:center;align-items:center}
.mk-marco[data-alineacion=derecha] [data-encabezado-seccion]{text-align:right;align-items:flex-end}
.mk-marco[data-entrada]{transition:opacity 600ms cubic-bezier(.2,.8,.2,1),translate 600ms cubic-bezier(.2,.8,.2,1)}
.mk-marco[data-entrada]:not([data-visto]){opacity:0;translate:0 18px}
[data-capa-dibujo=degradado]{background:linear-gradient(165deg,transparent 35%,${mezcla(ACENTO, 26)})}
[data-capa-dibujo=malla]{background:radial-gradient(60% 70% at 12% 8%,${mezcla(ACENTO, 30)},transparent 70%),radial-gradient(55% 60% at 92% 30%,${mezcla(TEXTO, 10)},transparent 70%),radial-gradient(70% 60% at 55% 110%,${mezcla(ACENTO, 20)},transparent 70%)}
[data-capa-dibujo=puntos]{background:radial-gradient(${mezcla("currentColor", 22)} 1.2px,transparent 1.6px) 0 0/22px 22px;mask-image:radial-gradient(75% 70% at 50% 45%,#000,transparent)}
[data-capa-dibujo=rejilla]{background:linear-gradient(${mezcla("currentColor", 11)} 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,${mezcla("currentColor", 11)} 1px,transparent 1px) 0 0/48px 48px;mask-image:radial-gradient(70% 65% at 50% 40%,#000 30%,transparent)}
[data-capa-dibujo=rayas]{background:repeating-linear-gradient(135deg,${mezcla(ACENTO, 13)} 0 14px,transparent 14px 34px)}
[data-capa-dibujo=grano]{background-image:${GRANO},radial-gradient(90% 80% at 30% 20%,${mezcla(ACENTO, 20)},transparent);opacity:.9}
.mk-marco[data-efecto=letras] :is(h1,h2){position:relative;overflow:hidden}
.mk-marco[data-efecto=letras] :is(h1,h2)::after{content:"";position:absolute;inset:0;background:var(--mk-marco-fondo);pointer-events:none;animation:mk-marco-letras 1.4s steps(18,end) both}
@keyframes mk-marco-letras{from{transform:translateX(0)}to{transform:translateX(101%)}}
.mk-marco[data-efecto=letras]:is([data-franja=foto],[data-dibujo]) :is(h1,h2){overflow:visible;animation:mk-marco-letras-entra .9s cubic-bezier(.2,.8,.2,1) both}
.mk-marco[data-efecto=letras]:is([data-franja=foto],[data-dibujo]) :is(h1,h2)::after{display:none}
@keyframes mk-marco-letras-entra{from{opacity:0;transform:translateX(-.4em)}}
.mk-marco[data-efecto=flotar] :is(img,[data-portada-foto],[data-escena],[data-logo-protagonista]){animation:mk-marco-flotar 5s ease-in-out infinite}
@keyframes mk-marco-flotar{0%,100%{translate:0 0}50%{translate:0 -10px}}
@supports (animation-timeline:view()){.mk-marco[data-efecto=parallax] :is([data-portada-foto],img,[data-escena]){animation:mk-marco-parallax linear both;animation-timeline:view();animation-range:cover}}
@keyframes mk-marco-parallax{from{transform:translateY(-6%) scale(1.08)}to{transform:translateY(6%) scale(1.08)}}
/* Sobre una franja de acento, la palabra en acento del título va en el color de sobre el acento (acento sobre acento no se lee). */
.mk-marco[data-franja=acento] [data-acento]{color:${SOBRE_ACENTO}!important}
.mk-marco[data-franja=acento] [data-cursor]{background:${SOBRE_ACENTO}}
.mk-marco[data-tarjetas=plano] [data-tarjeta]{border-color:transparent!important;box-shadow:none}
.mk-marco[data-tarjetas=borde] [data-tarjeta]{border-width:2px;border-color:${col("borde", "borde", "#e4e4e7")}!important;box-shadow:none}
.mk-marco[data-tarjetas=sombra] [data-tarjeta]{border-color:transparent!important;box-shadow:0 14px 34px -16px rgba(0,0,0,.35),0 2px 6px -2px rgba(0,0,0,.12)}
@media (hover:hover) and (pointer:fine){.mk-marco[data-tarjetas=inclinacion] [data-tarjeta]{transition:transform 250ms cubic-bezier(.2,.8,.2,1);transform-style:preserve-3d}.mk-marco[data-tarjetas=inclinacion] [data-tarjeta]:hover{transform:perspective(700px) rotateX(5deg) rotateY(-6deg) translateY(-3px)}}
@media (prefers-reduced-motion:reduce){.mk-marco[data-entrada],.mk-marco[data-entrada]:not([data-visto]){transition:none;opacity:1;translate:none}.mk-marco[data-tarjetas=inclinacion] [data-tarjeta]:hover{transform:none}.mk-marco :is(img,[data-portada-foto],[data-escena],[data-logo-protagonista],[data-tarjeta]){animation:none!important;transition:none!important}.mk-marco[data-efecto=letras] :is(h1,h2)::after{display:none}.mk-marco[data-efecto=letras] :is(h1,h2){animation:none!important}}`);

/**
 * Las letras del título (el ajuste `letras`): van con LetrasTitulo, que arma las letras. Un bloque sin letras no las
 * trae. Con movimiento reducido, quietas y visibles (las de «suben» y «máquina» parten invisibles).
 */
let cssLetras: string | undefined;
export const estilosLetras = () =>
  (cssLetras ??= `
.mk-marco[data-letras] :is(h1,h2):has([data-letras-texto]){position:relative;isolation:isolate}
.mk-marco[data-letras] [data-letra]{display:inline-block}
.mk-marco[data-letras=suben] [data-letras-texto] [data-letra]{opacity:0;transform:translateY(.55em) rotate(5deg);animation:mk-letras-subir .8s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--i)*45ms + 120ms)}
@keyframes mk-letras-subir{to{opacity:1;transform:none}}
.mk-marco[data-letras=maquina] [data-letras-texto] [data-letra]{opacity:0;animation:mk-letras-aparece 1ms steps(1) forwards;animation-delay:calc(var(--i)*85ms + 250ms)}
.mk-marco[data-letras=maquina] [data-cursor]{display:inline-block;width:.07em;height:.8em;margin-left:.05em;background:${ACENTO};vertical-align:-.04em;animation:mk-letras-cursor 1s steps(1) infinite}
@keyframes mk-letras-aparece{to{opacity:1}}
@keyframes mk-letras-cursor{50%{opacity:0}}
.mk-marco[data-letras=onda] [data-letras-texto] [data-letra]{animation:mk-letras-onda 2.6s ease-in-out infinite;animation-delay:calc(var(--i)*-.12s)}
@keyframes mk-letras-onda{0%,100%{transform:translateY(0)}50%{transform:translateY(-.09em)}}
.mk-marco [data-ventana]{position:absolute;top:0;bottom:0;left:0;width:30%;overflow:hidden;pointer-events:none;mask-image:linear-gradient(90deg,transparent,#000 40% 60%,transparent);animation:mk-letras-ventana 3.4s cubic-bezier(.45,0,.55,1) infinite}
.mk-marco [data-ventana-texto]{position:absolute;top:0;left:0;width:333.3333%;animation:mk-letras-ventana-texto 3.4s cubic-bezier(.45,0,.55,1) infinite}
.mk-marco [data-ventana-texto],.mk-marco [data-ventana-texto] *{color:color-mix(in srgb,#fff 82%,${ACENTO})!important}
@keyframes mk-letras-ventana{0%{transform:translateX(-100%)}65%,100%{transform:translateX(333.3333%)}}
@keyframes mk-letras-ventana-texto{0%{transform:translateX(30%)}65%,100%{transform:translateX(-100%)}}
.mk-marco[data-letras=neon] [data-letras-texto]{color:color-mix(in srgb,${ACENTO} 30%,#fff);text-shadow:0 0 .03em #fff,0 0 .12em ${ACENTO},0 0 .32em ${ACENTO},0 0 .75em color-mix(in srgb,${ACENTO} 70%,transparent)}
.mk-marco[data-letras=neon] [data-falla]{animation:mk-letras-falla 6s infinite}
@keyframes mk-letras-falla{0%,78%,81%,84%,100%{opacity:1}79.5%,82.5%{opacity:.2}}
.mk-marco[data-letras=contorno] [data-letras-texto]{color:transparent;-webkit-text-stroke:max(1.5px,.022em) ${TEXTO};text-shadow:.055em .055em 0 ${ACENTO}}
.mk-marco[data-letras=contorno] [data-letras-texto] [data-acento]{-webkit-text-stroke:0;text-shadow:none}
.mk-marco[data-letras=sombra] [data-letras-texto]{text-shadow:${[1, 2, 3, 4, 5, 6, 7].map((k) => `${(k * 0.012).toFixed(3)}em ${(k * 0.012).toFixed(3)}em 0 color-mix(in srgb,${ACENTO} 70%,#000)`).join(",")},.12em .14em .18em rgba(0,0,0,.3)}
.mk-marco[data-letras=degradado] [data-letra]{display:inline}
.mk-marco[data-letras=degradado] [data-letras-texto]{background:linear-gradient(100deg,${ACENTO} 10%,${TEXTO} 90%);-webkit-background-clip:text;background-clip:text;color:transparent}
.mk-marco[data-letras=degradado] [data-letras-texto] [data-acento]{color:transparent!important}
.mk-marco [data-copia]{position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:0}
.mk-marco [data-copia],.mk-marco [data-copia] *{color:${ACENTO}!important}
.mk-marco [data-copia=b],.mk-marco [data-copia=b] *{color:color-mix(in srgb,${ACENTO} 40%,${TEXTO})!important}
.mk-marco [data-copia=a]{animation:mk-letras-falla-a 3.2s steps(1) infinite}
.mk-marco [data-copia=b]{animation:mk-letras-falla-b 3.2s steps(1) infinite}
.mk-marco[data-letras=falla] [data-letras-texto]{display:inline-block;animation:mk-letras-falla-base 3.2s steps(1) infinite}
@keyframes mk-letras-falla-a{0%,62%,100%{opacity:0;transform:none}64%{opacity:.9;transform:translate(-.045em,.02em)}67%{opacity:.9;transform:translate(.03em,-.025em)}70%{opacity:.75;transform:translate(-.02em,0)}72%{opacity:0}88%{opacity:.8;transform:translate(.04em,.01em)}90%{opacity:0}}
@keyframes mk-letras-falla-b{0%,62%,100%{opacity:0;transform:none}64%{opacity:.85;transform:translate(.05em,-.02em)}67%{opacity:.85;transform:translate(-.03em,.03em)}70%{opacity:.7;transform:translate(.02em,0)}72%{opacity:0}88%{opacity:.75;transform:translate(-.04em,-.01em)}90%{opacity:0}}
@keyframes mk-letras-falla-base{0%,63%,100%{transform:none}64%{transform:translateX(.012em) skewX(-4deg)}67%{transform:translateX(-.01em)}70%{transform:none}88%{transform:skewX(3deg)}90%{transform:none}}
@media (prefers-reduced-motion:reduce){.mk-marco :is([data-letra],[data-cursor],[data-ventana],[data-ventana-texto],[data-copia],[data-falla],[data-letras-texto]){animation:none!important;transition:none!important}.mk-marco[data-letras] [data-letra]{opacity:1!important;transform:none!important}.mk-marco :is([data-ventana],[data-copia]){display:none}}`);
