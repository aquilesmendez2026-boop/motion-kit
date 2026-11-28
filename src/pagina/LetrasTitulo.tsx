// El texto de un título con las letras del bloque (el `LetrasNombre` del front de La Mente): cada letra en su `span`
// para que el marco las mueva (suben, máquina, onda, brillo, neón, falla) o las dibuje (contorno, sombra, degradado).
// Va dentro del h1 o h2 de un bloque con MarcoBloque; el lector oye el texto entero una vez.
import type { CSSProperties, ReactNode } from "react";
import { valorDe } from "../diseno";
import { useStyles } from "../utils/styles";
import { ACENTO, estilosLetras } from "./marco-css";

const SOLO_LECTOR: CSSProperties = { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" };

function Letras({ palabras, acento }: { palabras: string[]; acento: boolean }) {
  let i = 0;
  return (
    <>
      {palabras.map((p, k) => {
        const ultima = acento && k === palabras.length - 1 && palabras.length > 1;
        return (
          <span key={`${k}-${p}`}>
            {k > 0 && " "}
            <span data-palabra="" data-acento={ultima ? "" : undefined} style={{ whiteSpace: "nowrap", ...(ultima ? { color: ACENTO } : {}) }}>
              {[...p].map((c) => {
                const n = i++;
                return (
                  <span key={n} data-letra="" data-falla={n === 1 ? "" : undefined} style={{ "--i": n } as CSSProperties}>
                    {c}
                  </span>
                );
              })}
            </span>
          </span>
        );
      })}
    </>
  );
}

export interface LetrasTituloProps {
  texto: string;
  /** Las letras del bloque (su ajuste `letras`); sin ellas o `ninguno`, el texto tal cual. */
  letras?: string;
  /** La última palabra en el color del acento (si hay más de una). */
  acento?: boolean;
}

export function LetrasTitulo({ texto, letras: pedidas, acento = true }: LetrasTituloProps): ReactNode {
  useStyles("marco-letras", estilosLetras());
  const letras = valorDe("letras", pedidas);
  const palabras = texto.trim().split(/\s+/).filter(Boolean);
  if (!letras || letras === "ninguno") {
    const ultima = acento && palabras.length > 1 ? palabras[palabras.length - 1] : undefined;
    return (
      <>
        {ultima ? palabras.slice(0, -1).join(" ") : palabras.join(" ")}
        {ultima && (
          <>
            {" "}
            <span data-acento="" style={{ color: ACENTO }}>
              {ultima}
            </span>
          </>
        )}
      </>
    );
  }
  const copia = <Letras palabras={palabras} acento={acento} />;
  return (
    <>
      <span style={SOLO_LECTOR}>{texto}</span>
      <span data-letras-texto="" aria-hidden="true">
        {copia}
        {letras === "maquina" && <span data-cursor="" />}
      </span>
      {letras === "brillo" && (
        <span data-ventana="" aria-hidden="true">
          <span data-ventana-texto="">{copia}</span>
        </span>
      )}
      {letras === "falla" && (
        <>
          <span data-copia="a" aria-hidden="true">
            {copia}
          </span>
          <span data-copia="b" aria-hidden="true">
            {copia}
          </span>
        </>
      )}
    </>
  );
}
