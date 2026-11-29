// Precios: el acceso a las listas de precios del negocio, en nueve formas (botón, tarjetas, lista, mosaico, pestañas,
// carta, destacada, íconos y «viva», con CartaQueSeAbre de motion-kit/momentos), más «cartel» (de cba: cada lista
// completa como un cartel de imprenta, ver PreciosCartel.tsx). Sin listas no se dibuja. Del front:
// bloques/BloquePrecios.tsx.
import type { ReactNode } from "react";
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { BotonBloque, EncabezadoSeccion, MarcaEjemplo, claseBloque, conTextos, enlaceDe, useEstilosBloques, versionDe } from "./comun";
import { ConVida } from "./ConVida";
import { Icono, icoDerecha, icoEtiqueta, icoGrilla, icoLista } from "./iconos";
import { estilosPrecios } from "./precios-css";
import { Cartel, estilosCartel } from "./PreciosCartel";
import { Planes, estilosPlan } from "./PreciosPlan";
import type { ListaPrecios } from "./carta/tipos";

export { estilosCartel };
import type { Enlace, PropsBloque } from "./tipos";

/** `completa`: la lista entera (lo público de precios); solo la usa «cartel». */
export type ResumenLista = { listaId: string; titulo: string; formato: "tabla" | "lista"; completa?: ListaPrecios };
export type DatosPrecios = { listas: ResumenLista[] };
/** `precios`: el índice de las listas; `lista(id)`: una lista. */
export type EnlacesPrecios = { precios: Enlace; lista: (listaId: string) => Enlace };
export const TEXTOS_PRECIOS = { etiqueta: "PRECIOS", etiquetaCarta: "LA CARTA", titulo: "Nuestros precios", boton: "Ver precios", ver: "Ver", listas: "Listas de precios", ejemplo: "Ejemplo", agotado: "Agotado", elegir: "Elegir", recomendado: "Recomendado", sinCupos: "Sin cupos" };
export type PropsPrecios = PropsBloque<DatosPrecios, EnlacesPrecios, typeof TEXTOS_PRECIOS>;

/** Un enlace a una lista (o un div, de ejemplo), con su clase y lo que lleva adentro. */
function A({ e, ejemplo, clase, children, ...resto }: { e?: Enlace; ejemplo?: boolean; clase: string; children: ReactNode } & Record<string, unknown>) {
  const { as: Como, props } = enlaceDe(e, ejemplo);
  return (
    <Como className={clase || undefined} {...props} {...resto}>
      {children}
    </Como>
  );
}

const IconoLista = ({ l, tam = 18 }: { l: ResumenLista; tam?: number }) => <Icono trazo={l.formato === "tabla" ? icoGrilla : icoLista} tamano={tam} />;

