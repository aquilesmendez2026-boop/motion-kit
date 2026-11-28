// La vitrina del armazón de la página (#armazon, motion-kit/armazon). ?piezas: la barra, el pie y el botón fijo sueltos.
// Mientras Pagina no existe (plan 2026-11-28-armazon-pagina, tareas 3 a 6), sin ?piezas arma un diseño de dev
// (pruebas/casos-diseno) a mano, con los bloques y los datos de muestra: #armazon?d=<nombre del diseño>.
import { useEffect, useState } from "react";
import { Bloque, EJEMPLOS, precargarBloques } from "../src/entradas/bloques";
import { Tema } from "../src/entradas/temas";
import { BarraPagina } from "../src/armazon/BarraPagina";
import { SelloPagina } from "../src/armazon/SelloPagina";
import { BotonFijo } from "../src/armazon/BotonFijo";
import { TemaArmazon } from "../src/armazon/TemaArmazon";
import { PALETAS, TEMAS } from "../src/entradas/temas";
import foto from "./growshop/fotos/cultivo1.svg";

const DISENOS = Object.fromEntries(Object.entries(import.meta.glob<{ default: Record<string, unknown> }>("../pruebas/casos-diseno/*.json", { eager: true })).map(([r, m]) => [r.split("/").pop()!.replace(".json", ""), (m.default.diseno ?? m.default) as { tema?: string; paleta?: string; bloques: Record<string, unknown>[] }]));
const DE_FONDO: Record<string, string> = { liso: "fondo", superficie: "superficie", acento: "acento", foto: "foto" };

const ENLACES = [{ texto: "Precios", href: "#precios" }, { texto: "Reservar", href: "#agenda" }, { texto: "Contacto", href: "#contacto" }];

/** Las piezas sueltas, para sus pruebas (verificar-armazon barra y fijo). */
function Piezas() {
  return (
    <TemaArmazon estilo={{ tema: TEMAS.find((x) => x.id === "clasico")!, paleta: PALETAS.find((x) => x.id === "clasica") }} data-prueba="armazon" data-con-boton-fijo="">
      <BarraPagina nombre="Café La Esquina" logoUrl={foto} enlaces={ENLACES} destacado={{ texto: "Reservar hora", href: "#agenda" }} cuenta="#cuenta" fija />
      {["precios", "agenda", "contacto"].map((s) => (
        <section key={s} id={s} style={{ minHeight: "60vh", padding: 24 }}>
          <h2>{s}</h2>
        </section>
      ))}
      <SelloPagina registro="#registro" privacidad="#privacidad" seguridad="#seguridad" terminos="#terminos" contacto="dueno@cafe.cl" negocio="Café La Esquina" />
      <BotonFijo accion={{ texto: "Reservar hora", href: "#agenda" }} />
    </TemaArmazon>
  );
}

export function ArmazonVitrina() {
  if (new URLSearchParams(location.hash.split("?")[1] ?? "").has("piezas")) return <Piezas />;
  return <Disenada />;
}

function Disenada() {
  const d = DISENOS[new URLSearchParams(location.hash.split("?")[1] ?? "").get("d") ?? "comida-3"];
  const [listo, setListo] = useState(false);
  useEffect(() => void precargarBloques(d.bloques.map((b) => String(b.tipo))).then(() => setListo(true)), [d]);
  if (!listo) return null;
  let n = 0;
  return (
    <Tema tema={d.tema ?? "clasico"} para="pagina" paleta={d.paleta} data-prueba="armazon" style={{ containerType: "inline-size", background: "var(--mk-fondo)", color: "var(--mk-texto)", fontFamily: "var(--mk-fuente-texto, Inter, system-ui, sans-serif)", minHeight: "100vh" }}>
      {d.bloques.filter((b) => b.visible !== false && String(b.tipo) in EJEMPLOS).map((b, i) => {
        const tipo = String(b.tipo);
        const deAcento = (tipo === "ubicacion" && b.version === "tarjeta") || (tipo === "pedidos" && b.version === "destacado") || tipo === "cinta";
        const elegida = DE_FONDO[String(b.fondo ?? "")];
        const franja = tipo === "avisos" ? "fondo" : (elegida ?? (deAcento ? "acento" : n++ % 2 === 0 ? "fondo" : "superficie"));
        const ajustes = { ...b, dibujo: elegida ? undefined : b.fondo };
        return <Bloque key={i} {...({ tipo, version: b.version, franja, ajustes, portadaUrl: foto, tema: d.tema ?? "clasico", ...(EJEMPLOS[tipo] as object) } as unknown as Parameters<typeof Bloque>[0])} />;
      })}
    </Tema>
  );
}
