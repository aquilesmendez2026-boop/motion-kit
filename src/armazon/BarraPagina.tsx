// La barra de arriba de la página: el logo, el nombre, los enlaces a las secciones, «Mi cuenta» y el botón destacado.
// Desde 40rem de ancho de página van todos los enlaces; en el teléfono, un botón abre el menú con las secciones (nuevo:
// en el front, bajo 40rem no había cómo llegar a ellas). Del front: BarraNegocio.tsx.
import { useEffect, useId, useRef, useState, type HTMLAttributes } from "react";
import { useStyles } from "../utils/styles";
import { ACENTO, BORDE, FONDO, FUENTE_TITULO, RADIO_BOTON, REDONDA, SOBRE_ACENTO, SUAVE, TEXTO, hrefDeEnlace } from "./comunes";
import type { Accion, EnlaceBarra } from "./tipos";
import type { Enlace } from "../bloques/tipos";

export const TEXTOS_BARRA = { secciones: "Secciones", menu: "Menú", cuenta: "Mi cuenta" };
const MARGEN = "clamp(1.5rem,5cqi,5rem)";
const TRAZO_MENU = "<line x1='4' x2='20' y1='12' y2='12'/><line x1='4' x2='20' y1='6' y2='6'/><line x1='4' x2='20' y1='18' y2='18'/>";

let css: string | undefined;
export const estilosBarra = () =>
  (css ??= `
.mk-ar-barra{position:relative;z-index:10;box-sizing:border-box;width:100%;padding:.75rem ${MARGEN};border-bottom:1px solid ${BORDE};background:${FONDO};color:${TEXTO};font-family:var(--mk-fuente-texto)}
.mk-ar-barra[data-fija=true]{position:sticky;top:0}
.mk-ar-barra-fila{display:flex;align-items:center;justify-content:space-between;gap:1rem}
.mk-ar-barra-marca{display:flex;align-items:center;gap:.75rem;min-width:0}
.mk-ar-barra-marca img{display:block;flex-shrink:0;width:2rem;height:2rem;border-radius:${REDONDA};object-fit:cover;background:#fff}
.mk-ar-barra-nombre{margin:0;overflow:hidden;font-weight:700;white-space:nowrap;text-overflow:ellipsis;font-family:${FUENTE_TITULO}}
.mk-ar-barra-lado{display:flex;align-items:center;gap:1.25rem}
.mk-ar-nav{display:none;gap:1.25rem}
.mk-ar-nav a,.mk-ar-cuenta{display:inline-flex;align-items:center;padding-block:11.5px;margin-block:-11.5px;font-size:.875rem;color:${SUAVE};text-decoration:none}
.mk-ar-nav a:hover,.mk-ar-cuenta:hover{text-decoration:underline}
.mk-ar-cuenta{font-weight:600;white-space:nowrap;color:${TEXTO}}
/* El enlace da los 44 px de toque (transparente); la píldora de adentro se ve como en el front (33 px). */
.mk-ar-destacado{display:inline-flex;padding-block:5.5px;margin-block:-5.5px;color:${SOBRE_ACENTO};text-decoration:none}
.mk-ar-destacado>span{display:inline-flex;align-items:center;padding:.375rem 1rem;border-radius:${RADIO_BOTON};background:${ACENTO};color:${SOBRE_ACENTO};font-size:.875rem;font-weight:600;white-space:nowrap}
.mk-ar-menu-boton{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:44px;height:44px;margin-block:-5.5px;padding:0;border:0;border-radius:9999px;background:transparent;color:${TEXTO};cursor:pointer}
.mk-ar-menu{position:absolute;top:100%;left:0;right:0;border-bottom:1px solid ${BORDE};background:${FONDO};box-shadow:0 12px 24px -12px rgba(0,0,0,.25)}
.mk-ar-menu[hidden]{display:none}
.mk-ar-menu ul{margin:0;padding:.25rem 0;list-style:none}
.mk-ar-menu a{display:flex;align-items:center;min-height:44px;padding:0 ${MARGEN};color:${TEXTO};font-weight:600;text-decoration:none}
@container (min-width:40rem){.mk-ar-nav{display:flex}.mk-ar-menu-boton,.mk-ar-menu{display:none!important}}
/* En el teléfono, con menú, «Mi cuenta» va dentro del menú: así el nombre del negocio no se corta a una letra. */
@container (max-width:39.99rem){.mk-ar-barra[data-con-menu] .mk-ar-cuenta{display:none}.mk-ar-barra-lado{gap:.75rem}}
`);

