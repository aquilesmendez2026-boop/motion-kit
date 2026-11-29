// Precios «cartel»: el cartel de imprenta de cba (molecules/PreciosRender.tsx). Cada lista completa es un cartel: el
// título con el trío de su ícono y, en formato «tabla», una tabla de celdas sueltas (cabeceras en el acento) que se
// desliza de lado en el teléfono; en formato «lista», cada grupo en una caja de borde marcado con su nombre en un
// banderín de puntas en V montado sobre el borde. La animación de la lista («aparecer» o «flotar») se respeta con
// transform y opacity; «flotar» se para fuera de pantalla y con movimiento reducido no hay ninguna.
import type { CSSProperties, ReactNode } from "react";
import { ACENTO, ACENTO_TEXTO, BORDE, FONDO, FUENTE_TITULO, MD, SOBRE_ACENTO, SUAVE, SUPERFICIE, TEXTO, enlaceDe, esquina } from "./comun";
import { Icono, icoDerecha } from "./iconos";
import { trazoDe } from "./carta/iconos-carta";
import type { ListaPrecios } from "./carta/tipos";
import type { Enlace } from "./tipos";

/** Puntas en V a los lados, como el banderín de un cartel impreso. */
const BANDERIN = "polygon(0 0,100% 0,calc(100% - 11px) 50%,100% 100%,0 100%,11px 50%)";

let css: string | undefined;
export const estilosCartel = () =>
  (css ??= `
@keyframes mk-cartel-aparecer{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes mk-cartel-flotar{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.mk-bq-cartel{display:flex;flex-direction:column;gap:3rem;width:100%;max-width:60rem;margin:0 auto}
.mk-bq-cartel-lista{display:flex;flex-direction:column;align-items:center;gap:1.25rem;min-width:0}
.mk-bq-cartel-adorno{display:flex;gap:.375rem;color:${ACENTO_TEXTO}}
.mk-bq-cartel-adorno>span{display:inline-flex}
.mk-bq-cartel-adorno>span:nth-child(1){opacity:.55;transform:rotate(-18deg)}
.mk-bq-cartel-adorno>span:nth-child(2){transform:translateY(-3px)}
.mk-bq-cartel-adorno>span:nth-child(3){opacity:.55;transform:rotate(18deg)}
.mk-bq-cartel-titulo{margin:0;font-size:1.5rem;font-weight:900;line-height:1.1;text-align:center;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
${MD}{.mk-bq-cartel-titulo{font-size:2rem}}
.mk-bq-cartel-tabla-caja{width:100%;overflow-x:auto}
.mk-bq-cartel-tabla{width:100%;border-collapse:separate;border-spacing:7px}
.mk-bq-cartel-tabla th,.mk-bq-cartel-tabla td{border-radius:${esquina("lg", ".5rem")};text-align:center;vertical-align:middle}
.mk-bq-cartel-tabla thead th{padding:1rem .625rem;background:${ACENTO};color:${SOBRE_ACENTO};font-size:.8125rem;font-weight:800;text-transform:uppercase;letter-spacing:.05em;font-family:${FUENTE_TITULO}}
.mk-bq-cartel-tabla thead td{border:0;background:transparent}
.mk-bq-cartel-tabla-caja:focus-visible{outline:2px solid ${ACENTO};outline-offset:4px}
.mk-bq-cartel-tabla tbody th{padding:.875rem .75rem;background:color-mix(in srgb,${ACENTO} 12%,${FONDO});color:${TEXTO};font-weight:800;text-align:left}
.mk-bq-cartel-tabla tbody th>span{display:inline-flex;align-items:center;gap:.5rem}
.mk-bq-cartel-tabla td{padding:.875rem .5rem;border:1px solid ${BORDE};background:${SUPERFICIE};font-weight:700}
.mk-marco[data-franja=superficie] .mk-bq-cartel-tabla td{background:${FONDO}}
.mk-bq-cartel-grupos{display:grid;grid-template-columns:minmax(0,1fr);gap:2.5rem 1.5rem;width:100%;padding-top:1.25rem}
${MD}{.mk-bq-cartel-grupos[data-dos]{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mk-bq-cartel-caja{position:relative;box-sizing:border-box;min-width:0;padding:2rem 1.25rem 1.25rem;border:2px solid ${ACENTO};border-radius:${esquina("xl", ".75rem")};background:${SUPERFICIE}}
.mk-marco[data-franja=superficie] .mk-bq-cartel-caja{background:${FONDO}}
.mk-bq-banderin{position:absolute;top:-1.125rem;left:50%;max-width:calc(100% - 1.5rem);transform:translateX(-50%);background:${ACENTO};clip-path:${BANDERIN}}
.mk-bq-banderin>span{display:block;margin:2px;padding:.25rem 2.25rem;background:${FONDO};clip-path:${BANDERIN};color:${ACENTO_TEXTO};font-size:1.125rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:${FUENTE_TITULO}}
.mk-marco[data-franja=superficie] .mk-bq-banderin>span{background:${SUPERFICIE}}
.mk-bq-cartel-items{display:flex;flex-direction:column;gap:.75rem;margin:0;padding:0;list-style:none}
.mk-bq-cartel-items>li{display:flex;align-items:baseline;gap:.5rem}
.mk-bq-cartel-nombre{min-width:0;font-weight:700;overflow-wrap:anywhere}
.mk-bq-cartel-puntos{flex:1;min-width:1rem;border-bottom:2px dotted ${BORDE};transform:translateY(-.25em)}
.mk-bq-cartel-precio{flex-shrink:0;font-weight:800}
.mk-bq-cartel-agotado{flex-shrink:0;color:${SUAVE};font-size:.875rem;font-weight:700}
.mk-bq-cartel-nota{margin:0;max-width:40rem;color:${SUAVE};text-align:center}
.mk-bq-cartel [data-animacion=aparecer]{animation:mk-cartel-aparecer .55s ease-out calc(var(--mk-i,0) * .12s) both}
.mk-bq-cartel [data-animacion=flotar]{animation:mk-cartel-flotar calc(3.4s + var(--mk-i,0) * .3s) ease-in-out calc(var(--mk-i,0) * .2s) infinite}
[data-quieto] .mk-bq-cartel [data-animacion]{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.mk-bq-cartel [data-animacion]{animation:none}}
`);

