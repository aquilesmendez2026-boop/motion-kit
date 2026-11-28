// La página pública entera de un negocio de La Mente, a partir de su diseño guardado y sus datos (el armazón): el tema,
// avisos, la barra, el encabezado (con sus botones y su banda), «lo más pedido», los bloques en filas, la pausa de lo que
// no está en pantalla, el pie y el botón fijo del teléfono. Responsiva: todo mide el ancho de la página. Del front:
// PaginaNegocio.tsx. Ver docs/superpowers/specs/2026-11-28-armazon-pagina-design.md.
import { Fragment, useEffect, useRef, type CSSProperties, type HTMLAttributes } from "react";
import { useStyles } from "../utils/styles";
import { Bloque, precargarBloques, type BloqueProps } from "../bloques/Bloque";
import type { Enlace } from "../bloques/tipos";
import type { BloqueGuardado } from "../diseno";
import type { DestacadoCarta } from "../bloques/carta/LoMasPedido";
import { accionesEncabezado, bandaPortada, bloquesVisibles, botonFijo, datosBarra, filasDe, franjaDe } from "./componer";
import { TemaArmazon, type EstiloPagina } from "./TemaArmazon";
import { BarraPagina } from "./BarraPagina";
import { SelloPagina } from "./SelloPagina";
import { BotonFijo } from "./BotonFijo";
import { perezoso } from "./perezoso";
import type { BloquesPagina, DisenoPagina, EnlacesPagina, NegocioPagina } from "./tipos";

