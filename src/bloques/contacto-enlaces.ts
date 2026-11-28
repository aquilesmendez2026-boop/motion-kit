// Los canales de contacto de un negocio y sus enlaces, sin el bloque (lo usan el bloque de contacto y el armazón).
export type DatosContacto = { whatsapp?: string; instagram?: string; telefono?: string; correo?: string };
export type Canal = keyof DatosContacto;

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

