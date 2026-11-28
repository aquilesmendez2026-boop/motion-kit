# Los bloques de la página en motion-kit: plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** que los 22 bloques de la página pública de La Mente, con todas sus versiones de hoy, salgan de motion-kit
(`motion-kit/bloques`), sin Chakra ni `lucide-react`, y se vean igual que los del front.

**Architecture:** cada bloque es un componente de `src/bloques/`. Lee sus datos por props (`datos`, `enlaces`,
`textos`) y se dibuja dentro de `MarcoBloque`, con CSS perezoso que lee `--mk-*` y cae a `--lm-*`. La entrada liviana
`motion-kit/bloques` trae `Bloque({ tipo })`, que baja cada bloque aparte con `import()`. `motion-kit/bloques-todos` los
trae todos por su nombre. Una página de comparación local, que no se commitea, dibuja el bloque del front y el de
motion-kit con los mismos datos y el mismo tema, y cuenta los pixeles distintos.

**Tech Stack:** React 19, TypeScript, Vite (biblioteca), esbuild (pesos), Playwright (pruebas visuales), `node:test`.

**Spec:** `docs/superpowers/specs/2026-11-28-bloques-en-motion-kit-design.md`

## Global Constraints

- Sin dependencias nuevas en lo que viaja al navegador: ni Chakra ni `lucide-react` en motion-kit.
- Se anima solo `transform`, `translate`, `scale`, `rotate` y `opacity`. Movimiento reducido, AA, 44 px, móvil primero.
- CSS perezoso: `let css; const estilos = () => (css ??= \`…\`)` más `useStyles(id, estilos())`.
- «Se ve igual»: la captura de cada bloque al 0,5 % contra el del front, con el marco nuevo (`MarcoBloque`) en los dos.
  Lo que hoy no llega a AA o a 44 px se arregla y se anota como diferencia a propósito.
- Una versión desconocida cae a la primera del catálogo (`BLOQUES[tipo][0]`).
- Topes: cada bloque, lo medido + 0,3 KB. La página base del front, +2 KB como mucho por fase (se mide allá).
- Los repos de La Mente se leen y no se tocan. Commits solo en local. **Nada a `dev` sin avisar a Aquiles.**
- Pruebas: `npm run verificar -- --desde=v0.10.1` y `npm run humo` por tanda; nunca la batería completa.
- Español de Chile, frases cortas.

## Review Focus

1. **La página se arma a saltos:** `Bloque` baja cada bloque con `import()`, así que la página podría dibujarse vacía y
   llenarse de a poco. `precargarBloques(tipos)` tiene que dejar listo todo antes del primer dibujo. Una prueba revisa
   que, después de precargar, `Bloque` se dibuje en el primer render, sin Suspense.
2. **Datos vacíos o raros:** cero enlaces, una lista vacía, un texto muy largo sin espacios. Debe hacer lo mismo que el
   front (no dibujarse si hoy no se dibuja) y no correrse de lado en 390 px. La vitrina suma un caso «largo» por bloque.
3. **El tipo o la versión que no existen:** `Bloque({ tipo: "x" })` no dibuja nada y no lanza error; una versión
   desconocida usa la primera. Hay pruebas para los dos.
4. **La versión «viva» sin momentos:** si `motion-kit/momentos` no carga o la pieza falla, se ve la versión de siempre,
   nunca un hueco. Una prueba la prueba con un cargador que falla.
5. **Sobre la franja de acento:** los botones y los textos tienen que leerse con el acento de fondo. El front ya avisó
   que el botón de contorno no se ve hoy. La vitrina pasa por las tres franjas, y la prueba mide el contraste del botón.

---

### Task 1: lo común de los bloques y la entrada `motion-kit/bloques`

**Files:**
- Create:
  - `src/bloques/tipos.ts`;
  - `src/bloques/comun.tsx`: `EncabezadoSeccion`, `MarcaEjemplo`, `BotonBloque`, `enlaceDe`, `versionDe`, el CSS común;
  - `src/bloques/iconos.tsx`;
  - `src/bloques/ConVida.tsx`;
  - `src/bloques/Bloque.tsx`;
  - `src/bloques/ejemplos.ts`;
  - `src/entradas/bloques.ts` y `src/entradas/bloques-todos.ts`.
