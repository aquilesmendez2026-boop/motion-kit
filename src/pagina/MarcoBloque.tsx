// El marco de cada bloque de la página (fase 4 de «Un solo motor»): una franja de lado a lado con su fondo, su corte,
// su dibujo, su aire, su ancho, su alto, su alineación y su entrada. Es el `Marco` de `@la-mente/ui` (bloques/comun.tsx)
// sin Chakra; quien lo usa pone el contenido adentro. Los ajustes salen del catálogo (src/diseno): un valor que no está
// en él se ignora, así un diseño guardado nunca se rompe.
import { Suspense, lazy, useEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { valorDe, type Alineacion, type Alto, type Ancho, type Corte, type Efecto, type Entrada, type Espacio, type Fondo, type Letras, type Tarjetas } from "../diseno";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useStyles } from "../utils/styles";
import { ACENTO, FONDO, SUPERFICIE, estilosMarco } from "./marco-css";

/** `foto`: la foto de portada de fondo, con un velo del color de fondo; sin foto de portada, queda como `fondo`. */
export type Franja = "fondo" | "superficie" | "acento" | "foto";
export type Aire = "compacto" | "normal" | "amplio";

/** Los ajustes del bloque como se guardan (los valores desconocidos se ignoran). `dibujo`: un fondo con dibujo. */
export interface AjustesMarco {
  corte?: Corte | string;
  entrada?: Entrada | string;
  alineacion?: Alineacion | string;
  ancho?: Ancho | string;
  tarjetas?: Tarjetas | string;
  espacio?: Espacio | string;
  efecto?: Efecto | string;
  alto?: Alto | string;
  letras?: Letras | string;
  dibujo?: Fondo | string;
}

export interface MarcoBloqueProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  tipo: string;
  version: string;
  franja: Franja;
  ajustes?: AjustesMarco;
  /** El aire de la página (la marca); el `espacio` del bloque y `aireFijo` mandan sobre él. */
  aire?: Aire;
  aireFijo?: Aire;
  portadaUrl?: string;
  /** El ancho de las versiones nuevas (a todo el ancho); las clásicas van en la columna de 30rem. */
  amplio?: boolean;
  /** Un brillo suave del acento arriba (la portada). */
  brillo?: boolean;
  /** La capa de efectos del tema, detrás del contenido. */
  capa?: ReactNode;
  /** Sin espacio abajo (la portada «banda»). */
  pegadoAbajo?: boolean;
  /** Una franja fina (la cinta). */
  delgado?: boolean;
  children: ReactNode;
}

/** La capa de movimiento, perezosa: un bloque sin efecto no la trae. */
const EfectoMarco = /* @__PURE__ */ lazy(() => import("./EfectoMarco"));
/** Los efectos que van en una capa (los demás mueven el contenido con CSS). */
const CON_CAPA = new Set(["destellos", "barrido", "aurora", "rayos", "foco"]);

const COLOR: Record<Franja, string> = { fondo: FONDO, superficie: SUPERFICIE, acento: ACENTO, foto: FONDO };
const rasgado = () => `M0 40 ${Array.from({ length: 31 }, (_, i) => `L${i * 40} ${i % 2 ? 14 : 30}`).join(" ")} L1200 40 Z`;
const CORTES: Record<string, string> = {
  ola: "M0 40 L0 22 C 150 0, 300 0, 450 18 S 750 38, 900 18 S 1100 2, 1200 14 L1200 40 Z",
  diagonal: "M0 40 L1200 0 L1200 40 Z",
};
const BRILLO = `radial-gradient(ellipse 70% 60% at 50% 0%,color-mix(in srgb,${ACENTO} 22%,transparent),transparent 70%)`;
const VELO = `linear-gradient(color-mix(in srgb,${FONDO} 84%,transparent),color-mix(in srgb,${FONDO} 84%,transparent))`;
/** Los fondos de franja (los demás valores de `fondo` son dibujos). */
const DE_FRANJA = new Set(["liso", "superficie", "acento", "foto"]);

