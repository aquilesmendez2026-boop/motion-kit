// El catálogo del diseño de página: el diseno.json del backend de La Mente → src/diseno/datos.ts (fase 4 de «Un solo
// motor»). Lee el backend sin tocarlo.
//   node scripts/diseno-del-backend.mjs importar   escribe src/diseno/datos.ts (una vez; después se edita ahí)
//   node scripts/diseno-del-backend.mjs revisar    (npm run diseno) revisa en las dos direcciones que el catálogo dé lo
//                                                  mismo que el backend: lo que tiene uno y no el otro, y el orden.
//                                                  Si el backend ya copió diseno-motionkit.json, compara con esa copia.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { importarTs } from "./ts.mjs";

const modo = process.argv[2];
const BACKEND = join(process.cwd(), "..", "lamente-backend", "contrato");
const COPIA = join(BACKEND, "diseno-motionkit.json");
const VIEJO = join(BACKEND, "diseno.json");
const fuente = existsSync(COPIA) ? COPIA : VIEJO;
if (!existsSync(fuente)) {
  console.log(`No encontré el contrato del backend en ${BACKEND}: no hay nada que ${modo === "importar" ? "importar" : "revisar"}.`);
  process.exit(0);
}
const delBackend = JSON.parse(readFileSync(fuente, "utf8"));
const PARTES = ["bloques", "fijos", "ajustes", "porDefecto"];

if (modo === "importar") {
  // Desde la fase 4 la fuente es src/diseno/datos.ts: importar de nuevo la pisaría.
  if (existsSync("src/diseno/datos.ts") && !process.argv.includes("--forzar")) {
    console.log("src/diseno/datos.ts ya existe y es la fuente del catálogo: no lo piso. Si de verdad hay que importar de nuevo, agrega --forzar.");
    process.exit(1);
  }
  const js = (v) => JSON.stringify(v, null, 2);
  const texto = `// El catálogo del diseño de página: bloques (la primera versión es la mínima y nunca cambia), ajustes, fijos y lo de
// por defecto. Importado del diseno.json del backend de La Mente el ${new Date().toLocaleDateString("es-CL")} con
// \`node scripts/diseno-del-backend.mjs importar\`; desde ahora la fuente es este archivo (fase 4 de «Un solo motor»).
// Regla: solo se suma. Ninguna versión ni ajuste se renombra ni se quita, y la primera de cada lista no cambia.
// \`npm run diseno\` revisa que siga dando lo mismo que el backend.

export const BLOQUES = ${js(delBackend.bloques)} as const;

export const AJUSTES = ${js(delBackend.ajustes)} as const;

export const FIJOS = ${js(delBackend.fijos)} as const;

export const POR_DEFECTO = ${js(delBackend.porDefecto)} as const;
`;
  writeFileSync("src/diseno/datos.ts", texto);
  console.log(`src/diseno/datos.ts escrito desde ${fuente}.`);
} else if (modo === "revisar") {
  const datos = await importarTs("src/diseno/datos.ts");
  const nuestro = { bloques: datos.BLOQUES, fijos: datos.FIJOS, ajustes: datos.AJUSTES, porDefecto: datos.POR_DEFECTO };
  const malas = [];
  /** Compara a y b recorriendo los dos: lo que falta en cada lado y el orden de las listas. */
  const comparar = (a, b, donde) => {
    if (Array.isArray(a) || Array.isArray(b)) {
      if (!Array.isArray(a) || !Array.isArray(b)) return malas.push(`${donde}: en uno es lista y en el otro no`);
      if (JSON.stringify(a) !== JSON.stringify(b)) malas.push(`${donde}: motion-kit ${JSON.stringify(a)} y el backend ${JSON.stringify(b)}`);
      return;
    }
    if (a && typeof a === "object" && b && typeof b === "object") {
      for (const k of Object.keys(a)) if (!(k in b)) malas.push(`${donde}.${k}: está en motion-kit y no en el backend`);
      for (const k of Object.keys(b)) if (!(k in a)) malas.push(`${donde}.${k}: está en el backend y no en motion-kit`);
      if (JSON.stringify(Object.keys(a).filter((k) => k in b)) !== JSON.stringify(Object.keys(b).filter((k) => k in a))) malas.push(`${donde}: el orden de las claves es otro`);
      for (const k of Object.keys(a)) if (k in b) comparar(a[k], b[k], `${donde}.${k}`);
      return;
    }
    if (a !== b) malas.push(`${donde}: motion-kit ${JSON.stringify(a)} y el backend ${JSON.stringify(b)}`);
  };
  for (const p of PARTES) comparar(nuestro[p], delBackend[p], p);
  if (malas.length) {
    console.log(malas.join("\n"));
    console.log(`\n${malas.length} diferencia(s) entre el catálogo y ${fuente.replace(process.cwd() + "/", "")}.`);
    process.exit(1);
  }
  console.log(`El catálogo del diseño da lo mismo que ${fuente.endsWith("diseno-motionkit.json") ? "la copia del backend (diseno-motionkit.json)" : "diseno.json del backend"}.`);
} else {
  console.log("Uso: node scripts/diseno-del-backend.mjs importar|revisar");
  process.exit(1);
}
