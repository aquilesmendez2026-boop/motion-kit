// «Déjanos tu reseña en Google»: abre la ventana de Google para escribirla. Sin un link válido no se dibuja. Lo usan
// ubicación y reseñas. Del front: bloques/BotonResenaGoogle.tsx.
import { useStyles } from "../utils/styles";
import { ACENTO, BORDE, RADIO_BOTON, SOBRE_ACENTO, TEXTO } from "./comun";
import { Icono, icoEstrella } from "./iconos";

import { esLinkResenaGoogle } from "./resena-google";

export { esLinkResenaGoogle };

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-resena-google{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;align-self:stretch;min-height:2.75rem;padding-inline:1.25rem;border:1px solid ${BORDE};border-radius:${RADIO_BOTON};color:${TEXTO};font-weight:600;text-decoration:none}
@media (min-width:30rem){.mk-bq-resena-google{align-self:start}}
.mk-bq-resena-google:hover{opacity:.9;text-decoration:none}
.mk-bq-resena-google[data-relleno]{border-color:transparent;background:${SOBRE_ACENTO};color:${ACENTO}}
`);

export function BotonResenaGoogle({ url, relleno = false, texto = "Déjanos tu reseña en Google" }: { url?: string; relleno?: boolean; texto?: string }) {
  useStyles("boton-resena-google", estilos());
  if (!esLinkResenaGoogle(url)) return null;
  return (
    <a className="mk-bq-resena-google" data-boton="" data-relleno={relleno ? "" : undefined} href={url} target="_blank" rel="noopener noreferrer">
      <Icono trazo={icoEstrella} tamano={16} />
      {texto}
    </a>
  );
}
