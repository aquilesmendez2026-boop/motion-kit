// La carta en cada estilo de «Carta con fotos»: tarjetas (fotos), fila, revista, carrusel, pizarra y libro (con
// LibroQueSeAbre de motion-kit/momentos); la clásica la dibuja PreciosLista. Sin Chakra ni lucide: HTML con CSS
// perezoso. Del front: CartaEstilos.tsx.
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { Icono } from "../iconos";
import { ConVida } from "../ConVida";
import { cargarLetra } from "../../temas/letras";
import { FichaProducto } from "./FichaProducto";
import { icoCerrar, icoDerecha, icoIzquierda, trazoDe } from "./iconos-carta";
import { useEstilosCarta } from "./usar-estilos";
import type { EstiloCarta, ItemPrecio, ListaPrecios } from "./tipos";

/**
 * Para el editor: tocar un plato en la vista previa lo abre en la columna. `elegido` es «grupo-ítem».
 * `onVer` es lo público: tocar un plato abre su ficha en grande.
 */
export type ElegirPlato = { onElegir?: (grupo: number, item: number) => void; elegido?: string; onVer?: (grupo: number, item: number) => void };
/**
 * Una acción a la vista en cada plato (en Pedidos: «+ Agregar» o «Elegir»). `ver` abre su ficha. Con ella, lo que se
 * toca para ver la ficha es la foto y el nombre, y el botón va aparte (nunca un botón dentro de otro).
 */
export type Rapida = (grupo: number, item: number, ver: () => void) => ReactNode;
/** Quién carga la letra de un estilo (la pizarra pide «Caveat»): por defecto, la carga la propia carta. */
export type AlNecesitarLetra = (familia: string) => void;
type Dibujo = { lista: ListaPrecios; elegir: ElegirPlato; rapida?: Rapida; alNecesitarLetra?: AlNecesitarLetra };

/** Lo que lleva un plato para poder tocarse (o nada, en el estilo que es solo para mirar). */
export type PropsPlato = {
  "data-plato": string;
  role?: "button";
  tabIndex?: number;
  "aria-label"?: string;
  "aria-haspopup"?: "dialog";
  "aria-pressed"?: boolean;
  onClick?: () => void;
  onKeyDown?: (e: KeyboardEvent<HTMLElement>) => void;
  style?: CSSProperties;
};

/** Las props de «tocar para ver» van en todo el plato, o (con acción rápida) solo en su parte tocable. */
const partes = (gi: number, ii: number, elegir: ElegirPlato, nombre: string, rapida?: Rapida) => {
  const p = plato(gi, ii, elegir, nombre);
  return rapida ? { todo: {} as Partial<PropsPlato>, tocable: p, accion: rapida(gi, ii, () => elegir.onVer?.(gi, ii)) } : { todo: p, tocable: {} as Partial<PropsPlato>, accion: null };
};

const esRecomendado = (it: ItemPrecio) => Boolean(it.ficha?.etiquetas?.includes("recomendado"));
/** La ficha de un plato en una carta: sin «Recomendado» (ya sale como pastilla aparte) y, a veces, sin los ingredientes. */
const fichaDe = (it: ItemPrecio, sinIngredientes = true) => it.ficha && { ...it.ficha, ...(sinIngredientes ? { ingredientes: undefined } : {}), etiquetas: it.ficha.etiquetas?.filter((e) => e !== "recomendado") };

/** La foto del plato; sin foto, un recuadro con el ícono de la lista (decorativo). */
function Foto({ it, icono, proporcion, ancho }: { it: ItemPrecio; icono?: string; proporcion?: string; ancho?: string }) {
  const caja: CSSProperties = { aspectRatio: proporcion ?? "1", width: ancho ?? "100%" };
  if (it.fotoUrl) return <img className="mk-ca-foto" src={it.fotoUrl} alt={it.nombre} loading="lazy" data-foto-plato="" style={caja} />;
  return (
    <div className="mk-ca-foto-vacia" aria-hidden="true" style={caja}>
      <Icono trazo={trazoDe(icono)} tamano={26} />
    </div>
  );
}

/** La pastilla «Recomendado», en acento, con texto (nunca solo color). */
const Recomendado = () => (
  <span className="mk-ca-pill" data-recomendado="">
    Recomendado
  </span>
);

