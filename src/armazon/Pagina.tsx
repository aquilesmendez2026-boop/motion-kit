// La página pública entera de un negocio de La Mente, a partir de su diseño guardado y sus datos (el armazón): el tema,
// avisos, la barra, el encabezado (con sus botones y su banda), «lo más pedido», los bloques en filas, la pausa de lo que
// no está en pantalla, el pie y el botón fijo del teléfono. Responsiva: todo mide el ancho de la página. Del front:
// PaginaNegocio.tsx. Ver docs/superpowers/specs/2026-11-28-armazon-pagina-design.md.
import { Fragment, useEffect, useRef, type CSSProperties, type HTMLAttributes } from "react";
import { useStyles } from "../utils/styles";
import { Bloque, precargarBloques, type BloqueProps } from "../bloques/Bloque";
import type { Enlace } from "../bloques/tipos";
import type { BloqueGuardado } from "../diseno";
import type { DestacadoCarta } from "../bloques/carta/destacados";
import { accionesEncabezado, bandaPortada, bloquesVisibles, botonFijo, datosBarra, filasDe, franjaDe } from "./componer";
import { TemaArmazon, type EstiloPagina } from "./TemaArmazon";
import { BarraPagina } from "./BarraPagina";
import { SelloPagina } from "./SelloPagina";
import { BotonFijo } from "./BotonFijo";
import { perezoso } from "./perezoso";
import { hrefDe } from "./enlace";
import { beneficiosDeRegistro } from "../bloques/registro-beneficios";
import { ConRelatos, RelatoDeBloque, cargarRelatos as cargarRelatosMk, tieneRelatos } from "./Relatos";
import { EncabezadoDelEquipo, cargarDirector, cargarEncabezado as cargarEncabezadoMk, type ColoresBase } from "./EncabezadoDelEquipo";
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
  /** La página pública: la barra queda fija arriba y la página llena la pantalla; en la vista previa del panel, no. */
  pantallaCompleta?: boolean;
  /** Atributos sueltos para la barra, el encabezado y el pie (por ejemplo, los `data-soporte` del panel). */
  atributosBarra?: Record<string, string | undefined>;
  atributosEncabezado?: Record<string, string | undefined>;
  atributosPie?: Record<string, string | undefined>;
  /** Atributos sueltos para cada bloque, por su tipo (por ejemplo `data-soporte="pagina.<tipo>"`): llegan también a los que
   * Pagina arma sola (registro, en vivo). Lo que trae `bloques[tipo]` manda sobre ellos. */
  atributosBloque?: (tipo: string) => Record<string, string | undefined> | undefined;
  /** Solo en el editor del panel: la descripción del encabezado se escribe tocándola. */
  alEditarDescripcion?: (texto: string) => void;
  /** Se cerró el aviso: quien usa la página decide si lo recuerda. */
  alCerrarAviso?: (avisoId: string) => void;
  sinLetras?: boolean;
  /** La base de los archivos de la página (sin barra final): con ella se arman las fotos de la receta del equipo. */
  urlArchivos?: string;
  /** El reloj de «en vivo» (por defecto Date.now): la demo y las pruebas lo fijan. */
  ahora?: () => number;
}

/** Deja listo lo que la página va a dibujar (sus bloques y, si se pide, «lo más pedido»). Nunca rechaza: dice qué no bajó.
 * Con `bloques` y `negocio` baja solo los bloques que se van a dibujar (los mismos que filtra `Pagina`). */
export async function precargarPagina(
  diseno: Pick<DisenoPagina, "bloques" | "motionkit" | "partitura">,
  { cargar, loMasPedido = false, cargarRelatos = cargarRelatosMk, cargarEncabezado = cargarEncabezadoMk, bloques, negocio }: { cargar?: (tipo: string) => Promise<unknown>; loMasPedido?: boolean; cargarRelatos?: () => Promise<unknown>; cargarEncabezado?: () => Promise<unknown>; bloques?: BloquesPagina; negocio?: NegocioPagina } = {},
): Promise<string[]> {
  const tipos = (bloques && negocio ? bloquesVisibles(diseno, bloques, negocio) : diseno.bloques.filter((b) => b.visible)).map((b) => b.tipo as string);
  // El registro lo arma Pagina con «Mi cuenta» (no viene en `bloques`): si el diseño lo tiene, se baja igual.
  if (diseno.bloques.some((b) => b.tipo === "registro" && b.visible) && !tipos.includes("registro")) tipos.push("registro");
  const nada = () => undefined;
  const [fallaron] = await Promise.all([
    precargarBloques(tipos, cargar),
    loMasPedido ? loMas.precargar() : undefined,
    tieneRelatos(diseno.motionkit) ? cargarRelatos().catch(nada) : undefined,
    recetaDelEquipo(diseno) ? cargarEncabezado().catch(nada) : undefined,
    diseno.partitura ? cargarDirector().catch(nada) : undefined,
  ]);
  return fallaron;
}

