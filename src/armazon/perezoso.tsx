// Una pieza que se baja aparte con import() y, ya bajada, se dibuja en el primer render (como Bloque). Mientras no está,
// no dibuja nada; si no baja, tampoco (y avisa en la consola).
import { useEffect, useState, type ComponentType } from "react";

export function perezoso<P extends object>(nombre: string, cargar: () => Promise<ComponentType<P>>) {
  let listo: ComponentType<P> | undefined;
  let pedido: Promise<ComponentType<P> | undefined> | undefined;
  const precargar = () =>
    (pedido ??= cargar().then(
      (c) => (listo = c),
      (e) => {
        pedido = undefined;
        console.warn(`motion-kit/armazon: no bajó ${nombre}`, e);
        return undefined;
      },
    ));
  function Perezoso(props: P) {
    const [, refrescar] = useState(0);
    useEffect(() => {
      if (listo) return;
      let vigente = true;
      void precargar().then(() => vigente && refrescar((n) => n + 1));
      return () => {
        vigente = false;
      };
    }, []);
    const C = listo;
    return C ? <C {...props} /> : null;
  }
  return { Perezoso, precargar };
}
