// Los íconos de la carta: los trazos de lucide (https://lucide.dev, v0.563.0, licencia ISC: permisiva como la MIT;
// Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT), and by Lucide
// Contributors 2022), copiados de su `__iconNode` para que se vean igual que en el front sin traer la librería. Los
// que ya están en bloques/iconos (derecha, cerrar, reloj, estrella) se reusan.
import { icoCerrar, icoDerecha, icoEstrella, icoReloj } from "../iconos";
import type { IconoPrecios } from "./tipos";

export { icoCerrar, icoDerecha, icoReloj };
export const icoIzquierda = "<path d='m15 18-6-6 6-6'/>";
export const icoLlama = "<path d='M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4'/>";
export const icoHoja = "<path d='M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z'/><path d='M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12'/>";
export const icoSinLeche = "<path d='M8 2h8'/><path d='M9 2v1.343M15 2v2.789a4 4 0 0 0 .672 2.219l.656.984a4 4 0 0 1 .672 2.22v1.131M7.8 7.8l-.128.192A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3'/><path d='M7 15a6.47 6.47 0 0 1 5 0 6.472 6.472 0 0 0 3.435.435'/><line x1='2' x2='22' y1='2' y2='22'/>";
export const icoBrillos = "<path d='M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z'/><path d='M20 2v4'/><path d='M22 4h-4'/><circle cx='4' cy='20' r='2'/>";
export const icoBrote = "<path d='M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3'/><path d='M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4'/><path d='M5 21h14'/>";
export const icoPulgar = "<path d='M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z'/><path d='M7 10v12'/>";
export const icoSinTrigo = "<path d='m2 22 10-10'/><path d='m16 8-1.17 1.17'/><path d='M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z'/><path d='m8 8-.53.53a3.5 3.5 0 0 0 0 4.94L9 15l1.53-1.53c.55-.55.88-1.25.98-1.97'/><path d='M10.91 5.26c.15-.26.34-.51.56-.73L13 3l1.53 1.53a3.5 3.5 0 0 1 .28 4.62'/><path d='M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z'/><path d='M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z'/><path d='m16 16-.53.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.49 3.49 0 0 1 1.97-.98'/><path d='M18.74 13.09c.26-.15.51-.34.73-.56L21 11l-1.53-1.53a3.5 3.5 0 0 0-4.62-.28'/><line x1='2' x2='22' y1='2' y2='22'/>";
const icoCerveza = "<path d='M17 11h1a3 3 0 0 1 0 6h-1'/><path d='M9 12v6'/><path d='M13 12v6'/><path d='M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5Z'/><path d='M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8'/>";
const icoTorta = "<path d='M16 13H3'/><path d='M16 17H3'/><path d='m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6'/><circle cx='9' cy='7' r='2'/>";
const icoCafe = "<path d='M10 2v2'/><path d='M14 2v2'/><path d='M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1'/><path d='M6 2v2'/>";
const icoCorazon = "<path d='M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5'/>";
const icoHelado = "<path d='m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11'/><path d='M17 7A5 5 0 0 0 7 7'/><path d='M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4'/>";
const icoPizza = "<path d='m12 14-1 1'/><path d='m13.75 18.25-1.25 1.42'/><path d='M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12'/><path d='M18.8 9.3a1 1 0 0 0 2.1 7.7'/><path d='M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z'/>";
const icoSandwich = "<path d='m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777'/><path d='M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25'/><path d='M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9'/><path d='m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2'/><rect width='20' height='4' x='2' y='11' rx='1'/>";
const icoTijeras = "<circle cx='6' cy='6' r='3'/><path d='M8.12 8.12 12 12'/><path d='M20 4 8.12 15.88'/><circle cx='6' cy='18' r='3'/><path d='M14.8 14.8 20 20'/>";
const icoCubiertos = "<path d='M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2'/><path d='M7 2v20'/><path d='M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7'/>";
const icoCopa = "<path d='M8 22h8'/><path d='M7 10h10'/><path d='M12 15v7'/><path d='M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z'/>";

/** Galería cerrada: el valor viaja a la base y tiene que resolver a un ícono concreto. */
export const ICONOS_PRECIOS: Record<IconoPrecios, { nombre: string; trazo: string }> = {
  cubiertos: { nombre: "Cubiertos", trazo: icoCubiertos },
  cafe: { nombre: "Café", trazo: icoCafe },
  pizza: { nombre: "Pizza", trazo: icoPizza },
  sandwich: { nombre: "Sándwich", trazo: icoSandwich },
  torta: { nombre: "Torta", trazo: icoTorta },
  helado: { nombre: "Helado", trazo: icoHelado },
  copa: { nombre: "Copa", trazo: icoCopa },
  cerveza: { nombre: "Cerveza", trazo: icoCerveza },
  tijeras: { nombre: "Tijeras", trazo: icoTijeras },
  brillos: { nombre: "Brillos", trazo: icoBrillos },
  corazon: { nombre: "Corazón", trazo: icoCorazon },
  estrella: { nombre: "Estrella", trazo: icoEstrella },
};

/** El trazo del ícono guardado; uno vacío o desconocido cae en los cubiertos. */
export const trazoDe = (nombre: string | undefined): string => (Object.prototype.hasOwnProperty.call(ICONOS_PRECIOS, nombre ?? "") ? ICONOS_PRECIOS[nombre as IconoPrecios].trazo : icoCubiertos);
