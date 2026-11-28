// Galería: un mosaico con hasta seis fotos de los álbumes (las portadas primero) y «Ver galería». Si hay un álbum
// «antes y después» con al menos un par, arriba va su primer par, y sus fotos no entran al mosaico. Sin fotos, no se
// dibuja. «Viva»: MosaicoQueSeArma; «carrusel»: CarruselGiratorio (motion-kit/momentos). Del front:
// bloques/BloqueGaleria.tsx.
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { EncabezadoSeccion, VerTodos, claseBloque, esquina, useEstilosBloques, versionDe } from "./comun";
import { ConVida } from "./ConVida";
import { ParAntesDespues, paresDe } from "./ParAntesDespues";
import type { Enlace, PropsBloque } from "./tipos";

export { paresDe };
/** Un álbum publicado. `antesDespues`: sus fotos van en pares (1-2, 3-4…). */
export type AlbumBloque = { albumId: string; titulo: string; descripcion?: string; fotos: { url: string; pie?: string }[]; antesDespues?: boolean };
/** `semilla`: para que el mosaico de «viva» no se arme igual en dos páginas (el front pasa el link del negocio). */
export type DatosGaleria = { albumes: AlbumBloque[]; semilla?: string };
export type EnlacesGaleria = { galeria: Enlace };
export const TEXTOS_GALERIA = { etiqueta: "GALERÍA", titulo: "Mi trabajo", todas: "Ver galería", fotos: "Fotos" };
export type PropsGaleria = PropsBloque<DatosGaleria, EnlacesGaleria, typeof TEXTOS_GALERIA>;

const EN_BLOQUE = 6;

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-galeria{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.5rem;width:100%;max-width:44rem}
.mk-bq-galeria img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:${esquina("lg", ".5rem")}}
.mk-bq-galeria-par{width:100%;max-width:44rem}
`);

export function BloqueGaleria({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsGaleria) {
  useEstilosBloques();
  useStyles("bloque-galeria", estilos());
  const albumes = datos.albumes ?? [];
  const conPar = albumes.find((a) => a.antesDespues && paresDe(a.fotos).pares.length > 0);
  const primerPar = conPar ? paresDe(conPar.fotos).pares[0] : undefined;
  const delMosaico = albumes.filter((a) => !(a.antesDespues && paresDe(a.fotos).pares.length > 0));
  const portadas = delMosaico.map((a) => a.fotos[0]).filter(Boolean);
  const resto = delMosaico.flatMap((a) => a.fotos.slice(1));
  const fotos = [...portadas, ...resto].slice(0, EN_BLOQUE);
  if (fotos.length === 0 && !primerPar) return null;
  const v = versionDe("galeria", version);
  const t = { ...TEXTOS_GALERIA, ...textos };
  const deSiempre = (
    <div className="mk-bq-galeria" aria-label={t.fotos}>
      {fotos.map((f, i) => (
        <img key={`${f.url}-${i}`} data-mk-parte="foto" src={f.url} alt={f.pie ?? ""} loading="lazy" />
      ))}
    </div>
  );
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="galeria" version={v} amplio>
      <div className="mk-bq-centro">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} />
        {primerPar && (
          <div className="mk-bq-galeria-par">
            <ParAntesDespues antes={primerPar.antes} despues={primerPar.despues} pie={primerPar.pie} />
          </div>
        )}
        {fotos.length === 0 ? null : v === "viva" ? (
          <ConVida pieza="MosaicoQueSeArma" props={{ fotos: fotos.map((f) => ({ url: f.url, ...(f.pie ? { pie: f.pie } : {}) })), semilla: datos.semilla ?? "", visor: true }} respaldo={deSiempre} />
        ) : v === "carrusel" ? (
          <ConVida pieza="CarruselGiratorio" props={{ fichas: fotos.map((f) => ({ url: f.url, ...(f.pie ? { alt: f.pie, pie: f.pie } : {}) })), etiqueta: t.titulo }} respaldo={deSiempre} />
        ) : (
          deSiempre
        )}
        <VerTodos enlace={enlaces?.galeria} ejemplo={ejemplo}>
          {t.todas}
        </VerTodos>
      </div>
    </MarcoBloque>
  );
}