- Modify: `vite.config.ts` (dos entradas), `package.json` (`exports`), `scripts/medir-paquete.mjs` (`TOPES_KB`, `USOS`),
  `scripts/probar-paquete.mjs`, `scripts/verificar-cambios.mjs` (la regla de `src/bloques`).
- Test: `pruebas/bloques.test.ts`.

**Interfaces:**
- Produces:
  - `type Enlace = string | { href: string; nuevaPestana?: boolean }`.
  - `interface PropsBloque<D, E = Record<string, never>, T = Record<string, string>> extends Omit<MarcoBloqueProps, "tipo" | "version" | "children" | "amplio" | "brillo" | "capa" | "pegadoAbajo" | "delgado">`
    con `{ version?: string; datos: D; enlaces?: Partial<E>; ejemplo?: boolean; textos?: Partial<T> }`. Las propiedades
    HTML que sobran (como `data-soporte`) pasan a `MarcoBloque`.
  - `versionDe(tipo: TipoBloque, version?: string): string`.
  - `enlaceDe(e: Enlace | undefined, ejemplo?: boolean): { as: "a" | "div"; props: AnchorHTMLAttributes<HTMLAnchorElement> }`.
    Sin enlace o de ejemplo, devuelve un `div`. Con `nuevaPestana`, agrega `target="_blank" rel="noopener noreferrer"`.
  - `EncabezadoSeccion({ etiqueta, titulo, frase?, como?: "h1" | "h2" })`. Fuera de la franja de acento, el realce va en
    el acento; en la franja de acento, lo pinta el CSS (`[data-franja=acento]`), no una prop.
  - `BotonBloque({ enlace, ejemplo, icono, children })`: el botón lleno de acento de los bloques de botón.
  - `MarcaEjemplo({ texto })`: el «Ejemplo» en chico.
  - `Icono({ nombre: NombreIcono, tamano?: number })`, con
    `NombreIcono = "calendario" | "check" | "abajo" | "derecha" | "reloj" | "documento" | "regalo" | "instagram" | "grilla" | "lista" | "correo" | "pin" | "chat" | "mensaje" | "navegar" | "telefono" | "bolsa" | "sello" | "estrella" | "etiqueta" | "votar" | "cerrar"`.
    Son los 22 que usan los bloques del front.
  - `CargarMomentosBloques`: un contexto `() => Promise<unknown>`. Por defecto hace `import("../entradas/momentos")`.
  - `ConVida({ pieza, props, respaldo })`.
  - `Llamado({ escena })`: el dibujo de `LlamadoConVida` sobre el botón, en la versión «viva» de agenda, pedidos, buzón,
    cotizaciones, encuestas y contacto.
  - `Bloque({ tipo, ...PropsBloque })`, `cargarBloque(tipo): Promise<ComponentType>`,
    `precargarBloques(tipos: string[]): Promise<void>`.
  - `EJEMPLOS: Record<TipoBloque, { datos; enlaces? }>`, copiados de `lamente-front/.superpowers/comparar-marco/casos.tsx`.

- [ ] **Step 1: Write the failing tests** in `pruebas/bloques.test.ts`. Dibujan con `renderToStaticMarkup`, como `pruebas/piezas-panel.test.ts`.
  - `versionDe("buzon", "x") === "boton"` y `versionDe("buzon", "viva") === "viva"`.
  - `enlaceDe(undefined).as === "div"`, `enlaceDe("/b", true).as === "div"` y
    `enlaceDe({ href: "/b", nuevaPestana: true }).props.rel === "noopener noreferrer"`.
  - `EncabezadoSeccion` dibuja `data-encabezado-seccion`, un `h2` con el título y la frase, y `h1` con `como="h1"`.
  - `Icono` dibuja un `<svg aria-hidden="true">` para cada uno de los 22 nombres.
  - `Bloque({ tipo: "x" })` dibuja `""` y no lanza error.
  - Después de `await precargarBloques(["buzon"])`, `renderToStaticMarkup(<Bloque tipo="buzon" datos={{}} />)` trae
    `data-bloque="buzon"`. Esta va con la tanda 1, que es la que crea el buzón; aquí, `cargarBloque("x")` rechaza.
  - `ConVida` con un cargador que rechaza dibuja el respaldo.
  - Ningún archivo de `src/bloques` importa `@chakra-ui` ni `lucide-react`.
