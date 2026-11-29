// Registro: invita a crear una cuenta en la página (de cba, BeneficiosRegistro). Los beneficios salen de lo que la
// página tiene (sellos, agenda, pedidos…), hasta 4, y el botón «Crear mi cuenta» lleva a «Mi cuenta». Sin el enlace a la
// cuenta, no se dibuja. Plan: docs/superpowers/plans/2026-11-29-bloques-sueltos.md.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { ACENTO, BotonBloque, EncabezadoSeccion, MarcaEjemplo, claseBloque, conTextos, useEstilosBloques, versionDe } from "./comun";
import { Icono, icoCheck } from "./iconos";
import type { Enlace, PropsBloque } from "./tipos";

export type DatosRegistro = { beneficios: string[] };
export type EnlacesRegistro = { cuenta: Enlace };
export const TEXTOS_REGISTRO = { etiqueta: "TU CUENTA", titulo: "Únete", frase: "Crea tu cuenta gratis en un minuto.", boton: "Crear mi cuenta", ejemplo: "Ejemplo" };
export type PropsRegistro = PropsBloque<DatosRegistro, EnlacesRegistro, typeof TEXTOS_REGISTRO>;

import { beneficiosDeRegistro } from "./registro-beneficios";
export { beneficiosDeRegistro };

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-registro{display:flex;flex-direction:column;gap:.75rem;margin:0 0 .5rem;padding:0;list-style:none}
.mk-bq-registro li{display:flex;align-items:flex-start;gap:.625rem;overflow-wrap:anywhere}
.mk-bq-registro-check{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:1.375rem;height:1.375rem;border-radius:9999px;background:color-mix(in srgb,${ACENTO} 14%,transparent);color:inherit}
`);

export function BloqueRegistro({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsRegistro) {
  useEstilosBloques();
  useStyles("bloque-registro", estilos());
  const v = versionDe("registro", version);
  const t = conTextos(TEXTOS_REGISTRO, textos);
  if (!enlaces?.cuenta && !ejemplo) return null;
  const beneficios = (Array.isArray(datos?.beneficios) ? datos.beneficios : []).slice(0, 4);
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="registro" version={v}>
      <div className="mk-bq-pila mk-bq-col">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} frase={t.frase} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        {beneficios.length > 0 && (
          <ul className="mk-bq-registro">
            {beneficios.map((b, i) => (
              <li key={i}>
                <span className="mk-bq-registro-check" aria-hidden="true">
                  <Icono trazo={icoCheck} tamano={14} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        )}
        <BotonBloque enlace={enlaces?.cuenta} ejemplo={ejemplo} invertirEnAcento>
          {t.boton}
        </BotonBloque>
      </div>
    </MarcoBloque>
  );
}
