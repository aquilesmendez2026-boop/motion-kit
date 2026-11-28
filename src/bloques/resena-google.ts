// ¿Es un link de Google para escribir una reseña? (Sin el botón: lo usan el botón, la ubicación y el armazón.)
const LINK_GOOGLE = /^https:\/\/(g\.page\/r\/[A-Za-z0-9_-]+\/review|search\.google\.com\/local\/writereview\?placeid=[A-Za-z0-9_-]+)$/;

/** ¿Es un link de Google para escribir una reseña? */
export const esLinkResenaGoogle = (url?: string): url is string => typeof url === "string" && LINK_GOOGLE.test(url);
