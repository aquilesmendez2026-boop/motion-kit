# El armazón de la página (`Pagina`): plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** que `Pagina` (en `motion-kit/armazon`) arme la página pública entera de La Mente a partir del diseño
guardado y los datos, de forma responsiva, y que se vea igual que la de hoy.

**Architecture:** la composición es lógica pura en `src/armazon/componer.ts`: qué se dibuja, las franjas, las filas,
la barra, los botones, la banda y el botón fijo. Las piezas que se ven van en archivos propios: el tema, la barra con el
menú del teléfono, el pie y el botón fijo. `Pagina` junta todo con `Bloque`, `LoMasPedido` y, cargados aparte, los
relatos y el encabezado del equipo. Se compara por partes contra `PaginaNegocio` del front.

**Tech Stack:** React 19, TypeScript, CSS perezoso, Vite (biblioteca), esbuild (pesos), Playwright, `node:test`.

**Spec:** `docs/superpowers/specs/2026-11-28-armazon-pagina-design.md`

**Fuente que se lee (solo lectura):** `.superpowers/front-copia/packages/ui/src/`:
- `PaginaNegocio.tsx` (la composición, líneas 93-336);
- `TemaPagina.tsx` (`BOTONES`, `MARCOS`, los títulos y el neón);
- `BarraNegocio.tsx` (`TEXTO_ENLACE`, `datosBarra` y `BarraNegocio`);
- `bloques/SelloLaMente.tsx`, `bloques/ConRelatos.tsx` y `bloques/EncabezadoDelEquipo.tsx`.

## Global Constraints

- **Las reglas de motion-kit:**
  - sin dependencias nuevas en lo que viaja al navegador;
  - solo se anima transform, translate, scale, rotate y opacity;
  - movimiento reducido, AA y 44 px;
  - CSS perezoso, con las reglas de títulos bajo `:where()`;
  - pesos medidos.
- **Responsivo:** todo mide el ancho de la página, con `container-type: inline-size` en el `<article>`. El corte del
  teléfono es **40rem**: la barra con menú, los bloques «junto» apilados y el botón fijo.
- **«Se ve igual», por partes:**
  - la barra, cada `[data-bloque]`, «lo más pedido», el pie y el botón fijo, cada uno al 0,5 %;
  - el alto total, con 2 px de diferencia como mucho.
- **Nada en blanco:** `precargarPagina(diseno)` nunca rechaza; un tipo desconocido se salta; una versión desconocida cae
  a la primera.
- **Pesos:** la entrada `armazon` lleva su tope (medido + 0,3). La página base del front sube 2 KB gzip como mucho, y eso
  se mide en el front.
- **Comandos:** `npm run verificar -- --desde=v0.17.0` y `npm run humo` antes de la etiqueta. Commits solo en local;
  **nada a `dev` sin avisar a Aquiles.**

## Review Focus

1. **Un diseño con 0 bloques visibles o solo el encabezado:** la página sale con la barra, el encabezado y el pie, sin
   huecos. La prueba va en la Task 1 (`componer`) y la vitrina, «vacío», en la Task 6.
2. **El menú del teléfono con el teclado:**
   - Tab llega al botón, Enter lo abre, Escape lo cierra y el foco vuelve al botón;
   - elegir un enlace lo cierra y lleva a la sección.

   Va en la Task 3, en `verificar-armazon`.
3. **El botón fijo:**
   - no tapa el pie: el `<article>` deja espacio abajo;
   - no aparece desde los 40rem;
   - se queda pegado al bajar.

   Va en la Task 4, en `verificar-armazon`.
4. **Bloques «junto» con un fijo en medio o más de 3 seguidos:** nunca hay más de 3 por fila y los fijos van solos. Va
   en la Task 1.
5. **Un `precargarPagina` con un pedazo que no baja:** la página se dibuja igual, sin ese bloque, y el resto sigue. Va
   en la Task 5, con un cargador que rechaza.

---

### Task 1: la composición pura (`componer.ts`)

**Files:**
- Create: `src/armazon/tipos.ts` y `src/armazon/componer.ts`.
- Test: `pruebas/armazon.test.ts`.

