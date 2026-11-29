// La composición de la página, sin React: qué se dibuja, las franjas, los bloques lado a lado, la barra, los botones del
// encabezado, la banda de la portada y el botón fijo. Del front: PaginaNegocio.tsx (93-336) y BarraNegocio.tsx (datosBarra).
import { BLOQUES, FIJOS, type BloqueGuardado, type TipoBloque } from "../diseno";
import { versionDe } from "../bloques/comun";
import { enlacesDeContacto } from "../bloques/contacto-enlaces";
import { esLinkResenaGoogle } from "../bloques/resena-google";
import { proximaVigente } from "../bloques/envivo";
import type { Enlace } from "../bloques/tipos";
import type { Franja } from "../pagina/MarcoBloque";
import { hrefDe } from "./enlace";
import type { Accion, BloquesPagina, BotonFijoMarca, DatoPortada, EnlaceBarra, EnlacesPagina, NegocioPagina } from "./tipos";

const FIJO = new Set<string>([...FIJOS.arriba, ...FIJOS.abajo]);
export const esFijo = (tipo: string) => FIJO.has(tipo);

/** El nombre de cada sección en la barra (las demás no van en la barra sin «Menú a tu medida»). */
export const TEXTO_ENLACE: Partial<Record<TipoBloque, string>> = {
  precios: "Precios", agenda: "Reservar", contacto: "Contacto", ubicacion: "Ubicación", sellos: "Sellos", pedidos: "Pedidos",
  clases: "Clases", calendario: "Calendario", cotizaciones: "Cotizar",
};

/** El nombre de cada sección (el de SOPORTE_BLOQUES del front), para el «Menú a tu medida» sin texto. */
export const NOMBRES: Record<TipoBloque, string> = {
  encabezado: "Portada", precios: "Precios", contacto: "Contacto", ubicacion: "Ubicación", agenda: "Agenda", sellos: "Tarjeta de sellos",
  pedidos: "Pedidos", buzon: "Buzón", encuestas: "Encuesta", resenas: "Reseñas", sorteos: "Sorteo", eventos: "Eventos",
  novedades: "Novedades", enlaces: "Enlaces", episodios: "Episodios", galeria: "Galería", secciones: "Secciones extra",
  clases: "Horario de clases", cotizaciones: "Pedir presupuesto", calendario: "Calendario", avisos: "Avisos", cinta: "Cinta", envivo: "En vivo", registro: "Únete", directorio: "Directorio",
};

/** Una URL ya armada como `href`, y si va en otra pestaña (vive en enlace.ts). */
export { hrefDe };

/** ¿El bloque tiene algo que mostrar? Lo decide quien pasa `bloques`; encabezado, cinta, contacto y ubicación salen del negocio. */
export function tieneDatos(tipo: string, bloques: BloquesPagina, negocio: NegocioPagina, ahora = Date.now()): boolean {
  if (tipo === "encabezado") return true;
  // En vivo: mientras transmite, o con una próxima que todavía no pasa (sale del negocio, no de `bloques`).
  if (tipo === "envivo") return Boolean(negocio.envivo || proximaVigente(negocio.proxima, ahora));
  if (tipo === "avisos") return false;
  if ((bloques as Record<string, unknown>)[tipo] != null) return true;
  if (tipo === "cinta") return Boolean(negocio.lema);
  if (tipo === "contacto") return enlacesDeContacto(negocio.contacto).length > 0;
  if (tipo === "ubicacion") return Boolean(negocio.direccion || negocio.horario || esLinkResenaGoogle(negocio.resenaGoogle));
  return false;
}

/** Los bloques que se dibujan, en orden y con su versión normalizada (sin avisos, que va arriba de la barra). Como en el
 * front, el encabezado sale siempre y primero (aunque falte o venga escondido; FIJOS.arriba) y un tipo repetido sale una vez. */
export function bloquesVisibles(diseno: { bloques: BloqueGuardado[] }, bloques: BloquesPagina, negocio: NegocioPagina, ahora = Date.now()): BloqueGuardado[] {
  const vistos = new Set<string>();
  const unicos = diseno.bloques.filter((x) => !vistos.has(x.tipo) && Boolean(vistos.add(x.tipo)));
  const propio = unicos.find((x) => x.tipo === "encabezado");
  const encabezado = { ...(propio ?? { tipo: "encabezado", version: versionDe("encabezado", undefined) }), visible: true } as BloqueGuardado;
  const conEncabezado = [encabezado, ...unicos.filter((x) => x.tipo !== "encabezado")];
  return conEncabezado
    .filter((x) => x.visible && Object.prototype.hasOwnProperty.call(BLOQUES, x.tipo) && tieneDatos(x.tipo, bloques, negocio, ahora))
    .map((x) => ({ ...x, version: versionDe(x.tipo, x.version) }));
}

const DE_FONDO: Record<string, Franja> = { liso: "fondo", superficie: "superficie", acento: "acento", foto: "foto" };

/** La franja de un bloque: la que eligió el dueño, el acento de los que lo llevan, o la alternancia (n es el turno). */
export function franjaDe(b: BloqueGuardado, n: number): { franja: Franja; dibujo?: string; siguiente: number } {
  const elegida = b.fondo ? DE_FONDO[b.fondo] : undefined;
  const dibujo = b.fondo && !elegida ? b.fondo : undefined;
  if (elegida) return { franja: elegida, siguiente: n };
  const deAcento = (b.tipo === "ubicacion" && b.version === "tarjeta") || (b.tipo === "pedidos" && b.version === "destacado") || b.tipo === "cinta";
  if (deAcento) return { franja: "acento", ...(dibujo ? { dibujo } : {}), siguiente: n };
  return { franja: n % 2 === 0 ? "fondo" : "superficie", ...(dibujo ? { dibujo } : {}), siguiente: n + 1 };
}

