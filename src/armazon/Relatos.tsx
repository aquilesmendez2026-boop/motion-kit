// Los relatos de la página: si la receta del diseño trae `relato`, `relatoPagina`, `estela` o `bloques`, los bloques se
// cuentan al bajar con PaginaRelato y un Relato por bloque (motion-kit/pagina, cargado aparte). Mientras carga, su
// espacio (hasta 2,5 s); si no carga, demora o falla, la página de siempre. Del front: bloques/ConRelatos.tsx.
import { Component, createContext, useContext, useEffect, useState, type ComponentType, type ReactNode } from "react";

type Receta = Record<string, unknown>;
type Envoltorio = ComponentType<Record<string, unknown> & { children?: ReactNode }>;
type ModuloPagina = { PaginaRelato?: Envoltorio; Relato?: Envoltorio };

/** Cuánto espera la página a motion-kit/pagina antes de salir sin relatos. */
export const ESPERA_RELATOS_MS = 2500;
const SEMILLA = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

let pedido: Promise<unknown> | undefined;
/** Una sola descarga de motion-kit/pagina aunque la pidan la precarga y la página; si falla, se puede volver a pedir. */
export const cargarRelatos = () =>
  (pedido ??= import("../entradas/pagina").catch((e) => {
    pedido = undefined;
    throw e;
  }));
/** Quién carga motion-kit/pagina: las pruebas lo cambian. */
export const CargarRelatosArmazon = createContext<() => Promise<unknown>>(cargarRelatos);

const bloquesDe = (r: Receta): { id: string; relato?: string }[] =>
  Array.isArray(r.bloques) ? (r.bloques as unknown[]).filter((b): b is { id: string; relato?: string } => typeof b === "object" && b !== null && typeof (b as { id?: unknown }).id === "string") : [];

/** ¿La receta pide relatos? (Solo entonces se carga motion-kit/pagina.) */
export const tieneRelatos = (r?: Receta): r is Receta =>
  !!r && (typeof r.relato === "string" || typeof r.relatoPagina === "string" || r.estela === true || bloquesDe(r).length > 0);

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

const Contexto = createContext<{ Relato: Envoltorio; modos: Record<string, string | undefined> } | null>(null);

function Cargando({ receta, semilla, children }: { receta: Receta; semilla?: string; children: ReactNode }) {
  const cargar = useContext(CargarRelatosArmazon);
  const [modulo, setModulo] = useState<ModuloPagina | "cargando" | "sin">("cargando");
  useEffect(() => {
    let vigente = true;
    const soloSiEspera = (siguiente: ModuloPagina | "sin") => vigente && setModulo((antes) => (antes === "cargando" ? siguiente : antes));
    const reloj = setTimeout(() => soloSiEspera("sin"), ESPERA_RELATOS_MS);
    Promise.resolve()
      .then(cargar)
      .then((m) => soloSiEspera(m as ModuloPagina))
      .catch(() => soloSiEspera("sin"));
    return () => {
      vigente = false;
      clearTimeout(reloj);
    };
  }, [cargar]);
  if (modulo === "cargando") return <div data-relatos-cargando="" aria-busy="true" style={{ minHeight: "100svh" }} />;
  if (modulo === "sin") return <>{children}</>;
  const { PaginaRelato, Relato } = modulo;
  if (!PaginaRelato || !Relato) return <>{children}</>;
  const modos = Object.fromEntries(bloquesDe(receta).map((b) => [b.id, typeof b.relato === "string" ? b.relato : undefined]));
  const props = {
    ...(typeof receta.relato === "string" ? { relato: receta.relato } : {}),
    ...(typeof receta.relatoPagina === "string" ? { relatoPagina: receta.relatoPagina } : {}),
    ...(receta.estela === true ? { estela: true } : {}),
    ...(typeof receta.figura === "string" ? { figura: receta.figura } : {}),
    ...(semilla && semilla.length <= 80 && SEMILLA.test(semilla) ? { semilla } : {}),
  };
  return (
    <SiFalla respaldo={children}>
      <Contexto.Provider value={{ Relato, modos }}>
        <PaginaRelato {...props}>{children}</PaginaRelato>
      </Contexto.Provider>
    </SiFalla>
  );
}

/** Envuelve los bloques de la página; sin relatos en la receta, los deja tal cual. */
export function ConRelatos({ receta, semilla, children }: { receta?: Receta; semilla?: string; children: ReactNode }) {
  return tieneRelatos(receta) ? (
    <Cargando receta={receta} semilla={semilla}>
      {children}
    </Cargando>
  ) : (
    <>{children}</>
  );
}

/** Un bloque dentro de su Relato (con el suyo si la receta lo nombra); fuera de una página con relatos, el bloque. */
export function RelatoDeBloque({ tipo, children }: { tipo: string; children: ReactNode }) {
  const c = useContext(Contexto);
  if (!c) return <>{children}</>;
  const { Relato } = c;
  const modo = c.modos[tipo];
  return <Relato {...(modo ? { modo } : {})}>{children}</Relato>;
}
