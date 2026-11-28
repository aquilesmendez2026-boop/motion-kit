// Avisos: una franja angosta arriba de todo con el aviso de hoy, que el visitante puede cerrar. Va sin MarcoBloque (es
// su propio <aside>). El bloque guarda que se cerró mientras dure la visita; si se recuerda entre visitas, lo recuerda
// quien lo usa (`alCerrar`, y no lo dibuja más). «Viva»: AvisoQueSeDespliega de motion-kit/momentos. Del front:
// bloques/BloqueAvisos.tsx.
import { useState, type HTMLAttributes } from "react";
import { useStyles } from "../utils/styles";
import { ACENTO, BORDE, FONDO, REDONDA, SOBRE_ACENTO, SUPERFICIE, TEXTO, versionDe } from "./comun";
import { ConVida } from "./ConVida";
import { Icono, icoCerrar } from "./iconos";
import { esEnlaceSeguro } from "../momentos/calculos";
import type { Enlace } from "./tipos";

/** El aviso de hoy, como llega de lo público del núcleo (el enlace va aparte, ya armado, en `enlaces.verMas`). */
export type AvisoBloque = { avisoId: string; texto: string; tono: "info" | "importante" | "celebracion"; hasta?: string };
export type DatosAvisos = { aviso: AvisoBloque | null };
export type EnlacesAvisos = { verMas: Enlace };
export const TEXTOS_AVISOS = { etiqueta: "Aviso", verMas: "Ver más", cerrar: "Cerrar aviso" };
export interface PropsAvisos extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  version?: string;
  datos: DatosAvisos;
  enlaces?: Partial<EnlacesAvisos>;
  /** De ejemplo (vista previa): sin enlace. */
  ejemplo?: boolean;
  textos?: Partial<typeof TEXTOS_AVISOS>;
  /** Se cerró: quien usa el bloque decide si lo recuerda. */
  alCerrar?: (avisoId: string) => void;
}

/** El margen a los lados del marco de los bloques. */
const MARGEN_LATERAL = "clamp(1.5rem,5cqi,5rem)";

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-aviso{box-sizing:border-box;width:100%;padding:.5rem ${MARGEN_LATERAL};font-size:.875rem;line-height:1.5;background:${SUPERFICIE};color:${TEXTO};border-bottom:1px solid ${BORDE}}
.mk-bq-aviso[data-tono=importante]{background:${ACENTO};color:${SOBRE_ACENTO};border-bottom:0}
.mk-bq-aviso[data-tono=celebracion]{background:color-mix(in srgb,${ACENTO} 18%,${FONDO});border-bottom:0}
.mk-bq-aviso-fila{display:flex;align-items:center;justify-content:center;gap:.75rem;max-width:60rem;margin-inline:auto}
.mk-bq-aviso-texto{flex:1;margin:0;text-align:center;font-weight:600;overflow-wrap:anywhere}
.mk-bq-aviso-texto a{display:inline-block;box-sizing:border-box;min-height:44px;margin-inline-start:.5rem;padding-block:12px;margin-block:-12px;font-weight:700;color:inherit;text-decoration:underline}
.mk-bq-aviso-cerrar{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;box-sizing:content-box;width:2rem;height:2rem;padding:.375rem;margin:-.375rem;border:0;border-radius:${REDONDA};background:transparent;color:inherit;cursor:pointer}
.mk-bq-aviso-cerrar:hover{opacity:.7}
.mk-bq-aviso-cerrar:focus-visible{outline:2px solid currentColor;outline-offset:-4px}
`);

/** Avisa que se cerró, salvo de ejemplo (en la vista previa, cerrar no debe esconder el aviso de verdad). */
export function avisarCierre(ejemplo: boolean | undefined, alCerrar: ((avisoId: string) => void) | undefined, avisoId: string) {
  if (!ejemplo) alCerrar?.(avisoId);
}

/** Lo del marco que pasa `Bloque` a todos: el aviso no lo usa (y no va al <aside>). */
type DelMarco = { franja?: unknown; ajustes?: unknown; aire?: unknown; aireFijo?: unknown; portadaUrl?: unknown };

export function BloqueAvisos({ version, datos, enlaces, ejemplo, textos, alCerrar, ...conMarco }: PropsAvisos & DelMarco) {
  const { franja: _f, ajustes: _a, aire: _ai, aireFijo: _af, portadaUrl: _p, ...resto } = conMarco;
  useStyles("bloque-avisos", estilos());
  const [cerrados, setCerrados] = useState<string[]>([]);
  const aviso = datos.aviso;
  if (!aviso || cerrados.includes(aviso.avisoId)) return null;
  const v = versionDe("avisos", version);
  const t = { ...TEXTOS_AVISOS, ...textos };
  const e = ejemplo ? undefined : enlaces?.verMas;
  // Como en el front: solo una ruta de la página o un enlace web (no «javascript:» ni otro sitio con «//»).
  const href = !e ? undefined : typeof e === "string" ? e : e.href;
  const link = !href || !esEnlaceSeguro(href) ? null : { href, ...(typeof e === "object" && e.nuevaPestana ? { target: "_blank", rel: "noopener noreferrer" } : {}) };
  const cerrar = () => {
    setCerrados((c) => [...c, aviso.avisoId]);
    avisarCierre(ejemplo, alCerrar, aviso.avisoId);
  };
  // Dentro de «viva», el id y las marcas van en el envoltorio (sin repetir el id).
  const franja = (propio: boolean) => (
    <aside {...(propio ? { ...resto, id: "avisos", "data-bloque": "avisos", "data-version": v } : {})} className="mk-bq-aviso" aria-label={t.etiqueta} data-tono={aviso.tono}>
      <div className="mk-bq-aviso-fila">
        <p className="mk-bq-aviso-texto">
          {aviso.texto}
          {link && <a {...link}>{t.verMas}</a>}
        </p>
        <button type="button" className="mk-bq-aviso-cerrar" aria-label={t.cerrar} onClick={cerrar}>
          <Icono trazo={icoCerrar} tamano={16} />
        </button>
      </div>
    </aside>
  );
  if (v !== "viva") return franja(true);
  return (
    <div {...resto} id="avisos" data-bloque="avisos" data-version={v}>
      <ConVida pieza="AvisoQueSeDespliega" props={{ texto: aviso.texto, ...(link?.href ? { enlace: link.href } : {}), tono: aviso.tono, alCerrar: cerrar }} respaldo={franja(false)} />
    </div>
  );
}

