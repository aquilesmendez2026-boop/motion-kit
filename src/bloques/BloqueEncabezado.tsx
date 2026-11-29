// El encabezado (la portada): logo, nombre y descripción en diez composiciones (centrado, editorial, partido, tarjeta,
// gigante, banda, foto, logo, mínimo, neón y reserva; «neon» es de Ni Tan Mal: el logo, o el nombre, es un letrero que
// enciende titilando y queda con brillo; «reserva» es de cba: un botón por calendario de la agenda). Siempre se muestra. Detrás, la capa del tema (CapaTema); con el tema
// Hamburguesería y la entrada «escena», la hamburguesa que se arma (EscenaHamburguesa). Del front: bloques/Encabezado.tsx.
import type { CSSProperties, ReactNode } from "react";
import { MarcoBloque } from "../pagina/MarcoBloque";
import { LetrasTitulo } from "../pagina/LetrasTitulo";
import { useStyles } from "../utils/styles";
import { claseBloque, conTextos, useEstilosBloques, versionDe } from "./comun";
import { CON_ESCENA } from "../diseno/datos";
import { CapaTema } from "./CapaTema";
import { EscenaHamburguesa } from "./EscenaHamburguesa";
import { SIN_FOTO, estilosEncabezado } from "./encabezado-css";
import { Icono, icoCalendario, icoDerecha } from "./iconos";
import { CuentaRegresiva, PildoraVivo } from "./CuentaRegresiva";
import { proximaVigente, urlWeb, type EnVivo, type Proxima } from "./envivo";
import type { PropsBloque } from "./tipos";

export type Accion = { texto: string; href: string; externo?: boolean };
/** Un dato corto de la franja de abajo de la composición «banda»: «Horario», «Dirección». */
export type DatoPortada = { titulo: string; texto: string };
/** Un calendario de la agenda, ya con su enlace (la composición «reserva»; el armazón los arma con la agenda). */
export type CalendarioPortada = { nombre: string; href: string; externo?: boolean };
/** `envivo`, `proxima` y `anclaEnVivo` son de «directo» (Pagina los pasa; `anclaEnVivo`: la página tiene el bloque envivo). */
export type DatosEncabezado = { nombre: string; logoUrl?: string; descripcion?: string; acciones?: Accion[]; banda?: DatoPortada[]; calendarios?: CalendarioPortada[]; envivo?: EnVivo; proxima?: Proxima; anclaEnVivo?: boolean };
export const TEXTOS_ENCABEZADO = { logo: "Logo de", descripcionVacia: "Escribe una frase sobre tu negocio", descripcion: "Descripción de la portada", hamburguesa: "Una hamburguesa", verHoras: "Ver horas disponibles", verVivo: "Ver en vivo", etiquetaVivo: "EN VIVO", etiquetaProxima: "PRÓXIMA TRANSMISIÓN" };
export interface PropsEncabezado extends PropsBloque<DatosEncabezado, Record<string, never>, typeof TEXTOS_ENCABEZADO> {
  /** El tema de la página: pone su capa detrás (y el brillo, en «clasico»). */
  tema?: string;
  /** Solo en el editor del panel: la descripción se escribe tocándola. Se guarda al salir (o con Enter). */
  alEditarDescripcion?: (texto: string) => void;
  /** La capa de atrás (una de CapaTema, o «ninguna»); sin ella, la del tema. La elige un tema propio. */
  capa?: string;
  /** El reloj de «directo» (por defecto Date.now): la demo y las pruebas lo fijan. */
  ahora?: () => number;
}

/** El largo máximo de la descripción, igual que en el formulario del panel. */
const MAX_DESCRIPCION = 300;

/** El logo, con fondo blanco (uno transparente y oscuro desaparecería sobre una paleta oscura). */
function Logo({ nombre, logoUrl, tamano, tamanoMd, prefijo }: { nombre: string; logoUrl: string; tamano: string; tamanoMd?: string; prefijo: string }) {
  return <img className="mk-bq-logo" src={logoUrl} alt={`${prefijo} ${nombre}`} style={{ "--t": tamano, ...(tamanoMd ? { "--t-md": tamanoMd } : {}) } as CSSProperties} />;
}