**Interfaces:**
- **Produces (en `tipos.ts`):**
  - `DisenoPagina = { tema?: string; paleta?: string; colores?: Colores; marca?: { aire?: Aire; botones?: Botones; botonFijo?: "auto"|"pedir"|"reservar"|"whatsapp"|"ninguno" }; bloques: BloqueGuardado[]; motionkit?: Record<string, unknown>; partitura?: { dato: unknown } }`.
  - `NegocioPagina = { nombre; slug; logoUrl?; portadaUrl?; descripcion?; lema?; horario?; direccion?; mapsUrl?; resenaGoogle?; contacto?: DatosContacto; menu?: ItemMenu[] }`.
  - `ItemMenu = { seccion: string; texto?: string } | { url: string; texto: string }`.
  - `BloquesPagina = Partial<Record<TipoBloque, { datos: unknown; enlaces?: unknown; ejemplo?: boolean }>>`.
  - `EnlacesPagina = { reservar?: Enlace; pedido?: Enlace; cuenta?: Enlace; registro?: Enlace; privacidad?: Enlace; seguridad?: Enlace; terminos?: Enlace }`.
- **Produces (en `componer.ts`):**
  - `bloquesVisibles(diseno, bloques, negocio): BloqueGuardado[]`. Los visibles con datos, en orden. Un tipo
    desconocido se salta; `versionDe` normaliza la versión. El encabezado va siempre, avisos va aparte y la cinta solo
    con lema.
  - `franjaDe(b, n): { franja: Franja; dibujo?: string; siguiente: number }`. Las reglas de `PaginaNegocio.tsx`, líneas
    104-106 y el `deAcento`.
  - `filasDe(lista): BloqueGuardado[][]`. Con `junto`, hasta 3 por fila, nunca los fijos (`FIJOS` de `src/diseno`).
  - `datosBarra(negocio, lista, enlaces, base = ""): { enlaces: EnlaceBarra[]; destacado?: Accion; reservar?: Accion }`.
    Usa `TEXTO_ENLACE` (copiado de `BarraNegocio.tsx:14`), el «Menú a tu medida» (solo `https`) y el destacado (reservar;
    si no, pedir; si no, WhatsApp).
  - `accionesEncabezado(...)`: hasta 2, entre reservar, «Ver precios» (si se dibuja precios) y «Escríbenos» (el canal).
  - `bandaPortada(negocio, enlaces): DatoPortada[]`.
  - `botonFijo(marca, …): Accion | undefined`.

- [ ] **Step 1: Write the failing tests** en `pruebas/armazon.test.ts`:
  - `bloquesVisibles` salta un `tipo: "x"` y uno sin datos, mantiene el encabezado sin datos de bloque, saca avisos y deja
    la cinta solo con lema;
  - `franjaDe`:
    - alterna fondo, superficie, fondo;
    - la cinta, la ubicación «tarjeta» y los pedidos «destacado» van en acento y no gastan turno;
    - `fondo: "malla"` da `dibujo: "malla"` sobre la franja que toca;
  - `filasDe` con `[a(junto), b(junto), c(junto), d]` da `[[a,b,c],[d]]`; un fijo con `junto` va solo;
  - `datosBarra`:
    - el orden de la página;
    - `menu` a medida filtra lo que no se dibuja y los `http:`;
    - el destacado sale con reservar, después pedir y después WhatsApp;
  - `accionesEncabezado` da como mucho 2, en ese orden;
  - `botonFijo`: «auto» toma el destacado; «ninguno» da undefined;
  - **Review Focus 1:** un diseño solo con encabezado da una sola fila;
  - **Review Focus 4:** cinco «junto» seguidos dan `[[3],[2]]`.
- [ ] **Step 2:** `node scripts/pruebas.mjs armazon`. Expected: FAIL (el módulo no existe).
- [ ] **Step 3:** implementar `tipos.ts` y `componer.ts`, sin React ni CSS.
- [ ] **Step 4:** el mismo comando. Expected: PASS.
- [ ] **Step 5: Commit:** `Armazón: la composición pura (qué se dibuja, franjas, filas, barra y botones)`.

### Task 2: el tema de la página (`TemaArmazon`)

**Files:**
- Create: `src/armazon/TemaArmazon.tsx` y `src/armazon/tema-css.ts`.
- Test: `pruebas/armazon.test.ts`.

