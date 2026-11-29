// El encabezado diseñado por La Mente: la receta de motion-kit que el equipo dejó en `diseno.motionkit.encabezado`.
// motion-kit/encabezado se carga aparte, solo cuando hay receta (y el Director, solo con partitura). Mientras carga,
// si no carga, si falla o si la receta trae fotos sin base para armarlas, se ve `respaldo` (el encabezado de siempre):
// nunca queda en blanco. Del front: bloques/EncabezadoDelEquipo.tsx.
import { Component, createContext, useContext, useEffect, useMemo, useState, type ComponentType, type CSSProperties, type ReactNode } from "react";

type Receta = Record<string, unknown>;
type ModuloEncabezado = {
  normalizarReceta: (x: unknown) => Receta;
  recetaAProps: (r: Receta, o?: { urlImagen?: (key: string) => string }) => Record<string, unknown>;
  Encabezado: ComponentType<Record<string, unknown>>;
  EstiloLaMente: ComponentType<{ tema?: string; paleta?: string; base?: string; fuentes?: boolean; children?: ReactNode }>;
};
type ModuloDirector = { validarPartitura: (x: unknown) => { ok: boolean }; ConPartitura: ComponentType<{ partitura: unknown; children?: ReactNode }> };
export type CargarModulo = () => Promise<unknown>;

let pedido: Promise<unknown> | undefined;
/** Una sola descarga de motion-kit/encabezado aunque la pidan la precarga y el encabezado; si falla, se puede repetir. */
export const cargarEncabezado: CargarModulo = () =>
  (pedido ??= import("../entradas/encabezado").catch((e) => {
    pedido = undefined;
    throw e;
  }));
export const cargarDirector: CargarModulo = () => import("../entradas/director");
/** Quién carga motion-kit/encabezado cuando no se pasa `cargar`: las pruebas lo cambian. */
export const CargarEncabezadoArmazon = createContext<CargarModulo>(cargarEncabezado);

/** Cuánto espera el encabezado a motion-kit antes de mostrar el de siempre (si llega después, igual se usa). */
const ESPERA_ENCABEZADO_MS = 4000;
/** El alto que guarda mientras carga: el de su receta («pantalla» si no dice). */
const ALTOS: Record<string, string> = { pantalla: "100svh", grande: "80svh", medio: "60svh", compacto: "40svh", auto: "60svh" };
function altoDe(receta: Receta): string {
  const alto = (receta as { alto?: unknown }).alto;
  if (typeof alto === "number" && Number.isFinite(alto)) return `${Math.min(100, Math.max(20, alto))}svh`;
  return (typeof alto === "string" && ALTOS[alto]) || ALTOS.pantalla;
}
const canal = (h: string, i: number) => parseInt(h.slice(i, i + 2), 16);
const mezclar = (a: string, b: string, peso: number) => `#${[1, 3, 5].map((i) => Math.round(canal(a, i) * peso + canal(b, i) * (1 - peso)).toString(16).padStart(2, "0")).join("")}`;
const luz = (h: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = canal(h, i) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a: string, b: string) => (Math.max(luz(a), luz(b)) + 0.05) / (Math.min(luz(a), luz(b)) + 0.05);

/** La base de colores de La Mente (claves del front) como las variables del encabezado de motion-kit. */
export type ColoresBase = { fondo: string; superficie: string; texto: string; textoSuave: string; borde: string; acento: string; sobreAcento: string };
const variablesDeBase = (c: ColoresBase): CSSProperties =>
  ({
    "--mk-fondo": c.fondo,
    "--mk-superficie": c.superficie,
    "--mk-texto": c.texto,
    "--mk-texto-suave": c.textoSuave,
    "--mk-borde": c.borde,
    "--mk-acento": c.acento,
    "--mk-acento-2": mezclar(c.acento, c.texto, 0.55),
    "--mk-sobre-acento": c.sobreAcento,
    "--mk-acento-texto": contraste(c.acento, c.fondo) >= 4.5 ? c.acento : c.texto,
  }) as CSSProperties;

class SiFalla extends Component<{ respaldo: ReactNode; children: ReactNode }, { fallo: boolean }> {
  state = { fallo: false };
  static getDerivedStateFromError() {
    return { fallo: true };
  }
  componentDidCatch() {}
  render() {
    return this.state.fallo ? this.props.respaldo : this.props.children;
  }
}

