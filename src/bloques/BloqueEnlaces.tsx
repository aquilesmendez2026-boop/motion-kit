// Los enlaces: una columna de botones grandes, uno por enlace, con el título y la red escrita en chico (sin logos de
// marcas). Sin enlaces, no se dibuja. «Viva»: EnlacesDomino de motion-kit/momentos. «Marquesina»: una banda de píldoras
// que corre sola (de cba y Ni Tan Mal), con el color de cada red; se para al pasar el cursor, al enfocar un enlace o
// con «Pausar», y con movimiento reducido no corre. «Redes»: una grilla de tarjetas con el ícono de la red sobre su
// color (de cba). Del front: bloques/BloqueEnlaces.tsx.
import { useState, type CSSProperties } from "react";
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { BORDE, FONDO, MD, RADIO_BOTON, SUAVE, SUPERFICIE, claseBloque, conTextos, enlaceDe, esquina, useEstilosBloques, versionDe } from "./comun";
import { ConVida } from "./ConVida";
import { Icono, icoArroba, icoAudifonos, icoCamara, icoEnlace, icoMensaje, icoPlay } from "./iconos";
import { redDe, type TipoRed } from "./redes";
import { MarcaVivo } from "./CuentaRegresiva";
import type { Plataforma } from "./envivo";
import type { PropsBloque } from "./tipos";

/** Un enlace activo, como llega de lo público del núcleo. */
export type EnlaceBloque = { enlaceId: string; red: string; titulo: string; url: string };
/** `envivo`: la red que está transmitiendo (Pagina la pasa): sus enlaces llevan la marca «En vivo». */
export type DatosEnlaces = { enlaces: EnlaceBloque[]; envivo?: Plataforma };
export const TEXTOS_ENLACES = { etiqueta: "Enlaces", pausar: "Pausar", enVivo: "En vivo" };
export type PropsEnlaces = PropsBloque<DatosEnlaces, Record<string, never>, typeof TEXTOS_ENLACES>;

/** El nombre de cada red, escrito. */
export const nombreDeRed = (red: string) => redDe(red).nombre;

const ICONO_DE: Record<TipoRed, string> = { video: icoPlay, audio: icoAudifonos, foto: icoCamara, chat: icoMensaje, social: icoArroba, enlace: icoEnlace };
/** Cuántas píldoras van en cada mitad de la banda, como mínimo (con pocos enlaces se repiten). */
const MINIMO_POR_MITAD = 6;

