// El formulario de la receta del encabezado: cada campo con su grupo, su nombre para mostrar, qué tipo de dato es y, si
// corresponde, su lista o su tope. Va en el contrato del encabezado (`formulario`): el Estudio arma su editor con esto,
// sin escribir los campos a mano, y ofrece todos (también los que hoy no muestra). Cierre de «Un solo motor», 29-11-2026.
import { CAMPOS_RECETA, LISTAS_RECETA, TOPES_RECETA } from "./receta";

export type GrupoReceta = "base" | "textos" | "botones" | "forma" | "fotos" | "fondo" | "movimiento" | "extras";
export type TipoCampoReceta = "lista" | "listas" | "texto" | "textos" | "si-no" | "alto" | "numero" | "botones" | "objeto";
export type CampoFormulario = {
  campo: (typeof CAMPOS_RECETA)[number];
  grupo: GrupoReceta;
  nombre: string;
  tipo: TipoCampoReceta;
  /** La lista de `listas` del contrato, si el campo elige de una. */
  lista?: keyof typeof LISTAS_RECETA;
  /** El tope de `topes` que lo limita (largo o cantidad). */
  tope?: keyof typeof TOPES_RECETA;
  detalle?: string;
};

export const GRUPOS_RECETA: Record<GrupoReceta, string> = {
  base: "Lo básico",
  textos: "Textos",
  botones: "Botones",
  forma: "Forma",
  fotos: "Fotos",
  fondo: "Fondo",
  movimiento: "Movimiento",
  extras: "Extras",
};

export const FORMULARIO_RECETA: CampoFormulario[] = [
  { campo: "version", grupo: "base", nombre: "Versión de la receta", tipo: "numero", detalle: "La pone el Estudio; no se edita." },
  { campo: "estilo", grupo: "base", nombre: "Estilo", tipo: "lista", lista: "estilo" },
  { campo: "composicion", grupo: "forma", nombre: "Composición", tipo: "lista", lista: "composicion" },
  { campo: "entrada", grupo: "movimiento", nombre: "Cómo entra", tipo: "lista", lista: "entrada" },
  { campo: "efectoTexto", grupo: "movimiento", nombre: "Efecto del título", tipo: "lista", lista: "efectoTexto" },
  { campo: "pack", grupo: "botones", nombre: "Estilo de los botones", tipo: "lista", lista: "pack" },
  { campo: "antetitulo", grupo: "textos", nombre: "Antetítulo", tipo: "texto", tope: "antetitulo" },
  { campo: "titulo", grupo: "textos", nombre: "Título", tipo: "texto", tope: "titulo", detalle: "Una palabra entre asteriscos queda resaltada." },
  { campo: "bajada", grupo: "textos", nombre: "Bajada", tipo: "texto", tope: "bajada" },
  { campo: "datos", grupo: "textos", nombre: "Datos cortos", tipo: "textos", tope: "datos", detalle: "Hasta 4, de 40 letras." },
  { campo: "botones", grupo: "botones", nombre: "Botones", tipo: "botones", tope: "botones", detalle: "Hasta 2: texto y enlace." },
  { campo: "alto", grupo: "forma", nombre: "Alto", tipo: "alto", lista: "alto", detalle: "Un nombre de la lista o un número (% de la pantalla)." },
  { campo: "altoCelular", grupo: "forma", nombre: "Alto en el teléfono", tipo: "alto", lista: "alto" },
  { campo: "imagenes", grupo: "fotos", nombre: "Fotos", tipo: "textos", tope: "imagenes", detalle: "Hasta 3." },
  { campo: "alt", grupo: "fotos", nombre: "Descripción de la foto", tipo: "texto", tope: "alt" },
  { campo: "poster", grupo: "fotos", nombre: "Póster (foto mientras carga)", tipo: "texto", tope: "imagen" },
  { campo: "efecto", grupo: "fondo", nombre: "Efecto de fondo", tipo: "lista", lista: "efecto" },
  { campo: "variante", grupo: "fondo", nombre: "Variante del efecto", tipo: "lista", lista: "variante" },
  { campo: "profundidad", grupo: "fondo", nombre: "Profundidad (capas 2.5D)", tipo: "si-no" },
  { campo: "luz", grupo: "movimiento", nombre: "Luz", tipo: "lista", lista: "luz" },
  { campo: "mover", grupo: "movimiento", nombre: "Qué lo mueve", tipo: "listas", lista: "mover" },
  { campo: "salida", grupo: "movimiento", nombre: "Cómo sale al bajar", tipo: "lista", lista: "salida" },
  { campo: "ahorro", grupo: "movimiento", nombre: "Ahorro en teléfonos", tipo: "lista", lista: "ahorro" },
  { campo: "apertura", grupo: "extras", nombre: "Apertura («presenta»)", tipo: "objeto", tope: "presenta", detalle: "Un texto corto antes del título." },
  { campo: "tomas", grupo: "fotos", nombre: "Tomas (las fotos se turnan)", tipo: "si-no" },
  { campo: "fotoViva", grupo: "fotos", nombre: "Foto viva", tipo: "si-no" },
  { campo: "fotoProfunda", grupo: "fotos", nombre: "Foto con profundidad", tipo: "si-no" },
  { campo: "fotoEnLetras", grupo: "fotos", nombre: "Foto dentro de las letras", tipo: "si-no" },
  { campo: "tratamiento", grupo: "fotos", nombre: "Tratamiento de la foto", tipo: "lista", lista: "tratamiento" },
  { campo: "estado", grupo: "extras", nombre: "Abierto o cerrado", tipo: "si-no", detalle: "Muestra si el negocio está abierto ahora." },
  { campo: "palabras", grupo: "textos", nombre: "Palabras que rotan", tipo: "textos", tope: "palabras", detalle: "Alternativas a la palabra resaltada." },
  { campo: "iman", grupo: "textos", nombre: "Letras con imán", tipo: "si-no", detalle: "Las letras del título se apartan del dedo y vuelven con rebote." },
  { campo: "colgante", grupo: "extras", nombre: "Letrero colgante", tipo: "si-no" },
  { campo: "horaDelDia", grupo: "fondo", nombre: "Según la hora del día", tipo: "si-no" },
  { campo: "shader", grupo: "fondo", nombre: "Fondo 3D", tipo: "lista", lista: "shader" },
  { campo: "objeto", grupo: "extras", nombre: "Objeto (forma y texto)", tipo: "objeto", lista: "forma", tope: "textoObjeto" },
  { campo: "logo", grupo: "base", nombre: "Logo", tipo: "texto", tope: "imagen" },
  { campo: "nombre", grupo: "base", nombre: "Nombre", tipo: "texto", tope: "nombre" },
];