export interface BarraPaginaProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  nombre: string;
  logoUrl?: string;
  enlaces: EnlaceBarra[];
  destacado?: Accion;
  cuenta?: Enlace;
  /** Queda fija arriba al bajar (la página pública); en la vista previa del panel, no. */
  fija: boolean;
  textos?: Partial<typeof TEXTOS_BARRA>;
}

const externos = (externo?: boolean) => (externo ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function BarraPagina({ nombre, logoUrl, enlaces, destacado, cuenta, fija, textos, ...resto }: BarraPaginaProps) {
  useStyles("armazon-barra", estilosBarra());
  const t = { ...TEXTOS_BARRA, ...textos };
  const id = useId();
  const [abierto, setAbierto] = useState(false);
  const raiz = useRef<HTMLElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!abierto) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    const afuera = (e: PointerEvent) => {
      if (!raiz.current?.contains(e.target as Node)) setAbierto(false);
    };
    document.addEventListener("keydown", tecla);
    document.addEventListener("pointerdown", afuera);
    return () => {
      document.removeEventListener("keydown", tecla);
      document.removeEventListener("pointerdown", afuera);
    };
  }, [abierto]);
  const c = hrefDeEnlace(cuenta);
  return (
    <header {...resto} ref={raiz} className="mk-ar-barra" data-barra="" data-fija={fija ? "true" : "false"} data-con-menu={enlaces.length > 0 ? "" : undefined}>
      <div className="mk-ar-barra-fila">
        <div className="mk-ar-barra-marca">
          {logoUrl && <img src={logoUrl} alt="" />}
          <p className="mk-ar-barra-nombre">{nombre}</p>
        </div>
        <div className="mk-ar-barra-lado">
          {enlaces.length > 0 && (
            <nav className="mk-ar-nav" aria-label={t.secciones}>
              {enlaces.map((e) => (
                <a key={e.href} href={e.href} {...externos(e.externo)}>
                  {e.texto}
                </a>
              ))}
            </nav>
          )}
          {c && (
            <a className="mk-ar-cuenta" href={c.href} {...externos(c.externo)}>
              {t.cuenta}
            </a>
          )}
          {destacado && (
            <a className="mk-ar-destacado" href={destacado.href} {...externos(destacado.externo)}>
              <span data-boton="">{destacado.texto}</span>
            </a>
          )}
          {enlaces.length > 0 && (
            <button ref={boton} type="button" className="mk-ar-menu-boton" aria-expanded={abierto} aria-controls={id} aria-label={t.menu} onClick={() => setAbierto((a) => !a)}>
              <svg aria-hidden="true" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" dangerouslySetInnerHTML={{ __html: TRAZO_MENU }} />
            </button>
          )}
        </div>
      </div>
      {enlaces.length > 0 && (
        <div id={id} className="mk-ar-menu" data-menu="" hidden={!abierto}>
          <ul>
            {enlaces.map((e) => (
              <li key={e.href}>
                <a href={e.href} {...externos(e.externo)} onClick={() => setAbierto(false)}>
                  {e.texto}
                </a>
              </li>
            ))}
            {c && (
              <li>
                <a href={c.href} {...externos(c.externo)} onClick={() => setAbierto(false)}>
                  {t.cuenta}
                </a>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
