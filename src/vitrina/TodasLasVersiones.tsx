// Todas las versiones de un tipo de bloque, una debajo de otra, con su nombre y su frase, dibujadas con el tema que se
// está armando (motion-kit/vitrina, pedido del front del 29-11 para «Crear tema» del Estudio). Usa el mismo estilo que
// Pagina (TemaArmazon: el tema, la paleta o los colores propios, la letra, los radios y la capa) y corta lo heredado, así
// el tema oscuro del Estudio no se cuela. Los bloques salen con sus datos de muestra (EJEMPLOS) y sin enlaces. Cada tipo
// baja aparte, al elegirlo (precargarVitrina).
import { useEffect, useState, type CSSProperties } from "react";
import { Bloque, precargarBloques, type BloqueProps } from "../bloques/Bloque";
import { EJEMPLOS } from "../bloques/ejemplos";
import { TemaArmazon, type EstiloPagina } from "../armazon/TemaArmazon";
import { PALETAS } from "../temas/datos";
import type { DisenoPagina } from "../armazon/tipos";
import { BLOQUES } from "../diseno/datos";
import { NOMBRES_BLOQUES, NOMBRES_VERSIONES } from "../diseno/nombres";
import { useStyles } from "../utils/styles";

export interface TodasLasVersionesProps {
  /** El estilo que se está armando, como el de Pagina. */
  estilo: EstiloPagina;
  /** Los colores propios del diseño (`diseno.colores`), si los hay. */
  colores?: DisenoPagina["colores"];
  /** El tipo de bloque que se muestra; uno que no existe cae en el primero. */
  tipo?: string;
  /** Al elegir otro tipo en el selector (sin esto, el selector cambia solo lo que se muestra). */
  alCambiarTipo?: (tipo: string) => void;
  /** Sin el selector de tipo (lo pone quien la usa). */
  sinSelector?: boolean;
  /** La foto de portada de muestra (para las versiones con foto). */
  portadaUrl?: string;
  /** Versiones para marcar «NUEVA» (las que se están probando). */
  nuevas?: string[];
}

const TIPOS = Object.keys(BLOQUES);
const tipoValido = (t: string | undefined) => (t && TIPOS.includes(t) ? t : TIPOS[0]);

/** Los datos de muestra de un tipo; el contacto, con redes, para que se vea «Síguenos». */
function muestraDe(tipo: string): Record<string, unknown> {
  const m = ((EJEMPLOS as Record<string, Record<string, unknown>>)[tipo] ?? {}) as Record<string, unknown> & { datos?: object };
  if (tipo !== "contacto") return m;
  const redes = [
    { red: "instagram", url: "https://instagram.com/" },
    { red: "tiktok", url: "https://tiktok.com/" },
    { red: "youtube", url: "https://youtube.com/" },
  ];
  return { ...m, datos: { ...m.datos, redes } };
}

/** Baja los bloques de ese tipo antes de mostrarlo (o el primero, si no existe). */
export const precargarVitrina = (tipo?: string) => precargarBloques([tipoValido(tipo)]);

let css: string | undefined;
export const estilosVitrina = () =>
  (css ??= `
.mk-vitrina-barra{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;gap:.5rem 1rem;align-items:center;padding:.6rem 1rem;background:var(--mk-superficie);color:var(--mk-texto);border-bottom:1px solid var(--mk-borde)}
.mk-vitrina-barra label{display:inline-flex;gap:.5rem;align-items:center;font-weight:600}
.mk-vitrina-barra select{min-height:44px;font:inherit;padding:0 .5rem;color:var(--mk-texto);background:var(--mk-fondo);border:1px solid var(--mk-borde);border-radius:8px}
.mk-vitrina-cabeza{padding:1rem 1rem .5rem;color:var(--mk-texto);background:var(--mk-superficie);border-top:3px solid var(--mk-acento)}
.mk-vitrina-numero{margin:0;font-size:.75rem;opacity:.75}
.mk-vitrina-nombre{margin:.15rem 0 0;font-size:1.05rem;font-weight:700}
.mk-vitrina-frase{margin:.1rem 0 0;opacity:.8}
.mk-vitrina-nueva{margin-inline-start:.5rem;padding:0 .5rem;border-radius:999px;background:var(--mk-acento);color:var(--mk-sobre-acento);font-weight:700}`);

export function TodasLasVersiones({ estilo, colores, tipo: tipoDado, alCambiarTipo, sinSelector = false, portadaUrl, nuevas = [] }: TodasLasVersionesProps) {
  useStyles("vitrina", estilosVitrina());
  // Con alCambiarTipo, el tipo lo lleva quien la usa; sin él, la vitrina lleva el suyo (y sigue a `tipo` si cambia).
  const [propio, setPropio] = useState(tipoValido(tipoDado));
  useEffect(() => setPropio(tipoValido(tipoDado)), [tipoDado]);
  const tipo = alCambiarTipo ? tipoValido(tipoDado) : propio;
  const [, setCargado] = useState(0);
  useEffect(() => {
    let vigente = true;
    precargarVitrina(tipo).then(() => vigente && setCargado((n) => n + 1));
    return () => {
      vigente = false;
    };
  }, [tipo]);
  const versiones = [...(BLOQUES as unknown as Record<string, string[]>)[tipo]];
  const nombres = (NOMBRES_VERSIONES as unknown as Record<string, Record<string, { nombre: string; frase: string }>>)[tipo] ?? {};
  const muestra = muestraDe(tipo);
  const elegir = (t: string) => (alCambiarTipo ? alCambiarTipo(t) : setPropio(t));
  // Sin paleta, un tema sin colores propios toma la suya por defecto (si no, la vitrina saldría en blanco).
  const paleta = estilo.paleta ?? (estilo.tema.colores ? undefined : PALETAS.find((p) => p.id === estilo.tema.paleta));
  const estiloFinal = paleta ? { ...estilo, paleta } : estilo;
  return (
    <TemaArmazon estilo={estiloFinal} colores={colores} data-vitrina-tipo={tipo} style={{ minHeight: "auto" } as CSSProperties}>
      {!sinSelector && (
        <div className="mk-vitrina-barra">
          <label>
            Bloque
            <select value={tipo} onChange={(e) => elegir(e.target.value)}>
              {TIPOS.map((t) => (
                <option key={t} value={t}>
                  {(NOMBRES_BLOQUES as Record<string, string>)[t] ?? t}
                </option>
              ))}
            </select>
          </label>
          <span>{versiones.length} versiones</span>
        </div>
      )}
      {versiones.map((v, i) => (
        <section key={v} data-vitrina-version={v}>
          <div className="mk-vitrina-cabeza">
            <p className="mk-vitrina-numero">
              {i + 1} de {versiones.length} · {v}
              {nuevas.includes(v) && <span className="mk-vitrina-nueva">NUEVA</span>}
            </p>
            <p className="mk-vitrina-nombre">{nombres[v]?.nombre ?? v}</p>
            {nombres[v]?.frase && <p className="mk-vitrina-frase">{nombres[v].frase}</p>}
          </div>
          <Bloque {...({ ...muestra, tipo, version: v, franja: "fondo", ejemplo: true, ...(portadaUrl ? { portadaUrl } : {}) } as unknown as BloqueProps)} />
        </section>
      ))}
    </TemaArmazon>
  );
}
