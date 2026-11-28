// Sellos: el acceso a la tarjeta de sellos del negocio. «boton», un botón; «tarjeta» y «viva», la tarjeta vacía que
// invita a juntar (en «viva», los sellos se estampan con SellosEstampa de motion-kit/momentos). Del front:
// bloques/BloqueSellos.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { ACENTO, BotonBloque, EncabezadoSeccion, SOBRE_ACENTO, claseBloque, enlaceDe, useEstilosBloques, versionDe, ACENTO_TEXTO } from "./comun";
import { ConVida } from "./ConVida";
import { Icono, icoDerecha, icoSello } from "./iconos";
import { TarjetaSellos } from "./TarjetaSellos";
import type { Enlace, PropsBloque } from "./tipos";

/** `semilla`: para que los sellos de «viva» no caigan igual en dos páginas (el front pasa el link del negocio). */
export type DatosSellos = { sellosPremio: number; premio: string; semilla?: string };
export type EnlacesSellos = { tarjeta: Enlace };
export const TEXTOS_SELLOS = {
  etiqueta: "SELLOS",
  titulo: "Tu tarjeta de sellos",
  /** `{n}` y `{premio}` se reemplazan. */
  frase: "Junta {n} sellos y llévate {premio}.",
  boton: "Ver mi tarjeta",
};
export type PropsSellos = PropsBloque<DatosSellos, EnlacesSellos, typeof TEXTOS_SELLOS>;

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-sellos{display:flex;flex-direction:column;gap:1rem}
.mk-bq-sellos-enlace{display:block;color:inherit;text-decoration:none}
.mk-bq-sellos-ver{display:flex;align-items:center;justify-content:center;gap:.25rem;margin:.75rem 0 0;font-weight:600;color:${ACENTO_TEXTO}}
.mk-marco[data-franja=acento] .mk-bq-sellos-ver{color:${SOBRE_ACENTO}}
`);

export function BloqueSellos({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsSellos) {
  useEstilosBloques();
  useStyles("bloque-sellos", estilos());
  const v = versionDe("sellos", version);
  const t = { ...TEXTOS_SELLOS, ...textos };
  const { sellosPremio, premio, semilla } = datos;
  const encabezado = <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} frase={t.frase.replace("{n}", String(sellosPremio)).replace("{premio}", premio)} />;
  if (v === "tarjeta" || v === "viva") {
    const tarjeta = <TarjetaSellos sellosPremio={sellosPremio} premio={premio} fondo={marco.franja === "superficie" ? "fondo" : "superficie"} />;
    const { as: Como, props } = enlaceDe(enlaces?.tarjeta, ejemplo);
    return (
      <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="sellos" version={v} amplio>
        <div className="mk-bq-sellos mk-bq-col">
          {encabezado}
          <Como className="mk-bq-sellos-enlace" {...props} aria-label={t.boton}>
            {v === "viva" ? <ConVida pieza="SellosEstampa" props={{ total: sellosPremio, llenos: 0, premio, semilla: semilla ?? "" }} respaldo={tarjeta} /> : tarjeta}
            <p className="mk-bq-sellos-ver">
              {t.boton} <Icono trazo={icoDerecha} tamano={16} />
            </p>
          </Como>
        </div>
      </MarcoBloque>
    );
  }
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="sellos" version={v}>
      <div className="mk-bq-pila">
        {encabezado}
        <BotonBloque enlace={enlaces?.tarjeta} ejemplo={ejemplo} icono={<Icono trazo={icoSello} />}>
          {t.boton}
        </BotonBloque>
      </div>
    </MarcoBloque>
  );
}