function Nombre({ nombre, letras, centrado, tamano }: { nombre: string; letras?: string; centrado: boolean; tamano?: string }) {
  return (
    <h1 className="mk-bq-enc-nombre" data-centro={centrado ? "" : undefined} data-tamano={tamano ? "" : undefined} style={tamano ? ({ "--tamano": tamano } as CSSProperties) : undefined}>
      <LetrasTitulo texto={nombre} letras={letras} />
    </h1>
  );
}

/** Hasta dos botones: el primero lleno y el segundo con borde. */
function Botones({ acciones, centrado }: { acciones: Accion[]; centrado: boolean }) {
  if (acciones.length === 0) return null;
  return (
    <div className="mk-bq-enc-botones" data-centro={centrado ? "" : undefined}>
      {acciones.slice(0, 2).map((a, i) => (
        <a key={`${i}-${a.texto}`} className="mk-bq-enc-boton" href={a.href} data-boton={i === 0 ? "lleno" : "borde"} {...(a.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {a.texto}
        </a>
      ))}
    </div>
  );
}

function Descripcion({ texto, centrado = false, alEditar, vacia, etiqueta }: { texto?: string; centrado?: boolean; alEditar?: (texto: string) => void; vacia: string; etiqueta: string }) {
  if (alEditar) {
    return (
      <p
        className="mk-bq-enc-desc"
        data-centro={centrado ? "" : undefined}
        data-editable="descripcion"
        data-vacio={texto ? undefined : vacia}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-label={etiqueta}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            e.currentTarget.blur();
          }
        }}
        onBlur={(e) => {
          const nuevo = (e.currentTarget.textContent ?? "").slice(0, MAX_DESCRIPCION);
          if (nuevo !== (texto ?? "")) alEditar(nuevo);
        }}
      >
        {texto ?? ""}
      </p>
    );
  }
  if (!texto) return null;
  return (
    <p className="mk-bq-enc-desc" data-centro={centrado ? "" : undefined}>
      {texto}
    </p>
  );
}

/** La foto de portada (o el fondo de la paleta si no hay). */
function FotoPortada({ url, redonda = true, llena = false, clase = "" }: { url?: string; redonda?: boolean; llena?: boolean; clase?: string }) {
  return <div className={`mk-bq-enc-foto ${clase}`.trim()} data-portada-foto="" data-redonda={redonda ? "" : undefined} data-llena={llena ? "" : undefined} aria-hidden="true" style={{ backgroundImage: url ? `url("${url}")` : SIN_FOTO }} />;
}

