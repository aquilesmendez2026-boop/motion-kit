// Los íconos de los bloques: los trazos de lucide (https://lucide.dev, v0.563.0, licencia ISC: permisiva como la MIT;
// Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT), and by Lucide
// Contributors 2022), copiados para que se vean igual que en el front sin traer la librería. Cada trazo es su propia
// constante: un bloque lleva solo los que usa.

export interface IconoProps {
  /** El trazo, de las constantes de abajo (`icoVotar`…). */
  trazo: string;
  /** Ancho y alto, en px (lucide: 24; los bloques usan 18). */
  tamano?: number;
  /** Relleno del color del texto (la estrella llena de las reseñas). */
  relleno?: boolean;
}

/** Un ícono de línea, escondido para el lector de pantalla (va siempre con un texto al lado). */
export function Icono({ trazo, tamano = 18, relleno = false }: IconoProps) {
  return (
    <svg aria-hidden="true" width={tamano} height={tamano} viewBox="0 0 24 24" fill={relleno ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }} dangerouslySetInnerHTML={{ __html: trazo }} />
  );
}

export const icoCalendario = "<path d='M8 2v4'/><path d='M16 2v4'/><rect width='18' height='18' x='3' y='4' rx='2'/><path d='M3 10h18'/><path d='M8 14h.01'/><path d='M12 14h.01'/><path d='M16 14h.01'/><path d='M8 18h.01'/><path d='M12 18h.01'/><path d='M16 18h.01'/>";
export const icoCheck = "<path d='M20 6 9 17l-5-5'/>";
export const icoAbajo = "<path d='m6 9 6 6 6-6'/>";
export const icoDerecha = "<path d='m9 18 6-6-6-6'/>";
export const icoReloj = "<path d='M12 6v6l4 2'/><circle cx='12' cy='12' r='10'/>";
export const icoDocumento = "<path d='M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z'/><path d='M14 2v5a1 1 0 0 0 1 1h5'/><path d='M10 9H8'/><path d='M16 13H8'/><path d='M16 17H8'/>";
export const icoRegalo = "<rect x='3' y='8' width='18' height='4' rx='1'/><path d='M12 8v13'/><path d='M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7'/><path d='M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5'/>";
export const icoInstagram = "<rect width='20' height='20' x='2' y='2' rx='5' ry='5'/><path d='M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z'/><line x1='17.5' x2='17.51' y1='6.5' y2='6.5'/>";
export const icoGrilla = "<rect width='7' height='7' x='3' y='3' rx='1'/><rect width='7' height='7' x='14' y='3' rx='1'/><rect width='7' height='7' x='14' y='14' rx='1'/><rect width='7' height='7' x='3' y='14' rx='1'/>";
export const icoLista = "<path d='M3 5h.01'/><path d='M3 12h.01'/><path d='M3 19h.01'/><path d='M8 5h13'/><path d='M8 12h13'/><path d='M8 19h13'/>";
export const icoCorreo = "<path d='m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'/><rect x='2' y='4' width='20' height='16' rx='2'/>";
export const icoPin = "<path d='M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0'/><circle cx='12' cy='10' r='3'/>";
export const icoChat = "<path d='M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719'/>";
export const icoMensaje = "<path d='M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z'/>";
export const icoNavegar = "<polygon points='3 11 22 2 13 21 11 13 3 11'/>";
export const icoTelefono = "<path d='M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384'/>";
export const icoBolsa = "<path d='M16 10a4 4 0 0 1-8 0'/><path d='M3.103 6.034h17.794'/><path d='M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z'/>";
export const icoSello = "<path d='M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13'/><path d='M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z'/><path d='M5 22h14'/>";
export const icoEstrella = "<path d='M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z'/>";
export const icoEtiqueta = "<path d='M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z'/><circle cx='7.5' cy='7.5' r='.5' fill='currentColor'/>";
export const icoVotar = "<path d='m9 12 2 2 4-4'/><path d='M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z'/><path d='M22 19H2'/>";
export const icoCerrar = "<path d='M18 6 6 18'/><path d='m6 6 12 12'/>";
// Genéricos para las redes (sin logos de marcas): video, audio, foto, una red social y un enlace.
export const icoPlay = "<polygon points='6 3 20 12 6 21 6 3'/>";
export const icoAudifonos = "<path d='M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3'/>";
export const icoCamara = "<path d='M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z'/><circle cx='12' cy='13' r='3'/>";
export const icoArroba = "<circle cx='12' cy='12' r='4'/><path d='M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94'/>";
export const icoEnlace = "<path d='M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71'/><path d='M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'/>";

/** Todos, por nombre (para la vitrina y las pruebas; los bloques importan cada constante). */
export const ICONOS = { play: icoPlay, audifonos: icoAudifonos, camara: icoCamara, arroba: icoArroba, enlace: icoEnlace, calendario: icoCalendario, check: icoCheck, abajo: icoAbajo, derecha: icoDerecha, reloj: icoReloj, documento: icoDocumento, regalo: icoRegalo, instagram: icoInstagram, grilla: icoGrilla, lista: icoLista, correo: icoCorreo, pin: icoPin, chat: icoChat, mensaje: icoMensaje, navegar: icoNavegar, telefono: icoTelefono, bolsa: icoBolsa, sello: icoSello, estrella: icoEstrella, etiqueta: icoEtiqueta, votar: icoVotar, cerrar: icoCerrar } as const;
export type NombreIcono = keyof typeof ICONOS;
// Puro: sin la marca, el empaquetador deja ICONOS (y los 27 íconos) en cada bloque aunque nadie los use.
export const NOMBRES_ICONOS = /* @__PURE__ */ Object.keys(ICONOS) as NombreIcono[];
