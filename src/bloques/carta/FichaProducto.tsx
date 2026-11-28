// La ficha de un producto o ítem: si pica, sus etiquetas, sus minutos, sus ingredientes y, aparte, los alérgenos que
// declara el local. Del front: FichaProducto.tsx.
import { Icono } from "../iconos";
import { TEXTO_ALERGENO, TEXTO_ETIQUETA, TEXTO_PICANTE, fichaVacia, type Etiqueta, type Ficha } from "./ficha";
import { icoBrillos, icoBrote, icoHoja, icoLlama, icoPulgar, icoReloj, icoSinLeche, icoSinTrigo } from "./iconos-carta";
import { useEstilosCarta } from "./usar-estilos";

const ICONO_ETIQUETA: Record<Etiqueta, string> = {
  vegetariano: icoHoja,
  vegano: icoBrote,
  sin_gluten: icoSinTrigo,
  sin_lactosa: icoSinLeche,
  nuevo: icoBrillos,
  recomendado: icoPulgar,
};
const LLAMAS = { suave: 1, medio: 2, picante: 3 } as const;

/** Una pastilla de la ficha: ícono y texto, nunca solo color. */
function Pastilla({ trazo, texto, llamas }: { trazo: string; texto: string; llamas?: number }) {
  return (
    <li className="mk-ca-pastilla">
      {Array.from({ length: llamas ?? 1 }, (_, i) => (
        <Icono key={i} trazo={trazo} tamano={12} />
      ))}
      <span>{texto}</span>
    </li>
  );
}

/**
 * La ficha de un producto o ítem: si pica, sus etiquetas, sus minutos, sus ingredientes y, aparte, los alérgenos que
 * declara el local. Sin ficha no dibuja nada.
 */
export function FichaProducto({ ficha }: { ficha?: Ficha }) {
  useEstilosCarta();
  if (!ficha || fichaVacia(ficha)) return null;
  const { picante, etiquetas = [], alergenos = [], minutos, ingredientes = [] } = ficha;
  return (
    <div data-ficha="" className="mk-ca-ficha">
      {(picante || etiquetas.length > 0 || minutos) && (
        <ul className="mk-ca-ficha-lista">
          {picante && <Pastilla trazo={icoLlama} texto={TEXTO_PICANTE[picante]} llamas={LLAMAS[picante]} />}
          {etiquetas.map((e) => (
            <Pastilla key={e} trazo={ICONO_ETIQUETA[e]} texto={TEXTO_ETIQUETA[e]} />
          ))}
          {minutos && <Pastilla trazo={icoReloj} texto={`${minutos} min`} />}
        </ul>
      )}
      {ingredientes.length > 0 && (
        <p data-ingredientes="" className="mk-ca-ficha-texto">
          Lleva: {ingredientes.join(", ")}.
        </p>
      )}
      {alergenos.length > 0 && (
        <p className="mk-ca-ficha-texto">
          Contiene: {alergenos.map((a) => TEXTO_ALERGENO[a]).join(", ")}. <span className="mk-ca-ital">Información del local</span>
        </p>
      )}
    </div>
  );
}
