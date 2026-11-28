// Episodios: los últimos tres del podcast, cada uno con su reproductor, y «Ver todos». Sin episodios, no se dibuja.
// «Viva»: EpisodiosOnda de motion-kit/momentos. Del front: bloques/BloqueEpisodios.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { EncabezadoSeccion, VerTodos, claseBloque, useEstilosBloques, versionDe } from "./comun";
import { ConVida } from "./ConVida";
import { duracionLegible, fechaCorta } from "./fechas";
import type { Enlace, PropsBloque } from "./tipos";

/** Un episodio, como llega de lo público del núcleo. */
export type EpisodioBloque = { episodioId: string; titulo: string; fecha?: string; audio: string; duracion?: number; resumen?: string };
/** `episodios`: del más nuevo al más viejo (el bloque muestra los tres primeros). */
export type DatosEpisodios = { podcast?: string; episodios: EpisodioBloque[] };
export type EnlacesEpisodios = { todos: Enlace };
export const TEXTOS_EPISODIOS = { etiqueta: "PODCAST", titulo: "Episodios", todos: "Ver todos", escuchar: "Escuchar" };
export type PropsEpisodios = PropsBloque<DatosEpisodios, EnlacesEpisodios, typeof TEXTOS_EPISODIOS>;

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-episodios{display:flex;flex-direction:column;gap:.75rem;width:100%;max-width:40rem}
.mk-bq-episodio{padding:1rem}
.mk-bq-episodio audio{display:block;width:100%;margin-top:.5rem}
`);

export function BloqueEpisodios({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsEpisodios) {
  useEstilosBloques();
  useStyles("bloque-episodios", estilos());
  const lista = (datos.episodios ?? []).slice(0, 3);
  if (lista.length === 0) return null;
  const v = versionDe("episodios", version);
  const t = { ...TEXTOS_EPISODIOS, ...textos };
  const deSiempre = (
    <div className="mk-bq-episodios">
      {lista.map((e) => (
        <div key={e.episodioId} className="mk-bq-tarjeta mk-bq-episodio" data-tarjeta="" data-mk-parte="tarjeta">
          <p className="mk-bq-titulo-tarjeta" style={{ fontFamily: "inherit" }}>{e.titulo}</p>
          <p className="mk-bq-suave mk-bq-chico">{[e.fecha && fechaCorta(e.fecha), e.duracion && duracionLegible(e.duracion)].filter(Boolean).join(" · ")}</p>
          {!ejemplo && <audio controls preload="none" src={e.audio} aria-label={`${t.escuchar} ${e.titulo}`} />}
        </div>
      ))}
    </div>
  );
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="episodios" version={v} amplio>
      <div className="mk-bq-centro">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={datos.podcast || t.titulo} />
        {v === "viva" ? (
          <ConVida pieza="EpisodiosOnda" props={{ episodios: lista.map(({ titulo, fecha, audio, duracion }) => ({ titulo, ...(fecha ? { fecha } : {}), audio, ...(duracion ? { duracion } : {}) })) }} respaldo={deSiempre} />
        ) : (
          deSiempre
        )}
        <VerTodos enlace={enlaces?.todos} ejemplo={ejemplo}>
          {t.todos}
        </VerTodos>
      </div>
    </MarcoBloque>
  );
}
