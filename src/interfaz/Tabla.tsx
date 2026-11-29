// Una tabla simple del panel (la Table de Chakra que usaba el Estudio): título, encabezados de columna, la primera
// columna como encabezado de fila y, si no cabe en el teléfono, su propio desplazamiento (enfocable, con nombre). Sin
// filas, un texto. Ver «Piezas del Estudio» en docs/CATALOGO.md.
import { useId, type ReactNode } from "react";
import { useStyles } from "../utils/styles";
import { c, f } from "./tema";

export type ColumnaTabla = { id: string; titulo: ReactNode; alinear?: "inicio" | "fin" };
export type FilaTabla = { id: string; celdas: Record<string, ReactNode> };

export interface TablaProps {
  /** El título de la tabla (su `caption`). */
  titulo: ReactNode;
  /** Ocultar el título a la vista (sigue para el lector). */
  tituloOculto?: boolean;
  columnas: ColumnaTabla[];
  filas: FilaTabla[];
  /** Lo que se ve sin filas. */
  vacio?: ReactNode;
  className?: string;
}

const T = c("texto");
let css: string | undefined;
export const estilosTabla = () =>
  (css ??= `
.mk-tabla-caja{max-width:100%;overflow-x:auto;border:1px solid ${c("borde")};border-radius:${f("radioTarjeta", "12px")};background:${c("superficie")}}
.mk-tabla-caja:focus-visible{outline:2px solid ${c("acento")};outline-offset:2px}
.mk-tabla{width:100%;border-collapse:collapse;color:${T};font-size:.92rem}
.mk-tabla caption{padding:10px 12px;text-align:start;font-weight:700}
.mk-tabla caption[data-oculto]{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.mk-tabla :is(th,td){overflow-wrap:normal;padding:10px 12px;text-align:start;vertical-align:top;border-top:1px solid ${c("borde")}}
.mk-tabla thead th{border-top:0;font-size:.8rem;font-weight:700;letter-spacing:.02em;color:${c("suave")};white-space:nowrap}
.mk-tabla tbody th{font-weight:600}
.mk-tabla [data-alinear=fin]{text-align:end;font-variant-numeric:tabular-nums}
.mk-tabla .mk-pastilla{white-space:nowrap;overflow-wrap:normal}
.mk-tabla-vacia{color:${c("suave")};text-align:center}`);

export function Tabla({ titulo, tituloOculto = false, columnas, filas, vacio = "Sin datos.", className }: TablaProps) {
  useStyles("tabla", estilosTabla());
  const id = `mk-tabla-${useId().replace(/:/g, "")}`;
  return (
    <div role="region" aria-labelledby={id} tabIndex={0} className={className ? `mk-tabla-caja ${className}` : "mk-tabla-caja"}>
      <table className="mk-tabla">
        <caption id={id} data-oculto={tituloOculto ? "" : undefined}>
          {titulo}
        </caption>
        <thead>
          <tr>
            {columnas.map((col) => (
              <th key={col.id} scope="col" data-alinear={col.alinear}>
                {col.titulo}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.length === 0 ? (
            <tr>
              <td colSpan={Math.max(1, columnas.length)} className="mk-tabla-vacia">
                {vacio}
              </td>
            </tr>
          ) : (
            filas.map((fila) => (
              <tr key={fila.id}>
                {columnas.map((col, i) =>
                  i === 0 ? (
                    <th key={col.id} scope="row" data-alinear={col.alinear}>
                      {fila.celdas[col.id]}
                    </th>
                  ) : (
                    <td key={col.id} data-alinear={col.alinear}>
                      {fila.celdas[col.id]}
                    </td>
                  ),
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