/** «Agotado» (módulo Stock): con texto, nunca solo color; se ve en todos los estilos aunque la carta no tenga carrito. */
export const Agotado = () => {
  useEstilosCarta();
  return (
    <span className="mk-ca-pill" data-agotado="">
      Agotado
    </span>
  );
};

/**
 * Los ingredientes como subtítulo del plato, bajo el nombre (pedido de Aquiles el 27-11): «Pan brioche · carne ·
 * cheddar». `claro`: sobre una foto oscura (Revista). `en`: dónde va, para su sangría.
 */
export function IngredientesPlato({ it, claro = false, en }: { it: ItemPrecio; claro?: boolean; en?: "lista" | "fotos" | "carrusel" }) {
  useEstilosCarta();
  const xs = it.ficha?.ingredientes ?? [];
  if (!xs.length) return null;
  return (
    <p className="mk-ca-ing" data-ingredientes-plato="" data-claro={claro ? "" : undefined} data-en={en}>
      {xs.join(" · ")}
    </p>
  );
}

/** Nombre y precio en una línea, los ingredientes, la descripción y la ficha. */
function Detalle({ it, grande = false }: { it: ItemPrecio; grande?: boolean }) {
  return (
    <div className="mk-ca-det">
      <div className="mk-ca-det-linea">
        <p className="mk-ca-det-nom" data-grande={grande ? "" : undefined}>
          {it.nombre}
        </p>
        {it.precio && <p className="mk-ca-precio">{it.precio}</p>}
      </div>
      <IngredientesPlato it={it} />
      {it.agotado && (
        <div>
          <Agotado />
        </div>
      )}
      {it.descripcion && (
        <p className="mk-ca-desc" data-descripcion="">
          {it.descripcion}
        </p>
      )}
      <FichaProducto ficha={fichaDe(it)} />
    </div>
  );
}

const tecla = (hacer: () => void) => (e: KeyboardEvent<HTMLElement>) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    hacer();
  }
};

/**
 * Lo que tiene cada plato: en el editor se toca para elegirlo; en lo público (con `onVer`), para ver su ficha.
 */
export const plato = (gi: number, ii: number, { onElegir, elegido, onVer }: ElegirPlato, nombre = ""): PropsPlato => {
  const id = `${gi}-${ii}`;
  if (!onElegir && onVer) return { "data-plato": id, role: "button", tabIndex: 0, "aria-label": `Ver ${nombre}`, "aria-haspopup": "dialog", onClick: () => onVer(gi, ii), onKeyDown: tecla(() => onVer(gi, ii)) };
  return {
    "data-plato": id,
    ...(onElegir
      ? {
          role: "button" as const,
          tabIndex: 0,
          "aria-pressed": elegido === id,
          onClick: () => onElegir(gi, ii),
          onKeyDown: tecla(() => onElegir(gi, ii)),
          style: elegido === id ? { outline: "3px solid #6d28d9", outlineOffset: "2px" } : undefined,
        }
      : {}),
  };
};

const TituloGrupo = ({ children, linea = false }: { children: ReactNode; linea?: boolean }) => (
  <h2 className="mk-ca-tg" data-linea={linea ? "" : undefined}>
    {children}
  </h2>
);

/** Precio con el color de acento. */
const Precio = ({ it, grande = false }: { it: ItemPrecio; grande?: boolean }) => (
  <>
    {it.precio && (
      <span className="mk-ca-precio" data-tab="" data-grande={grande ? "" : undefined}>
        {it.precio}
      </span>
    )}
    {it.agotado && <Agotado />}
  </>
);

/**
 * Tarjetas (id `fotos`): foto grande y precio a la vista, dos por fila en el teléfono y cuatro en pantalla ancha, como
 * en las apps de delivery. La descripción y los ingredientes van en la ficha que se abre al tocar.
 */