- [ ] **Step 2:** `node --test --import tsx pruebas/bloques.test.ts`. Expected: FAIL, porque los módulos no existen.
- [ ] **Step 3: Implement las piezas.** Los tokens de Chakra se copian como valores:
  - letras: `xs` .75rem, `sm` .875rem, `md` 1rem, `lg` 1.125rem, `xl` 1.25rem, `2xl` 1.5rem, `3xl` 1.875rem, `4xl` 2.25rem;
  - espacio: `n` × .25rem;
  - radios: `xl` .75rem, `2xl` 1rem;
  - `md` del tamaño máximo: 28rem;
  - el corte `md` de pantalla: 48rem;
  - `wide` .025em, `tight` −.025em.

  Los colores van con `col()` de `src/pagina/marco-css.ts`, y la forma del botón con `--mk-radio-boton` y respaldo
  `--lm-boton`. Los trazos de los íconos se copian de lucide (licencia ISC, que es permisiva como la MIT), con la nota en
  `iconos.tsx`: así se ven igual.
- [ ] **Step 4:** el mismo comando. Expected: PASS.
- [ ] **Step 5: Las entradas.** `bloques` y `bloques-todos` van en `vite.config.ts` y en `exports`. En `TOPES_KB`,
  `bloques` y `bloques-todos` parten en lo medido + 0,3. `probar-paquete` importa `Bloque` de `motion-kit/bloques`.
  `verificar-cambios`: `[/^(src\/bloques\/|src\/entradas\/bloques|demo\/Bloques)/, ["bloques"]]`.
- [ ] **Step 6:** `npm run typecheck && npm test && npm run build && npm run peso && npm run probar-paquete`. Expected:
  todo en verde.
- [ ] **Step 7: Commit** (en local): `Bloques: lo común, los íconos y la entrada motion-kit/bloques`.

### Task 2: la vitrina `#bloques`, su prueba y la comparación con el front

**Files:**
- Create:
  - `demo/Bloques.tsx`, y la ruta `#bloques` en `demo/main.tsx` y `demo/App.tsx`;
  - `scripts/verificar-bloques.mjs`;
  - `.superpowers/comparar-bloques/`: `vite.config.ts`, `index.html`, `main.tsx` y `comparar.mjs`. Va ignorado por git.

**Interfaces:**
- Consumes: `Bloque`, `EJEMPLOS` y `BLOQUES` (de `src/diseno`).
- Produces:
  - `#bloques?tipo=<t>&tema=<id>&paleta=<id>`: cada versión del tipo × las franjas fondo, superficie, acento y foto ×
    los datos de muestra, más el caso «largo»;
  - `#bloques?disenos`: los 29 diseños de `pruebas/casos-diseno/`;
  - `comparar.mjs [tema] [paleta] [ancho]`, con `SOLO=<tipo>` para filtrar.

- [ ] **Step 1: `verificar-bloques.mjs`**, con las partes `vitrina` y `disenos`. Pasa por cada tipo que ya exista en
  `src/bloques` y revisa:
  - que no haya errores en la consola;
  - que en 390 px no se corra de lado (`scrollWidth <= clientWidth`);
  - que los enlaces y botones visibles tengan 44 px de alto o más;
  - que el texto de los botones llegue a AA contra su fondo calculado;
  - que con movimiento reducido no quede ninguna animación corriendo (`document.getAnimations()` en `running`, fuera de
    las de `opacity` de entrada ya terminadas);
  - que los 29 diseños se dibujen sin errores.
- [ ] **Step 2:** `node scripts/verificar-bloques.mjs http://localhost:5173`. Expected: FAIL, porque la vitrina no existe.
- [ ] **Step 3: La vitrina** `demo/Bloques.tsx`, que usa `variablesDeTema` para el tema y la paleta, como `demo/Marco.tsx`.
- [ ] **Step 4:** el mismo comando. Expected: PASS, con cero tipos (todavía no hay bloques) y los diseños dibujando solo
  sus marcos. El Step 1 de la tanda 1 suma los tipos.