export function EncabezadoDelEquipo({ receta, tema, paleta, urlArchivos, respaldo, colores, partitura, atributos, cargar: cargarDado, cargarDir = cargarDirector, mientrasCarga = "espacio" }: {
  receta: Receta;
  tema?: string;
  paleta?: string;
  urlArchivos?: string;
  respaldo: ReactNode;
  colores?: ColoresBase;
  partitura?: unknown;
  /** Atributos sueltos para su sección (por ejemplo, el `data-soporte` del panel). */
  atributos?: Record<string, string | undefined>;
  cargar?: CargarModulo;
  cargarDir?: CargarModulo;
  /** Mientras carga motion-kit: «espacio» (la página: el de siempre invisible, con el alto del encabezado) o «respaldo»
   * (las vistas previas del panel: el de siempre a la vista). */
  mientrasCarga?: "espacio" | "respaldo";
}) {
  const delContexto = useContext(CargarEncabezadoArmazon);
  const cargar = cargarDado ?? delContexto;
  const [mk, setMk] = useState<ModuloEncabezado | null>(null);
  const [sinMk, setSinMk] = useState(false);
  const [director, setDirector] = useState<ModuloDirector | null | "esperando">(partitura ? "esperando" : null);
  const conPartitura = Boolean(partitura);
  useEffect(() => {
    if (!conPartitura) return setDirector(null);
    let vigente = true;
    setDirector("esperando");
    Promise.resolve()
      .then(cargarDir)
      .then((m) => vigente && setDirector(m as ModuloDirector))
      .catch(() => vigente && setDirector(null));
    return () => {
      vigente = false;
    };
  }, [conPartitura, cargarDir]);
  useEffect(() => {
    let vigente = true;
    setSinMk(false);
    const reloj = setTimeout(() => vigente && setSinMk(true), ESPERA_ENCABEZADO_MS);
    Promise.resolve()
      .then(cargar)
      .then((m) => vigente && setMk(m as ModuloEncabezado))
      .catch(() => vigente && setSinMk(true))
      .finally(() => clearTimeout(reloj));
    return () => {
      vigente = false;
      clearTimeout(reloj);
    };
  }, [cargar]);
  // Con la misma receta, las mismas props: así motion-kit no reinicia la animación en cada tecla del editor.
  const clave = JSON.stringify(receta);
  const armado = useMemo(() => {
    if (!mk || typeof mk.normalizarReceta !== "function") return null;
    try {
      const r = mk.normalizarReceta(JSON.parse(clave));
      let sinBase = false;
      const props = mk.recetaAProps(r, {
        urlImagen: (key) => {
          if (!urlArchivos) sinBase = true;
          return `${urlArchivos ?? ""}/${key}`;
        },
      });
      return sinBase ? null : { r, props };
    } catch {
      return null;
    }
  }, [mk, clave, urlArchivos]);
  if (!mk || director === "esperando") {
    if ((sinMk && !mk) || mientrasCarga === "respaldo") return <>{respaldo}</>;
    // Mientras carga, el de siempre invisible y con el alto del encabezado: queda su ancla, su orden y su texto.
    return (
      <div data-encabezado-cargando="" aria-busy="true" style={{ minHeight: altoDe(receta), visibility: "hidden" }}>
        {respaldo}
      </div>
    );
  }
  if (!armado) return <>{respaldo}</>;
  const { Encabezado, EstiloLaMente } = mk;
  let valida = false;
  try {
    valida = Boolean(director && partitura && director.validarPartitura(partitura).ok);
  } catch {
    valida = false;
  }
  const encabezado = <Encabezado {...armado.props} {...(valida ? { sinEntrada: true } : {})} />;
  const movido = valida && director ? <director.ConPartitura partitura={partitura}>{encabezado}</director.ConPartitura> : encabezado;
  return (
    <SiFalla respaldo={respaldo}>
      <section {...atributos} id="encabezado" data-bloque="encabezado" data-del-equipo="">
        <EstiloLaMente tema={tema} paleta={paleta} base={typeof armado.r.estilo === "string" ? armado.r.estilo : undefined}>
          {colores ? (
            <div data-colores-base="" style={variablesDeBase(colores)}>
              {movido}
            </div>
          ) : (
            movido
          )}
        </EstiloLaMente>
      </section>
    </SiFalla>
  );
}