export function BloqueEncabezado({ version, datos, enlaces: _e, ejemplo: _ej, textos, tema = "clasico", alEditarDescripcion, ahora = Date.now, capa: capaElegida, ...marco }: PropsEncabezado) {
  useEstilosBloques();
  useStyles("bloque-encabezado", estilosEncabezado());
  const v = versionDe("encabezado", version);
  const t = conTextos(TEXTOS_ENCABEZADO, textos);
  const { nombre, logoUrl, descripcion, acciones = [], banda = [], calendarios = [] } = datos;
  const letras = marco.ajustes?.letras;
  const escena = tema === CON_ESCENA.tema && marco.ajustes?.entrada === CON_ESCENA.entrada && (CON_ESCENA.versiones as readonly string[]).includes(v);
  const brillo = tema === "clasico";
  const capa = <CapaTema tema={capaElegida === "ninguna" ? "" : (capaElegida ?? tema)} nombre={nombre} />;
  const logo = (tamano: string, tamanoMd?: string) => logoUrl && <Logo nombre={nombre} logoUrl={logoUrl} tamano={tamano} tamanoMd={tamanoMd} prefijo={t.logo} />;
  const desc = (centrado = false) => <Descripcion texto={descripcion} centrado={centrado} alEditar={alEditarDescripcion} vacia={t.descripcionVacia} etiqueta={t.descripcion} />;
  const hamburguesa = (md: string) => (
    <div className="mk-bq-enc-escena" style={{ "--escena-md": md } as CSSProperties}>
      <EscenaHamburguesa etiqueta={t.hamburguesa} />
    </div>
  );
  const enMarco = (props: { amplio?: boolean; brillo?: boolean; capa?: ReactNode; pegadoAbajo?: boolean }, hijos: ReactNode) => (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="encabezado" version={v} {...props}>
      {hijos}
    </MarcoBloque>
  );

  if (v === "foto") {
    return enMarco(
      { amplio: true, capa },
      <>
        <FotoPortada url={marco.portadaUrl} redonda={false} llena />
        <div className="mk-bq-enc-velo" aria-hidden="true" />
        <div className="mk-bq-enc-pila mk-bq-enc-v-foto">
          {logo("4rem")}
          <Nombre nombre={nombre} letras={letras} centrado={false} />
          {desc()}
          <Botones acciones={acciones} centrado={false} />
        </div>
      </>,
    );
  }
  if (v === "logo") {
    return enMarco(
      { brillo, capa },
      <div className="mk-bq-enc-pila mk-bq-enc-v-logo" data-centro="">
        {logoUrl ? (
          <>
            <div data-logo-protagonista="">{logo("10rem", "14rem")}</div>
            <h1>
              <LetrasTitulo texto={nombre} letras={letras} acento={false} />
            </h1>
          </>
        ) : (
          <Nombre nombre={nombre} letras={letras} centrado tamano="clamp(3rem,12cqi,8rem)" />
        )}
        {desc(true)}
        <Botones acciones={acciones} centrado />
      </div>,
    );
  }
  if (v === "minimo") {
    return enMarco(
      { amplio: true },
      <div className="mk-bq-enc-v-minimo">
        <div className="mk-bq-enc-minimo-texto">
          <h1>
            <LetrasTitulo texto={nombre} letras={letras} acento={false} />
          </h1>
          {desc()}
        </div>
        <Botones acciones={acciones} centrado={false} />
      </div>,
    );
  }
  if (v === "partido") {
    return enMarco(
      { amplio: true, capa },
      <div className="mk-bq-enc-v-partido">
        <div className="mk-bq-enc-pila mk-bq-enc-orden2">
          {logo("4rem")}
          <Nombre nombre={nombre} letras={letras} centrado={false} />
          {desc()}
          <Botones acciones={acciones} centrado={false} />
        </div>
        {escena ? <div className="mk-bq-enc-orden1">{hamburguesa("18rem")}</div> : <FotoPortada url={marco.portadaUrl} clase="mk-bq-enc-orden1" />}
      </div>,
    );
  }
  if (v === "tarjeta") {
    return enMarco(
      { amplio: true, capa },
      <>
        <FotoPortada url={marco.portadaUrl} redonda={false} llena />
        <div className="mk-bq-enc-v-tarjeta">
          <div className="mk-bq-enc-pila mk-bq-enc-tarjeta" data-centro="" data-tarjeta-portada="">
            {logo("4rem")}
            <Nombre nombre={nombre} letras={letras} centrado />
            {desc(true)}
            <Botones acciones={acciones} centrado />
          </div>
        </div>
      </>,
    );
  }
  if (v === "gigante") {
    return enMarco(
      { amplio: true, brillo, capa },
      <div className="mk-bq-enc-pila mk-bq-enc-v-gigante">
        {logo("3.5rem", "4rem")}
        <Nombre nombre={nombre} letras={letras} centrado={false} tamano="clamp(3.4rem,17cqi,11rem)" />
        <div className="mk-bq-enc-pie" data-pie-gigante="">
          {desc()}
          <Botones acciones={acciones} centrado={false} />
        </div>
      </div>,
    );
  }
  if (v === "banda") {
    return enMarco(
      { amplio: true, brillo, capa, pegadoAbajo: true },
      <>
        <div className="mk-bq-enc-pila mk-bq-enc-v-banda">
          {logo("4rem")}
          <Nombre nombre={nombre} letras={letras} centrado={false} />
          {desc()}
          <Botones acciones={acciones} centrado={false} />
        </div>
        {banda.length > 0 && (
          <div className="mk-bq-enc-banda" data-banda="">
            {banda.map((d, i) => (
              <div key={`${i}-${d.titulo}`}>
                <p>{d.titulo}</p>
                <p>{d.texto}</p>
              </div>
            ))}
          </div>
        )}
      </>,
    );
  }
  if (v === "directo") {
    // En vivo: la píldora, el título de la transmisión y «Ver en vivo». Con una próxima: su píldora, su título y la
    // cuenta. Sin nada: como «centrado».
    const vivo = datos.envivo;
    const prox = vivo ? undefined : proximaVigente(datos.proxima, ahora());
    const titulo = vivo?.titulo || prox?.titulo || nombre;
    return enMarco(
      { amplio: true, brillo, capa },
      <div className="mk-bq-enc-pila mk-bq-enc-v-directo" data-centro="">
        {logo("5rem", "6rem")}
        {vivo ? <PildoraVivo texto={t.etiquetaVivo} vivo /> : prox && <PildoraVivo texto={t.etiquetaProxima} />}
        {titulo !== nombre && <p className="mk-bq-enc-directo-negocio">{nombre}</p>}
        <Nombre nombre={titulo} letras={letras} centrado />
        {desc(true)}
        {/* Con el bloque en vivo en la página, la cuenta que se anuncia es la del bloque (no dos veces por minuto). */}
        {prox && <CuentaRegresiva inicio={prox.inicio} ahora={ahora} anunciar={!datos.anclaEnVivo} />}
        {vivo && (datos.anclaEnVivo || urlWeb(vivo.url)) ? (
          <div className="mk-bq-enc-botones" data-centro="">
            <a className="mk-bq-enc-boton" data-boton="lleno" href={datos.anclaEnVivo ? "#envivo" : vivo.url} {...(datos.anclaEnVivo ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
              {t.verVivo}
            </a>
          </div>
        ) : (
          <Botones acciones={acciones} centrado />
        )}
      </div>,
    );
  }
  if (v === "reserva") {
    // Un botón por calendario (hasta tres) que lleva directo a sus horas; sin calendarios, los botones de siempre.
    return enMarco(
      { amplio: true, brillo, capa },
      <div className="mk-bq-enc-pila mk-bq-enc-v-reserva" data-centro="">
        {logo("6rem", "8rem")}
        <Nombre nombre={nombre} letras={letras} centrado />
        {desc(true)}
        {calendarios.length > 0 ? (
          <div className="mk-bq-enc-calendarios">
            {calendarios.slice(0, 3).map((c, i) => (
              <a key={`${i}-${c.nombre}`} className="mk-bq-enc-cal" href={c.href} data-calendario-boton="" {...(c.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="mk-bq-enc-cal-ico">
                  <Icono trazo={icoCalendario} tamano={17} />
                </span>
                <span className="mk-bq-enc-cal-texto">
                  <span>{c.nombre}</span>
                  <span>{t.verHoras}</span>
                </span>
                <span className="mk-bq-enc-cal-flecha">
                  <Icono trazo={icoDerecha} tamano={16} />
                </span>
              </a>
            ))}
          </div>
        ) : (
          <Botones acciones={acciones} centrado />
        )}
      </div>,
    );
  }
  if (v === "neon") {
    // El letrero enciende con un titileo de opacidad y queda con su brillo fijo. Con logo, el logo es el titular y el h1
    // (el nombre) queda para el lector de pantalla; sin logo, el nombre es el letrero.
    return enMarco(
      { amplio: true, capa },
      <div className="mk-bq-enc-pila mk-bq-enc-v-neon" data-centro="">
        <span className="mk-bq-enc-halo" data-halo="" aria-hidden="true" />
        {logoUrl ? (
          <>
            <h1 className="mk-bq-enc-oculto">{nombre}</h1>
            <div className="mk-bq-enc-letrero" data-neon="">
              {logo("12rem", "18rem")}
            </div>
          </>
        ) : (
          <h1 className="mk-bq-enc-nombre mk-bq-enc-letrero" data-centro="" data-neon="">
            <LetrasTitulo texto={nombre} letras={letras} />
          </h1>
        )}
        {desc(true)}
        <Botones acciones={acciones} centrado />
      </div>,
    );
  }
  if (v === "editorial") {
    return enMarco(
      { amplio: true, brillo, capa },
      <div className="mk-bq-enc-v-editorial">
        <div className="mk-bq-enc-pila mk-bq-enc-orden2">
          <Nombre nombre={nombre} letras={letras} centrado={false} />
          {desc()}
          <Botones acciones={acciones} centrado={false} />
        </div>
        {escena ? <div className="mk-bq-enc-orden1">{hamburguesa("22rem")}</div> : logoUrl && <div className="mk-bq-enc-orden1">{logo("7rem", "14rem")}</div>}
      </div>,
    );
  }
  // «centrado»: el logo grande arriba y todo al medio.
  return enMarco(
    { brillo, capa },
    <div className="mk-bq-enc-pila" data-centro="">
      {escena ? hamburguesa("18rem") : logo("8rem")}
      <Nombre nombre={nombre} letras={letras} centrado />
      {desc(true)}
      <Botones acciones={acciones} centrado />
    </div>,
  );
}
