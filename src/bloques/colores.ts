// Los colores, las letras y las esquinas que comparten los bloques, su marco y el armazón: leen --mk-* (motion-kit)
// con respaldo --lm-* (el front, mientras dure la transición; ver docs/un-solo-motor/tabla-de-nombres.md). Sin imports:
// así lo de alrededor de la página (motion-kit/armazon-interna) los usa sin traer el contrato ni el CSS del marco.

/** Un color del tema: `--mk-<mk>`, si no `--lm-<lm>`, si no el respaldo. */
export const col = (mk: string, lm: string, respaldo: string) => `var(--mk-${mk},var(--lm-${lm},${respaldo}))`;
export const FONDO = col("fondo", "fondo", "#fff");
export const SUPERFICIE = col("superficie", "superficie", "#f7f7f8");
export const TEXTO = col("texto", "texto", "#1c1a22");
export const ACENTO = col("acento", "acento", "#09090b");
export const SOBRE_ACENTO = col("sobre-acento", "sobreAcento", "#fff");
export const SUAVE = col("suave", "textoSuave", "#52525b");
/** El acento como color de texto: el armazón lo cambia por el texto si el acento no se lee (AA) sobre el fondo o la superficie. */
export const ACENTO_TEXTO = `var(--mk-acento-texto,${ACENTO})`;
export const BORDE = col("borde", "borde", "#e4e4e7");
export const FUENTE_TITULO = "var(--mk-fuente-titulo,var(--lm-fuenteTitulo))";
export const REDONDA = "var(--mk-esquina-redonda,var(--chakra-radii-full,9999px))";
/** La forma de los botones de la marca. */
export const RADIO_BOTON = "var(--mk-radio-boton,var(--lm-boton,9999px))";
