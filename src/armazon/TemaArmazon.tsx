// El tema de la página entera: el <article> que mide el ancho de la página (container query) y declara las --mk-* del
// tema, la paleta, la base de colores y la marca. Del front: TemaPagina.tsx. Recibe el tema y la paleta ya resueltos
// (el front los toma de su copia del contrato): así el armazón no trae los datos de todos los temas.
import { useEffect, type CSSProperties, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { useStyles } from "../utils/styles";
import { cargarLetra } from "../temas/letras";
import { variablesDe } from "../temas/variables";
import type { Colores, Paleta, Tema } from "../temas/tipos";
import { estilosTemaArmazon } from "./tema-css";
import type { BotonesMarca, DisenoPagina } from "./tipos";

/** La forma de los botones de la marca (del front, TemaPagina.tsx). */
export const BOTONES: Record<BotonesMarca, string> = { pildora: "9999px", redondo: "12px", cuadrado: "0px", dura: "6px", doble: "10px", neon: "10px", sello: "8px", subrayado: "0px" };
const LETRA_TEXTO = "'Inter', system-ui, sans-serif";
const LETRA_TITULO = "'Outfit', 'Inter', system-ui, sans-serif";

const hex6 = (c?: string) => (c && /^#[0-9a-f]{3}$/i.test(c) ? `#${[...c.slice(1)].map((x) => x + x).join("")}` : c && /^#[0-9a-f]{6}$/i.test(c) ? c : undefined);
const luz = (h: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const x = parseInt(h.slice(i, i + 2), 16) / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a: string, b: string) => (Math.max(luz(a), luz(b)) + 0.05) / (Math.min(luz(a), luz(b)) + 0.05);
/** El acento como texto: el acento si se lee (AA) sobre el fondo y la superficie; si no, el color del texto. */
function acentoTexto(v: Record<string, string>): string {
  const [acento, fondo, superficie, texto] = ["--mk-acento", "--mk-fondo", "--mk-superficie", "--mk-texto"].map((k) => hex6(v[k]));
  if (!acento || !fondo || !texto) return "initial";
  const seLee = contraste(acento, fondo) >= 4.5 && (!superficie || contraste(acento, superficie) >= 4.5);
  return seLee ? v["--mk-acento"] : v["--mk-texto"];
}

export interface EstiloPagina {
  tema: Tema;
  /** La paleta del diseño (o, si no eligió, la del tema). Sin ella, los colores propios del tema. */
  paleta?: Pick<Paleta, "id" | "colores">;
}

/** Las variables de la página: las del tema (variablesDe, que corta lo heredado) más lo que el front hace distinto. */
export function variablesArmazon({ tema, paleta }: EstiloPagina, { colores, marca }: { colores?: DisenoPagina["colores"]; marca?: DisenoPagina["marca"] } = {}): Record<string, string> {
  // La base de colores del backend viene con las claves del front (textoSuave): aquí es `suave`.
  // Un tema propio con colores propios (ya revisados en AA) manda: ni la paleta ni la base de colores los pisan.
  if (tema.base && tema.colores) {
    paleta = undefined;
    colores = undefined;
  }
  const { textoSuave, ...resto } = (colores ?? {}) as Partial<Colores> & { textoSuave?: string };
  const base = colores ? { ...resto, ...(textoSuave ? { suave: textoSuave } : {}) } : undefined;
  const conPaleta = base ? { colores: { ...(paleta?.colores ?? tema.colores ?? {}), ...base } as Colores } : paleta;
  const v = variablesDe(tema, { para: "pagina", paleta: conPaleta });
  // Con letra y forma, el tema tiene «estilo» (como lo arma el front); el clásico no.
  const estilo = tema.letra && tema.forma ? { letra: tema.letra, forma: tema.forma } : undefined;
  return {
    ...v,
    "--mk-acento-texto": acentoTexto(v),
    "--mk-fuente-texto": LETRA_TEXTO,
    "--mk-fuente-titulo": estilo?.letra.fuenteTitulo ?? LETRA_TITULO,
    "--mk-radio-boton": marca?.botones ? BOTONES[marca.botones] : (estilo?.forma.radioBoton ?? "9999px"),
    "--mk-esquina": estilo?.forma.radioTarjeta ?? "initial",
    "--mk-esquina-redonda": estilo?.forma.radioBoton ?? "initial",
    "--mk-titulo-mayusculas": estilo ? (estilo.letra.mayusculas ? "uppercase" : "none") : "initial",
    "--mk-titulo-espaciado": estilo ? (estilo.letra.espaciado ?? "normal") : "initial",
    "--mk-titulo-peso": estilo ? String(estilo.letra.peso ?? 800) : "initial",
    "--mk-titulo-brillo": estilo?.letra.brillo ? `0 0 0.35em color-mix(in srgb,var(--mk-acento) 75%,transparent),0 0 1.2em color-mix(in srgb,var(--mk-acento) 45%,transparent)` : "none",
  };
}

export interface TemaArmazonProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  estilo: EstiloPagina;
  colores?: DisenoPagina["colores"];
  marca?: DisenoPagina["marca"];
  ref?: Ref<HTMLElement>;
  /** No cargar la letra del tema (quien usa la página la carga por su cuenta). */
  sinLetras?: boolean;
  /** La página pública: llena al menos la pantalla (así no asoma el fondo del body bajo el pie). */
  pantallaCompleta?: boolean;
  children: ReactNode;
}

export function TemaArmazon({ estilo, colores, marca, sinLetras = false, pantallaCompleta = false, className, style, children, ...resto }: TemaArmazonProps) {
  useStyles("armazon-tema", estilosTemaArmazon());
  const { tema, paleta } = estilo;
  useEffect(() => {
    if (!sinLetras && tema.letra && tema.forma) cargarLetra(tema.letra);
  }, [tema, sinLetras]);
  const vars = variablesArmazon(estilo, { colores, marca }) as CSSProperties;
  return (
    <article
      {...resto}
      className={className ? `mk-armazon ${className}` : "mk-armazon"}
      data-mk-tema={tema.id}
      data-mk-para="pagina"
      data-tema={tema.base ?? tema.id}
      data-paleta={paleta?.id}
      data-base={colores ? "" : undefined}
      data-botones={marca?.botones}
      data-estilo={tema.letra && tema.forma ? "" : undefined}
      data-pantalla-completa={pantallaCompleta ? "" : undefined}
      style={{ ...vars, containerType: "inline-size", ...style }}
    >
      {children}
    </article>
  );
}
