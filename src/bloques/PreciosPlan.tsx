// Precios «plan»: cada ítem de una lista completa (formato «lista») es un plan de membresía, como el de Ni Tan Mal
// (pages/PremiumPage.tsx): el nombre, el precio grande con su período («$4.990 / mes»), los beneficios con un check (la
// descripción, uno por línea) y «Elegir», que va a la página de la lista. El recomendado (la estrella de la ficha) se
// marca; el agotado dice «Sin cupos». Sin datos nuevos del backend. Plan: docs/superpowers/plans/2026-11-29-membresia.md.
import { ACENTO, ACENTO_TEXTO, BORDE, FONDO, FUENTE_TITULO, SOBRE_ACENTO, SUAVE, SUPERFICIE, BotonBloque, esquina } from "./comun";
import { Icono, icoCheck } from "./iconos";
import type { ItemPrecio, ListaPrecios } from "./carta/tipos";
import type { Enlace } from "./tipos";

/** «$4.990 / mes» → el monto y el período (lo que va después de la primera barra). */
export function partirPrecio(precio: string | undefined): { monto: string; periodo?: string } {
  const p = (precio ?? "").trim();
  const i = p.indexOf("/");
  if (i < 0) return { monto: p };
  const periodo = p.slice(i + 1).trim();
  return { monto: p.slice(0, i).trim(), ...(periodo ? { periodo } : {}) };
}

/** Los beneficios de la descripción: uno por línea (también separan «·» y «;»). */
export const beneficiosDe = (descripcion: string | undefined): string[] =>
  (descripcion ?? "")
    .split(/\n|·|;/)
    .map((b) => b.trim())
    .filter(Boolean);

let css: string | undefined;
export const estilosPlan = () =>
  (css ??= `
.mk-bq-planes{display:flex;flex-wrap:wrap;justify-content:center;gap:1.25rem;width:100%;max-width:64rem;margin:0 auto}
.mk-bq-plan{display:flex;flex-direction:column;gap:1rem;box-sizing:border-box;flex:1 1 16rem;max-width:20rem;min-width:0;padding:1.75rem 1.5rem;border:1px solid ${BORDE};border-radius:${esquina("2xl", "1rem")};background:${SUPERFICIE};text-align:left}
.mk-marco[data-franja=superficie] .mk-bq-plan{background:${FONDO}}
.mk-bq-plan[data-recomendado]{border:2px solid ${ACENTO}}
.mk-bq-plan-marca{align-self:flex-start;margin:0;padding:.25rem .75rem;border-radius:9999px;background:color-mix(in srgb,${ACENTO} 12%,transparent);color:${ACENTO_TEXTO};font-size:.75rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.mk-bq-plan-nombre{margin:0;font-size:1.125rem;font-weight:800;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
.mk-bq-plan-precio{margin:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:.375rem}
.mk-bq-plan-monto{font-size:2.25rem;font-weight:900;line-height:1;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
.mk-bq-plan-periodo{color:${SUAVE};font-size:.9375rem}
.mk-bq-plan-beneficios{display:flex;flex-direction:column;gap:.625rem;margin:0;padding:0;list-style:none}
.mk-bq-plan-beneficios li{display:flex;align-items:flex-start;gap:.625rem;font-size:.9375rem;overflow-wrap:anywhere}
.mk-bq-plan-check{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:1.375rem;height:1.375rem;border-radius:9999px;background:${ACENTO};color:var(--mk-sobre-acento,#fff)}
.mk-bq-plan-pie{margin-top:auto}
.mk-bq-plan-agotado{margin:0;padding:.75rem 0;color:${SUAVE};font-weight:700;text-align:center}
.mk-bq-plan-oculto{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mk-marco[data-franja=acento] .mk-bq-plan[data-recomendado]{border-color:${SOBRE_ACENTO}}
.mk-marco[data-franja=acento] .mk-bq-plan-marca{background:color-mix(in srgb,${SOBRE_ACENTO} 18%,transparent);color:${SOBRE_ACENTO}}
`);

function Plan({ item, ver, ejemplo, textos }: { item: ItemPrecio; ver?: Enlace; ejemplo?: boolean; textos: { elegir: string; recomendado: string; sinCupos: string } }) {
  const { monto, periodo } = partirPrecio(item.precio);
  const beneficios = beneficiosDe(item.descripcion);
  const recomendado = Boolean(item.ficha?.etiquetas?.includes("recomendado"));
  return (
    <article className="mk-bq-plan" data-plan="" data-tarjeta="" data-recomendado={recomendado ? "" : undefined} data-mk-parte="tarjeta">
      {recomendado && <p className="mk-bq-plan-marca">{textos.recomendado}</p>}
      <h3 className="mk-bq-plan-nombre">{item.nombre}</h3>
      {monto && (
        <p className="mk-bq-plan-precio">
          <span className="mk-bq-plan-monto">{monto}</span>
          {periodo && <span className="mk-bq-plan-periodo">/ {periodo}</span>}
        </p>
      )}
      {beneficios.length > 0 && (
        <ul className="mk-bq-plan-beneficios">
          {beneficios.map((b, i) => (
            <li key={i}>
              <span className="mk-bq-plan-check" aria-hidden="true">
                <Icono trazo={icoCheck} tamano={14} />
              </span>
              {b}
            </li>
          ))}
        </ul>
      )}
      <div className="mk-bq-plan-pie">
        {item.agotado ? (
          <p className="mk-bq-plan-agotado">{textos.sinCupos}</p>
        ) : (
          // Con el nombre del plan, escondido a la vista: el lector de pantalla no oye «Elegir, Elegir, Elegir».
          <BotonBloque enlace={ver} ejemplo={ejemplo} invertirEnAcento>
            {textos.elegir}
            <span className="mk-bq-plan-oculto"> {item.nombre}</span>
          </BotonBloque>
        )}
      </div>
    </article>
  );
}

/** Los planes de una lista completa en formato «lista» (todos sus ítems, en orden). */
export function Planes({ lista, ver, ejemplo, textos }: { lista: ListaPrecios; ver?: Enlace; ejemplo?: boolean; textos: { elegir: string; recomendado: string; sinCupos: string } }) {
  const items = (lista.grupos ?? []).flatMap((g) => g.items ?? []);
  return (
    <div className="mk-bq-planes" data-planes="">
      {items.map((item, i) => (
        <Plan key={i} item={item} ver={ver} ejemplo={ejemplo} textos={textos} />
      ))}
    </div>
  );
}
