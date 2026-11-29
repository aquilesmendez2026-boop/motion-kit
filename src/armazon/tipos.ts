// Los tipos del armazón de la página (motion-kit/armazon). Ver docs/superpowers/specs/2026-11-28-armazon-pagina-design.md.
import type { EnVivo, Proxima } from "../bloques/envivo";
import type { BloqueGuardado, TipoBloque } from "../diseno";
import type { Colores } from "../temas/tipos";
import type { Enlace } from "../bloques/tipos";
import type { DatosContacto } from "../bloques/contacto-enlaces";
import type { Aire } from "../pagina/MarcoBloque";

export type BotonesMarca = "pildora" | "redondo" | "cuadrado" | "dura" | "doble" | "neon" | "sello" | "subrayado";
export type BotonFijoMarca = "auto" | "pedir" | "reservar" | "whatsapp" | "ninguno";

/** El diseño guardado de la página (la forma del backend; el front lo pasa tal cual). */
export interface DisenoPagina {
  tema?: string;
  paleta?: string;
  /** Una base de colores de La Mente: pisa la paleta. */
  colores?: Partial<Colores> & { textoSuave?: string };
  marca?: { aire?: Aire; botones?: BotonesMarca; botonFijo?: BotonFijoMarca };
  bloques: BloqueGuardado[];
  /** La receta de motion-kit (relatos, encabezado del equipo). */
  motionkit?: Record<string, unknown>;
  partitura?: { dato: unknown };
}

/** Un ítem del «Menú a tu medida»: una sección de la página o un enlace propio (solo https). */
export type ItemMenu = { seccion: string; texto?: string; url?: undefined } | { url: string; texto: string; seccion?: undefined };

/** Lo del negocio que usa la página entera (el encabezado, la barra, el contacto, la ubicación, la cinta). */
export interface NegocioPagina {
  nombre: string;
  /** El link del negocio: semilla de los relatos y de «viva». */
  slug: string;
  logoUrl?: string;
  portadaUrl?: string;
  descripcion?: string;
  lema?: string;
  horario?: string;
  direccion?: string;
  mapsUrl?: string;
  resenaGoogle?: string;
  contacto?: DatosContacto;
  menu?: ItemMenu[];
  /** Lo que transmite ahora (el backend solo lo manda mientras dura): «directo», el bloque envivo y el punto en las redes. */
  envivo?: EnVivo;
  /** La próxima transmisión (`inicio` en ISO con desfase). */
  proxima?: Proxima;
}

/** Los datos de cada bloque, por su tipo. Un tipo sin entrada no se dibuja (salvo encabezado, cinta, contacto y ubicación, que salen del negocio). */
export type BloquesPagina = Partial<Record<TipoBloque, { datos: unknown; enlaces?: unknown; ejemplo?: boolean }>>;

export interface EnlacesPagina {
  /** Solo si el negocio tiene calendarios para reservar: el botón destacado y el del encabezado. */
  reservar?: Enlace;
  /** Solo si el negocio recibe pedidos. */
  pedido?: Enlace;
  cuenta?: Enlace;
  /** El registro en el panel de La Mente (el sello del pie). */
  registro?: Enlace;
  privacidad?: Enlace;
  seguridad?: Enlace;
  terminos?: Enlace;
}

/** Un botón con su destino ya armado. */
export type Accion = { texto: string; href: string; externo?: boolean };
export type EnlaceBarra = { texto: string; href: string; externo?: boolean };
export type DatoPortada = { titulo: string; texto: string };
