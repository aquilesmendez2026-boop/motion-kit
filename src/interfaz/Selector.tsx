// Un selector del panel: un `select` nativo con su etiqueta, su ayuda y su error accesibles (los de `Campo`). Junta
// las copias a mano de «selector» del front de La Mente. El aspecto del control lo da `Campo` (fase 3, tarea 4).
import type { ReactNode, SelectHTMLAttributes } from "react";
import { useStyles } from "../utils/styles";
import { Campo } from "./Campo";

let css: string | undefined;
const estilos = () => (css ??= `.mk-selector{font:inherit;padding:0 2.25rem 0 .75rem}`);

export interface SelectorProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> {
  etiqueta: ReactNode;
  ayuda?: ReactNode;
  error?: string;
  /** Un id propio para el `select` (y su etiqueta); sin él, uno único. */
  id?: string;
  /** «chico», para el inspector del Estudio. */
  tamano?: "normal" | "chico";
  /** Las opciones (`<option>`). */
  children: ReactNode;
}

export function Selector({ etiqueta, ayuda, error, className, id, tamano, children, ...resto }: SelectorProps) {
  useStyles("selector", estilos());
  return (
    <Campo etiqueta={etiqueta} ayuda={ayuda} error={error} className={className} id={id} tamano={tamano}>
      {(a11y) => (
        <select {...resto} {...a11y} className="mk-selector">
          {children}
        </select>
      )}
    </Campo>
  );
}