let css: string | undefined;
export const estilos = () =>
  (css ??= `
.mk-bq-enlaces{display:flex;flex-direction:column;align-items:stretch;gap:.75rem;width:100%;max-width:28rem;margin-inline:auto}
.mk-bq-enlace{display:block;padding:.75rem 1.25rem;border:1px solid ${BORDE};border-radius:${RADIO_BOTON};background:${SUPERFICIE};color:inherit;text-align:center;text-decoration:none}
.mk-marco[data-franja=superficie] .mk-bq-enlace{background:${FONDO}}
.mk-bq-enlace:hover{opacity:.9;text-decoration:none}
.mk-bq-enlace-titulo{margin:0;font-weight:700;overflow-wrap:anywhere}
.mk-bq-enlace-red{margin:0;font-size:.75rem;color:${SUAVE}}
.mk-bq-red-ico{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;border-radius:9999px;background:color-mix(in srgb,var(--mk-red) 14%,transparent);color:color-mix(in srgb,var(--mk-red) 60%,var(--mk-texto,#1c1a22))}
.mk-bq-red-nombre{display:block;font-weight:800;line-height:1.2}
.mk-bq-red-titulo{display:block;font-size:.8125rem;color:${SUAVE};overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@keyframes mk-marq-corre{to{transform:translateX(-50%)}}
.mk-bq-marq{display:flex;flex-direction:column;align-items:center;gap:.75rem}
.mk-bq-marq-ventana{width:100%;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.mk-bq-marq-tira{display:flex;width:max-content;padding-block:.375rem;animation:mk-marq-corre var(--mk-marq-dur,28s) linear infinite}
.mk-bq-marq[data-pausa] .mk-bq-marq-tira,[data-quieto] .mk-bq-marq-tira{animation-play-state:paused}
@media (hover:hover){.mk-bq-marq-ventana:hover .mk-bq-marq-tira{animation-play-state:paused}}
.mk-bq-marq[data-quieta] .mk-bq-marq-tira{animation:none}
.mk-bq-marq[data-quieta] .mk-bq-marq-ventana{overflow-x:auto}
.mk-bq-marq[data-quieta] .mk-bq-marq-tira>[aria-hidden=true]{display:none}
.mk-bq-marq-pildora{display:flex;align-items:center;gap:.75rem;flex-shrink:0;margin-right:1rem;max-width:18rem;padding:.625rem 1.25rem .625rem .625rem;border:1px solid ${BORDE};border-radius:9999px;background:${SUPERFICIE};color:inherit;text-decoration:none;transition:transform .2s ease-out,opacity .2s ease-out}
.mk-marco[data-franja=superficie] .mk-bq-marq-pildora{background:${FONDO}}
.mk-bq-marq-pildora .mk-bq-red-ico{width:2.25rem;height:2.25rem}
.mk-bq-marq-pildora>span:last-child{min-width:0}
.mk-bq-marq-pausa{min-height:44px;padding:0 1.25rem;border:1px solid ${BORDE};border-radius:9999px;background:transparent;color:inherit;font:inherit;font-size:.875rem;font-weight:600;cursor:pointer}
.mk-bq-marq-pausa[aria-pressed=true]{background:${SUPERFICIE}}
.mk-bq-redes{display:flex;flex-wrap:wrap;justify-content:center;gap:1rem;width:100%;max-width:56rem;margin:0 auto;padding:0;list-style:none}
.mk-bq-redes>li{flex:0 1 calc(50% - .5rem);max-width:14rem;min-width:0}
${MD}{.mk-bq-redes{gap:1.25rem}.mk-bq-redes>li{flex-basis:calc(25% - 1rem)}}
.mk-bq-red-tarjeta{display:flex;flex-direction:column;align-items:center;gap:.5rem;height:100%;box-sizing:border-box;padding:1.5rem 1rem;border:1px solid ${BORDE};border-radius:${esquina("2xl", "1rem")};background:${SUPERFICIE};color:inherit;text-align:center;text-decoration:none;transition:transform .2s ease-out}
.mk-marco[data-franja=superficie] .mk-bq-red-tarjeta{background:${FONDO}}
.mk-bq-red-tarjeta .mk-bq-red-ico{width:3.25rem;height:3.25rem;border-radius:${esquina("xl", ".75rem")}}
.mk-bq-red-tarjeta .mk-bq-red-titulo{white-space:normal;overflow-wrap:anywhere}
@media (hover:hover) and (prefers-reduced-motion:no-preference){.mk-bq-marq-pildora:hover{transform:translateY(-2px)}.mk-bq-red-tarjeta:hover{transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){.mk-bq-marq-tira{animation:none!important}.mk-bq-marq-ventana{overflow-x:auto}.mk-bq-marq-tira>[aria-hidden=true],.mk-bq-marq-pausa{display:none}}
`);

type Pieza = { e: EnlaceBloque; copia: boolean };

/** El ícono de la red sobre su color, y su nombre y el título del enlace. */
function Contenido({ e, tamano, vivo }: { e: EnlaceBloque; tamano: number; vivo?: string }) {
  const red = redDe(e.red);
  return (
    <>
      <span className="mk-bq-red-ico">
        <Icono trazo={ICONO_DE[red.tipo]} tamano={tamano} />
      </span>
      <span>
        {red.nombre && <span className="mk-bq-red-nombre">{red.nombre}</span>}
        <span className={red.nombre ? "mk-bq-red-titulo" : "mk-bq-red-nombre"}>{e.titulo}</span>
        {vivo && <MarcaVivo texto={vivo} />}
      </span>
    </>
  );
}