const loMas = perezoso("LoMasPedido", () => import("../bloques/carta/LoMasPedido").then((m) => m.LoMasPedido));

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-ar-fila{display:grid;grid-template-columns:1fr}
@container (min-width:40rem){.mk-ar-fila{grid-template-columns:repeat(var(--mk-ar-n),minmax(0,1fr))}}
`);

/** Los bloques que piden la semilla del negocio para su versión «viva» (que no salgan iguales en dos páginas). */
const CON_SEMILLA = new Set(["sellos", "sorteos", "galeria"]);

export interface PaginaProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  diseno: DisenoPagina;
  /** El tema y la paleta del diseño, ya resueltos por quien usa la página (de su copia del contrato de temas). */
  estilo: EstiloPagina;
  negocio: NegocioPagina;
  bloques?: BloquesPagina;
  enlaces?: EnlacesPagina;
  /** «Lo más pedido»: los destacados de la carta, bajo el encabezado. */
  destacados?: DestacadoCarta[];
  /** A dónde lleva cada destacado (su lista de precios). */
  enlaceLista?: (listaId: string) => Enlace | undefined;
  sello?: { sinMarca?: boolean; contacto?: string | null };
  /** La barra queda fija arriba (la página pública); en la vista previa del panel, no. */
  pantallaCompleta?: boolean;
  /** Solo en el editor del panel: la descripción del encabezado se escribe tocándola. */
  alEditarDescripcion?: (texto: string) => void;
  /** Se cerró el aviso: quien usa la página decide si lo recuerda. */
  alCerrarAviso?: (avisoId: string) => void;
  sinLetras?: boolean;
}

/** Deja listo lo que la página va a dibujar (sus bloques y, si se pide, «lo más pedido»). Nunca rechaza: dice qué no bajó. */
export async function precargarPagina(diseno: Pick<DisenoPagina, "bloques">, { cargar, loMasPedido = false }: { cargar?: (tipo: string) => Promise<unknown>; loMasPedido?: boolean } = {}): Promise<string[]> {
  const tipos = diseno.bloques.filter((b) => b.visible).map((b) => b.tipo as string);
  const [fallaron] = await Promise.all([precargarBloques(tipos, cargar), loMasPedido ? loMas.precargar() : undefined]);
  return fallaron;
}

/** Marca con data-quieto lo que sale de la pantalla: ahí nada se mueve. */
function usePausa(raiz: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = raiz.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((vistos) => vistos.forEach((v) => v.target.toggleAttribute("data-quieto", !v.isIntersecting)));
    el.querySelectorAll("[data-bloque]").forEach((b) => io.observe(b));
    return () => io.disconnect();
  });
}

export function Pagina({ diseno, estilo, negocio, bloques = {}, enlaces = {}, destacados = [], enlaceLista, sello = {}, pantallaCompleta = false, alEditarDescripcion, alCerrarAviso, sinLetras, ...resto }: PaginaProps) {
  useStyles("armazon-pagina", estilos());
  const raiz = useRef<HTMLElement>(null);
  usePausa(raiz);
  const lista = bloquesVisibles(diseno, bloques, negocio);
  const barra = datosBarra({ negocio, lista, enlaces });
  const acciones = accionesEncabezado({ negocio, lista, reservar: barra.reservar });
  const banda = bandaPortada(negocio, { pedidos: Boolean(bloques.pedidos), reservar: Boolean(barra.reservar) });
  const fijo = botonFijo(diseno.marca?.botonFijo, barra);
  const aire = diseno.marca?.aire ?? "normal";
  const avisos = diseno.bloques.find((x) => x.tipo === "avisos" && x.visible);

  const propsDe = (b: BloqueGuardado, franja: string, dibujo?: string): BloqueProps => {
    const { tipo, version, visible: _v, junto: _j, fondo: _f, ...ajustes } = b;
    const base = { tipo, version, franja, ajustes: { ...ajustes, ...(dibujo ? { dibujo } : {}) }, aire, portadaUrl: negocio.portadaUrl };
    const dado = bloques[tipo];
    switch (tipo) {
      case "encabezado":
        return { ...base, tema: estilo.tema.id, alEditarDescripcion, datos: { nombre: negocio.nombre, logoUrl: negocio.logoUrl, descripcion: negocio.descripcion, acciones, banda } } as BloqueProps;
      case "contacto":
        return { ...base, ...dado, datos: dado?.datos ?? negocio.contacto ?? {} } as BloqueProps;
      case "ubicacion":
        return { ...base, ...dado, datos: dado?.datos ?? { direccion: negocio.direccion, mapsUrl: negocio.mapsUrl, horario: negocio.horario, resenaGoogle: negocio.resenaGoogle } } as BloqueProps;
      case "cinta":
        return { ...base, ...dado, datos: dado?.datos ?? { lema: negocio.lema ?? "" } } as BloqueProps;
      default: {
        const datos = CON_SEMILLA.has(tipo) ? { semilla: negocio.slug, ...(dado?.datos as object) } : dado?.datos;
        return { ...base, ...dado, datos } as BloqueProps;
      }
    }
  };

  let n = 0;
  const filas = filasDe(lista).map((fila) =>
    fila.map((b) => {
      const r = franjaDe(b, n);
      n = r.siguiente;
      return { b, props: propsDe(b, r.franja, r.dibujo) };
    }),
  );

  return (
    <TemaArmazon {...resto} ref={raiz} estilo={estilo} colores={diseno.colores} marca={diseno.marca} sinLetras={sinLetras} data-con-boton-fijo={fijo ? "" : undefined}>
      {avisos && bloques.avisos && <Bloque {...({ tipo: "avisos", version: avisos.version, ...bloques.avisos, alCerrar: alCerrarAviso } as unknown as BloqueProps)} />}
      <BarraPagina nombre={negocio.nombre} logoUrl={negocio.logoUrl} enlaces={barra.enlaces} destacado={barra.destacado} cuenta={enlaces.cuenta} fija={pantallaCompleta} />
      {filas.map((fila) => {
        const bloquesFila = fila.map(({ b, props }) => (
          <Fragment key={b.tipo}>
            <Bloque {...props} />
            {b.tipo === "encabezado" && destacados.length > 0 && <loMas.Perezoso items={destacados} enlaceLista={enlaceLista ?? (() => undefined)} />}
          </Fragment>
        ));
        return fila.length === 1 ? (
          bloquesFila[0]
        ) : (
          <div key={fila.map((x) => x.b.tipo).join("-")} className="mk-ar-fila" data-fila="" style={{ "--mk-ar-n": fila.length } as CSSProperties}>
            {bloquesFila}
          </div>
        );
      })}
      <SelloPagina registro={enlaces.registro} privacidad={enlaces.privacidad} seguridad={enlaces.seguridad} terminos={enlaces.terminos} sinMarca={sello.sinMarca} contacto={sello.contacto} negocio={negocio.nombre} />
      {fijo && <BotonFijo accion={fijo} />}
    </TemaArmazon>
  );
}
