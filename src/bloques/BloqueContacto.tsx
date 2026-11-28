// Contacto: WhatsApp, Instagram, teléfono y correo. «botones» (y «viva», con el llamado), un botón por canal;
// «partido», tarjetas en dos columnas con el dato a la vista. Sin ninguno no se dibuja. Del front: bloques/Contacto.tsx.
import type { ReactNode } from "react";
import { MarcoBloque } from "../pagina/MarcoBloque";
import { useStyles } from "../utils/styles";
import { ACENTO, BORDE, EncabezadoSeccion, SUPERFICIE, TEXTO, claseBloque, esquina, useEstilosBloques, versionDe } from "./comun";
import { Llamado } from "./ConVida";
import { Icono, icoChat, icoCorreo, icoDerecha, icoInstagram, icoTelefono } from "./iconos";
import type { PropsBloque } from "./tipos";

export type DatosContacto = { whatsapp?: string; instagram?: string; telefono?: string; correo?: string };
type Canal = keyof DatosContacto;
export const TEXTOS_CONTACTO = { etiqueta: "CONTACTO", titulo: "Escríbenos", frase: "Respondemos por cualquiera de estos canales.", whatsapp: "WhatsApp", instagram: "Instagram", telefono: "Llamar", correo: "Correo" };
export type PropsContacto = PropsBloque<DatosContacto, Record<string, never>, typeof TEXTOS_CONTACTO>;

/** Los canales que corresponden, en orden fijo, con su enlace. Lo vacío no aparece. */
export function enlacesDeContacto(c: DatosContacto | undefined): { tipo: Canal; href: string }[] {
  if (!c) return [];
  const e: { tipo: Canal; href: string }[] = [];
  if (c.whatsapp) e.push({ tipo: "whatsapp", href: `https://wa.me/${c.whatsapp.replace(/^\+/, "")}` });
  if (c.instagram) e.push({ tipo: "instagram", href: `https://instagram.com/${c.instagram}` });
  if (c.telefono) e.push({ tipo: "telefono", href: `tel:${c.telefono}` });
  if (c.correo) e.push({ tipo: "correo", href: `mailto:${c.correo}` });
  return e;
}

/** Un número chileno como se lee: +56 9 XXXX XXXX, +56 2 XXXX XXXX o +56 XX XXX XXXX. Otro número queda igual. */
export function numeroLegible(numero: string): string {
  const chileno = /^\+?56(\d{9})$/.exec(numero);
  if (!chileno) return numero;
  const [, n] = chileno;
  if (n[0] === "9" || n[0] === "2") return `+56 ${n[0]} ${n.slice(1, 5)} ${n.slice(5)}`;
  return `+56 ${n.slice(0, 2)} ${n.slice(2, 5)} ${n.slice(5)}`;
}

const ICONO: Record<Canal, ReactNode> = {
  whatsapp: <Icono trazo={icoChat} />,
  instagram: <Icono trazo={icoInstagram} />,
  telefono: <Icono trazo={icoTelefono} />,
  correo: <Icono trazo={icoCorreo} />,
};
const valorDe = (c: DatosContacto, tipo: Canal) => (tipo === "instagram" ? `@${c.instagram}` : tipo === "whatsapp" || tipo === "telefono" ? numeroLegible(c[tipo] ?? "") : (c[tipo] ?? ""));
const externo = (tipo: Canal) => (tipo === "telefono" || tipo === "correo" ? undefined : "_blank");

let css: string | undefined;
const estilos = () =>
  (css ??= `
.mk-bq-contacto{display:flex;flex-direction:column;gap:.75rem}
.mk-bq-canal{display:flex;align-items:center;justify-content:center;gap:.5rem;padding-block:.75rem;border:1px solid ${BORDE};border-radius:${esquina("xl", ".75rem")};color:${TEXTO};font-weight:500;text-decoration:none}
.mk-bq-canal:hover{background:${SUPERFICIE};text-decoration:none}
.mk-bq-contacto-partido{display:grid;grid-template-columns:1fr;gap:.75rem}
@container (min-width:40rem){.mk-bq-contacto-partido{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mk-bq-canal-tarjeta{display:flex;align-items:center;gap:.75rem;padding:.75rem 1rem;box-shadow:0 4px 20px rgba(0,0,0,.08);color:${TEXTO};text-decoration:none}
.mk-bq-canal-tarjeta:hover{outline:1px solid ${ACENTO};text-decoration:none}
.mk-bq-canal-icono{display:flex;color:${ACENTO}}
.mk-bq-canal-dato{flex:1;min-width:0}
.mk-bq-canal-dato p{margin:0}
.mk-bq-canal-dato p:first-child{font-weight:600}
.mk-bq-canal-dato p+p{overflow-wrap:anywhere}
`);

export function BloqueContacto({ version, datos, enlaces: _e, ejemplo, textos, ...marco }: PropsContacto) {
  useEstilosBloques();
  useStyles("bloque-contacto", estilos());
  const canales = enlacesDeContacto(datos);
  if (canales.length === 0) return null;
  const v = versionDe("contacto", version);
  const t = { ...TEXTOS_CONTACTO, ...textos };
  const encabezado = <EncabezadoSeccion etiqueta={t.etiqueta} titulo={t.titulo} frase={t.frase} />;
  const atributos = (c: { tipo: Canal; href: string }) => (ejemplo ? {} : { href: c.href, target: externo(c.tipo), rel: "noopener noreferrer" });
  if (v === "partido") {
    return (
      <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="contacto" version={v} amplio>
        {encabezado}
        <div className="mk-bq-contacto-partido">
          {canales.map((c) => {
            const Como = ejemplo ? "div" : "a";
            return (
              <Como key={c.tipo} className="mk-bq-tarjeta mk-bq-canal-tarjeta" data-tarjeta="" data-mk-parte="tarjeta" {...atributos(c)}>
                <span className="mk-bq-canal-icono">{ICONO[c.tipo]}</span>
                <span className="mk-bq-canal-dato">
                  <p>{t[c.tipo]}</p>
                  <p className="mk-bq-suave mk-bq-chico">{valorDe(datos, c.tipo)}</p>
                </span>
                <Icono trazo={icoDerecha} tamano={16} />
              </Como>
            );
          })}
        </div>
      </MarcoBloque>
    );
  }
  return (
    <MarcoBloque {...marco} className={claseBloque(marco.className)} tipo="contacto" version={v}>
      {v === "viva" && <Llamado escena="contacto" />}
      {encabezado}
      <div className="mk-bq-contacto">
        {canales.map((c) => {
          const Como = ejemplo ? "div" : "a";
          return (
            <Como key={c.tipo} className="mk-bq-canal" {...atributos(c)}>
              {ICONO[c.tipo]}
              {t[c.tipo]}
            </Como>
          );
        })}
      </div>
    </MarcoBloque>
  );
}
