// El buzón: el acceso a la página para dejar un mensaje (/<slug>/buzon). Del front: bloques/BloqueBuzon.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { BotonBloque, EncabezadoSeccion, MarcaEjemplo, claseBloque, useEstilosBloques, versionDe } from "./comun";
import { Llamado } from "./ConVida";
import { Icono, icoMensaje } from "./iconos";
import type { Enlace, PropsBloque } from "./tipos";

export type DatosBuzon = Record<string, never>;
export type EnlacesBuzon = { buzon: Enlace };
export const TEXTOS_BUZON = {
  etiqueta: "BUZÓN",
  titulo: "Buzón de sugerencias",
  frase: "Cuéntanos qué te pareció. Tu mensaje llega directo al negocio.",
  boton: "Dejar un mensaje",
  ejemplo: "Ejemplo",
};
export type PropsBuzon = PropsBloque<DatosBuzon, EnlacesBuzon, typeof TEXTOS_BUZON>;

export function BloqueBuzon({ version, datos: _datos, enlaces, ejemplo, textos, ...marco }: PropsBuzon) {
  useEstilosBloques();
  const v = versionDe("buzon", version);
  const t = { ...TEXTOS_BUZON, ...textos };
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="buzon" version={v}>
      {v === "viva" && <Llamado escena="buzon" />}
      <div className="mk-bq-pila">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} frase={t.frase} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        <BotonBloque enlace={enlaces?.buzon} ejemplo={ejemplo} icono={<Icono trazo={icoMensaje} />}>
          {t.boton}
        </BotonBloque>
      </div>
    </MarcoBloque>
  );
}
