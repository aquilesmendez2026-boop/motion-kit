// La página del taller (#taller?vista&…): va dentro del iframe de la barra. Dibuja Pagina con el diseño del estado,
// recibe el estado nuevo por postMessage y avisa qué bloque se tocó. Un toque elige el bloque y no sigue los enlaces.
import { useEffect, useRef, useState } from "react";
import { Pagina, precargarPagina } from "../../src/entradas/armazon";
import { POR_DEFECTO, type BloqueGuardado } from "../../src/diseno";
import { BLOQUES_MUESTRA, DISENOS, ENLACES_MUESTRA, ENVIVO_MUESTRA, NEGOCIO_MUESTRA, SELLO_MUESTRA, estiloDe, relojDemo } from "../datos-muestra";
import { disenoDelTaller, leerEstado } from "./estado";

/** Lo que la barra le manda a la vista, y lo que la vista le avisa a la barra. */
export type MensajeTaller = { taller: "estado"; query: string; traer?: boolean } | { taller: "elegir"; tipo: string } | { taller: "lista" };

const ESTILO = `
[data-taller-elegido]{outline:3px solid #2563eb;outline-offset:-3px}
[data-bloque]{cursor:pointer}
`;

/** La base del diseño: un diseño de dev o la página de siempre (POR_DEFECTO). */
export const baseDe = (d: string | undefined) => (d && Object.prototype.hasOwnProperty.call(DISENOS, d) ? DISENOS[d] : POR_DEFECTO) as unknown as { bloques: BloqueGuardado[]; motionkit?: Record<string, unknown>; marca?: Record<string, unknown> };

export function TallerVista() {
  const [query, setQuery] = useState(() => location.hash.split("?").slice(1).join("?").replace(/^vista&?/, ""));
  const [listo, setListo] = useState(false);
  const traer = useRef(true);
  const e = leerEstado(query);
  const base = baseDe(e.d);
  const disenoBase = { ...disenoDelTaller(e, base as never), ...(base.motionkit ? { motionkit: base.motionkit } : {}) };
  // «En vivo» de muestra (`&envivo=vivo|proxima|twitch`): el negocio transmite (o tiene una próxima) y, si el diseño no
  // tiene el bloque envivo, se suma después del encabezado.
  const ev = new URLSearchParams(query).get("envivo") ?? "";
  const vivoDemo = Object.prototype.hasOwnProperty.call(ENVIVO_MUESTRA, ev) ? ENVIVO_MUESTRA[ev] : undefined;
  const diseno = vivoDemo && !disenoBase.bloques.some((b) => b.tipo === "envivo") ? { ...disenoBase, bloques: [disenoBase.bloques[0], { tipo: "envivo", version: "video", visible: true }, ...disenoBase.bloques.slice(1)] } : disenoBase;

  useEffect(() => {
    void precargarPagina({ bloques: Object.keys(BLOQUES_MUESTRA).concat(["encabezado", "contacto", "ubicacion", "cinta"]).map((tipo) => ({ tipo, version: "", visible: true })) as never }).then(() => {
      setListo(true);
      window.parent.postMessage({ taller: "lista" } satisfies MensajeTaller, location.origin);
    });
    const alMensaje = (m: MessageEvent<MensajeTaller>) => {
      if (m.origin !== location.origin || m.data?.taller !== "estado") return;
      traer.current = Boolean(m.data.traer);
      setQuery(m.data.query);
    };
    // Un toque elige el bloque. Los enlaces no se siguen (el taller cambia cómo se ve, no navega); lo demás (preguntas que
    // se abren, botones) funciona como en la página.
    const alTocar = (ev: MouseEvent) => {
      const t = ev.target as Element | null;
      const enlace = t?.closest?.("a[href]");
      if (enlace) ev.preventDefault();
      const ancla = enlace?.getAttribute("href")?.match(/^#([\w-]+)$/)?.[1];
      const b = t?.closest?.("[data-bloque]") ?? (ancla ? document.querySelector(`[data-bloque="${ancla}"]`) : null);
      if (!b) return;
      window.parent.postMessage({ taller: "elegir", tipo: b.getAttribute("data-bloque")! } satisfies MensajeTaller, location.origin);
    };
    addEventListener("message", alMensaje);
    document.addEventListener("click", alTocar, true);
    return () => {
      removeEventListener("message", alMensaje);
      document.removeEventListener("click", alTocar, true);
    };
  }, []);

  // Marca el elegido y, si se eligió en la barra, lo trae a la vista.
  useEffect(() => {
    if (!listo) return;
    document.querySelectorAll("[data-taller-elegido]").forEach((x) => x.removeAttribute("data-taller-elegido"));
    const el = e.elegido ? document.querySelector(`[data-bloque="${e.elegido}"]`) : null;
    el?.setAttribute("data-taller-elegido", "");
    if (el && traer.current) el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    traer.current = false;
  });

  if (!listo) return <p data-prueba="taller-vista">Cargando…</p>;
  const { tema, paleta } = estiloDe(e.tema, e.paleta);
  return (
    <>
      <style>{ESTILO}</style>
      <Pagina data-prueba="taller-vista" diseno={diseno as never} estilo={{ tema, paleta }} negocio={vivoDemo ? { ...NEGOCIO_MUESTRA, ...vivoDemo } : NEGOCIO_MUESTRA} bloques={BLOQUES_MUESTRA as never} enlaces={ENLACES_MUESTRA} sello={SELLO_MUESTRA} ahora={relojDemo} pantallaCompleta />
    </>
  );
}
