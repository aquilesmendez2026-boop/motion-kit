// La versión «viva» de un bloque: la pieza de motion-kit/momentos que le toca, cargada aparte (import()). Mientras carga,
// si no carga, si no trae la pieza o si falla al dibujar, se ve `respaldo` (el bloque de siempre): nunca queda en blanco.
import { Component, createContext, useContext, useEffect, useState, type ComponentType, type ReactNode } from "react";

/** Quién carga motion-kit/momentos: las pruebas y las comparaciones lo cambian por uno que no carga. */
export const CargarMomentosBloques = createContext<() => Promise<unknown>>(() => import("../entradas/momentos"));

/** Si lo de adentro falla al dibujarse, se ve `respaldo`. */
export class SiFalla extends Component<{ respaldo: ReactNode; children: ReactNode }, { fallo: boolean }> {
  state = { fallo: false };
  static getDerivedStateFromError() {
    return { fallo: true };
  }
  componentDidCatch() {}
  render() {
    return this.state.fallo ? this.props.respaldo : this.props.children;
  }
}

type Modulo = Record<string, ComponentType<Record<string, unknown>> | undefined>;

export function ConVida({ pieza, props, respaldo }: { pieza: string; props: Record<string, unknown>; respaldo: ReactNode }) {
  const cargar = useContext(CargarMomentosBloques);
  const [modulo, setModulo] = useState<Modulo | null>(null);
  useEffect(() => {
    let vigente = true;
    Promise.resolve()
      .then(cargar)
      .then((m) => vigente && setModulo(m as Modulo))
      .catch(() => {});
    return () => {
      vigente = false;
    };
  }, [cargar]);
  const Pieza = modulo?.[pieza];
  if (!Pieza) return <>{respaldo}</>;
  return (
    <SiFalla respaldo={respaldo}>
      <Pieza {...props} respaldo={respaldo} />
    </SiFalla>
  );
}

/** El dibujo de LlamadoConVida sobre el botón, en la versión «viva» de los bloques de botón. */
export function Llamado({ escena }: { escena: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.5rem" }}>
      <ConVida pieza="LlamadoConVida" props={{ escena }} respaldo={null} />
    </div>
  );
}
