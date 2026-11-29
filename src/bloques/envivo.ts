// «En vivo», lo puro (sin React): la plataforma que transmite, la url del video que se puede incrustar, cuánto falta para
// la próxima transmisión y cómo se dice. `inicio` llega en ISO con su desfase (lo arma el backend con la hora de Chile):
// la cuenta no depende del reloj del visitante. Diseño: docs/superpowers/specs/2026-11-29-en-vivo-design.md.

export type Plataforma = "youtube" | "twitch" | "kick";
/** Lo que transmite ahora (el backend solo lo manda mientras dura). */
export type EnVivo = { plataforma: Plataforma; url: string; videoId?: string; canal?: string; titulo?: string };
/** La próxima transmisión. */
export type Proxima = { inicio: string; titulo: string };
export type Restante = { dias: number; horas: number; minutos: number; segundos: number };

export const NOMBRE_PLATAFORMA: Record<Plataforma, string> = { youtube: "YouTube", twitch: "Twitch", kick: "Kick" };

/** Un id de video o un canal sin nada raro (va dentro de una url). */
const SEGURO = /^[\w-]{1,64}$/;

/** Cuánto falta para `inicio`; `null` si no es una fecha; todo en cero si ya pasó. */
export function restante(inicio: string, ahora: number): Restante | null {
  const t = Date.parse(inicio);
  if (Number.isNaN(t)) return null;
  const s = Math.max(0, Math.floor((t - ahora) / 1000));
  return { dias: Math.floor(s / 86400), horas: Math.floor((s % 86400) / 3600), minutos: Math.floor((s % 3600) / 60), segundos: s % 60 };
}

const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

/** «Comienza en 2 días y 3 horas», para el lector de pantalla (sin segundos: no se lee cada segundo). */
export function textoRestante(r: Restante): string {
  const partes = r.dias > 0 ? [plural(r.dias, "día", "días"), r.horas > 0 ? plural(r.horas, "hora", "horas") : ""] : r.horas > 0 ? [plural(r.horas, "hora", "horas"), r.minutos > 0 ? plural(r.minutos, "minuto", "minutos") : ""] : [r.minutos > 0 ? plural(r.minutos, "minuto", "minutos") : ""];
  const dichas = partes.filter(Boolean);
  return dichas.length ? `Comienza en ${dichas.join(" y ")}` : "Comienza pronto";
}

/** La url del iframe del video, o `undefined` si no se puede incrustar (queda solo el botón «Abrir en…»). */
export function incrustable(e: EnVivo, host: string): string | undefined {
  if (e.plataforma === "youtube") return e.videoId && SEGURO.test(e.videoId) ? `https://www.youtube-nocookie.com/embed/${e.videoId}` : undefined;
  if (!e.canal || !SEGURO.test(e.canal)) return undefined;
  // Sin reproducir solo: el reproductor de Twitch y el de Kick arrancan solos si no se les dice.
  if (e.plataforma === "twitch") return host ? `https://player.twitch.tv/?channel=${e.canal}&parent=${encodeURIComponent(host)}&autoplay=false` : undefined;
  if (e.plataforma === "kick") return `https://player.kick.com/${e.canal}?autoplay=false`;
  return undefined;
}

/** La próxima, si es una fecha de verdad y no ha pasado. */
export function proximaVigente(p: Proxima | undefined, ahora: number): Proxima | undefined {
  if (!p) return undefined;
  const t = Date.parse(p.inicio);
  return Number.isNaN(t) || t <= ahora ? undefined : p;
}

/** La url de la transmisión solo si es web (http o https): nunca un `javascript:` en un enlace. */
export const urlWeb = (u: string | undefined): string | undefined => (u && /^https?:\/\//i.test(u) ? u : undefined);
