// En vivo: mientras el negocio transmite, el video incrustado (YouTube sin cookies, Twitch o Kick; carga perezosa, sin
// reproducir solo y sin chat), su título y «Abrir en <plataforma>»; si no se puede incrustar, solo el botón. Sin
// transmisión y con una próxima, la tarjeta con su título y la cuenta regresiva. Sin nada, no se dibuja. Los datos
// vienen del negocio (Pagina los pasa). Diseño: docs/superpowers/specs/2026-11-29-en-vivo-design.md.
import { useEffect, useState } from "react";
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { BotonBloque, FUENTE_TITULO, claseBloque, conTextos, esquina, useEstilosBloques, versionDe } from "./comun";
import { CuentaRegresiva, PildoraVivo } from "./CuentaRegresiva";
import { NOMBRE_PLATAFORMA, incrustable, proximaVigente, urlWeb, type EnVivo, type Proxima } from "./envivo";
import type { PropsBloque } from "./tipos";

export type DatosEnVivo = { envivo?: EnVivo; proxima?: Proxima };
export const TEXTOS_ENVIVO = { etiquetaVivo: "EN VIVO", etiquetaProxima: "PRÓXIMA TRANSMISIÓN", abrir: "Abrir en", ahora: "Transmitiendo ahora", video: "La transmisión en" };
export type PropsEnVivo = PropsBloque<DatosEnVivo, Record<string, never>, typeof TEXTOS_ENVIVO> & {
  /** El reloj (por defecto Date.now): la demo y las pruebas lo fijan. */
  ahora?: () => number;
  /** El dominio de la página (Twitch lo pide); por defecto, el de `location`, leído al montarse. */
  host?: string;
};

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-vivo{display:flex;flex-direction:column;align-items:center;gap:1rem;width:100%;max-width:56rem;margin:0 auto;text-align:center}
.mk-bq-vivo-titulo{margin:0;font-size:1.5rem;font-weight:800;line-height:1.15;overflow-wrap:anywhere;font-family:${FUENTE_TITULO}}
.mk-bq-vivo-video{width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:${esquina("2xl", "1rem")};background:#000}
.mk-bq-vivo-video iframe{display:block;width:100%;height:100%;border:0}
.mk-bq-vivo-proxima{display:flex;flex-direction:column;align-items:center;gap:1rem;width:100%;max-width:32rem;box-sizing:border-box;padding:1.75rem 1.25rem}
`);

export function BloqueEnVivo({ version, datos, enlaces: _e, ejemplo, textos, ahora = Date.now, host, ...marco }: PropsEnVivo) {
  useEstilosBloques();
  useStyles("bloque-envivo", estilos());
  const [dominio, setDominio] = useState(host ?? "");
  useEffect(() => {
    if (!host && typeof location !== "undefined") setDominio(location.hostname);
  }, [host]);
  const v = versionDe("envivo", version);
  const t = conTextos(TEXTOS_ENVIVO, textos);
  const vivo = datos.envivo;
  const proxima = vivo ? undefined : proximaVigente(datos.proxima, ahora());
  if (!vivo && !proxima) return null;
  const src = vivo && incrustable(vivo, host ?? dominio);
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="envivo" version={v} amplio>
      <div className="mk-bq-vivo">
        {vivo ? (
          <>
            <PildoraVivo texto={t.etiquetaVivo} vivo />
            <h2 className="mk-bq-vivo-titulo">{vivo.titulo || t.ahora}</h2>
            {src && (
              <div className="mk-bq-vivo-video">
                <iframe
                  src={src}
                  title={`${t.video} ${NOMBRE_PLATAFORMA[vivo.plataforma]}`}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            )}
            {urlWeb(vivo.url) && (
              <BotonBloque enlace={{ href: vivo.url, nuevaPestana: true }} ejemplo={ejemplo}>
                {`${t.abrir} ${NOMBRE_PLATAFORMA[vivo.plataforma]}`}
              </BotonBloque>
            )}
          </>
        ) : (
          proxima && (
            <div className="mk-bq-tarjeta mk-bq-vivo-proxima" data-tarjeta="">
              <PildoraVivo texto={t.etiquetaProxima} />
              <h2 className="mk-bq-vivo-titulo">{proxima.titulo}</h2>
              <CuentaRegresiva inicio={proxima.inicio} ahora={ahora} />
            </div>
          )
        )}
      </div>
    </MarcoBloque>
  );
}