export function BloquePrecios({ version, datos, enlaces, ejemplo, textos, ...marco }: PropsPrecios) {
  useEstilosBloques();
  useStyles("bloque-precios", estilosPrecios());
  const v = versionDe("precios", version);
  // Siempre (las reglas de los hooks y la forma que lee generar-css: así el cartel también va en estilos.css).
  useStyles("bloque-precios-cartel", estilosCartel());
  useStyles("bloque-precios-plan", estilosPlan());
  const listas = datos.listas ?? [];
  if (listas.length === 0) return null;
  const t = conTextos(TEXTOS_PRECIOS, textos);
  const marcoDe = (amplio: boolean, contenido: ReactNode, extra: Record<string, string> = {}) => (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="precios" version={v} amplio={amplio}>
      <div className="mk-bq-precios" {...extra}>
        <EncabezadoSeccion etiqueta={v === "carta" ? t.etiquetaCarta : t.etiqueta} titulo={t.titulo} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        {contenido}
      </div>
    </MarcoBloque>
  );

  if (v === "cartel" || v === "plan") {
    // En el orden en que vienen: cada lista completa es un cartel (o, en «plan», sus planes, si es formato «lista»);
    // las que no se pueden dibujar así van como enlace, juntas las que vienen seguidas.
    const sirve = (l: ResumenLista) => Boolean(l.completa && (v === "cartel" || l.completa.formato === "lista"));
    const tramos: { completa?: ResumenLista; sueltas: ResumenLista[] }[] = [];
    for (const l of listas) {
      const ultimo = tramos[tramos.length - 1];
      if (sirve(l)) tramos.push({ completa: l, sueltas: [] });
      else if (ultimo && !ultimo.completa) ultimo.sueltas.push(l);
      else tramos.push({ sueltas: [l] });
    }
    return marcoDe(
      true,
      <div className="mk-bq-cartel">
        {tramos.map((tr) =>
          tr.completa?.completa ? (
            v === "plan" ? (
              <Planes key={tr.completa.listaId} lista={tr.completa.completa} ver={enlaces?.lista?.(tr.completa.listaId)} ejemplo={ejemplo} textos={{ elegir: t.elegir, recomendado: t.recomendado, sinCupos: t.sinCupos }} />
            ) : (
              <Cartel key={tr.completa.listaId} lista={tr.completa.completa} ver={enlaces?.lista?.(tr.completa.listaId)} ejemplo={ejemplo} textos={{ ver: t.ver, agotado: t.agotado }} />
            )
          ) : (
            <div key={tr.sueltas[0].listaId} className="mk-bq-pr-tarjetas" data-columnas="precios">
              {tr.sueltas.map((l) => (
                <A key={l.listaId} e={enlaces?.lista?.(l.listaId)} ejemplo={ejemplo} clase="mk-bq-tarjeta mk-bq-pr-tarjeta" data-tarjeta="" data-mk-parte="tarjeta">
                  <span className="mk-bq-pr-con-icono" data-gap="chico">
                    <IconoLista l={l} />
                    {l.titulo}
                  </span>
                  <Icono trazo={icoDerecha} />
                </A>
              ))}
            </div>
          ),
        )}
      </div>,
    );
  }
  if (v === "viva") {
    const indice = (
      <ul className="mk-bq-pr-indice">
        {listas.map((l) => (
          <li key={l.listaId}>
            <A e={enlaces?.lista?.(l.listaId)} ejemplo={ejemplo} clase="">
              <IconoLista l={l} />
              {l.titulo}
            </A>
          </li>
        ))}
      </ul>
    );
    const href = (l: ResumenLista) => {
      const e = enlaces?.lista?.(l.listaId);
      return ejemplo || !e ? "#" : typeof e === "string" ? e : e.href;
    };
    return marcoDe(false, <ConVida pieza="CartaQueSeAbre" props={{ listas: listas.map((l) => ({ titulo: l.titulo, href: href(l) })) }} respaldo={indice} />);
  }
  if (v === "lista") {
    return marcoDe(
      false,
      <ul className="mk-bq-pr-filas">
        {listas.map((l) => (
          <li key={l.listaId}>
            <A e={enlaces?.lista?.(l.listaId)} ejemplo={ejemplo} clase="mk-bq-pr-fila">
              <span className="mk-bq-pr-con-icono">
                <IconoLista l={l} />
                {l.titulo}
              </span>
              <Icono trazo={icoDerecha} />
            </A>
          </li>
        ))}
      </ul>,
    );
  }
  if (v === "mosaico") {
    return marcoDe(
      true,
      <div className="mk-bq-pr-mosaico">
        {listas.map((l) => (
          <A key={l.listaId} e={enlaces?.lista?.(l.listaId)} ejemplo={ejemplo} clase="mk-bq-pr-baldosa" data-tarjeta="" data-mk-parte="tarjeta">
            <span className="mk-bq-pr-baldosa-icono">
              <IconoLista l={l} tam={28} />
            </span>
            <span className="mk-bq-pr-baldosa-pie">
              {l.titulo}
              <Icono trazo={icoDerecha} />
            </span>
          </A>
        ))}
      </div>,
    );
  }
  if (v === "pestanas") {
    return marcoDe(
      true,
      <nav className="mk-bq-pr-pestanas" aria-label={t.listas}>
        {listas.map((l, i) => (
          <A key={l.listaId} e={enlaces?.lista?.(l.listaId)} ejemplo={ejemplo} clase="mk-bq-pr-pestana" data-boton="" data-primera={i === 0 ? "" : undefined}>
            <IconoLista l={l} tam={16} />
            {l.titulo}
          </A>
        ))}
      </nav>,
      { "data-centro": "" },
    );
  }
  if (v === "carta") {
    return marcoDe(
      false,
      <div className="mk-bq-pr-carta">
        {listas.map((l) => (
          <A key={l.listaId} e={enlaces?.lista?.(l.listaId)} ejemplo={ejemplo} clase="mk-bq-pr-renglon">
            <h3>{l.titulo}</h3>
            <span className="mk-bq-pr-puntos" aria-hidden="true" />
            <span className="mk-bq-pr-ver">{t.ver}</span>
          </A>
        ))}
      </div>,
      { "data-gap": "grande" },
    );
  }
  if (v === "destacada") {
    const [primera, ...resto] = listas;
    return marcoDe(
      true,
      <div className="mk-bq-pr-destacada" data-resto={resto.length ? "" : undefined}>
        <A e={enlaces?.lista?.(primera.listaId)} ejemplo={ejemplo} clase="mk-bq-pr-grande" data-destacada="" data-tarjeta="" data-mk-parte="tarjeta">
          <IconoLista l={primera} tam={28} />
          <span className="mk-bq-pr-grande-pie">
            {primera.titulo}
            <Icono trazo={icoDerecha} tamano={22} />
          </span>
        </A>
        {resto.length > 0 && (
          <div className="mk-bq-pr-resto">
            {resto.map((l) => (
              <A key={l.listaId} e={enlaces?.lista?.(l.listaId)} ejemplo={ejemplo} clase="mk-bq-tarjeta mk-bq-pr-chica" data-tarjeta="" data-mk-parte="tarjeta">
                <span className="mk-bq-pr-con-icono" data-gap="chico">
                  <IconoLista l={l} />
                  {l.titulo}
                </span>
                <Icono trazo={icoDerecha} />
              </A>
            ))}
          </div>
        )}
      </div>,
    );
  }
  if (v === "iconos") {
    return marcoDe(
      true,
      <div className="mk-bq-pr-iconos">
        {listas.map((l) => (
          <A key={l.listaId} e={enlaces?.lista?.(l.listaId)} ejemplo={ejemplo} clase="mk-bq-pr-app">
            <span className="mk-bq-pr-circulo" data-tarjeta="" data-mk-parte="tarjeta">
              <IconoLista l={l} tam={26} />
            </span>
            <p>{l.titulo}</p>
          </A>
        ))}
      </div>,
      { "data-gap": "grande" },
    );
  }
  if (v === "tarjetas") {
    return marcoDe(
      true,
      <div className="mk-bq-pr-tarjetas" data-columnas="precios">
        {listas.map((l) => (
          <A key={l.listaId} e={enlaces?.lista?.(l.listaId)} ejemplo={ejemplo} clase="mk-bq-tarjeta mk-bq-pr-tarjeta" data-tarjeta="" data-mk-parte="tarjeta">
            <span className="mk-bq-pr-con-icono" data-gap="chico">
              <IconoLista l={l} />
              {l.titulo}
            </span>
            <Icono trazo={icoDerecha} />
          </A>
        ))}
      </div>,
    );
  }
  // «boton»: a la lista sola o al índice.
  const uno = listas.length === 1 ? enlaces?.lista?.(listas[0].listaId) : enlaces?.precios;
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="precios" version={v}>
      <div className="mk-bq-pila">
        <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} />
        {ejemplo && <MarcaEjemplo texto={t.ejemplo} />}
        <BotonBloque enlace={uno} ejemplo={ejemplo} icono={<Icono trazo={icoEtiqueta} />}>
          {t.boton}
        </BotonBloque>
      </div>
    </MarcoBloque>
  );
}
