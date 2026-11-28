// Pedidos: el acceso a la página para armar un pedido. «boton» (y «viva», con el llamado), un botón con el aviso de
// cuándo abre; «destacado», una franja ancha para el negocio que vive de los pedidos (la invitación a un lado y el botón
// al otro; en el teléfono, uno debajo del otro). Del front: bloques/BloquePedidos.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { ACENTO, BotonBloque, EncabezadoSeccion, FUENTE_TITULO, MD, MarcaEjemplo, RADIO_BOTON, REDONDA, SOBRE_ACENTO, SUAVE, claseBloque, enlaceDe, useEstilosBloques, versionDe } from "./comun";
import { Llamado } from "./ConVida";
import { Icono, icoBolsa } from "./iconos";
import type { Enlace, PropsBloque } from "./tipos";

/** `aviso`: si el local no recibe ahora, cuándo abre. `abierto`: recibe pedidos ahora (lo dice «destacado»). */
export type DatosPedidos = { aviso?: string; abierto?: boolean };
export type EnlacesPedidos = { pedido: Enlace };
export const TEXTOS_PEDIDOS = {
  etiqueta: "PEDIDOS",
  titulo: "Haz tu pedido",
  frase: "Elige tus productos y envía tu pedido por WhatsApp.",
  boton: "Hacer pedido",
  destacadoTitulo: "Pide en línea",
  destacadoFrase: "Arma tu pedido y nos llega por WhatsApp.",
  abierto: "Abierto ahora",
  ejemplo: "Ejemplo",
};
export type PropsPedidos = PropsBloque<DatosPedidos, EnlacesPedidos, typeof TEXTOS_PEDIDOS>;

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-pedidos-aviso{margin:0;font-size:.875rem;font-weight:600;text-align:center;color:${SUAVE}}
.mk-bq-destacado{display:flex;flex-direction:column;gap:1.5rem;padding-block:.5rem}
${MD}{.mk-bq-destacado{padding-block:1rem}}
@container (min-width:40rem){.mk-bq-destacado{flex-direction:row;align-items:center;justify-content:space-between}}
.mk-bq-destacado-texto{display:flex;flex-direction:column;gap:.5rem}
.mk-bq-destacado-texto p{margin:0}
.mk-bq-destacado-ejemplo{font-size:.75rem;font-weight:600;text-transform:uppercase;letter-spacing:.025em;opacity:.8}
.mk-bq-destacado :where(h2){margin:0;font-size:1.875rem;font-weight:900;line-height:1;font-family:${FUENTE_TITULO}}
.mk-bq-destacado-frase{font-size:1rem;opacity:.9}
${MD}{.mk-bq-destacado :where(h2){font-size:3rem}.mk-bq-destacado-frase{font-size:1.125rem}}
.mk-bq-destacado-estado{display:flex;align-items:center;gap:.5rem;margin-top:.25rem!important;font-size:.875rem;font-weight:600}
.mk-bq-destacado-punto{width:.5rem;height:.5rem;border-radius:${REDONDA};background:currentColor;opacity:.5}
.mk-bq-destacado-punto[data-abierto]{opacity:1}
.mk-bq-destacado-boton{display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;gap:.5rem;padding:1rem 2rem;border-radius:${RADIO_BOTON};background:${SOBRE_ACENTO};color:${ACENTO};font-size:1.125rem;font-weight:700;text-decoration:none}
.mk-bq-destacado-boton:hover{opacity:.9;text-decoration:none}
`);

export function BloquePedidos({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsPedidos) {
  useEstilosBloques();
  useStyles("bloque-pedidos", estilos());
  const v = versionDe("pedidos", version);
  const t = { ...TEXTOS_PEDIDOS, ...textos };
  const { aviso, abierto } = datos;
  if (v === "destacado") {
    const estado = aviso ?? (abierto ? t.abierto : undefined);
    const { as: Como, props } = enlaceDe(enlaces?.pedido, ejemplo);
    return (
      <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="pedidos" version={v} amplio>
        <div className="mk-bq-destacado">
          <div className="mk-bq-destacado-texto">
            {ejemplo && <p className="mk-bq-destacado-ejemplo">{t.ejemplo}</p>}
            <h2>{t.destacadoTitulo}</h2>
            <p className="mk-bq-destacado-frase">{t.destacadoFrase}</p>
            {estado && (
              <p className="mk-bq-destacado-estado">
                <span className="mk-bq-destacado-punto" data-abierto={abierto && !aviso ? "" : undefined} aria-hidden="true" />
                <span>{estado}</span>
              </p>
            )}
          </div>
          <Como className="mk-bq-destacado-boton" data-boton="" {...props}>
            <Icono trazo={icoBolsa} tamano={20} />
            {t.boton}
          </Como>
        </div>
      </MarcoBloque>
    );
  }
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="pedidos" version={v}>
      {v === "viva" && <Llamado escena="pedidos" />}
      <div className="mk-bq-pila">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} frase={t.frase} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        <BotonBloque enlace={enlaces?.pedido} ejemplo={ejemplo} icono={<Icono trazo={icoBolsa} />}>
          {t.boton}
        </BotonBloque>
        {aviso && <p className="mk-bq-pedidos-aviso">{aviso}</p>}
      </div>
    </MarcoBloque>
  );
}
