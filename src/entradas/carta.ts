// motion-kit/carta: la carta de precios de La Mente (la página /precios/<lista> y la vista del editor del panel). No es un
// bloque de la página: es su propia pieza. Una lista de precios en formato tabla o lista, y la lista en cada estilo de
// «Carta con fotos» (clásica, fotos, fila, revista, carrusel, pizarra y libro), con la ficha de cada plato. Ver «La
// carta» en docs/CATALOGO.md.
export { PreciosLista } from "../bloques/carta/PreciosLista";
export { CartaConEstilo, Agotado, IngredientesPlato, plato } from "../bloques/carta/CartaEstilos";
export type { AlNecesitarLetra, ElegirPlato, PropsCarta, PropsPlato, Rapida } from "../bloques/carta/CartaEstilos";
export { FichaProducto } from "../bloques/carta/FichaProducto";
export { LoMasPedido } from "../bloques/carta/LoMasPedido";
export { destacadosDe } from "../bloques/carta/destacados";
export type { DestacadoCarta } from "../bloques/carta/destacados";
export { FICHA, TEXTO_ALERGENO, TEXTO_ETIQUETA, TEXTO_PICANTE, fichaVacia } from "../bloques/carta/ficha";
export type { Alergeno, Etiqueta, Ficha, Picante } from "../bloques/carta/ficha";
export { ICONOS_PRECIOS, trazoDe } from "../bloques/carta/iconos-carta";
export { ESTILOS_CARTA } from "../bloques/carta/tipos";
export type { AnimacionPrecios, EstiloCarta, FilaPrecios, GrupoOpciones, GrupoPrecios, IconoPrecios, ItemPrecio, ListaPrecios, OpcionProducto } from "../bloques/carta/tipos";
export type { Enlace } from "../bloques/tipos";
// El libro se baja de motion-kit/momentos; las pruebas y las comparaciones cambian quién lo carga.
export { CargarMomentosBloques } from "../bloques/ConVida";
// Los datos de muestra (la vitrina, las pruebas): una página que no los usa los descarta.
export { LISTA_CARTA, LISTA_LARGA, LISTA_TABLA } from "../bloques/carta/ejemplos";