/** El bloque aparece cuando llega a la pantalla; sin IntersectionObserver o con movimiento reducido, de una vez. */
function useVisto(conEntrada: boolean) {
  const ref = useRef<HTMLElement>(null);
  const reducido = useReducedMotion();
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    if (!conEntrada || visto) return;
    const el = ref.current;
    if (reducido || !el || typeof IntersectionObserver === "undefined") return setVisto(true);
    // Aparece cuando se ve un 12 % del bloque (como el front), o un 12 % de la pantalla si el bloque es muy alto. Sin
    // margen: una cinta corta al final de la página también llega a verse.
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting && (e.intersectionRatio >= 0.12 || e.intersectionRect.height >= innerHeight * 0.12))) {
        setVisto(true);
        io.disconnect();
      }
    }, { threshold: [0, 0.12, 0.5, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, [conEntrada, visto, reducido]);
  return { ref, visto };
}

export function MarcoBloque({ tipo, version, franja, ajustes = {}, aire = "normal", aireFijo, portadaUrl, amplio = false, brillo = false, capa, pegadoAbajo = false, delgado = false, style, children, ...resto }: MarcoBloqueProps) {
  useStyles("marco-bloque", estilosMarco());
  const corte = valorDe("corte", ajustes.corte);
  const entrada = valorDe("entrada", ajustes.entrada);
  const alineacion = valorDe("alineacion", ajustes.alineacion);
  const ancho = valorDe("ancho", ajustes.ancho);
  const tarjetas = valorDe("tarjetas", ajustes.tarjetas);
  const espacio = valorDe("espacio", ajustes.espacio);
  const efecto = valorDe("efecto", ajustes.efecto);
  const alto = valorDe("alto", ajustes.alto);
  const letras = valorDe("letras", ajustes.letras);
  const fondo = valorDe("fondo", ajustes.dibujo);
  const dibujo = fondo && !DE_FRANJA.has(fondo) ? fondo : undefined;
  const conEntrada = Boolean(entrada && entrada !== "ninguna");
  const { ref, visto } = useVisto(conEntrada);
  const conFoto = franja === "foto" && Boolean(portadaUrl);
  const franjaFinal: Franja = franja === "foto" && !conFoto ? "fondo" : franja;
  // El ancho que eligió el dueño manda sobre el de la versión: angosto es la columna de siempre, completo de lado a lado.
  const anchoFinal = ancho === "angosto" ? false : ancho === "completo" ? true : amplio;
  const fondos = [conFoto ? `${VELO},url("${portadaUrl}")` : "", brillo ? BRILLO : ""].filter(Boolean);
  const ruta = corte && corte !== "recto" ? (corte === "rasgado" ? rasgado() : CORTES[corte]) : undefined;
  const estilo: CSSProperties = fondos.length ? { backgroundImage: fondos.join(","), backgroundSize: "cover", backgroundPosition: "center", ...style } : { ...style };
  return (
    <section
      {...resto}
      ref={ref}
      id={tipo}
      className={resto.className ? `mk-marco ${resto.className}` : "mk-marco"}
      data-bloque={tipo}
      data-version={version}
      data-franja={franjaFinal}
      data-entrada={conEntrada ? entrada : undefined}
      data-visto={conEntrada && visto ? "" : undefined}
      data-alineacion={alineacion}
      data-tarjetas={tarjetas}
      data-espacio={espacio}
      data-efecto={efecto && efecto !== "ninguno" ? efecto : undefined}
      data-alto={alto && alto !== "normal" ? alto : undefined}
      data-letras={letras && letras !== "ninguno" ? letras : undefined}
      data-dibujo={dibujo}
      data-mk-aire={delgado ? "delgado" : (valorDe("aire", aireFijo) ?? espacio ?? valorDe("aire", aire) ?? "normal")}
      data-mk-completo={ancho === "completo" ? "" : undefined}
      data-mk-pegado={pegadoAbajo ? "" : undefined}
      style={estilo}
    >
      {ruta && (
        <svg className="mk-marco-corte" data-corte={corte} aria-hidden="true" viewBox="0 0 1200 40" preserveAspectRatio="none">
          <path d={ruta} fill={COLOR[franjaFinal]} />
        </svg>
      )}
      {dibujo && <div className="mk-marco-capa" data-capa-dibujo={dibujo} aria-hidden="true" />}
      {efecto && CON_CAPA.has(efecto) && (
        <div className="mk-marco-capa" aria-hidden="true">
          <Suspense fallback={null}>
            <EfectoMarco efecto={efecto} />
          </Suspense>
        </div>
      )}
      {capa && (
        <div className="mk-marco-capa" aria-hidden="true">
          {capa}
        </div>
      )}
      <div className="mk-marco-contenido" data-ancho={anchoFinal ? "amplio" : "angosto"}>
        {children}
      </div>
    </section>
  );
}