/** La animación de la caja número `i` (el escalonado hace que se lea como una secuencia). */
const animar = (lista: ListaPrecios, i: number) =>
  lista.animacion === "aparecer" || lista.animacion === "flotar" ? { "data-animacion": lista.animacion, style: { "--mk-i": i } as CSSProperties } : {};

function Adorno({ icono }: { icono?: string }) {
  const t = trazoDe(icono);
  return (
    <div className="mk-bq-cartel-adorno" aria-hidden="true">
      <span>
        <Icono trazo={t} tamano={19} />
      </span>
      <span>
        <Icono trazo={t} tamano={24} />
      </span>
      <span>
        <Icono trazo={t} tamano={19} />
      </span>
    </div>
  );
}

function Tabla({ lista }: { lista: ListaPrecios }) {
  const { columnas = [], filas = [] } = lista;
  if (columnas.length === 0) return null;
  return (
    // La caja se desliza de lado en el teléfono: con tabindex se mueve también con el teclado.
    <div className="mk-bq-cartel-tabla-caja" role="region" aria-label={lista.titulo} tabIndex={0} {...animar(lista, 0)}>
      <table className="mk-bq-cartel-tabla" aria-label={lista.titulo} style={{ minWidth: `${Math.max(320, (columnas.length + 1) * 110)}px` }}>
        <thead>
          <tr>
            <td />
            {columnas.map((c, i) => (
              <th key={i} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((f, i) => (
            <tr key={i}>
              <th scope="row">
                <span>
                  <Icono trazo={trazoDe(lista.icono)} tamano={16} />
                  {f.nombre}
                </span>
              </th>
              {columnas.map((_, j) => (
                <td key={j}>{f.celdas?.[j] || "—"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Grupos({ lista, agotado }: { lista: ListaPrecios; agotado: string }) {
  const grupos = (lista.grupos ?? []).filter((g) => (g.items ?? []).length > 0);
  return (
    <div className="mk-bq-cartel-grupos" data-dos={grupos.length > 1 ? "" : undefined}>
      {grupos.map((g, i) => (
        <section key={i} className="mk-bq-cartel-caja" aria-label={g.nombre || undefined} {...animar(lista, i)}>
          {g.nombre && (
            <div className="mk-bq-banderin" data-banderin="" title={g.nombre}>
              <span>{g.nombre}</span>
            </div>
          )}
          <ul className="mk-bq-cartel-items">
            {g.items.map((it, j) => (
              <li key={j}>
                <span className="mk-bq-cartel-nombre">{it.nombre}</span>
                <span className="mk-bq-cartel-puntos" aria-hidden="true" />
                {it.agotado ? <span className="mk-bq-cartel-agotado">{agotado}</span> : it.precio && <span className="mk-bq-cartel-precio">{it.precio}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** Un cartel por lista completa; `ver` es el enlace a la lista (su página). */
export function Cartel({ lista, ver, ejemplo, textos }: { lista: ListaPrecios; ver?: Enlace; ejemplo?: boolean; textos: { ver: string; agotado: string } }) {
  const { as: Como, props } = enlaceDe(ver, ejemplo);
  const cuerpo: ReactNode = lista.formato === "tabla" ? <Tabla lista={lista} /> : <Grupos lista={lista} agotado={textos.agotado} />;
  return (
    <div className="mk-bq-cartel-lista" data-cartel="" data-mk-parte="tarjeta">
      <Adorno icono={lista.iconoTitulo ?? lista.icono} />
      <h3 className="mk-bq-cartel-titulo">{lista.titulo}</h3>
      {lista.nota && <p className="mk-bq-cartel-nota">{lista.nota}</p>}
      {cuerpo}
      {Como === "a" && (
        <a className="mk-bq-ver" {...props}>
          {textos.ver} {lista.titulo}
          <Icono trazo={icoDerecha} tamano={16} />
        </a>
      )}
    </div>
  );
}
