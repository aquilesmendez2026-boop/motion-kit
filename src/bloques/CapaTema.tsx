// La capa de efectos de cada tema, detrás de la portada (el encabezado): solo CSS, decorativa (aria-hidden) y quieta con
// movimiento reducido. El clásico no lleva (tiene su brillo). Del front: bloques/CapaTema.tsx.
import type { CSSProperties, ReactNode } from "react";
import { useStyles } from "../utils/styles";
import { ACENTO, FONDO, FUENTE_TITULO, SUPERFICIE, TEXTO } from "./comun";
import { estilosCapaTema } from "./capa-css";

export const TEMAS_CON_CAPA = ["papel", "rock", "rustico", "neon", "mano", "retro", "bruto", "deco", "andino", "peruano", "hamburgueseria"] as const;

const abs = (s: CSSProperties): CSSProperties => ({ position: "absolute", pointerEvents: "none", ...s });
const mezcla = (pct: number, con = "transparent") => `color-mix(in srgb,${ACENTO} ${pct}%,${con})`;
const GRANO =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='g'%3E%3CfeTurbulence baseFrequency='.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23g)' opacity='.3'/%3E%3C/svg%3E\")";

/** El tejido de andino y peruano: 28 px más ancho a la izquierda, para correrse una vuelta entera con translate. */
const tejido = (alto: string): CSSProperties =>
  abs({
    left: "-28px",
    right: 0,
    bottom: 0,
    height: alto,
    background: `linear-gradient(135deg,${ACENTO} 25%,transparent 25%) 14px 0/28px 28px,linear-gradient(225deg,${ACENTO} 25%,transparent 25%) 14px 0/28px 28px,linear-gradient(315deg,${TEXTO} 25%,transparent 25%) 28px 0/28px 28px,linear-gradient(45deg,${TEXTO} 25%,${SUPERFICIE} 25%) 28px 0/28px 28px`,
    animation: "mk-capa-teje 5s linear infinite",
  });

function Contenido({ tema, nombre }: { tema: string; nombre: string }): ReactNode {
  switch (tema) {
    case "papel":
      return <span style={abs({ inset: 0, opacity: 0.35, backgroundImage: GRANO })} />;
    case "rock": {
      // Dos capas: la quieta, igual a la del front (con movimiento reducido), y la que baja con translate (340 px más
      // alta, con el dibujo del tamaño de la caja quieta). Así solo se anima translate y, quieta, se ve igual.
      const base: CSSProperties = { right: "-10%", width: "55%", opacity: 0.18, transform: "skewX(-8deg)" };
      const rayas = `repeating-linear-gradient(-55deg,${ACENTO} 0 14px,transparent 14px 34px)`;
      return (
        <>
          <span className="mk-capa-quieta" style={abs({ ...base, top: "-20%", height: "140%", background: rayas })} />
          <span
            className="mk-capa-mueve"
            style={abs({ ...base, top: "calc(-20% - 340px)", height: "calc(140% + 340px)", background: `${rayas} 0 340px/100% calc(100% - 340px)`, transformOrigin: "50% calc(50% + 170px)", animation: "mk-capa-rayas 10s linear infinite" })}
          />
        </>
      );
    }
    case "rustico":
      return (
        <span
          style={abs({
            display: "grid",
            placeItems: "center",
            right: "6%",
            top: "12%",
            width: "7rem",
            aspectRatio: "1",
            borderRadius: "50%",
            border: `3px dashed ${ACENTO}`,
            color: ACENTO,
            font: `700 0.8rem ${FUENTE_TITULO}`,
            textAlign: "center",
            opacity: 0.8,
            animation: "mk-capa-gira 24s linear infinite",
          })}
        >
          HECHO
          <br />
          EN CASA
        </span>
      );
    case "neon":
      return <span style={abs({ inset: "-30% 10% auto", height: "80%", background: `radial-gradient(ellipse at 50% 30%,${mezcla(30)},transparent 70%)` })} />;
    case "mano":
      return (
        <svg viewBox="0 0 360 30" style={abs({ left: "clamp(1.5rem,5cqi,5rem)", bottom: "1.2rem", width: "min(22rem,70%)", height: "1.6rem", transformOrigin: "0 50%", animation: "mk-capa-traza 3.2s ease-out infinite" })}>
          <path d="M6 20 C 70 4, 130 28, 200 14 S 310 8, 354 18" style={{ fill: "none", stroke: ACENTO, strokeWidth: 5, strokeLinecap: "round" }} />
        </svg>
      );
    case "retro":
      return (
        <span
          style={abs({
            right: "-18%",
            top: "-45%",
            width: "70%",
            aspectRatio: "1",
            borderRadius: "50%",
            background: `repeating-conic-gradient(${mezcla(28, FONDO)} 0 10deg,transparent 10deg 20deg)`,
            animation: "mk-capa-gira 40s linear infinite",
          })}
        />
      );
    case "bruto": {
      const texto = Array.from({ length: 6 }, () => nombre.toUpperCase()).join(" ✦ ");
      return (
        <div aria-hidden="true" style={abs({ left: 0, right: 0, bottom: 0, background: TEXTO, color: FONDO, font: `400 0.95rem ${FUENTE_TITULO}`, whiteSpace: "nowrap", overflow: "hidden", paddingBlock: "0.45rem" })}>
          <span style={{ display: "inline-block", animation: "mk-capa-cinta 16s linear infinite" }}>
            {texto} ✦ {texto} ✦
          </span>
        </div>
      );
    }
    case "deco":
      return (
        <svg viewBox="0 0 800 420" preserveAspectRatio="none" style={abs({ inset: 0, width: "100%", height: "100%", animation: "mk-capa-aparece 12s ease-in-out infinite alternate" })}>
          <path d="M400 30 L520 210 L400 390 L280 210 Z M400 30 V390 M120 210 H680 M260 50 L400 210 L540 50 M260 370 L400 210 L540 370" style={{ fill: "none", stroke: mezcla(55), strokeWidth: 1.2 }} />
        </svg>
      );
    case "andino":
    case "peruano":
      return <span style={tejido(tema === "andino" ? "2.6rem" : "1.6rem")} />;
    case "hamburgueseria":
      return (
        <>
          {[
            [12, 18, 0],
            [78, 12, 0.6],
            [88, 64, 1.2],
            [22, 74, 1.8],
            [55, 8, 2.4],
          ].map(([x, y, d]) => (
            <span key={`${x}-${y}`} style={abs({ left: `${x}%`, top: `${y}%`, width: "0.9rem", height: "0.5rem", borderRadius: "50%", background: mezcla(55, FONDO), rotate: `${x * 3}deg`, animation: `mk-capa-sesamo 4s ease-in-out ${d}s infinite` })} />
          ))}
        </>
      );
    default:
      return null;
  }
}

/** La capa del tema para la portada; el clásico (y un tema sin capa) no lleva. */
export function CapaTema({ tema, nombre }: { tema: string; nombre: string }) {
  useStyles("capa-tema", estilosCapaTema());
  const contenido = Contenido({ tema, nombre });
  if (!contenido) return null;
  return (
    <div data-capa={tema} aria-hidden="true" style={abs({ inset: 0 })}>
      {contenido}
    </div>
  );
}
