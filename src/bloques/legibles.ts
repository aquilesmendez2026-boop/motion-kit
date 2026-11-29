// Cómo se leen los datos de los bloques en las páginas del negocio (reseñas, enlaces, clases), con los textos que ya usa
// el front: transcritos de lamente-front (packages/ui/src/bloques/legibles.ts) el 29-11, para que los borre. Sin React.
import type { SesionBloque } from "./BloqueClases";

/** «4,5»: con un decimal y coma, como se escribe en Chile. */
export const promedioLegible = (n: number) => n.toLocaleString("es-CL", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const totalLegible = (n: number) => (n === 1 ? "1 reseña" : `${n.toLocaleString("es-CL")} reseñas`);
/** «12 de noviembre», el día en Chile. */
export const fechaResena = (iso: string) => new Intl.DateTimeFormat("es-CL", { day: "numeric", month: "long", timeZone: "America/Santiago" }).format(new Date(iso));

/** El nombre de cada red, escrito: sin logos de marcas. */
const NOMBRES: Record<string, string> = {
  youtube: "YouTube", spotify: "Spotify", twitch: "Twitch", tiktok: "TikTok", kick: "Kick", instagram: "Instagram", facebook: "Facebook",
  x: "X", threads: "Threads", apple_podcasts: "Apple Podcasts", soundcloud: "SoundCloud", linkedin: "LinkedIn", whatsapp: "WhatsApp",
};
export const nombreDeRed = (red: string) => NOMBRES[red] ?? "";

/** «Quedan 3», «Queda 1», «Lleno · lista de espera» o «Lleno» (los de las páginas; `cupos` es el de los bloques). */
export const cuposLegible = (s: Pick<SesionBloque, "libres" | "espera">) =>
  s.libres > 1 ? `Quedan ${s.libres}` : s.libres === 1 ? "Queda 1" : s.espera === "abierta" ? "Lleno · lista de espera" : "Lleno";
