// Todas las versiones de un bloque, para elegir las mejores (29-11): la pieza motion-kit/vitrina (la que usa el Estudio en
// «Crear tema») con un selector de tema. `#todas?tipo=<tipo>&tema=<id>&paleta=<id>`; `#precios-todas` es
// `#todas?tipo=precios`. Solo la demo.
import { PALETAS, TEMAS } from "../src/entradas/temas";
import { TodasLasVersiones } from "../src/entradas/vitrina";
import foto from "./growshop/fotos/cultivo1.svg";

const TEMAS_PAGINA = ["clasico", "rock", "papel", "neon", "rustico", "retro", "deco", "hamburgueseria"];
/** Las versiones de la serie del 29-11 («para elegir las mejores»), por bloque: se marcan «NUEVA». */
const NUEVAS: Record<string, string[]> = {};

export function PreciosTodasVitrina({ tipoFijo }: { tipoFijo?: string }) {
  const q = new URLSearchParams(location.hash.split("?")[1] ?? "");
  const tipo = tipoFijo ?? q.get("tipo") ?? "precios";
  const idTema = q.get("tema") ?? "rock";
  const tema = TEMAS.find((t) => t.id === idTema && t.para.includes("pagina")) ?? TEMAS.find((t) => t.id === "clasico")!;
  const paleta = q.get("paleta") ? PALETAS.find((p) => p.id === q.get("paleta")) : undefined;
  const ir = (cambios: Record<string, string>) => {
    const p = new URLSearchParams({ tipo, tema: tema.id, ...cambios });
    location.hash = `#todas?${p}`;
    location.reload();
  };
  return (
    <div data-prueba="precios-todas" style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#202020", minHeight: "100vh" }}>
      <header style={{ padding: "12px 16px", background: "#111", color: "#eee", display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <a href="#" style={{ color: "#eee" }}>
          ← Demo
        </a>
        <strong>Todas las versiones</strong>
        <label style={{ display: "flex", gap: 6, alignItems: "center" }}>
          Tema
          <select value={tema.id} onChange={(e) => ir({ tema: e.target.value })} style={{ minHeight: 36 }}>
            {TEMAS_PAGINA.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </header>
      <TodasLasVersiones estilo={{ tema, paleta }} tipo={tipo} alCambiarTipo={(t) => ir({ tipo: t })} portadaUrl={foto} nuevas={NUEVAS[tipo]} />
    </div>
  );
}
