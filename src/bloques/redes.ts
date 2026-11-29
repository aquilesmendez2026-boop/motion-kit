// Cada red de los enlaces: su nombre escrito, su color y qué tipo de red es (elige un ícono genérico: sin logos de
// marcas). El color pinta solo el ícono y su fondo teñido; el texto va en el color del tema. Las redes de marca negra
// usan el color del texto del tema, para que se vean también en un tema oscuro. Una red que no está: sin nombre, el
// acento del tema y el ícono de enlace.
export type TipoRed = "video" | "audio" | "foto" | "chat" | "social" | "enlace";
export type Red = { nombre: string; color: string; tipo: TipoRed };

const NEGRO = "var(--mk-texto,#1c1a22)";

export const REDES: Record<string, Red> = {
  youtube: { nombre: "YouTube", color: "#ff0000", tipo: "video" },
  twitch: { nombre: "Twitch", color: "#9146ff", tipo: "video" },
  kick: { nombre: "Kick", color: "#53fc18", tipo: "video" },
  tiktok: { nombre: "TikTok", color: NEGRO, tipo: "video" },
  spotify: { nombre: "Spotify", color: "#1db954", tipo: "audio" },
  apple_podcasts: { nombre: "Apple Podcasts", color: "#9933cc", tipo: "audio" },
  soundcloud: { nombre: "SoundCloud", color: "#ff5500", tipo: "audio" },
  instagram: { nombre: "Instagram", color: "#c13584", tipo: "foto" },
  facebook: { nombre: "Facebook", color: "#1877f2", tipo: "social" },
  x: { nombre: "X", color: NEGRO, tipo: "social" },
  threads: { nombre: "Threads", color: NEGRO, tipo: "social" },
  linkedin: { nombre: "LinkedIn", color: "#0a66c2", tipo: "social" },
  whatsapp: { nombre: "WhatsApp", color: "#25d366", tipo: "chat" },
};

const OTRA: Red = { nombre: "", color: "var(--mk-acento,#09090b)", tipo: "enlace" };

export const redDe = (red: string): Red => (Object.prototype.hasOwnProperty.call(REDES, red) ? REDES[red] : OTRA);
