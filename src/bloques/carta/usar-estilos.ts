import { useStyles } from "../../utils/styles";
import { estilosCarta } from "./carta-css";

/** El CSS de la carta: cada pieza lo pide (una sola vez por página). */
export const useEstilosCarta = () => useStyles("carta", estilosCarta());
