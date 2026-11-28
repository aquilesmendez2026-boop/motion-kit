// La vitrina de la carta de precios (#carta-precios): cada estilo de carta (clásica, fotos, fila, revista, carrusel,
// pizarra y libro) con sus datos de muestra, la lista en formato tabla, «Lo más pedido», la vista del editor y un caso
// «largo» (textos sin espacios) por estilo. Parámetros: ?tema=<id>&paleta=<id>. Su prueba es la parte `carta` de
// scripts/verificar-bloques.mjs. (Se llama #carta-precios y no #carta porque #carta ya es un ancla de las demos.)
import { useState, type ReactNode } from "react";
import { CartaConEstilo, ESTILOS_CARTA, LISTA_CARTA, LISTA_LARGA, LISTA_TABLA, LoMasPedido, PreciosLista, destacadosDe, type EstiloCarta, type ListaPrecios } from "../src/entradas/carta";
import { Tema } from "../src/entradas/temas";

const NOMBRES: Record<EstiloCarta, string> = { clasica: "Clásica", fotos: "Fotos (tarjetas)", fila: "Fila con foto", revista: "Revista", carrusel: "Carrusel", pizarra: "Pizarra", libro: "Libro" };
const parametros = () => new URLSearchParams(location.hash.split("?")[1] ?? "");

/** Un caso de la vitrina: su título y la carta dentro de un contenedor de consulta, como en la página. */
function Caso({ id, titulo, children }: { id: string; titulo: string; children: ReactNode }) {
  return (
    <section data-caso={id} style={{ padding: "32px 16px 0" }}>
      <h2 style={{ margin: "0 0 12px", fontSize: "1.1rem" }}>{titulo}</h2>
      <div data-carta-caja="" style={{ containerType: "inline-size", maxWidth: "72rem", margin: "0 auto" }}>
        {children}
      </div>
    </section>
  );
}

export function CartaVitrina() {
  const q = parametros();
  const [elegido, setElegido] = useState("0-1");
  const con = (estilo: EstiloCarta, lista: ListaPrecios = LISTA_CARTA): ListaPrecios => ({ ...lista, estilo });
  return (
    <div data-prueba="carta" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      <Tema tema={q.get("tema") ?? "clasico"} para="pagina" paleta={q.get("paleta") ?? undefined} style={{ background: "var(--mk-fondo)", color: "var(--mk-texto)", paddingBottom: 48 }}>
        <header style={{ padding: "20px 16px" }}>
          <a href="#">← Demo</a>
          <h1 style={{ margin: ".3em 0 .2em" }}>La carta de precios</h1>
          <p style={{ margin: 0, maxWidth: "60ch" }}>motion-kit/carta: la página /precios/&lt;lista&gt; y la vista del editor. Cada estilo con datos de muestra, la tabla, «Lo más pedido» y un caso largo por estilo.</p>
        </header>
        {ESTILOS_CARTA.map((e) => (
          <Caso key={e} id={`estilo-${e}`} titulo={NOMBRES[e]}>
            <PreciosLista lista={con(e)} />
          </Caso>
        ))}
        <Caso id="tabla" titulo="Formato tabla">
          <PreciosLista lista={LISTA_TABLA} />
        </Caso>
        <Caso id="animada" titulo="Clásica con animación (aparecer)">
          <PreciosLista lista={{ ...LISTA_CARTA, animacion: "aparecer" }} />
        </Caso>
        <Caso id="flotar" titulo="Clásica con animación (flotar)">
          <PreciosLista lista={{ ...LISTA_CARTA, animacion: "flotar" }} />
        </Caso>
        <Caso id="lo-mas-pedido" titulo="Lo más pedido">
          <LoMasPedido items={destacadosDe([LISTA_CARTA])} enlaceLista={() => "#carta-precios"} />
        </Caso>
        <Caso id="editor-clasica" titulo="Editor: clásica, el plato elegido se marca">
          <PreciosLista lista={LISTA_CARTA} onElegir={(g, i) => setElegido(`${g}-${i}`)} elegido={elegido} />
        </Caso>
        <Caso id="editor-fotos" titulo="Editor: fotos, el plato elegido se marca">
          <PreciosLista lista={con("fotos")} onElegir={(g, i) => setElegido(`${g}-${i}`)} elegido={elegido} />
        </Caso>
        <Caso id="con-accion" titulo="Con acción rápida y acción en la ficha (Pedidos)">
          <CartaConEstilo
            lista={LISTA_CARTA}
            estilo="fotos"
            rapida={(g, i, ver) => (
              <button type="button" data-rapida={`${g}-${i}`} onClick={ver} style={{ minHeight: 44, minWidth: 44, border: 0, borderRadius: 999, background: "var(--mk-acento,var(--lm-acento))", color: "var(--mk-sobre-acento,var(--lm-sobreAcento))", fontWeight: 700 }}>
                +
              </button>
            )}
            accion={(_g, _i, cerrar) => (
              <button type="button" onClick={cerrar} style={{ minHeight: 44, border: 0, borderRadius: 999, background: "var(--mk-acento,var(--lm-acento))", color: "var(--mk-sobre-acento,var(--lm-sobreAcento))", fontWeight: 700 }}>
                Agregar al pedido
              </button>
            )}
          />
        </Caso>
        {ESTILOS_CARTA.map((e) => (
          <Caso key={e} id={`largo-${e}`} titulo={`Caso largo: ${NOMBRES[e]}`}>
            <PreciosLista lista={con(e, LISTA_LARGA)} />
          </Caso>
        ))}
        <Caso id="largo-tabla" titulo="Caso largo: tabla">
          <PreciosLista lista={{ ...LISTA_TABLA, columnas: ["Pastelería-artesanal-de-masa-madre", "Chico", "Grande"], filas: [{ nombre: "Pastelería-artesanal-de-masa-madre-con-envíos-a-todo-Chile", celdas: ["$1.000", "$2.000", "$3.000"] }] }} />
        </Caso>
      </Tema>
    </div>
  );
}
