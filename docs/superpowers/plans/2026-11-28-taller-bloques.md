# El taller de bloques (`#taller`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Una vitrina `#taller` en la demo: la página entera (`Pagina`) con una barra lateral para cambiar el tema, la
paleta, el ancho y, de cada bloque, la versión y los ajustes del contrato.

**Architecture:** Un estado puro (`demo/taller/estado.ts`) lee y escribe la dirección y arma el diseño. La barra
(`demo/Taller.tsx`) muestra la página en un `<iframe>` con la ruta `#taller?vista&…` (`demo/taller/Vista.tsx`); se
hablan con `postMessage`. En una pantalla angosta, la barra va en un `BottomSheet`.

**Tech Stack:** React 19, Vite (demo), `node --test` vía `scripts/pruebas.mjs`, Playwright en `scripts/verificar-*.mjs`.

**Spec:** `docs/superpowers/specs/2026-11-28-taller-bloques-design.md`

## Global Constraints

- Sin dependencias nuevas. Nada nuevo en `src/` (el taller es de la demo): no cambia el peso del paquete.
- Móvil primero; 44 px de toque; AA; movimiento reducido (la hoja ya lo respeta).
- Español de Chile, frases cortas, en la interfaz y en los comentarios.
- Rama local `taller` desde `dev`; commits locales; push solo con el OK de Aquiles.
- Pruebas: solo lo que cambia (`npm run verificar -- --desde=v0.18.0`, `npm run humo`).

## Review Focus

1. Un valor de la dirección que no está en el contrato (versión borrada, ajuste inventado): se descarta, no rompe la vista.
2. Esconder el encabezado o poner `junto` en un fijo desde la dirección: no pasa, como en el front.
3. El ancho «teléfono»: el iframe mide 390 px y la página se ve como en un teléfono (menú, botón fijo).
4. Tocar un enlace dentro de la vista: elige el bloque y no navega (ni cambia la página del iframe).
5. La demo abierta en un teléfono: sin scroll de lado; la hoja se abre, se cierra con Escape y sus controles miden 44 px.

---

### Task 1: El estado del taller

**Files:**
- Create: `demo/taller/estado.ts`
- Test: `pruebas/taller.test.ts`

**Interfaces:**
- Produces:
  - `type Ancho = "telefono" | "escritorio"`;
  - `interface EstadoTaller { tema: string; paleta?: string; ancho: Ancho; elegido?: string; d?: string; cambios: Record<string, Partial<Pick<BloqueGuardado, "version" | "visible" | "junto" | Ajuste>>>; marca: { botones?: string; aire?: string; botonFijo?: string } }`;
  - `leerEstado(query: string): EstadoTaller` (query sin `?`; `tema` por defecto `clasico`, `ancho` por defecto `escritorio`);
  - `escribirEstado(e: EstadoTaller): string` (query estable, sin lo que está por defecto);
  - `disenoDelTaller(e: EstadoTaller, base: { bloques: BloqueGuardado[] }): DisenoPagina` (con `tema`, `paleta`, `marca`);
  - `cambiar(e: EstadoTaller, tipo: string, clave: string, valor: string | boolean | undefined): EstadoTaller`.
- Formato de la dirección: `tema=rock&paleta=x&ancho=telefono&b=precios&d=comida-3&m.botones=neon&precios.version=carrusel&precios.fondo=acento&precios.visible=0&precios.junto=1`.

- [ ] **Step 1: Write the failing tests** in `pruebas/taller.test.ts`:
  - `taller: la dirección va y vuelve igual` — `escribirEstado(leerEstado(q)) === q` con `q = "tema=rock&ancho=telefono&b=precios&m.botones=neon&precios.version=carrusel&precios.fondo=acento"`.
  - `taller: lo que no está en el contrato se descarta` — `leerEstado("precios.version=nada&precios.fondo=lava&m.aire=enorme&zapato.version=x")` da `cambios: {}` y `marca: {}`.
  - `taller: el diseño lleva los cambios` — sobre `POR_DEFECTO`, `precios.version=carrusel&precios.fondo=acento&buzon.visible=0` da precios con `version: "carrusel"` y `fondo: "acento"`, y buzón con `visible: false`.
  - `taller: el encabezado no se esconde y un fijo no va junto` — `encabezado.visible=0&contacto.junto=1` no cambia nada del diseño.
  - `taller: cambiar con undefined vuelve a lo de siempre` — `cambiar(e, "precios", "fondo", undefined)` quita la clave, y quita `precios` de `cambios` si queda vacío.
- [ ] **Step 2:** `node scripts/pruebas.mjs taller` → FAIL (no existe el módulo).
- [ ] **Step 3: Implement** `demo/taller/estado.ts` con `BLOQUES`, `AJUSTES`, `FIJOS` de `../../src/diseno`. Sin imports de imágenes (lo importa una prueba en node).
- [ ] **Step 4:** `node scripts/pruebas.mjs taller` → PASS.
- [ ] **Step 5: Commit** `Taller: el estado (dirección, contrato y diseño)`.

### Task 2: Los datos de muestra compartidos y la vista

**Files:**
- Create: `demo/datos-muestra.ts` (de `demo/Armazon.tsx`: `NEGOCIO_MUESTRA`, `BLOQUES_MUESTRA`, `ENLACES_MUESTRA`, `SELLO_MUESTRA`, `DISENOS`)
- Modify: `demo/Armazon.tsx` (usa `datos-muestra`)
- Create: `demo/taller/Vista.tsx`
- Modify: `demo/main.tsx` (ruta `#taller`, sin `key`: no se vuelve a montar con cada cambio)