**Interfaces:**
- **Consumes:** `variablesDe` (`src/temas/variables.ts`) y `cargarLetra` (`src/temas/letras.ts`).
- **Produces:** `TemaArmazon({ estilo: { tema: Tema; paleta?: Paleta }, colores?, marca?, sinLetras?, children })`. Pone
  `<article data-mk-tema data-botones data-tema data-paleta style={vars}>`, con `container-type: inline-size` y el fondo.
  - `colores` (la base de colores) pisa la paleta.
  - `--mk-radio-boton` sale de `BOTONES[marca.botones]` (copiado de `TemaPagina.tsx:8`) o, si no, del tema.
  - El CSS trae:
    - los `MARCOS` de los botones (`TemaPagina.tsx:16-30`) con `--mk-*`;
    - los títulos `:where(h1,h2,h3)` con `--mk-titulo-*`;
    - el parpadeo de neón en `[data-acento]`, con `opacity`;
    - la pausa `[data-quieto] *`;
    - y, con movimiento reducido, nada animado.
- **Ruling previsto:** `estilo` (los objetos del tema y la paleta) lo resuelve el front desde su contrato, así el armazón
  no trae los datos de los temas (`motion-kit/variables`).

- [ ] **Step 1: Write the failing tests:**
  - el `style` del `<article>` dibujado trae `--mk-acento` de la paleta;
  - `colores` pisa a la paleta;
  - `marca.botones: "cuadrado"` da `--mk-radio-boton: 0px` y `data-botones="cuadrado"`;
  - el CSS solo anima `opacity` o `transform` (como la prueba de `capa-css`);
  - el módulo no importa `src/temas/datos`.
- [ ] **Step 2:** `node scripts/pruebas.mjs armazon`. Expected: FAIL.
- [ ] **Step 3:** implementar.
- [ ] **Step 4:** el mismo comando. Expected: PASS.
- [ ] **Step 5: Commit:** `Armazón: el tema de la página (variables, letra, forma de botones y títulos)`.

### Task 3: la barra de arriba, con el menú del teléfono

**Files:**
- Create: `src/armazon/BarraPagina.tsx` y su CSS en el mismo archivo.
- Create: `scripts/verificar-armazon.mjs`, con la parte `barra`.
- Test: `pruebas/armazon.test.ts`.

**Interfaces:**
- **Produces:** `BarraPagina({ nombre, logoUrl?, enlaces: EnlaceBarra[], destacado?: Accion, cuenta?: Enlace, fija: boolean, textos? })`.
  - `<header data-barra data-fija>` (`sticky` si es fija).
  - Desde 40rem, el `<nav aria-label="Secciones">` con los enlaces.
  - Bajo 40rem, un botón «Menú» con `aria-expanded` y `aria-controls`. Abre la lista; se cierra con Escape, al elegir
    un enlace o al tocar afuera, y el foco vuelve al botón.
  - Copia el aspecto de `BarraNegocio.tsx:166-240`.

- [ ] **Step 1: Write the failing tests:**
  - SSR: con 3 enlaces trae el `nav`, el botón del menú con `aria-expanded="false"` y «Mi cuenta» solo con `cuenta`;
  - en `verificar-armazon.mjs`, parte `barra`, en `#armazon?d=comida-1`:
    - a 1280 px, el `nav` se ve y el botón del menú no;
    - a 390 px, al revés;
    - con Tab y Enter abre, Escape cierra y el foco vuelve al botón;
    - un enlace lleva a su `#seccion` y cierra el menú (Review Focus 2).
- [ ] **Step 2:** correr las dos. Expected: FAIL.
- [ ] **Step 3:** implementar.
- [ ] **Step 4:** correr las dos. Expected: PASS.
- [ ] **Step 5: Commit:** `Armazón: la barra de arriba con el menú del teléfono`.

### Task 4: el pie y el botón fijo

**Files:**
- Create: `src/armazon/SelloPagina.tsx` y `src/armazon/BotonFijo.tsx`.
- Modify: `scripts/verificar-armazon.mjs`, con la parte `fijo`.
- Test: `pruebas/armazon.test.ts`.

**Interfaces:**
- **Produces:**
  - `SelloPagina({ registro?: Enlace, privacidad?, seguridad?, terminos?, sinMarca?, contacto?, negocio?, textos? })`:
    `<footer data-sello-la-mente>`, como `SelloLaMente.tsx`;
  - `BotonFijo({ accion: Accion })`: `<div data-boton-fijo>` fijo abajo, con `safe-area`. Se esconde desde 40rem de
    ancho de página. El `<article>` de `Pagina` deja `padding-bottom` bajo 40rem.