/** Las filas: un bloque con `junto` va al lado del siguiente, hasta 3 por fila; los fijos van solos. */
export function filasDe(lista: BloqueGuardado[]): BloqueGuardado[][] {
  const filas: BloqueGuardado[][] = [];
  for (const b of lista) {
    const ultima = filas[filas.length - 1];
    const anterior = ultima?.[ultima.length - 1];
    if (ultima && anterior?.junto && !esFijo(anterior.tipo) && !esFijo(b.tipo) && ultima.length < 3) ultima.push(b);
    else filas.push([b]);
  }
  return filas;
}

/** El canal de contacto para «Escríbenos»: WhatsApp, si no el primero. */
const canalDe = (negocio: NegocioPagina) => {
  const e = enlacesDeContacto(negocio.contacto);
  return e.find((x) => x.tipo === "whatsapp") ?? e[0];
};

/** La barra: los enlaces a las secciones (o el «Menú a tu medida») y un solo botón destacado (reservar, pedir o WhatsApp). */
export function datosBarra({ negocio, lista, enlaces, base = "" }: { negocio: NegocioPagina; lista: BloqueGuardado[]; enlaces: EnlacesPagina; base?: string }): { enlaces: EnlaceBarra[]; destacado?: Accion; reservar?: Accion; pedir?: Accion; whatsapp?: Accion } {
  const dibujados = new Set(lista.map((x) => x.tipo as string));
  const nombre = (tipo: string) => TEXTO_ENLACE[tipo as TipoBloque] ?? NOMBRES[tipo as TipoBloque] ?? tipo;
  const deLaBarra: EnlaceBarra[] = negocio.menu
    ? negocio.menu.flatMap((m): EnlaceBarra[] => {
        if (m.seccion !== undefined) return dibujados.has(m.seccion) ? [{ texto: m.texto || nombre(m.seccion), href: `${base}#${m.seccion}` }] : [];
        return /^https:\/\//.test(m.url) && m.texto ? [{ texto: m.texto, href: m.url, externo: true }] : [];
      })
    : lista.filter((x) => TEXTO_ENLACE[x.tipo]).map((x) => ({ texto: TEXTO_ENLACE[x.tipo] as string, href: `${base}#${x.tipo}` }));
  // Como en el front: reservar y pedir salen si el negocio tiene el módulo (quien usa la página pasa el enlace solo
  // entonces), aunque el bloque no esté en el diseño.
  const r = hrefDe(enlaces.reservar);
  const p = hrefDe(enlaces.pedido);
  const w = enlacesDeContacto(negocio.contacto).find((e) => e.tipo === "whatsapp");
  const reservar = r && { texto: "Reservar hora", ...r };
  const pedir = p && { texto: "Hacer pedido", ...p };
  const whatsapp = w && { texto: "WhatsApp", href: w.href, externo: true };
  return { enlaces: deLaBarra, destacado: reservar ?? pedir ?? whatsapp, reservar, pedir, whatsapp };
}

/** Los botones del encabezado, dos como mucho: reservar, «Ver precios» (si se dibuja precios) y «Escríbenos». */
export function accionesEncabezado({ negocio, lista, reservar }: { negocio: NegocioPagina; lista: BloqueGuardado[]; reservar?: Accion }): Accion[] {
  const canal = canalDe(negocio);
  return [
    ...(reservar ? [reservar] : []),
    ...(lista.some((x) => x.tipo === "precios") ? [{ texto: "Ver precios", href: "#precios" }] : []),
    ...(canal ? [{ texto: "Escríbenos", href: canal.href, ...(canal.tipo !== "telefono" && canal.tipo !== "correo" ? { externo: true } : {}) }] : []),
  ].slice(0, 2);
}

/** La franja de datos de la portada «banda»: horario, dirección y pedidos o reservas. */
export function bandaPortada(negocio: NegocioPagina, { pedidos = false, reservar = false }: { pedidos?: boolean; reservar?: boolean }): DatoPortada[] {
  return [
    ...(negocio.horario ? [{ titulo: "Horario", texto: negocio.horario }] : []),
    ...(negocio.direccion ? [{ titulo: "Dirección", texto: negocio.direccion }] : []),
    ...(pedidos ? [{ titulo: "Pedidos", texto: "Pide en línea" }] : reservar ? [{ titulo: "Reservas", texto: "Elige tu hora en línea" }] : []),
  ];
}

/** El botón fijo del teléfono, según la marca: «auto» (o sin valor) toma el destacado de la barra. */
export function botonFijo(eleccion: BotonFijoMarca | undefined, o: { destacado?: Accion; reservar?: Accion; pedir?: Accion; whatsapp?: Accion }): Accion | undefined {
  switch (eleccion ?? "auto") {
    case "auto":
      return o.destacado;
    case "pedir":
      return o.pedir;
    case "reservar":
      return o.reservar;
    case "whatsapp":
      return o.whatsapp && { ...o.whatsapp, texto: "Escríbenos por WhatsApp" };
    default:
      return undefined;
  }
}
