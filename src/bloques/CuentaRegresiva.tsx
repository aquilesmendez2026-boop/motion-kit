// Lo común de «en vivo»: la píldora («EN VIVO», con un punto que late, o «PRÓXIMA TRANSMISIÓN») y la cuenta regresiva.
// La usan el bloque `envivo`, el encabezado «directo» y el punto de los enlaces. El punto late solo con opacidad; con
// movimiento reducido o fuera de pantalla queda quieto. La cuenta cambia los números cada segundo (sin animación) y
// le dice al lector de pantalla cuánto falta a lo más una vez por minuto. Reloj inyectable (`ahora`): la demo y las
// pruebas fijan la hora.
import { useEffect, useRef, useState } from "react";
import { useStyles } from "../utils/styles";
import { ACENTO, BORDE, FUENTE_TITULO, SUAVE, SUPERFICIE, esquina } from "./comun";
import { restante, textoRestante } from "./envivo";

export const TEXTOS_CUENTA = { dias: "días", horas: "horas", minutos: "min", segundos: "seg" };
/** El rojo del «en vivo» (el de las transmisiones): solo en el punto y el borde, no en texto. */
const ROJO = "#e11d48";

let css: string | undefined;
export const estilosVivo = () =>
  (css ??= `
@keyframes mk-vivo-late{0%,100%{opacity:1}50%{opacity:.35}}
.mk-bq-vivo-pildora{display:inline-flex;align-items:center;gap:.5rem;padding:.375rem .875rem;border:1.5px solid ${BORDE};border-radius:9999px;font-size:.75rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.mk-bq-vivo-pildora[data-vivo]{border-color:${ROJO}}
.mk-bq-vivo-punto{display:inline-block;flex-shrink:0;width:.5rem;height:.5rem;border-radius:9999px;background:${ACENTO}}
[data-vivo] .mk-bq-vivo-punto,.mk-bq-vivo-punto[data-vivo]{background:${ROJO};animation:mk-vivo-late 1.4s ease-in-out infinite}
[data-quieto] .mk-bq-vivo-punto{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.mk-bq-vivo-punto{animation:none!important}}
.mk-bq-en-vivo{display:inline-flex;align-items:center;gap:.375rem;font-size:.75rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.mk-bq-cuenta{display:flex;flex-direction:column;align-items:center}
.mk-bq-cuenta-lector{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mk-bq-cuenta-cajas{display:flex;gap:.5rem}
.mk-bq-cuenta-cajas>div{display:flex;flex-direction:column;align-items:center;min-width:3.5rem;padding:.625rem .5rem;border:1px solid ${BORDE};border-radius:${esquina("xl", ".75rem")};background:${SUPERFICIE}}
.mk-bq-cuenta-cajas>div>span:first-child{font-size:1.75rem;font-weight:900;line-height:1;font-variant-numeric:tabular-nums;font-family:${FUENTE_TITULO}}
.mk-bq-cuenta-cajas>div>span:last-child{margin-top:.25rem;font-size:.6875rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:${SUAVE}}
`);

/** La marca «En vivo» de un enlace de la red que transmite: el punto que late y su texto. */
export function MarcaVivo({ texto }: { texto: string }) {
  useStyles("bloque-vivo", estilosVivo());
  return (
    <span className="mk-bq-en-vivo">
      <span className="mk-bq-vivo-punto" data-vivo="" aria-hidden="true" />
      {texto}
    </span>
  );
}

/** «EN VIVO» (con el punto que late) o, sin `vivo`, una píldora tranquila («PRÓXIMA TRANSMISIÓN»). */
export function PildoraVivo({ texto, vivo = false }: { texto: string; vivo?: boolean }) {
  useStyles("bloque-vivo", estilosVivo());
  return (
    <span className="mk-bq-vivo-pildora" data-vivo={vivo ? "" : undefined}>
      <span className="mk-bq-vivo-punto" aria-hidden="true" />
      {texto}
    </span>
  );
}

const dos = (n: number) => String(n).padStart(2, "0");

/** ¿Sigue contando? (una fecha que no sirve o que ya llegó, no: el intervalo se deja). */
export const sigueContando = (inicio: string, ahora: number): boolean => {
  const t = Date.parse(inicio);
  return !Number.isNaN(t) && t > ahora;
};

/** La cuenta regresiva a `inicio` (ISO con desfase). Con una fecha que no sirve, no dibuja nada. */
export function CuentaRegresiva({ inicio, ahora = Date.now, textos, anunciar = true }: { inicio: string; ahora?: () => number; textos?: Partial<typeof TEXTOS_CUENTA>; anunciar?: boolean }) {
  useStyles("bloque-vivo", estilosVivo());
  const reloj = useRef(ahora);
  reloj.current = ahora;
  const [t, setT] = useState(() => ahora());
  useEffect(() => {
    if (!sigueContando(inicio, reloj.current())) return;
    const id = setInterval(() => {
      const ahora = reloj.current();
      setT(ahora);
      if (!sigueContando(inicio, ahora)) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [inicio]);
  const r = restante(inicio, t);
  if (!r) return null;
  const x = { ...TEXTOS_CUENTA, ...textos };
  const cajas: [string, string][] = [
    [String(r.dias), x.dias],
    [dos(r.horas), x.horas],
    [dos(r.minutos), x.minutos],
    [dos(r.segundos), x.segundos],
  ];
  return (
    <div className="mk-bq-cuenta" data-cuenta="">
      {/* Sin segundos: cambia a lo más una vez por minuto. */}
      <span className="mk-bq-cuenta-lector" aria-live={anunciar ? "polite" : undefined}>
        {textoRestante(r)}
      </span>
      <div className="mk-bq-cuenta-cajas" aria-hidden="true">
        {cajas.map(([n, rotulo]) => (
          <div key={rotulo}>
            <span>{n}</span>
            <span>{rotulo}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