- [ ] **Step 1: Write the failing tests:**
  - SSR: sin marca no trae «Hecho con La Mente»; con `contacto` trae el `mailto`; el botón fijo trae `data-boton="fijo"`;
  - `verificar-armazon`, parte `fijo` (Review Focus 3):
    - a 390 px, tras bajar al final, el botón fijo queda pegado a la ventana y no tapa el pie (el pie termina antes del
      borde de arriba del botón);
    - a 1280 px, no se ve.
- [ ] **Step 2:** correr las dos. Expected: FAIL.
- [ ] **Step 3:** implementar.
- [ ] **Step 4:** correr las dos. Expected: PASS.
- [ ] **Step 5: Commit:** `Armazón: el pie y el botón fijo del teléfono`.

### Task 5: `Pagina`, la entrada `motion-kit/armazon` y `precargarPagina`

**Files:**
- Create: `src/armazon/Pagina.tsx` y `src/entradas/armazon.ts`.
- Modify: `vite.config.ts`, `package.json` (`exports`), `scripts/medir-paquete.mjs` (`ENTRADAS`, `TOPES_KB`),
  `scripts/probar-paquete.mjs` y `scripts/verificar-cambios.mjs`
  (`[/^(src\/armazon\/|src\/entradas\/armazon|demo\/Armazon)/, ["armazon"]]`).
- Test: `pruebas/armazon.test.ts`.

**Interfaces:**
- **Consumes:** las tasks 1 a 4, `Bloque` y `precargarBloques` (`src/bloques/Bloque.tsx`), `LoMasPedido` y
  `CargarMomentosBloques`.
- **Produces:**
  - `Pagina({ diseno, estilo, negocio, bloques, enlaces, destacados?, sello?, pantallaCompleta?, alEditarDescripcion?, sinLetras?, textos?, ...atributos })`:
    - avisos arriba, después la barra, el encabezado y «lo más pedido»;
    - las filas (`data-fila`, una grilla desde 40rem);
    - el pie y el botón fijo;
    - la pausa `data-quieto` con IntersectionObserver;
    - el encabezado recibe `tema`, `acciones`, `banda` y `alEditarDescripcion`, y `aire` sale de `marca`.
  - `precargarPagina(diseno): Promise<string[]>`: los tipos del diseño con `precargarBloques`. Nunca rechaza.

- [ ] **Step 1: Write the failing tests:**
  - SSR, después de `precargarPagina`, con `comida-3` y `EJEMPLOS`:
    - trae `<article`, `data-barra`, un `[data-bloque]` por tipo visible y en orden, y `data-sello-la-mente`;
    - avisos va antes que la barra;
    - el encabezado lleva los botones de `accionesEncabezado`;
  - dos bloques «junto» quedan dentro de un `data-fila`;
  - **Review Focus 5:** `precargarPagina` con un cargador que rechaza `buzon` resuelve `["buzon"]`, y `Pagina` se dibuja
    sin el buzón;
  - `probar-paquete`: una página con 3 bloques trae `armazon` más esos 3 pedazos, y no `bloques-todos`, `momentos`,
    `encabezado` ni `pagina` al cargar.
- [ ] **Step 2:** `node scripts/pruebas.mjs armazon`. Expected: FAIL.
- [ ] **Step 3:** implementar y registrar la entrada.
- [ ] **Step 4:** `npm run typecheck && node scripts/pruebas.mjs armazon && npm run build && npm run peso && npm run probar-paquete`.
  Expected: todo en verde; el tope de `armazon` es lo medido + 0,3.
- [ ] **Step 5: Commit:** `Armazón: Pagina y la entrada motion-kit/armazon`.

### Task 6: los relatos y el encabezado del equipo, cargados aparte

**Files:**
- Create: `src/armazon/ConRelatos.tsx`, desde `bloques/ConRelatos.tsx` del front. Usa `PaginaRelato` y `Relato` de
  `src/entradas/pagina` con `import()`, y el mismo plazo de 2,5 s.
- Create: `src/armazon/EncabezadoDelEquipo.tsx`, desde `bloques/EncabezadoDelEquipo.tsx`. Usa `motion-kit/encabezado`
  con `import()`, con la partitura y con el encabezado de siempre de respaldo.
