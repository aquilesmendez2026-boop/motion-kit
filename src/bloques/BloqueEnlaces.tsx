// Los enlaces: una columna de botones grandes, uno por enlace, con el título y la red escrita en chico (sin logos de
// marcas). Sin enlaces, no se dibuja. «Viva»: EnlacesDomino de motion-kit/momentos. Del front: bloques/BloqueEnlaces.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { BORDE, FONDO, RADIO_BOTON, SUAVE, SUPERFICIE, claseBloque, enlaceDe, useEstilosBloques, versionDe } from "./comun";
import { ConVida } from "./ConVida";
import type { PropsBloque } from "./tipos";

/** Un enlace activo, como llega de lo público del núcleo. */
export type EnlaceBloque = { enlaceId: string; red: string; titulo: string; url: string };
export type DatosEnlaces = { enlaces: EnlaceBloque[] };
export type PropsEnlaces = PropsBloque<DatosEnlaces, Record<string, never>, { etiqueta: string }>;

/** El nombre de cada red, escrito. */
const NOMBRES: Record<string, string> = {
  youtube: "YouTube", spotify: "Spotify", twitch: "Twitch", tiktok: "TikTok", kick: "Kick", instagram: "Instagram", facebook: "Facebook",
  x: "X", threads: "Threads", apple_podcasts: "Apple Podcasts", soundcloud: "SoundCloud", linkedin: "LinkedIn", whatsapp: "WhatsApp",
};
export const nombreDeRed = (red: string) => NOMBRES[red] ?? "";

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-enlaces{display:flex;flex-direction:column;align-items:stretch;gap:.75rem;width:100%;max-width:28rem;margin-inline:auto}
.mk-bq-enlace{display:block;padding:.75rem 1.25rem;border:1px solid ${BORDE};border-radius:${RADIO_BOTON};background:${SUPERFICIE};color:inherit;text-align:center;text-decoration:none}
.mk-marco[data-franja=superficie] .mk-bq-enlace{background:${FONDO}}
.mk-bq-enlace:hover{opacity:.9;text-decoration:none}
.mk-bq-enlace-titulo{margin:0;font-weight:700;overflow-wrap:anywhere}
.mk-bq-enlace-red{margin:0;font-size:.75rem;color:${SUAVE}}
`);

export function BloqueEnlaces({ version, datos, enlaces: _e, ejemplo, textos, ...marco }: PropsEnlaces) {
  useEstilosBloques();
  useStyles("bloque-enlaces", estilos());
  const lista = datos.enlaces ?? [];
  if (lista.length === 0) return null;
  const v = versionDe("enlaces", version);
  const deSiempre = (
    <div className="mk-bq-enlaces" aria-label={textos?.etiqueta ?? "Enlaces"}>
      {lista.map((e) => {
        const red = nombreDeRed(e.red);
        const { as: Como, props } = enlaceDe({ href: e.url, nuevaPestana: true }, ejemplo);
        return (
          <Como key={e.enlaceId} className="mk-bq-enlace" data-boton="" {...props}>
            <p className="mk-bq-enlace-titulo">{e.titulo}</p>
            {red && <p className="mk-bq-enlace-red">{red}</p>}
          </Como>
        );
      })}
    </div>
  );
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="enlaces" version={v}>
      {v === "viva" ? <ConVida pieza="EnlacesDomino" props={{ enlaces: lista.map(({ titulo, red, url }) => ({ titulo, red, url })) }} respaldo={deSiempre} /> : deSiempre}
    </MarcoBloque>
  );
}