- [ ] **Step 5: La comparación.**
  - `vite.config.ts`: la raíz en `.superpowers/comparar-bloques`, puerto 5197. Alias:
    - `@la-mente/ui` → `../lamente-front/packages/ui/src/index.ts`;
    - `motion-kit/<x>` → `src/entradas/<x>.ts`.

    `dedupe` de `react`, `react-dom`, `@chakra-ui/react` y `@emotion/react`; `server.fs.allow`, las dos raíces.
  - `main.tsx`: importa `CASOS` de `../../../lamente-front/.superpowers/comparar-marco/casos.tsx` (solo lee). Dibuja cada
    caso dos veces, `?lado=front` (con `MarcoForzado` en «nuevo») y `?lado=mk` (el `Bloque` de motion-kit), dentro del
    mismo `TemaPagina` y del mismo `ContextoPagina`, con `CargarMomentosContext` y `CargarMomentosBloques` que nunca
    cargan.
  - Los datos de `mk` salen de `EJEMPLOS`, que son los mismos de `casos.tsx`.
  - `comparar.mjs` captura cada `section[data-bloque]` de los dos lados con movimiento reducido y cuenta los pixeles
    distintos. Falla sobre 0,5 % y deja las capturas en `capturas/`.
- [ ] **Step 6:** `node .superpowers/comparar-bloques/comparar.mjs`. Expected: «0 casos» y sale 0.
- [ ] **Step 7: Commit:** `Bloques: la vitrina #bloques y verificar-bloques`. `.superpowers/` no entra.

### Tasks 3 a 8: las tandas

Cada tanda es una tarea con los mismos pasos. Los bloques de cada tanda:

| Task | Tanda | Bloques | Versión |
|---|---|---|---|
| 3 | 1 | cotizaciones, buzon, encuestas, cinta, enlaces | v0.11.0 |
| 4 | 2 | episodios, sellos (+`TarjetaSellos`), eventos, novedades, sorteos | v0.12.0 |
| 5 | 3 | galeria (+`ParAntesDespues`), agenda, pedidos (+`LoMasPedido`), calendario, ubicacion, clases | v0.13.0 |
| 6 | 4 | resenas (+`BotonResenaGoogle`), avisos (`alCerrar`), contacto, secciones | v0.14.0 |
| 7 | 5 | precios (+`PreciosLista`, `CartaEstilos`, `FichaProducto`) | v0.15.0 |
| 8 | 6 | encabezado (`Encabezado.tsx`, 9 versiones, con `LetrasTitulo`), `CapaTema`, `EscenaHamburguesa` | v0.16.0 |

**Files (por bloque):** `src/bloques/Bloque<Nombre>.tsx`. Si el CSS pasa de unas 30 líneas, va en
`src/bloques/<nombre>-css.ts`. También se tocan `src/bloques/Bloque.tsx` (su `import()`),
`src/entradas/bloques-todos.ts`, `src/bloques/ejemplos.ts`, `pruebas/bloques.test.ts` y los `USOS` de
`scripts/medir-paquete.mjs`.

**Interfaces (por bloque):**
- `datos`: las props de hoy de `BloqueX` del front, sin `version`, `franja`, `ejemplo`, `slug` ni `urlPublica`. Su tipo
  se exporta como `Datos<Nombre>`.
- `enlaces`: cada URL que hoy arma `linkNegocio` o llega como `url*`, con su nombre corto (`buzon`, `cotizar`,
  `horario`…) y el tipo `Enlaces<Nombre>`.
- `textos`: cada texto fijo de hoy, con el de hoy por defecto (`TEXTOS_<NOMBRE>`).
- Lo que hoy sale del bloque (cerrar un aviso, la analítica) va como función en las props.
- Los de la tanda 1:
  - `DatosCotizaciones = {}` y `EnlacesCotizaciones = { cotizar: Enlace }`.
  - `DatosBuzon = {}` y `EnlacesBuzon = { buzon: Enlace }`.
  - `DatosEncuestas = { pregunta: string }` y `EnlacesEncuestas = { votar: Enlace }`.
  - `DatosCinta = { lema: string; palabras?: boolean }`. `palabras` pone cada palabra de «quieta» en su
    `span[data-mk-palabra]`; hoy lo hace `useConRelatos`.
  - `DatosEnlaces = { enlaces: { enlaceId: string; red: string; titulo: string; url: string }[] }`, con
    `nombreDeRed(red)`. Sin enlaces, `null`.
  - Viva: cinta → `CintaConImpulso` (respaldo «corre»); enlaces → `EnlacesDomino`; buzón, cotizaciones y encuestas →
    `Llamado`.

