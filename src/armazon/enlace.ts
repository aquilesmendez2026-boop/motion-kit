// Una URL o una ruta (`Enlace`) ya armada como href, con si es de afuera. Aparte de componer.ts: la usan la barra y el
// pie, que viajan también en motion-kit/armazon-interna sin la composición de la página.
import type { Enlace } from "../bloques/tipos";

export const hrefDe = (e: Enlace | undefined): { href: string; externo?: boolean } | undefined =>
  !e ? undefined : typeof e === "string" ? { href: e } : { href: e.href, ...(e.nuevaPestana ? { externo: true } : {}) };