/** La receta del encabezado del equipo, si el diseño la trae. */
const recetaDelEquipo = (diseno: Pick<DisenoPagina, "motionkit">) => {
  const r = diseno.motionkit?.encabezado;
  return r && typeof r === "object" ? (r as Record<string, unknown>) : undefined;
};

/** Los calendarios de la agenda con su enlace, para el encabezado «reserva». */
function calendariosDeAgenda(agenda: BloquesPagina["agenda"]) {
  const cals = (agenda?.datos as { calendarios?: { calendarioId: string; nombre: string }[] } | undefined)?.calendarios ?? [];
  const enlace = (agenda?.enlaces as { calendario?: (id: string) => Enlace } | undefined)?.calendario;
  return cals.flatMap((c) => {
    const r = hrefDe(enlace?.(c.calendarioId));
    return r ? [{ nombre: c.nombre, href: r.href, ...(r.externo ? { externo: true } : {}) }] : [];
  });
}

/**
 * Lo que recibe el encabezado del equipo: el tema (con un tema propio, su base), la paleta y la base de colores. Un tema
 * propio con colores propios pasa sus colores (con las claves del front) y ninguna paleta: así el encabezado se ve como
 * el resto de la página.
 */
export function estiloDelEquipo(estilo: EstiloPagina, diseno: Pick<DisenoPagina, "paleta" | "colores">): { tema: string; paleta?: string; colores?: ColoresBase } {
  const t = estilo.tema;
  if (t.base && t.colores) {
    const { suave, cartel: _c, ...c } = t.colores;
    return { tema: t.base, colores: { ...c, textoSuave: suave } as ColoresBase };
  }
  return { tema: t.base ?? t.id, paleta: estilo.paleta?.id ?? diseno.paleta, colores: diseno.colores as ColoresBase | undefined };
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

export function Pagina({ diseno, estilo, negocio, bloques: bloquesDados = {}, enlaces = {}, destacados = [], enlaceLista, sello = {}, pantallaCompleta = false, atributosBarra, atributosEncabezado, atributosPie, atributosBloque, alEditarDescripcion, alCerrarAviso, sinLetras, urlArchivos, ahora = Date.now, ...resto }: PaginaProps) {
  useStyles("armazon-pagina", estilos());
  // El registro se arma solo con «Mi cuenta» y los beneficios de los bloques de la página (sin datos del front).
  // Los beneficios salen de los bloques que de verdad se dibujan (no de los que el diseño nombra sin datos).
  const bloques: BloquesPagina =
    enlaces.cuenta && bloquesDados.registro == null
      ? { ...bloquesDados, registro: { datos: { beneficios: beneficiosDeRegistro(bloquesVisibles(diseno, bloquesDados, negocio, ahora()).map((b) => b.tipo)) }, enlaces: { cuenta: enlaces.cuenta } } }
      : bloquesDados;
  const raiz = useRef<HTMLElement>(null);
  usePausa(raiz);
  const lista = bloquesVisibles(diseno, bloques, negocio, ahora());
  const conBloqueVivo = lista.some((x) => x.tipo === "envivo");
  const barra = datosBarra({ negocio, lista, enlaces });
  const acciones = accionesEncabezado({ negocio, lista, reservar: barra.reservar });
  const banda = bandaPortada(negocio, { pedidos: bloques.pedidos != null, reservar: Boolean(barra.reservar) });
  const fijo = botonFijo(diseno.marca?.botonFijo, barra);
  const aire = diseno.marca?.aire ?? "normal";
  const avisos = diseno.bloques.find((x) => x.tipo === "avisos" && x.visible);
  const conRelatos = tieneRelatos(diseno.motionkit);
  const receta = recetaDelEquipo(diseno);

  const propsDe = (b: BloqueGuardado, franja: string, dibujo?: string): BloqueProps => {
    const { tipo, version, visible: _v, junto: _j, fondo: _f, ...ajustes } = b;
    const base = { ...atributosBloque?.(tipo), tipo, version, franja, ajustes: { ...ajustes, ...(dibujo ? { dibujo } : {}) }, aire, portadaUrl: negocio.portadaUrl };
    const dado = bloques[tipo];
    switch (tipo) {
      case "encabezado": {
        // «reserva»: un botón por calendario de la agenda, con su enlace (sale de lo que ya trae la agenda).
        const calendarios = b.version === "reserva" ? calendariosDeAgenda(bloques.agenda) : undefined;
        // «directo»: lo que transmite, la próxima y si «Ver en vivo» va al bloque de la página.
        const directo = b.version === "directo" ? { envivo: negocio.envivo, proxima: negocio.proxima, anclaEnVivo: conBloqueVivo } : {};
        return { ...base, ...atributosEncabezado, tema: estilo.tema.base ?? estilo.tema.id, capa: estilo.tema.capa, alEditarDescripcion, ahora, datos: { nombre: negocio.nombre, logoUrl: negocio.logoUrl, descripcion: negocio.descripcion, acciones, banda, ...(calendarios?.length ? { calendarios } : {}), ...directo } } as BloqueProps;
      }
      case "contacto":
        return { ...base, ...dado, datos: dado?.datos ?? negocio.contacto ?? {} } as BloqueProps;
      case "ubicacion":
        return { ...base, ...dado, datos: dado?.datos ?? { direccion: negocio.direccion, mapsUrl: negocio.mapsUrl, horario: negocio.horario, resenaGoogle: negocio.resenaGoogle } } as BloqueProps;
      case "envivo":
        return { ...base, ahora, datos: { envivo: negocio.envivo, proxima: negocio.proxima } } as BloqueProps;
      case "enlaces":
        // La marca «En vivo» en los enlaces de la red que transmite.
        return { ...base, ...dado, datos: { ...(dado?.datos as object), ...(negocio.envivo ? { envivo: negocio.envivo.plataforma } : {}) } } as BloqueProps;
      case "cinta":
        return { ...base, ...dado, datos: dado?.datos ?? { lema: negocio.lema ?? "", palabras: conRelatos } } as BloqueProps;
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
    <TemaArmazon {...resto} ref={raiz} estilo={estilo} colores={diseno.colores} marca={diseno.marca} sinLetras={sinLetras} pantallaCompleta={pantallaCompleta} data-con-boton-fijo={fijo ? "" : undefined}>
      {avisos && bloques.avisos != null && <Bloque {...({ tipo: "avisos", version: avisos.version, ...bloques.avisos, alCerrar: alCerrarAviso } as unknown as BloqueProps)} />}
      <BarraPagina nombre={negocio.nombre} logoUrl={negocio.logoUrl} enlaces={barra.enlaces} destacado={barra.destacado} cuenta={enlaces.cuenta} fija={pantallaCompleta} {...atributosBarra} />
      <ConRelatos receta={diseno.motionkit} semilla={negocio.slug}>
      {filas.map((fila) => {
        const bloquesFila = fila.map(({ b, props }) => (
          <Fragment key={b.tipo}>
            <RelatoDeBloque tipo={b.tipo}>
              {b.tipo === "encabezado" && receta ? (
                <EncabezadoDelEquipo
                  receta={{ ...receta, ...(receta.logo === undefined && negocio.logoUrl ? { logo: negocio.logoUrl } : {}), ...(receta.nombre === undefined ? { nombre: negocio.nombre } : {}) }}
                  {...estiloDelEquipo(estilo, diseno)}
                  urlArchivos={urlArchivos}
                  partitura={diseno.partitura?.dato}
                  atributos={atributosEncabezado}
                  respaldo={<Bloque {...props} />}
                />
              ) : (
                <Bloque {...props} />
              )}
            </RelatoDeBloque>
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
      </ConRelatos>
      <SelloPagina registro={enlaces.registro} privacidad={enlaces.privacidad} seguridad={enlaces.seguridad} terminos={enlaces.terminos} sinMarca={sello.sinMarca} contacto={sello.contacto} negocio={negocio.nombre} {...atributosPie} />
      {fijo && <BotonFijo accion={fijo} />}
    </TemaArmazon>
  );
}