**Interfaces:**
- Consumes: Task 1.
- Produces: la vista recibe `{ taller: "estado", query }` por `postMessage` y manda `{ taller: "elegir", tipo }` al tocar un `[data-bloque]`. Marca el elegido con `data-taller-elegido` en su `[data-bloque]` y lo trae a la vista (`scrollIntoView`, `block: "center"`; sin animación con movimiento reducido). Un toque dentro de la vista hace `preventDefault`.

- [ ] **Step 1:** Mover los datos a `demo/datos-muestra.ts` sin cambiar `#armazon`. `node scripts/verificar-armazon.mjs http://localhost:5173 vitrina` → «Todo bien».
- [ ] **Step 2:** La vista (`TallerVista`): `precargarPagina` una vez, `Pagina` con `disenoDelTaller`, `pantallaCompleta`.
- [ ] **Step 3:** Ruta en `demo/main.tsx`: `#taller?vista…` → `TallerVista`; `#taller…` → `Taller` (Task 3; por ahora un marcador).
- [ ] **Step 4:** `npm run typecheck` → sin errores. Abrir `#taller?vista&precios.version=carrusel` y ver la página.
- [ ] **Step 5: Commit** `Taller: los datos de muestra compartidos y la vista`.

### Task 3: La barra lateral (escritorio)

**Files:**
- Create: `demo/Taller.tsx`
- Modify: `demo/App.tsx` (enlace «Taller de bloques»)

**Interfaces:**
- Consumes: Tasks 1 y 2; `Selector`, `Interruptor`, `Copiar` de `../src/entradas/interfaz`; `TEMAS`, `PALETAS` de `../src/entradas/temas`; `NOMBRES` de `../src/armazon/componer`.
- Produces: `<aside data-taller-barra>` con:
  - `Selector` de tema (los de `para: "pagina"`), de paleta («La del tema» primero) y botones de ancho (`aria-pressed`);
  - la lista de bloques (`<button data-taller-bloque=tipo aria-pressed>` con el nombre y la versión);
  - del elegido: `Selector` de versión, un `Selector` por ajuste con «El de siempre» primero, `Interruptor` «Se ve» (no en el encabezado) y «Junto al siguiente» (no en los fijos);
  - la marca (botones, aire, botón fijo);
  - `Copiar` del enlace y «Volver a empezar».
  - `<iframe data-taller-vista title="La página">` de 390 px en teléfono y del ancho del área en escritorio.

- [ ] **Step 1:** Escribir `scripts/verificar-taller.mjs`, parte `escritorio` (1280×900):
  - la barra lista los bloques visibles de `POR_DEFECTO` (lo mismo que `[data-bloque]` en la vista);
  - elegir «Precios» marca `[data-bloque=precios][data-taller-elegido]` en la vista;
  - cambiar la versión a otra de `BLOQUES.precios` da `[data-bloque=precios][data-version=<esa>]`;
  - tocar `[data-bloque=contacto]` en la vista deja `[data-taller-bloque=contacto][aria-pressed=true]` en la barra;
  - tocar un enlace de la vista no cambia la dirección del iframe;
  - «Teléfono» deja el iframe en 390 px de ancho;
  - recargar con la dirección copiada vuelve al mismo estado;
  - sin errores en la consola.
  Correrlo → FAIL (no hay barra).
- [ ] **Step 2:** Implementar `demo/Taller.tsx`. El estado se guarda con `history.replaceState`.
- [ ] **Step 3:** `node scripts/verificar-taller.mjs http://localhost:5173 escritorio` → «Todo bien».
- [ ] **Step 4: Commit** `Taller: la barra lateral`.

### Task 4: El teléfono, las reglas de pruebas y los documentos

**Files:**
- Modify: `demo/Taller.tsx` (bajo 48rem: hoja con «Ajustar»)
- Modify: `scripts/verificar-taller.mjs` (parte `telefono`)
- Modify: `scripts/verificar-cambios.mjs` (regla `demo/(Taller|taller/)` → `taller`; `demo/datos-muestra` → `taller` y `armazon`), `scripts/humo.mjs` (`#taller`)
- Modify: `docs/CATALOGO.md` (sección «El taller de bloques»), `CLAUDE.md` (la prueba `verificar-taller`, `#taller`)

- [ ] **Step 1:** Parte `telefono` de `verificar-taller` (390×844):
  - sin scroll de lado;
  - el botón «Ajustar» mide 44 px y abre la hoja (`role=dialog`);
  - los controles de la hoja miden 44 px y cumplen AA;
  - Escape la cierra y el foco vuelve a «Ajustar»;
  - tocar un bloque abre la hoja con ese bloque elegido.
  Correrla → FAIL.
- [ ] **Step 2:** Implementar la hoja (`BottomSheet`), con el mismo contenido de la barra.
- [ ] **Step 3:** `node scripts/verificar-taller.mjs http://localhost:5173` → «Todo bien» en las dos partes.
- [ ] **Step 4:** Reglas de `verificar-cambios` y humo; documentos.
- [ ] **Step 5:** `npm test`, `npm run typecheck`, `npm run verificar -- --desde=v0.18.0`, `npm run humo` → bien.
- [ ] **Step 6: Commit** `Taller: el teléfono, las pruebas y los documentos`.
