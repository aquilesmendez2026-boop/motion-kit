// El CSS de la capa de cada tema (CapaTema) y de la escena de la hamburguesa. Solo se anima transform, translate,
// rotate, scale u opacity: en el front, rock y andino movían background-position, y mano y deco, stroke-dashoffset.
// Aquí se mueve el elemento entero (o aparece), y quieto se ve igual.
let css: string | undefined;
export const estilosCapaTema = () =>
  (css ??= `
@keyframes mk-capa-rayas{to{translate:0 340px}}
@keyframes mk-capa-gira{to{rotate:360deg}}
@keyframes mk-capa-cinta{to{transform:translateX(-50%)}}
@keyframes mk-capa-teje{to{translate:28px 0}}
@keyframes mk-capa-traza{0%{scale:0 1}50%{scale:1 1}100%{scale:1 1}}
@keyframes mk-capa-aparece{from{opacity:0}to{opacity:1}}
@keyframes mk-capa-sesamo{50%{transform:translateY(-6px)}}
[data-quieto] [data-capa] *{animation-play-state:paused}
.mk-capa-quieta{display:none}
@media (prefers-reduced-motion:reduce){.mk-capa-quieta{display:block}.mk-capa-mueve{display:none}}
@media (prefers-reduced-motion:reduce){[data-capa],[data-capa] *{animation:none!important}}
`);

let cssEscena: string | undefined;
export const estilosEscena = () =>
  (cssEscena ??= `
@keyframes mk-hamb-cae{from{opacity:0;transform:translateY(var(--desde)) rotate(var(--giro))}}
@keyframes mk-hamb-queso{from{transform:scaleY(.4)}}
@keyframes mk-hamb-flota{50%{transform:translateY(-5px)}}
[data-escena=hamburguesa] [data-capa-hamburguesa]{transform-box:fill-box;transform-origin:50% 50%}
[data-escena=hamburguesa][data-armando] [data-capa-hamburguesa]{animation:mk-hamb-cae 700ms cubic-bezier(.34,1.56,.64,1) both;animation-delay:calc(var(--orden) * 280ms)}
[data-escena=hamburguesa] [data-queso]{transform-box:fill-box;transform-origin:50% 0%}
[data-escena=hamburguesa][data-armando] [data-queso]{animation:mk-hamb-queso 600ms ease-out 860ms both}
[data-escena=hamburguesa][data-armando] [data-capa-hamburguesa=pan-arriba]{animation:mk-hamb-cae 700ms cubic-bezier(.34,1.56,.64,1) both,mk-hamb-flota 3.2s ease-in-out 2.6s infinite;animation-delay:calc(var(--orden) * 280ms),2.6s}
[data-escena=hamburguesa][data-quieta] :is([data-capa-hamburguesa],[data-queso]){animation-play-state:paused}
@media (prefers-reduced-motion:reduce){[data-escena=hamburguesa] :is([data-capa-hamburguesa],[data-queso]){animation:none!important}}
`);
