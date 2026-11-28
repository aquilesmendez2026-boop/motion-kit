// El pie de toda página pública: «Hecho con La Mente» (con el enlace al registro), el correo del dueño para los datos de
// las personas y los enlaces a Privacidad, Seguridad y Términos. Sin marca, solo lo legal. Del front: bloques/SelloLaMente.tsx.
import type { HTMLAttributes } from "react";
import { useStyles } from "../utils/styles";
import { BORDE, FONDO, SUAVE, hrefDeEnlace } from "./comunes";
import type { Enlace } from "../bloques/tipos";

export const TEXTOS_SELLO = { porTusDatos: "Por tus datos", escribele: "escríbele a", privacidad: "Privacidad", seguridad: "Seguridad", terminos: "Términos", otraPestana: "se abre en otra pestaña" };
const MARGEN = "clamp(1.5rem,5cqi,5rem)";

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-ar-sello{box-sizing:border-box;width:100%;padding:1.25rem ${MARGEN};border-top:1px solid ${BORDE};background:${FONDO};color:${SUAVE};font-size:.75rem;text-align:center}
.mk-ar-sello p{margin:0;overflow-wrap:anywhere}
.mk-ar-sello p+p,.mk-ar-sello p+div,.mk-ar-sello a+p,.mk-ar-sello a+div,.mk-ar-sello span+p,.mk-ar-sello span+div{margin-top:.5rem}
.mk-ar-sello a{color:inherit}
.mk-ar-sello-correo{display:inline-block;padding-block:14.5px;margin-block:-14.5px;text-decoration:underline}
.mk-ar-sello-linea{display:inline-block;padding-block:13px;margin-block:-13px;text-decoration:none}
.mk-ar-sello-legal{display:flex;justify-content:center;gap:1rem}
.mk-ar-sello-legal a{display:inline-flex;align-items:center;padding-block:13px;margin-block:-13px;text-decoration:underline}
@container (max-width:39.99rem){.mk-armazon[data-con-boton-fijo] .mk-ar-sello{padding-bottom:calc(5rem + env(safe-area-inset-bottom,0px))}}
`);

export interface SelloPaginaProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** El registro en el panel de La Mente (con `?ref=` del negocio). Sin él, la línea solo se lee. */
  registro?: Enlace;
  privacidad?: Enlace;
  seguridad?: Enlace;
  terminos?: Enlace;
  /** Con el módulo «Sin marca de La Mente»: solo lo legal. */
  sinMarca?: boolean;
  /** El correo del dueño, para los datos de las personas. */
  contacto?: string | null;
  negocio?: string;
  textos?: Partial<typeof TEXTOS_SELLO>;
}

export function SelloPagina({ registro, privacidad, seguridad, terminos, sinMarca = false, contacto, negocio, textos, ...resto }: SelloPaginaProps) {
  useStyles("armazon-sello", estilos());
  const t = { ...TEXTOS_SELLO, ...textos };
  const linea = (
    <>
      Hecho con <strong>La Mente</strong> · Crea la página de tu negocio
    </>
  );
  const r = hrefDeEnlace(registro);
  const legal = (e: Enlace | undefined, texto: string) => {
    const x = hrefDeEnlace(e);
    if (!x) return null;
    return (
      <a key={texto} href={x.href} {...(x.externo ? { target: "_blank", rel: "noopener", "aria-label": `${texto} (${t.otraPestana})` } : {})}>
        {texto}
      </a>
    );
  };
  const enlacesLegales = [legal(privacidad, t.privacidad), legal(seguridad, t.seguridad), legal(terminos, t.terminos)].filter(Boolean);
  return (
    <footer {...resto} className="mk-ar-sello" data-sello-la-mente="">
      {sinMarca ? null : r ? (
        <a className="mk-ar-sello-linea" href={r.href} target="_blank" rel="noopener">
          {linea}
        </a>
      ) : (
        <span>{linea}</span>
      )}
      {contacto && (
        <p>
          {t.porTusDatos}
          {negocio ? ` en ${negocio}` : ""}, {t.escribele} <a className="mk-ar-sello-correo" href={`mailto:${contacto}`}>{contacto}</a>
        </p>
      )}
      {enlacesLegales.length > 0 && <div className="mk-ar-sello-legal">{enlacesLegales}</div>}
    </footer>
  );
}