Pasos de cada tanda:

- [ ] **Step 1: Las pruebas que fallan**, una por bloque, en `pruebas/bloques.test.ts`.
  - En cada versión del catálogo, se dibuja con `data-bloque=<tipo>` y `data-version=<versión>`.
  - Lleva los textos de hoy y el enlace en el `href`. Con `ejemplo`, no tiene `href` y lleva «Ejemplo».
  - `textos` cambia el título.
  - Los casos vacíos hacen lo que hace el front (por ejemplo, enlaces sin enlaces → `""`).
  - «Viva» dibuja el respaldo cuando el cargador falla.
  - También se suma el tipo a `verificar-bloques.mjs`.
- [ ] **Step 2:** `node --test --import tsx pruebas/bloques.test.ts`. Expected: FAIL en los bloques nuevos.
- [ ] **Step 3: Los bloques.** Se leen del front (`packages/ui/src/bloques/<X>.tsx`) y se rehacen con HTML y CSS
  perezoso, con los mismos valores. Cada uno va en su `import()` en `Bloque.tsx`, por su nombre en `bloques-todos.ts`,
  con su muestra en `EJEMPLOS` y su `USOS` (lo medido + 0,3).
- [ ] **Step 4:** `npm run typecheck && node --test --import tsx pruebas/bloques.test.ts`. Expected: PASS.
- [ ] **Step 5: La comparación**, con el front arriba en 5196 o con la página propia (5197).
  - `SOLO=<tipo> node .superpowers/comparar-bloques/comparar.mjs` en `clasico clasica 390`,
    `clasico clasica 1280` y dos temas más con su paleta.
  - Expected: cada caso bajo el 0,5 %, salvo las diferencias a propósito (AA, 44 px), que van anotadas en el registro
    con su captura.
- [ ] **Step 6:** `npm run build && npm run peso && npm run probar-paquete && npm test`, y con el servidor arriba,
  `node scripts/verificar-bloques.mjs http://localhost:5173`. Expected: todo en verde.
- [ ] **Step 7: Cierre de la tanda.**
  - `package.json` sube a su versión; se suman la entrada del CHANGELOG, una línea en «Bloques de la página» de
    `docs/CATALOGO.md` y el borrador del encargo al front en el registro.
  - `npm run verificar -- --desde=v0.10.1 && npm run humo`. Expected: todo bien.
  - Commit en local: `Paquete v0.1X.0: los bloques de la tanda N (…)`. **Sin etiqueta ni push.**

Además, la tanda 6 (Task 8) cierra lo que queda:
- `#bloques?disenos` dibuja los 29 diseños con todos sus bloques.
- La línea de `motion-kit/bloques` se suma a `CLAUDE.md`, junto con `verificar-bloques`.
- `docs/un-solo-motor/tabla-de-nombres.md` suma las variables nuevas, si hubo.

### Task 9: la revisión final y el aviso a Aquiles

- [ ] **Step 1:** revisión de toda la rama desde `c7d1fe4`, en Opus (salto de versión), con este plan, el diseño y los
  `Ruling:` del registro. Los hallazgos críticos e importantes se arreglan de una pasada, cada uno RED→GREEN.
- [ ] **Step 2:** `npm run verificar -- --desde=v0.10.1 && npm run humo && npm test && npm run peso`. Expected: verde.
- [ ] **Step 3:** aviso a Aquiles, sin push. Le cuento qué quedó, las diferencias a propósito, los pesos, las
  decisiones que tomé y los encargos listos para el front (uno por tanda o uno solo, lo que él diga). Pido su OK para
  `dev`, las etiquetas y el envío al front.