- Modify: `src/armazon/Pagina.tsx` y `precargarPagina` (también baja estos dos cuando el diseño los pide).
- Test: `pruebas/armazon.test.ts` y `scripts/verificar-armazon.mjs` (parte `relatos`).

- [ ] **Step 1: Write the failing tests:**
  - sin `motionkit` en el diseño no se pide `motion-kit/pagina` (cargador espía);
  - con `relato`, sí;
  - con `motionkit.encabezado`, el respaldo es el `BloqueEncabezado`;
  - `verificar-armazon`, parte `relatos`, en un diseño de dev con receta: se dibuja sin errores y los bloques llevan su
    `Relato`.
- [ ] **Step 2:** correr. Expected: FAIL.
- [ ] **Step 3:** implementar.
- [ ] **Step 4:** correr. Expected: PASS.
- [ ] **Step 5: Commit:** `Armazón: los relatos y el encabezado del equipo, cargados aparte`.

### Task 7: la vitrina, la comparación con el front y la v0.18.0

**Files:**
- Create: `demo/Armazon.tsx`, que reemplaza el borrador `demo/ArmazonBorrador.tsx` (se borra).
  - `#armazon?d=<diseño>&v=<largo|vacio>`, más un índice de los 29.
  - La vitrina resuelve `estilo` con `motion-kit/temas`; la página real lo hace con su contrato.
- Modify: `scripts/verificar-armazon.mjs`, con la parte `vitrina`:
  - los 29 diseños, más «largo» y «vacío», en 390 y 1280 px;
  - sin errores, sin correrse de lado, 44 px y AA en botones y enlaces.
- Modify: `scripts/humo.mjs` (suma `#armazon`), `CHANGELOG.md`, `docs/CATALOGO.md` («El armazón de la página»),
  `CLAUDE.md` y `package.json` (0.18.0).
- Create (local, ignorada por git): `.superpowers/comparar-bloques/armazon.html`, `armazon-main.tsx` y
  `comparar-armazon.mjs`.
  - Dibujan `UI.PaginaNegocio` del front y `Pagina` de motion-kit con los mismos datos.
  - Capturan por partes (barra, cada `[data-bloque]`, el pie y el alto total) y fallan sobre 0,5 % o con más de 2 px de
    alto.
- Create: `docs/superpowers/plans/2026-11-28-armazon-pagina.registro.md`, con el borrador del encargo al front:
  - migrar `PaginaNegocio` con el interruptor `PAGINA_MK`;
  - correr `precargarPagina` junto con la armada;
  - armar `estilo` desde su contrato;
  - los atributos de soporte.

- [ ] **Step 1:** `verificar-armazon vitrina`. Expected: FAIL, porque la vitrina no existe.
- [ ] **Step 2:** la vitrina. Después, `node scripts/verificar-armazon.mjs http://localhost:5173`. Expected: «Todo bien».
- [ ] **Step 3: La comparación.** `node comparar-armazon.mjs clasico clasica 390`, luego `1280` y luego `rock clasica 390`,
  **cada uno con sus argumentos sueltos**. Expected: todas las partes bajo 0,5 %, salvo las diferencias a propósito
  anotadas (lo que ahora se lee sobre el acento y el menú del teléfono).
- [ ] **Step 4: Cerrar la versión.**
  - `npm test && npm run peso && npm run probar-paquete && npm run verificar -- --desde=v0.17.0 && npm run humo`.
    Expected: verde.
  - Commit en local: `Paquete v0.18.0: el armazón de la página (motion-kit/armazon)`. **Sin etiqueta ni push.**

### Task 8: la revisión final y el aviso a Aquiles

- [ ] **Step 1:** revisión de la rama desde `b87c14b`, en Opus, con este plan, el diseño y los `Ruling:`. Los hallazgos
  críticos e importantes se arreglan de una pasada, cada uno RED→GREEN.
- [ ] **Step 2:** `npm test && npm run verificar -- --desde=v0.17.0 && npm run humo && npm run peso`. Expected: verde.
- [ ] **Step 3: Avisar a Aquiles, sin push.** Qué quedó, las diferencias a propósito, los pesos, las decisiones y el
  borrador del encargo al front. Se pide el OK para `dev` y la etiqueta v0.18.0.
