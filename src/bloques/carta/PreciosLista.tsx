// La carta de una lista de precios: la página /precios/<lista> y la vista del editor del panel. Con formato «tabla», una
// tabla; con formato «lista», los grupos con puntos (la clásica) o, si trae estilo, uno de «Carta con fotos» (fotos,
// fila, revista, carrusel, pizarra, libro: los dibuja CartaConEstilo). Del front: PreciosLista.tsx.
import type { CSSProperties } from "react";
import { Icono } from "../iconos";
import { Agotado, CartaConEstilo, IngredientesPlato, plato, type AlNecesitarLetra, type ElegirPlato } from "./CartaEstilos";
import { FichaProducto } from "./FichaProducto";
import { trazoDe } from "./iconos-carta";
import type { AnimacionPrecios, ListaPrecios } from "./tipos";
import { useEstilosCarta } from "./usar-estilos";

/** Animación del bloque número `i`: el retraso escalonado hace que se lea como una secuencia. */
function animar(animacion: AnimacionPrecios, i: number): { "data-animado"?: string; style?: CSSProperties } {
  if (animacion === "aparecer") return { "data-animado": "", style: { animation: `mk-ca-aparecer 0.5s ease-out ${(i * 0.1).toFixed(1)}s both` } };
  if (animacion === "flotar") return { "data-animado": "", style: { animation: `mk-ca-flotar ${(3.4 + i * 0.3).toFixed(1)}s ease-in-out ${(i * 0.2).toFixed(1)}s infinite` } };
  return {};
}

/**
 * Dibuja una lista de precios. El título lo pone quien lo usa (página pública o vista previa del panel). Con un estilo
 * de «Carta con fotos» (fotos, fila, revista, carrusel, pizarra, libro) la dibuja CartaConEstilo; sin estilo, la clásica.
 * En el editor, `onElegir` hace que cada plato se pueda tocar.
 */
export function PreciosLista({ lista, onElegir, elegido, alNecesitarLetra }: { lista: ListaPrecios; alNecesitarLetra?: AlNecesitarLetra } & ElegirPlato) {
  useEstilosCarta();
  const { formato, animacion = "aparecer", icono, columnas = [], filas = [], grupos = [] } = lista;
  if (formato === "lista" && lista.estilo && lista.estilo !== "clasica") return <CartaConEstilo lista={lista} estilo={lista.estilo} onElegir={onElegir} elegido={elegido} alNecesitarLetra={alNecesitarLetra} />;

  if (formato === "tabla") {
    if (columnas.length === 0) return null;
    return (
      <div className="mk-ca mk-ca-tabla-caja" {...animar(animacion, 0)}>
        <table className="mk-ca-tabla" style={{ minWidth: `${Math.max(320, (columnas.length + 1) * 110)}px` }}>
          <thead>
            <tr>
              <th />
              {columnas.map((c, i) => (
                <th key={i}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filas.map((f, i) => (
              <tr key={i} data-fila={i}>
                <td>
                  <div className="mk-ca-fila-nombre">
                    <span className="mk-ca-fila-icono">
                      <Icono trazo={trazoDe(icono)} tamano={15} />
                    </span>
                    {f.nombre}
                  </div>
                </td>
                {columnas.map((_, j) => (
                  <td key={j}>{f.celdas[j] || "—"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    // Los grupos se reparten en columnas según el ancho de la página (container query): dos desde 48rem, tres
    // desde 72rem. Flex con salto y centrado: una fila incompleta (1 o 2 grupos, o la última) queda al medio.
    <div className="mk-ca mk-ca-grupos" data-columnas="grupos">
      {grupos.map((g, i) => (
        <section key={i} className="mk-ca-g" data-grupo={i} {...animar(animacion, i)}>
          {g.nombre && <h2 className="mk-ca-tc">{g.nombre}</h2>}
          <ul className="mk-ca-items">
            {g.items.map((it, j) => (
              <li key={j} {...plato(i, j, { onElegir, elegido })}>
                <div className="mk-ca-linea">
                  <span className="mk-ca-linea-icono">
                    <Icono trazo={trazoDe(icono)} tamano={15} />
                  </span>
                  <p className="mk-ca-linea-nombre">{it.nombre}</p>
                  <div className="mk-ca-puntos" />
                  {it.precio && <p className="mk-ca-linea-precio">{it.precio}</p>}
                  {it.agotado && <Agotado />}
                </div>
                <IngredientesPlato it={it} en="lista" />
                {it.descripcion && (
                  <p className="mk-ca-desc" data-descripcion="" data-en="lista">
                    {it.descripcion}
                  </p>
                )}
                {it.ficha && (
                  <div className="mk-ca-ficha-en">
                    <FichaProducto ficha={{ ...it.ficha, ingredientes: undefined }} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
