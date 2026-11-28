// Cotizaciones: el acceso a «Pedir presupuesto» (/<slug>/cotizar). Del front: bloques/BloqueCotizaciones.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { BotonBloque, EncabezadoSeccion, MarcaEjemplo, claseBloque, useEstilosBloques, versionDe } from "./comun";
import { Llamado } from "./ConVida";
import { Icono, icoDocumento } from "./iconos";
import type { Enlace, PropsBloque } from "./tipos";

export type DatosCotizaciones = Record<string, never>;
export type EnlacesCotizaciones = { cotizar: Enlace };
export const TEXTOS_COTIZACIONES = {
  etiqueta: "PRESUPUESTOS",
  titulo: "Pedir presupuesto",
  frase: "¿Necesitas un presupuesto? Cuéntanos qué necesitas y te respondemos con un valor.",
  boton: "Pedir presupuesto",
  ejemplo: "Ejemplo",
};
export type PropsCotizaciones = PropsBloque<DatosCotizaciones, EnlacesCotizaciones, typeof TEXTOS_COTIZACIONES>;

export function BloqueCotizaciones({ version, datos: _datos, enlaces, ejemplo, textos, ...marco }: PropsCotizaciones) {
  useEstilosBloques();
  const v = versionDe("cotizaciones", version);
  const t = { ...TEXTOS_COTIZACIONES, ...textos };
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="cotizaciones" version={v}>
      {v === "viva" && <Llamado escena="cotizaciones" />}
      <div className="mk-bq-pila">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} frase={t.frase} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        <BotonBloque enlace={enlaces?.cotizar} ejemplo={ejemplo} icono={<Icono trazo={icoDocumento} />}>
          {t.boton}
        </BotonBloque>
      </div>
    </MarcoBloque>
  );
}
