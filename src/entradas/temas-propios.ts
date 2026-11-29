// motion-kit/temas-propios: los temas de página creados en el Estudio. `validarTemaPropio` revisa el dato que guarda el
// backend y lo arma como un Tema (que se pasa a Pagina en `estilo.tema`); `catalogoPropio` es lo que se puede elegir
// (también va en el contrato de temas, clave `propio`). Aparte de motion-kit/temas: la página la baja solo si el negocio
// usa un tema propio. Ver «Temas propios» en docs/CATALOGO.md.
export { PREFIJO_PROPIO, catalogoPropio, validarTemaPropio } from "../temas/propio";
export type { ResultadoTemaPropio, TemaPropio } from "../temas/propio";
