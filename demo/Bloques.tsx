// La vitrina de los bloques de la página (#bloques): cada bloque de motion-kit/bloques en cada versión, en las cuatro
// franjas, con sus datos de muestra, más un caso «largo» (textos sin espacios) y, con ?disenos, los diseños guardados de
// dev (pruebas/casos-diseno). Parámetros: ?tipo=<tipo>&tema=<id>&paleta=<id>. Su prueba es scripts/verificar-bloques.mjs.
import { useEffect, useState } from "react";
import { Bloque, EJEMPLOS, precargarBloques, type BloqueProps } from "../src/entradas/bloques";
import type { Franja } from "../src/entradas/marco";
import { Tema } from "../src/entradas/temas";
import { BLOQUES, type TipoBloque } from "../src/diseno";
import foto from "./growshop/fotos/cultivo1.svg";

const DISENOS = Object.entries(import.meta.glob<{ default: Record<string, unknown> }>("../pruebas/casos-diseno/*.json", { eager: true })).map(([ruta, m]) => [ruta.split("/").pop()!.replace(".json", ""), (m.default.diseno ?? m.default) as { tema?: string; paleta?: string; bloques?: Record<string, unknown>[] }] as const);
const FRANJAS: Franja[] = ["fondo", "superficie", "acento", "foto"];
const LARGO = "Pastelería-artesanal-de-masa-madre-con-envíos-a-todo-Chile";

/** Los mismos datos con cada texto (que no sea una URL ni un color) cambiado por uno largo sin espacios. */
function largo(x: unknown): unknown {
  if (typeof x === "string") return /^(https?:|data:|\/|#|\+?\d|\d{4}-)/.test(x) || x.length < 3 ? x : LARGO;
  if (Array.isArray(x)) return x.map(largo);
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, /Id$|^(tipo|formato|tono|espera|red)$/.test(k) ? v : largo(v)]));
  return x;
}

const parametros = () => new URLSearchParams(location.hash.split("?")[1] ?? "");

function Caso({ id, tipo, ...props }: { id: string } & Record<string, unknown> & { tipo: string }) {
  return (
    <div data-caso={id} style={{ paddingTop: 48 }}>
      <Bloque {...({ tipo, ...props } as unknown as BloqueProps)} />
    </div>
  );
}

export function BloquesVitrina() {
  const q = parametros();
  const solo = q.get("tipo");
  const tipos = Object.keys(EJEMPLOS).filter((t) => !solo || t === solo) as TipoBloque[];
  const [listo, setListo] = useState(false);
  useEffect(() => {
    precargarBloques(q.has("disenos") || q.has("roto") ? Object.keys(BLOQUES) : tipos).then(() => setListo(true));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!listo) return <p>Cargando los bloques…</p>;
  // Un bloque con un dato que falta (clases sin «hoy») no tumba la página: se cae solo él (revisión del 28-11).
  if (q.has("roto"))
    return (
      <div data-prueba="bloques">
        <Caso id="roto-clases" tipo="clases" franja="fondo" datos={{ sesiones: [] }} />
        <Caso id="roto-buzon" tipo="buzon" franja="fondo" {...EJEMPLOS.buzon} />
      </div>
    );
  return (
    <div data-prueba="bloques" style={{ containerType: "inline-size", fontFamily: "Inter, system-ui, sans-serif" }}>
      <Tema tema={q.get("tema") ?? "clasico"} para="pagina" paleta={q.get("paleta") ?? undefined}>
        <header style={{ padding: "20px 16px" }}>
          <a href="#">← Demo</a>
          <h1 style={{ margin: ".3em 0 .2em" }}>Los bloques de la página</h1>
          <p style={{ margin: 0, maxWidth: "60ch" }}>motion-kit/bloques: cada bloque en cada versión y en cada franja, con sus datos de muestra. {tipos.length} tipos.</p>
        </header>
        {q.has("disenos")
          ? DISENOS.map(([nombre, d]) => (
              <section key={nombre} data-diseno={nombre}>
                <h2 style={{ padding: "24px 16px 0", margin: 0 }}>{nombre}</h2>
                {(d.bloques ?? []).filter((b) => b.visible !== false && String(b.tipo) in EJEMPLOS).map((b, i) => {
                  const tipo = String(b.tipo);
                  const fondo = String(b.fondo ?? "");
                  const franja: Franja = fondo === "superficie" || fondo === "acento" || fondo === "foto" ? fondo : i % 2 ? "superficie" : "fondo";
                  return <Caso key={i} id={`${nombre}-${i}-${tipo}`} tipo={tipo} version={String(b.version)} franja={franja} ajustes={{ ...b, dibujo: b.fondo }} portadaUrl={foto} {...EJEMPLOS[tipo]} />;
                })}
              </section>
            ))
          : tipos.flatMap((tipo) => [
              ...(BLOQUES[tipo] as readonly string[]).flatMap((version) =>
                FRANJAS.map((franja) => <Caso key={`${tipo}-${version}-${franja}`} id={`${tipo}-${version}-${franja}`} tipo={tipo} version={version} franja={franja} portadaUrl={foto} {...EJEMPLOS[tipo]} />),
              ),
              <Caso key={`${tipo}-largo`} id={`${tipo}-largo`} tipo={tipo} version={BLOQUES[tipo][0]} franja="fondo" datos={largo(EJEMPLOS[tipo].datos)} enlaces={EJEMPLOS[tipo].enlaces} />,
              <Caso key={`${tipo}-ejemplo`} id={`${tipo}-ejemplo`} tipo={tipo} version={BLOQUES[tipo][0]} franja="superficie" ejemplo {...EJEMPLOS[tipo]} />,
            ])}
      </Tema>
    </div>
  );
}
