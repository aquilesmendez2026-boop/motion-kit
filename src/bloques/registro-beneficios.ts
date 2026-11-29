// Los beneficios del bloque «registro»: salen de los tipos de bloque que tiene la página. Aparte del bloque: el armazón
// los arma sin traer el bloque entero.

/** Qué gana quien crea su cuenta, según los bloques de la página (en este orden). */
const BENEFICIO: [string, string][] = [
  ["sellos", "Junta sellos y canjéalos por premios"],
  ["agenda", "Reserva más rápido y ve tus horas"],
  ["pedidos", "Pide de nuevo en un toque"],
  ["eventos", "Inscríbete a los eventos"],
  ["sorteos", "Participa en los sorteos"],
  ["encuestas", "Vota en las encuestas"],
  ["clases", "Inscríbete a las clases"],
];
const SIEMPRE = "Guarda tus datos para la próxima vez";

/** Los beneficios para los tipos de bloque que tiene la página: hasta 4; sin ninguno, el de siempre. */
export function beneficiosDeRegistro(tipos: string[]): string[] {
  const hay = new Set(tipos);
  const lista = BENEFICIO.filter(([t]) => hay.has(t)).map(([, b]) => b).slice(0, 4);
  return lista.length ? lista : [SIEMPRE];
}
