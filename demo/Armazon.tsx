// La vitrina del armazón de la página (#armazon, motion-kit/armazon): Pagina con los 29 diseños de dev
// (pruebas/casos-diseno) y los datos de muestra. Parámetros:
// - ?d=<diseño>: uno; sin él, el índice;
// - &v=largo | &v=vacio: textos largos sin espacios, o solo el encabezado;
// - &relato=<relatoPagina>: suma un relato a la receta;
// - ?piezas: la barra, el pie y el botón fijo sueltos.
// Su prueba es scripts/verificar-armazon.mjs.
import { useEffect, useState } from "react";
import { Pagina, precargarPagina } from "../src/entradas/armazon";
import { BarraPagina } from "../src/armazon/BarraPagina";
import { SelloPagina } from "../src/armazon/SelloPagina";
import { BotonFijo } from "../src/armazon/BotonFijo";
import { TemaArmazon } from "../src/armazon/TemaArmazon";
import { EJEMPLOS } from "../src/entradas/bloques";
import { PALETAS, TEMAS } from "../src/entradas/temas";
import foto from "./growshop/fotos/cultivo1.svg";

type Diseno = { tema?: string; paleta?: string; bloques: { tipo: string; version: string; visible: boolean }[]; motionkit?: Record<string, unknown>; marca?: Record<string, unknown> };
const DISENOS = Object.fromEntries(Object.entries(import.meta.glob<{ default: Record<string, unknown> }>("../pruebas/casos-diseno/*.json", { eager: true })).map(([r, m]) => [r.split("/").pop()!.replace(".json", ""), (m.default.diseno ?? m.default) as Diseno]));
const q = () => new URLSearchParams(location.hash.split("?")[1] ?? "");
const LARGO = "Pastelería-artesanal-de-masa-madre-con-envíos-a-todo-Chile";

/** Los mismos datos con cada texto (no una URL, un id ni una fecha) cambiado por uno largo sin espacios. */
function largo(x: unknown): unknown {
  if (typeof x === "string") return /^(https?:|data:|\/|#|\+?\d|\d{4}-)/.test(x) || x.length < 3 ? x : LARGO;
  if (Array.isArray(x)) return x.map(largo);
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, /Id$|^(tipo|formato|tono|espera|red)$/.test(k) ? v : largo(v)]));
  return x;
}

const DE_NEGOCIO = new Set(["encabezado", "contacto", "ubicacion", "cinta"]);
const enc = EJEMPLOS.encabezado.datos as { nombre: string; logoUrl: string; descripcion: string };
const ubic = EJEMPLOS.ubicacion.datos as { direccion: string; mapsUrl: string; horario: string };
const NEGOCIO = { nombre: enc.nombre, slug: "cafe-la-esquina", logoUrl: enc.logoUrl, portadaUrl: foto, descripcion: enc.descripcion, lema: (EJEMPLOS.cinta.datos as { lema: string }).lema, ...ubic, contacto: EJEMPLOS.contacto.datos as Record<string, string> };
const BLOQUES = Object.fromEntries(Object.entries(EJEMPLOS).filter(([t]) => !DE_NEGOCIO.has(t)));
const ENLACES = { reservar: "#agenda", pedido: "#pedidos", registro: "#registro", privacidad: "#privacidad", seguridad: "#seguridad", terminos: "#terminos" };

function Disenada({ nombre }: { nombre: string }) {
  const p = q();
  const base = DISENOS[nombre];
  const variante = p.get("v");
  const relato = p.get("relato");
  const diseno = {
    ...base,
    bloques: variante === "vacio" ? base.bloques.filter((b) => b.tipo === "encabezado") : base.bloques,
    ...(relato ? { motionkit: { ...base.motionkit, relatoPagina: relato } } : {}),
  };
  const [listo, setListo] = useState(false);
  useEffect(() => void precargarPagina(diseno as never).then(() => setListo(true)), [nombre]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!listo) return <p data-prueba="armazon">Cargando…</p>;
  const tema = TEMAS.find((t) => t.id === (base.tema ?? "clasico") && t.para.includes("pagina")) ?? TEMAS.find((t) => t.id === "clasico")!;
  const paleta = PALETAS.find((x) => x.id === (base.paleta ?? tema.paleta)) ?? PALETAS.find((x) => x.id === "clasica");
  const negocio = variante === "largo" ? (largo(NEGOCIO) as typeof NEGOCIO) : NEGOCIO;
  const bloques = variante === "largo" ? (largo(BLOQUES) as typeof BLOQUES) : BLOQUES;
  return <Pagina data-prueba="armazon" diseno={diseno as never} estilo={{ tema, paleta }} negocio={negocio} bloques={bloques as never} enlaces={ENLACES} sello={{ contacto: "dueno@cafe.cl" }} pantallaCompleta />;
}

/** Las piezas sueltas, para sus pruebas (verificar-armazon barra y fijo). */
function Piezas() {
  const enlaces = [{ texto: "Precios", href: "#precios" }, { texto: "Reservar", href: "#agenda" }, { texto: "Contacto", href: "#contacto" }];
  return (
    <TemaArmazon estilo={{ tema: TEMAS.find((x) => x.id === "clasico")!, paleta: PALETAS.find((x) => x.id === "clasica") }} data-prueba="armazon" data-con-boton-fijo="">
      <BarraPagina nombre="Café La Esquina" logoUrl={foto} enlaces={enlaces} destacado={{ texto: "Reservar hora", href: "#agenda" }} cuenta="#cuenta" fija />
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

function Indice() {
  return (
    <main data-prueba="armazon-indice" style={{ padding: 24, fontFamily: "Inter, system-ui, sans-serif" }}>
      <a href="#">← Demo</a>
      <h1>El armazón de la página</h1>
      <p>motion-kit/armazon: la página entera de un negocio, con cada diseño de dev y los datos de muestra.</p>
      <ul>
        {Object.keys(DISENOS).map((d) => (
          <li key={d}>
            <a href={`#armazon?d=${d}`}>{d}</a> · <a href={`#armazon?d=${d}&v=largo`}>largo</a> · <a href={`#armazon?d=${d}&v=vacio`}>vacío</a>
          </li>
        ))}
      </ul>
    </main>
  );
}

export function ArmazonVitrina() {
  const p = q();
  if (p.has("piezas")) return <Piezas />;
  const d = p.get("d");
  return d && DISENOS[d] ? <Disenada key={location.hash} nombre={d} /> : <Indice />;
}