function Marquesina({ lista, ejemplo, pausar, vivoDe }: { lista: EnlaceBloque[]; ejemplo?: boolean; pausar: string; vivoDe: (e: EnlaceBloque) => string | undefined }) {
  const [pausada, setPausada] = useState(false);
  // Con el teclado: al enfocar un enlace, la banda queda quieta y deslizable (si siguiera trasladada, el enlace enfocado
  // podría estar fuera de la vista). Vuelve a correr cuando el foco sale de la banda.
  const [quieta, setQuieta] = useState(false);
  const veces = Math.ceil(MINIMO_POR_MITAD / lista.length);
  // Dos mitades iguales: al llegar a la mitad, la animación vuelve al inicio sin que se note el salto. Solo la primera
  // vez de cada enlace es para el lector de pantalla y el teclado; las demás son copias.
  const mitad = Array.from({ length: veces }, () => lista).flat();
  const piezas: Pieza[] = [...mitad, ...mitad].map((e, i) => ({ e, copia: i >= lista.length }));
  return (
    <div className="mk-bq-marq" data-pausa={pausada ? "" : undefined} data-quieta={quieta ? "" : undefined}>
      <div className="mk-bq-marq-ventana" onFocus={() => setQuieta(true)} onBlur={(ev) => !ev.currentTarget.contains(ev.relatedTarget as Node | null) && setQuieta(false)}>
        <div className="mk-bq-marq-tira" data-marq-corre="" style={{ "--mk-marq-dur": `${Math.max(20, mitad.length * 4)}s` } as CSSProperties}>
          {piezas.map(({ e, copia }, i) => {
            const { as: Como, props } = enlaceDe({ href: e.url, nuevaPestana: true }, ejemplo);
            return (
              <Como key={i} className="mk-bq-marq-pildora" data-boton="" data-en-vivo={vivoDe(e) ? "" : undefined} style={{ "--mk-red": redDe(e.red).color } as CSSProperties} {...props} {...(copia ? { "aria-hidden": true, tabIndex: -1 } : {})}>
                <Contenido e={e} tamano={17} vivo={vivoDe(e)} />
              </Como>
            );
          })}
        </div>
      </div>
      <button type="button" className="mk-bq-marq-pausa" aria-pressed={pausada} onClick={() => setPausada((p) => !p)}>
        {pausar}
      </button>
    </div>
  );
}

function Redes({ lista, ejemplo, vivoDe }: { lista: EnlaceBloque[]; ejemplo?: boolean; vivoDe: (e: EnlaceBloque) => string | undefined }) {
  return (
    <ul className="mk-bq-redes">
      {lista.map((e) => {
        const { as: Como, props } = enlaceDe({ href: e.url, nuevaPestana: true }, ejemplo);
        return (
          <li key={e.enlaceId}>
            <Como className="mk-bq-red-tarjeta" data-red-tarjeta="" data-tarjeta="" data-en-vivo={vivoDe(e) ? "" : undefined} style={{ "--mk-red": redDe(e.red).color } as CSSProperties} {...props}>
              <Contenido e={e} tamano={26} vivo={vivoDe(e)} />
            </Como>
          </li>
        );
      })}
    </ul>
  );
}

export function BloqueEnlaces({ version, datos, enlaces: _e, ejemplo, textos, ...marco }: PropsEnlaces) {
  useEstilosBloques();
  useStyles("bloque-enlaces", estilos());
  const lista = datos.enlaces ?? [];
  if (lista.length === 0) return null;
  const v = versionDe("enlaces", version);
  const t = conTextos(TEXTOS_ENLACES, textos);
  // La marca «En vivo» va en cada enlace de la red que transmite.
  const vivoDe = (e: EnlaceBloque) => (datos.envivo && e.red === datos.envivo ? t.enVivo : undefined);
  const deSiempre = (
    <div className="mk-bq-enlaces" aria-label={t.etiqueta}>
      {lista.map((e) => {
        const red = nombreDeRed(e.red);
        const { as: Como, props } = enlaceDe({ href: e.url, nuevaPestana: true }, ejemplo);
        return (
          <Como key={e.enlaceId} className="mk-bq-enlace" data-boton="" data-en-vivo={vivoDe(e) ? "" : undefined} {...props}>
            <p className="mk-bq-enlace-titulo">{e.titulo}</p>
            {red && <p className="mk-bq-enlace-red">{red}</p>}
            {vivoDe(e) && <MarcaVivo texto={t.enVivo} />}
          </Como>
        );
      })}
    </div>
  );
  const cuerpo =
    v === "viva" ? (
      <ConVida pieza="EnlacesDomino" props={{ enlaces: lista.map(({ titulo, red, url }) => ({ titulo, red, url })) }} respaldo={deSiempre} />
    ) : v === "marquesina" ? (
      <Marquesina lista={lista} ejemplo={ejemplo} pausar={t.pausar} vivoDe={vivoDe} />
    ) : v === "redes" ? (
      <Redes lista={lista} ejemplo={ejemplo} vivoDe={vivoDe} />
    ) : (
      deSiempre
    );
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="enlaces" version={v} amplio={v === "marquesina" || v === "redes"}>
      {cuerpo}
    </MarcoBloque>
  );
}
