// Fechas, duraciones y textos de los bloques, como en el front (@la-mente/ui: fechas.ts, textoGanador.ts y los de cada
// bloque). Las fechas de calendario (`AAAA-MM-DD`) se calculan en UTC, nunca con la zona del navegador.
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

const aUTC = (fecha: string) => {
  const [a, m, d] = fecha.split("-").map(Number);
  return new Date(Date.UTC(a, m - 1, d));
};

export const sumarDias = (fecha: string, n: number): string => {
  const t = aUTC(fecha);
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
};
/** 0 = domingo … 6 = sábado. */
export const diaSemana = (fecha: string): number => aUTC(fecha).getUTCDay();
/** «mié 26». */
export const etiquetaDia = (fecha: string): string => `${DIAS[diaSemana(fecha)].slice(0, 3)} ${aUTC(fecha).getUTCDate()}`;
/** «miércoles 26 de noviembre». */
export const etiquetaLarga = (fecha: string): string => {
  const t = aUTC(fecha);
  return `${DIAS[t.getUTCDay()]} ${t.getUTCDate()} de ${MESES[t.getUTCMonth()]}`;
};
/** ¿Es un día que existe de verdad? («2026-02-31» no.) */
export const diaValido = (fecha: string): boolean => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha);
  if (!m) return false;
  const [a, mes, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const t = new Date(Date.UTC(a, mes - 1, d));
  return t.getUTCFullYear() === a && t.getUTCMonth() === mes - 1 && t.getUTCDate() === d;
};
/** «5», «dic» y «sábado», para una fecha tipo calendario; con una fecha que no existe, nada. */
export const diaYMes = (fecha: string): { dia: string; mes: string; semana: string } | undefined => {
  if (!diaValido(fecha)) return undefined;
  const t = aUTC(fecha);
  return { dia: String(t.getUTCDate()), mes: MESES[t.getUTCMonth()].slice(0, 3), semana: DIAS[t.getUTCDay()] };
};
export const horaValida = (hora: string): boolean => /^([01]\d|2[0-3]):[0-5]\d$/.test(hora);
/** «sábado 28 de noviembre, 11:00»; sin hora válida, solo el día; con fecha inválida, `""`. */
export const etiquetaFechaHora = (fecha: string, hora: string): string => {
  if (!diaValido(fecha)) return "";
  return horaValida(hora) ? `${etiquetaLarga(fecha)}, ${hora}` : etiquetaLarga(fecha);
};
/** La fecha de hoy en Chile, aunque el navegador esté en otra zona. */
export const hoyEnChile = (ahora: Date = new Date()): string =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santiago", year: "numeric", month: "2-digit", day: "2-digit" }).format(ahora);
/**
 * «12 de noviembre»: el día en Chile de un instante (ISO). Una fecha de calendario sola (`AAAA-MM-DD`) se lee tal cual:
 * en el front, «2026-11-20» salía «19 de noviembre» (la medianoche UTC todavía es el 19 en Chile).
 */
export const fechaCorta = (iso: string) => {
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    const t = aUTC(iso);
    return `${t.getUTCDate()} de ${MESES[t.getUTCMonth()]}`;
  }
  return new Intl.DateTimeFormat("es-CL", { day: "numeric", month: "long", timeZone: "America/Santiago" }).format(new Date(iso));
};
/** 2730 → «46 min»; 3723 → «1 h 2 min». */
export function duracionLegible(s: number): string {
  const min = Math.round(s / 60);
  if (min < 60) return `${Math.max(1, min)} min`;
  const h = Math.floor(min / 60);
  return min % 60 ? `${h} h ${min % 60} min` : `${h} h`;
}
/** «Sin cupos», «Queda 1 cupo», «Quedan 6 cupos». */
export const cupos = (n: number) => (n <= 0 ? "Sin cupos" : n === 1 ? "Queda 1 cupo" : `Quedan ${n} cupos`);
/** «Ganó Camila. ¡Felicitaciones!» (agrega el punto si el nombre no lo trae). */
export const textoGanador = (ganador: string): string => `Ganó ${ganador.trimEnd().endsWith(".") ? ganador.trimEnd() : `${ganador.trimEnd()}.`} ¡Felicitaciones!`;

// ── Las que el front tenía aparte (lamente-front, packages/ui/src/fechas.ts), transcritas el 29-11 ──────────────────
/** El lunes de la semana de la fecha (el domingo pertenece a la semana que termina). */
export const lunesDe = (fecha: string): string => sumarDias(fecha, -((diaSemana(fecha) + 6) % 7));

/** «30 de noviembre»: el día y el mes de una fecha de calendario, sin año; `""` si la fecha no es válida. */
export const etiquetaDiaMes = (fecha: string): string => {
  if (!diaValido(fecha)) return "";
  const [, m, d] = fecha.split("-").map(Number);
  return `${d} de ${MESES[m - 1]}`;
};

/** «el sábado 28 de noviembre a las 11:00»: para frases como «Te esperamos …». Sin hora válida, «el sábado 28 de noviembre»; con fecha inválida, `""`. */
export const etiquetaFechaALas = (fecha: string, hora: string): string => {
  if (!diaValido(fecha)) return "";
  return horaValida(hora) ? `el ${etiquetaLarga(fecha)} a las ${hora}` : `el ${etiquetaLarga(fecha)}`;
};

/** La fecha y los minutos del día en Chile (para «abierto ahora» de pedidos en el navegador, página prearmada). */
export const ahoraEnChile = (ahora: Date = new Date()): { fecha: string; minutos: number } => {
  const partes = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santiago", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(ahora)
      .map((p) => [p.type, p.value]),
  );
  return { fecha: `${partes.year}-${partes.month}-${partes.day}`, minutos: Number(partes.hour) * 60 + Number(partes.minute) };
};
