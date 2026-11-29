# Versiones nuevas, tanda 1 (v0.20.0)

> Para quien lo ejecute: superpowers:executing-plans, tarea por tarea, con TDD.

**Meta:** cinco versiones nuevas de bloques que ya existen, sin esperar al backend: `enlaces/marquesina`,
`enlaces/redes`, `eventos/riel`, `eventos/destacado` y `encabezado/neon`. Se miran en el taller (`#taller`).

**Origen:** el estudio de versiones del 29-11 (fuentes de cba y Ni Tan Mal) y la orden de Aquiles «si, apruebo la
primera tanda y junta el taller». El taller ya está junto (`509d272`).

## Decisiones (mías, para revisar)

- **Sin logos de marcas** (como el bloque de enlaces de hoy): cada red lleva su **color** y un ícono genérico por tipo
  (video, audio, foto, chat; un enlace para las demás). La tabla de colores vive en `src/bloques/redes.ts`. El color de
  la red pinta solo el ícono y su fondo teñido (gráfico, 3:1); el texto va en el color del tema (AA).
- **Marquesina accesible:** la banda se detiene al pasar el cursor, al enfocar un enlace y con un botón «Pausar» de
  44 px (WCAG 2.2.2: lo que se mueve solo más de 5 s se puede parar). Con movimiento reducido no corre y se ve como
  fila que se desliza con el dedo. Las copias van con `aria-hidden` y `tabindex=-1`. Fuera de pantalla, quieta
  (`data-quieto`, como la cinta).
- **Neón solo con opacidad:** el letrero enciende con un titileo de `opacity` (sin animar `filter`); el brillo es fijo
  (`drop-shadow` del logo, o `text-shadow` del nombre si no hay logo), con el acento del tema. El nombre va en el color
  del texto (AA); el brillo es adorno. Con logo, el `h1` es el nombre escondido a la vista (como Ni Tan Mal).
- **Eventos:** `EventoProximo` suma `descripcion?` y `lugar?` (opcionales: el front los pasa cuando quiera). «Riel»
  muestra hasta 6; «destacado», la próxima en grande y hasta 3 más en filas. Las filas no son enlaces: el botón del
  bloque lleva a los eventos, como hoy. Sin categoría ni ponente (no existen).
- **Contrato:** las versiones se suman al final de cada lista (regla «solo se suma»); no cambia la versión del
  contrato. `npm run diseno` va a marcar la diferencia hasta que el backend copie `diseno-motionkit.json` de v0.20.0.

## Reglas

- Sin dependencias. Solo `transform` y `opacity` en lo que se anima. Movimiento reducido. 44 px. AA.
- Topes: lo medido + 0,3 en lo que suba (bloques solos de enlaces, eventos y encabezado; `bloques-todos`).
- Pruebas: solo lo que cambia (`verificar --desde=v0.19.0`) y humo.

## Puntos a revisar

1. Una red que no está en la tabla (o `red` vacía): ícono de enlace y color del acento, sin romper.
2. Marquesina con un solo enlace: la banda igual llena (se repite) y no se ve el salto.
3. Eventos sin `descripcion` ni `lugar`, con `libres: 0` y con fecha inválida: no se rompe ni muestra «NaN».
4. Neón sin logo, con nombre largo sin espacios: no se corre de lado en 390.
5. Las cinco en los cuatro temas del taller y con paleta oscura: AA y 44 px.

---

### Tarea 1: el contrato, las redes y `enlaces` (`marquesina`, `redes`)

**Archivos:** `src/diseno/datos.ts`, crear `src/bloques/redes.ts`, `src/bloques/BloqueEnlaces.tsx`,
`src/bloques/iconos.tsx` (íconos genéricos), `pruebas/versiones-tanda1.test.ts`.

- `redes.ts`: `REDES: Record<string, { nombre: string; color: string; tipo: "video" | "audio" | "foto" | "chat" | "texto" }>`
  (las 13 de `NOMBRES` de hoy) y `redDe(red)` con respaldo `{ nombre: "", color: <acento>, tipo: "enlace" }`.
- Pruebas (fallan antes):
  - `tanda1: el contrato suma las cinco al final` (las primeras de cada lista no cambian).
  - `tanda1: marquesina` — cada enlace una vez para el lector; las copias `aria-hidden` y `tabindex="-1"`; botón
    `Pausar` con `aria-pressed`; color de la red en `--mk-red`.
  - `tanda1: redes` — una tarjeta por enlace con el nombre de la red y el título; red desconocida no rompe.

### Tarea 2: `eventos` (`riel`, `destacado`)

**Archivos:** `src/diseno/datos.ts`, `src/bloques/BloqueEventos.tsx`, `src/bloques/fechas.ts` (`diaYMes`),
`src/bloques/ejemplos.ts` (5 eventos, con descripción y lugar en dos).

- Pruebas: `riel` (hasta 6, el riel no cuelga después del último, día y mes), `destacado` (la próxima con descripción y
  lugar si vienen; el resto en filas, hasta 3), fecha inválida sin «NaN», `lista` sigue mostrando 3.

### Tarea 3: `encabezado` (`neon`)

**Archivos:** `src/diseno/datos.ts`, `src/bloques/BloqueEncabezado.tsx`, `src/bloques/encabezado-css.ts`.

- Pruebas: con logo, `h1` escondido con el nombre y el logo con `data-neon`; sin logo, el nombre es el `h1` visible;
  el titileo anima solo `opacity` y se apaga con movimiento reducido.

### Tarea 4: vitrina, pesos, contrato, documentos y v0.20.0

- `npm run contrato` (regenera `contrato/diseno-motionkit.json`), topes, `docs/CATALOGO.md`, `CHANGELOG.md`,
  `package.json` e `indice.json` 0.20.0.
- `verificar-bloques` y `verificar-taller` recorren las versiones nuevas solas (leen el contrato); se miran capturas en
  390 y 1280 de las cinco.