function Fotos({ lista, elegir, rapida }: Dibujo) {
  return (
    <div className="mk-ca-pila">
      {(lista.grupos ?? []).map((g, gi) => (
        <section key={gi} data-grupo={gi}>
          {g.nombre && <TituloGrupo>{g.nombre}</TituloGrupo>}
          <div className="mk-ca-malla">
            {g.items.map((it, ii) => {
              const { todo, tocable, accion } = partes(gi, ii, elegir, it.nombre, rapida);
              return (
                <div key={ii} className="mk-ca-tarjeta" data-tarjeta="" data-mk-parte="tarjeta" {...todo}>
                  <div {...tocable}>
                    <div className="mk-ca-rel">
                      <Foto it={it} icono={lista.icono} proporcion="4 / 3" />
                      {esRecomendado(it) && (
                        <div className="mk-ca-esquina">
                          <Recomendado />
                        </div>
                      )}
                    </div>
                    <p className="mk-ca-tarjeta-nombre">{it.nombre}</p>
                    <IngredientesPlato it={it} en="fotos" />
                  </div>
                  <div className="mk-ca-pie">
                    <Precio it={it} />
                    {accion}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

/**
 * Con foto (id `fila`): cada plato en una tarjeta con la foto chica al lado, el nombre y el precio arriba y la
 * descripción en dos líneas. Una columna en el teléfono y dos en pantalla ancha.
 */
function Fila({ lista, elegir, rapida }: Dibujo) {
  return (
    <div className="mk-ca-pila">
      {(lista.grupos ?? []).map((g, gi) => (
        <section key={gi} className="mk-ca-seccion" data-grupo={gi}>
          {g.nombre && <TituloGrupo>{g.nombre}</TituloGrupo>}
          <ul className="mk-ca-filas">
            {g.items.map((it, ii) => {
              const { todo, tocable, accion } = partes(gi, ii, elegir, it.nombre, rapida);
              return (
                <li key={ii}>
                  <div className="mk-ca-fila" {...todo}>
                    <div className="mk-ca-fila-toque" {...tocable}>
                      <div className="mk-ca-fila-foto">
                        <Foto it={it} icono={lista.icono} ancho="6rem" />
                      </div>
                      <div className="mk-ca-det">
                        <div className="mk-ca-det-linea">
                          <p className="mk-ca-fila-nom">{it.nombre}</p>
                          <Precio it={it} />
                        </div>
                        <IngredientesPlato it={it} />
                        {it.descripcion && (
                          <p className="mk-ca-desc mk-ca-clamp" data-descripcion="">
                            {it.descripcion}
                          </p>
                        )}
                        {esRecomendado(it) && (
                          <div>
                            <Recomendado />
                          </div>
                        )}
                      </div>
                    </div>
                    {accion}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** Revista: los recomendados grandes arriba (hasta 3) y el resto en lista, como una carta impresa. */
function Revista({ lista, elegir, rapida }: Dibujo) {
  const grupos = lista.grupos ?? [];
  const destacados = grupos
    .flatMap((g, gi) => g.items.map((it, ii) => ({ it, gi, ii })))
    .filter(({ it }) => esRecomendado(it))
    .slice(0, 3);
  const esDestacado = (gi: number, ii: number) => destacados.some((d) => d.gi === gi && d.ii === ii);
  const varios = destacados.length > 1;
  return (
    <div className="mk-ca-pila" data-gap="grande">
      {destacados.length > 0 && (
        <section aria-label="Recomendados">
          <div className="mk-ca-rev-grid" data-varios={varios ? "" : undefined}>
            {destacados.map(({ it, gi, ii }, n) => {
              const { todo, tocable, accion } = partes(gi, ii, elegir, it.nombre, rapida);
              return (
                <div key={`${gi}-${ii}`} className="mk-ca-dest" data-destacado="" data-primero={n === 0 ? "" : undefined} data-varios={varios ? "" : undefined} {...todo}>
                  <div className="mk-ca-abs" {...tocable}>
                    <div className="mk-ca-abs-foto">
                      <Foto it={it} icono={lista.icono} />
                    </div>
                    <span className="mk-ca-dest-etiqueta">{n === 0 ? "La de la casa" : "Recomendado"}</span>
                    <div className="mk-ca-dest-pie">
                      <p className="mk-ca-dest-nombre">{it.nombre}</p>
                      <IngredientesPlato it={it} claro />
                      {it.descripcion && <p className="mk-ca-dest-desc mk-ca-clamp">{it.descripcion}</p>}
                      {it.precio && <p className="mk-ca-dest-precio">{it.precio}</p>}
                      {it.agotado && (
                        <div>
                          <Agotado />
                        </div>
                      )}
                    </div>
                  </div>
                  {accion && <div className="mk-ca-dest-accion">{accion}</div>}
                </div>
              );
            })}
          </div>
        </section>
      )}
      <div className="mk-ca-rev-resto">
        {grupos.map((g, gi) => {
          const resto = g.items.map((it, ii) => ({ it, ii })).filter(({ ii }) => !esDestacado(gi, ii));
          if (!resto.length) return null;
          return (
            <section key={gi} className="mk-ca-seccion" data-grupo={gi}>
              {g.nombre && <TituloGrupo linea>{g.nombre}</TituloGrupo>}
              <div className="mk-ca-rev-lista">
                {resto.map(({ it, ii }) => {
                  const { todo, tocable, accion } = partes(gi, ii, elegir, it.nombre, rapida);
                  return (
                    <div key={ii} className="mk-ca-rev-item" {...todo}>
                      <div className="mk-ca-toque" {...tocable}>
                        <Detalle it={it} />
                      </div>
                      {accion}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/** La letra de tiza de la pizarra. */
const TIZA = "Caveat:wght@600;700";
const pedirLetra: AlNecesitarLetra = (familia) => cargarLetra({ google: [familia] });

/*
 * Pizarra: la carta escrita con tiza en un pizarrón con marco de madera, sin fotos. Sus colores son los de una pizarra
 * (no los de la paleta), así se lee igual en cualquier página; el acento es una tiza amarilla (ver carta-css.ts).
 */
function Pizarra({ lista, elegir, rapida, alNecesitarLetra }: Dibujo) {
  useEffect(() => {
    (alNecesitarLetra ?? pedirLetra)(TIZA);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="mk-ca-pizarra" data-pizarra="">
      <div className="mk-ca-pizarra-malla">
        {(lista.grupos ?? []).map((g, gi) => (
          <section key={gi} className="mk-ca-seccion" data-grupo={gi}>
            {g.nombre && <TituloGrupo>{g.nombre}</TituloGrupo>}
            <div className="mk-ca-pila" style={{ gap: "1rem" }}>
              {g.items.map((it, ii) => {
                const { todo, tocable, accion } = partes(gi, ii, elegir, it.nombre, rapida);
                return (
                  <div key={ii} {...todo}>
                    <div {...tocable}>
                      <div className="mk-ca-linea">
                        <p className="mk-ca-pizarra-nom mk-ca-tiza">
                          {it.nombre}
                          {esRecomendado(it) && (
                            <>
                              <span aria-hidden="true"> ★</span>
                              <span className="mk-ca-solo"> (recomendado)</span>
                            </>
                          )}
                        </p>
                        <div className="mk-ca-pizarra-puntos" />
                        {it.precio && <p className="mk-ca-pizarra-precio mk-ca-tiza">{it.precio}</p>}
                      </div>
                      {it.agotado && <Agotado />}
                      {it.descripcion && (
                        <p className="mk-ca-desc" data-descripcion="">
                          {it.descripcion}
                        </p>
                      )}
                      <FichaProducto ficha={fichaDe(it, false)} />
                    </div>
                    {accion && <div className="mk-ca-pizarra-accion">{accion}</div>}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

/** Carrusel: cada grupo se desliza de lado. Ocupa poco alto en el teléfono y deja ver muchas categorías. */
function Carrusel({ lista, elegir, rapida }: Dibujo) {
  return (
    <div className="mk-ca-pila">
      {(lista.grupos ?? []).map((g, gi) => (
        <section key={gi} className="mk-ca-seccion" data-grupo={gi}>
          {g.nombre && <TituloGrupo>{g.nombre}</TituloGrupo>}
          <ul className="mk-ca-carrusel" aria-label={g.nombre || lista.titulo}>
            {g.items.map((it, ii) => {
              const { todo, tocable, accion } = partes(gi, ii, elegir, it.nombre, rapida);
              return (
                <li key={ii}>
                  <div className="mk-ca-carta-c" data-tarjeta="" data-mk-parte="tarjeta" {...todo}>
                    <div {...tocable}>
                      <div className="mk-ca-rel">
                        <Foto it={it} icono={lista.icono} proporcion="1" />
                        {esRecomendado(it) && (
                          <div className="mk-ca-esquina">
                            <Recomendado />
                          </div>
                        )}
                      </div>
                      <div className="mk-ca-carta-c-datos" data-accion={accion ? "" : undefined}>
                        <p className="mk-ca-nombre">{it.nombre}</p>
                        {it.precio && <p className="mk-ca-precio">{it.precio}</p>}
                      </div>
                      <IngredientesPlato it={it} en="carrusel" />
                      {it.agotado && (
                        <div className="mk-ca-carta-c-agotado">
                          <Agotado />
                        </div>
                      )}
                    </div>
                    {accion && <div className="mk-ca-carta-c-accion">{accion}</div>}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

// El libro lo dibuja motion-kit (LibroQueSeAbre, en CartaConEstilo); aquí, su respaldo: la fila de siempre.
const ESTILOS: Record<Exclude<EstiloCarta, "clasica">, (p: Dibujo) => ReactNode> = { fotos: Fotos, fila: Fila, revista: Revista, carrusel: Carrusel, pizarra: Pizarra, libro: Fila };
/** Los estilos con fotos: en ellos, tocar un plato abre su ficha. La pizarra (y la clásica) son solo texto. */
const CON_FICHA: EstiloCarta[] = ["fotos", "fila", "revista", "carrusel"];

/**
 * La ficha del plato en grande: la foto (o el ícono de la lista), nombre, precio, descripción y su ficha con los
 * ingredientes. Flechas para pasar al plato vecino; se cierra con su botón, con Escape o tocando afuera. Sus botones
 * miden 44 px (en el front, 40: diferencia a propósito, por el toque).
 */
function FichaPlato({ it, icono, onCerrar, onMover, hayVarios, accion }: { it: ItemPrecio; icono?: string; onCerrar: () => void; onMover: (d: number) => void; hayVarios: boolean; accion?: ReactNode }) {
  const cerrar = useRef<HTMLButtonElement>(null);
  useEffect(() => cerrar.current?.focus(), []);
  return (
    <div
      className="mk-ca-dlg"
      role="dialog"
      aria-modal="true"
      aria-label={it.nombre}
      data-ficha-plato=""
      onClick={(e) => e.target === e.currentTarget && onCerrar()}
      onKeyDown={(e) => {
        if (e.key === "Escape") onCerrar();
        if (e.key === "ArrowRight" && hayVarios) onMover(1);
        if (e.key === "ArrowLeft" && hayVarios) onMover(-1);
      }}
    >
      <div className="mk-ca-dlg-caja">
        <div className="mk-ca-rel">
          {it.fotoUrl ? <img className="mk-ca-dlg-foto" src={it.fotoUrl} alt={it.nombre} /> : <Foto it={it} icono={icono} proporcion="16 / 7" />}
          <button ref={cerrar} type="button" className="mk-ca-dlg-boton" data-lado="cerrar" aria-label="Cerrar" onClick={onCerrar}>
            <Icono trazo={icoCerrar} tamano={20} />
          </button>
          {hayVarios && (
            <>
              <button type="button" className="mk-ca-dlg-boton" data-lado="anterior" aria-label="Plato anterior" onClick={() => onMover(-1)}>
                <Icono trazo={icoIzquierda} tamano={22} />
              </button>
              <button type="button" className="mk-ca-dlg-boton" data-lado="siguiente" aria-label="Plato siguiente" onClick={() => onMover(1)}>
                <Icono trazo={icoDerecha} tamano={22} />
              </button>
            </>
          )}
        </div>
        <div className="mk-ca-dlg-cuerpo">
          {esRecomendado(it) && (
            <div>
              <Recomendado />
            </div>
          )}
          <div className="mk-ca-dlg-titulo-fila">
            <h3>{it.nombre}</h3>
            {it.precio && <p className="mk-ca-dlg-precio">{it.precio}</p>}
          </div>
          {it.agotado && (
            <div>
              <Agotado />
            </div>
          )}
          {it.descripcion && <p className="mk-ca-dlg-texto">{it.descripcion}</p>}
          <FichaProducto ficha={fichaDe(it, false)} />
          {accion}
        </div>
      </div>
    </div>
  );
}

export type PropsCarta = {
  lista: ListaPrecios;
  estilo: Exclude<EstiloCarta, "clasica">;
  /** Lo que va al pie de la ficha de un plato (en Pedidos: las opciones y «Agregar al pedido»). `cerrar` la cierra. */
  accion?: (grupo: number, item: number, cerrar: () => void) => ReactNode;
  /** Un botón a la vista en cada plato (en Pedidos, «+ Agregar» o «Elegir»), además de tocarlo para ver su ficha. */
  rapida?: Rapida;
  /** Quién carga la letra del estilo (la pizarra pide «Caveat»); sin él, la carga la propia carta. */
  alNecesitarLetra?: AlNecesitarLetra;
} & ElegirPlato;

/** El libro: la carta como un libro que se abre (motion-kit/momentos). Es para mirar: sin ficha ni carrito. */
function Libro({ lista }: { lista: ListaPrecios }) {
  useEstilosCarta();
  const hojas = (lista.grupos ?? []).map((g) => ({
    titulo: g.nombre,
    lineas: g.items.map((i) => ({ texto: i.nombre, ...(i.descripcion ? { detalle: i.descripcion } : {}), ...(i.precio ? { precio: i.precio } : {}), ...(i.agotado ? { agotado: true } : {}) })),
  }));
  return (
    <div className="mk-ca" data-estilo-carta="libro">
      <ConVida pieza="LibroQueSeAbre" props={{ tapa: { titulo: lista.titulo }, hojas }} respaldo={<CartaConEstilo lista={lista} estilo="fila" />} />
    </div>
  );
}

/**
 * La carta en uno de los estilos de «Carta con fotos». La clásica la dibuja PreciosLista. En lo público, en los
 * estilos con fotos, tocar un plato abre su ficha; en el editor (`onElegir`), lo elige.
 */
export function CartaConEstilo(props: PropsCarta) {
  // El libro es para mirar; en el editor (donde se elige cada plato) cae en la fila.
  if (props.estilo === "libro" && !props.onElegir) return <Libro lista={props.lista} />;
  return <CartaTocable {...props} />;
}

function CartaTocable({ lista, estilo, accion, rapida, alNecesitarLetra, ...elegir }: PropsCarta) {
  useEstilosCarta();
  const Dibujo = ESTILOS[estilo];
  const caja = useRef<HTMLDivElement>(null);
  const [visto, setVisto] = useState<{ gi: number; ii: number } | null>(null);
  const todos = (lista.grupos ?? []).flatMap((g, gi) => g.items.map((it, ii) => ({ it, gi, ii })));
  // La pizarra es solo texto, salvo cuando se pide desde ella (con acción rápida): ahí también abre su ficha.
  const conFicha = !elegir.onElegir && (CON_FICHA.includes(estilo) || (estilo === "pizarra" && Boolean(rapida)));
  const actual = visto && todos.find((x) => x.gi === visto.gi && x.ii === visto.ii);
  const cerrar = () => {
    const id = visto && `${visto.gi}-${visto.ii}`;
    setVisto(null);
    // El foco vuelve al plato que abrió la ficha.
    if (id) caja.current?.querySelector<HTMLElement>(`[data-plato="${id}"]`)?.focus();
  };
  const mover = (d: number) => {
    if (!actual) return;
    const n = todos.indexOf(actual);
    const x = todos[(n + d + todos.length) % todos.length];
    setVisto({ gi: x.gi, ii: x.ii });
  };
  return (
    <div ref={caja} className="mk-ca" data-estilo-carta={estilo}>
      <Dibujo lista={lista} elegir={conFicha ? { onVer: (gi, ii) => setVisto({ gi, ii }) } : elegir} rapida={conFicha ? rapida : undefined} alNecesitarLetra={alNecesitarLetra} />
      {conFicha && actual && <FichaPlato key={`${actual.gi}-${actual.ii}`} it={actual.it} icono={lista.icono} onCerrar={cerrar} onMover={mover} hayVarios={todos.length > 1} accion={accion?.(actual.gi, actual.ii, cerrar)} />}
    </div>
  );
}
