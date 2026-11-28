// El botón fijo del teléfono: abajo de la pantalla (bajo 40rem de ancho de página), respetando el borde de la pantalla.
// Del front: PaginaNegocio.tsx (botonFijo). El pie deja su espacio (SelloPagina) para que no lo tape.
import { useStyles } from "../utils/styles";
import { ACENTO, FONDO, RADIO_BOTON, SOBRE_ACENTO } from "./comunes";
import type { Accion } from "./tipos";

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-ar-fijo{position:fixed;left:0;right:0;bottom:0;z-index:20;padding:.75rem 1rem max(.75rem,env(safe-area-inset-bottom,0px));background:linear-gradient(transparent,color-mix(in srgb,${FONDO} 92%,transparent) 35%)}
.mk-ar-fijo a,.mk-ar-fijo div{display:flex;align-items:center;justify-content:center;min-height:3rem;border-radius:${RADIO_BOTON};background:${ACENTO};color:${SOBRE_ACENTO};font-weight:700;text-decoration:none;box-shadow:0 8px 24px -8px rgba(0,0,0,.35)}
.mk-ar-fijo a:hover{opacity:.94}
@container (min-width:40rem){.mk-ar-fijo{display:none}}
`);

export function BotonFijo({ accion }: { accion: Accion }) {
  useStyles("armazon-fijo", estilos());
  return (
    <div className="mk-ar-fijo" data-boton-fijo="">
      <a href={accion.href} data-boton="fijo" {...(accion.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {accion.texto}
      </a>
    </div>
  );
}
