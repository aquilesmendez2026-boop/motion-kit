# Un solo motor, fase 4: el catálogo de página — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** que el catálogo del diseño de página (bloques, versiones, ajustes, fijos y lo de por defecto) y el marco que
envuelve cada bloque salgan de motion-kit: `contrato/diseno-motionkit.json` y `MarcoBloque` en `motion-kit/pagina`, con
los encargos para que el backend valide contra él y el front migre bloque por bloque.

**Architecture:** como los temas en la fase 2:
- **Los datos:** se importan una vez del `diseno.json` del backend a `src/diseno/datos.ts`, que desde ahí es la fuente.
  `npm run diseno` revisa en las dos direcciones que den lo mismo, hasta que el backend copie el contrato nuevo.
- **El contrato:** `contrato/diseno-motionkit.json` tiene la **misma forma** que `diseno.json` (el backend lo cambia
  sin tocar sus lectores). Paletas, temas y mezclas salen del catálogo de temas.
- **El marco:** es el `Marco` de `@la-mente/ui` (`bloques/comun.tsx`) con las reglas de `TemaPagina.tsx` que le tocan
  (dibujos, entrada, alineación, tarjetas, letras) y `EfectoBloque`. Va sin Chakra, lee `--mk-*` con respaldo `--lm-*`
  mientras dure la transición y pesa dentro de `motion-kit/pagina`.

**Tech Stack:** React 18, TypeScript, CSS perezoso (`useStyles`), node:test con tsx, Playwright, esbuild (pesos).

**Spec:** `docs/superpowers/specs/2026-11-28-un-solo-motor-design.md` (secciones «4. El catálogo de página», «Fases»,
«Decisiones de Aquiles» punto 2 y «Decisiones tomadas al revisar el diseño»: diseños guardados y peso).

## Global Constraints

- **Las de siempre:**
  - sin dependencias nuevas en lo que viaja al navegador;
  - en lo que se anima, solo `transform`, `translate`, `scale`, `rotate` y `opacity`;
  - movimiento reducido; 44 px; móvil primero;
  - los repos de La Mente se leen y no se tocan.
- **«Solo sumar»** (regla del backend):
  - renombrar exige un alias en el contrato o una migración probada en seco;
  - no cambiar la primera versión de cada bloque ni `porDefecto`;
  - se mantienen `fijos` y los nombres de `ajustes`.
- **Un diseño guardado nunca se rompe:** el contrato nuevo acepta todos los ids del anterior. Un valor desconocido en
  un diseño (versión o ajuste) no rompe el marco: se ignora, como hace hoy el backend al publicar.
- **El contrato lleva el mismo `$origen` que los otros** (lo pone la copia del backend). Los mensajes de error los pone
  el backend.
- **Peso:**
  - la página pública base no sube más de 2 KB comprimidos en esta fase;
  - `motion-kit/pagina` tiene su tope de hoy (17 KB) más lo que sume el marco, medido en la tarea 6.
- **«Se ve igual»:** con la misma paleta y el mismo tema, un bloque con `MarcoBloque` se ve como con el `Marco` del front.
  Tope de 0,5 % por captura; más que eso, se mira a ojo y se explica.
- **Antes de la etiqueta:** solo lo que cambió (`verificar --desde=v0.9.1`) y la pasada rápida. Revisión final en
  Opus, porque es salto de versión.
- **Commits, push y etiqueta con la orden de Aquiles.** Vale «termina todas estas tareas sin preguntar» si sigue en
  pie al ejecutar el plan. Si no, se pide al cerrar.

## Review Focus

1. **Diseños guardados de verdad:** cada caso de la muestra de dev (tarea 1) cumple el contrato nuevo, y su marco se
   dibuja sin errores y sin correrse de lado en 390 px.
2. **Valores desconocidos:** un bloque con `corte: "zigzag"`, `efecto: "lluvia"` o una versión que no existe se dibuja
   como sin ese ajuste, sin errores ni avisos en la consola.
3. **Franja de acento con una paleta oscura de acento claro:** el texto de adentro usa los colores de sobre el acento y
   se lee (contraste AA del título). Pasó con Pelao Grower el 27-11.
4. **`foto` sin foto de portada:** queda como `fondo`, sin un velo sobre nada.
5. **Movimiento reducido:** la entrada, los efectos y las letras quedan quietos y todo se ve (nada queda con opacidad 0
   esperando una entrada).

---

### Task 1: La muestra de diseños de dev (encargo al backend)

**Archivos:**
- Crear: `cerebro-aquiles/lamente/ENCARGO_2026-11-28_muestra-disenos.md`
- Crear: `pruebas/casos-diseno/LEEME.md` (qué son, de dónde salen, que no llevan datos personales)

**Interfaces:**
- Produce: `pruebas/casos-diseno/*.json`. Cada uno es el `diseno` guardado de una página real de dev (`tema?`,
  `paleta`, `colores?`, `marca?`, `bloques: { tipo, version, visible, fondo?, corte?, … }[]`, `partitura?`), sin textos
  del negocio, sin fotos, sin correos ni teléfonos. El nombre del archivo es el rubro y un número.

- [ ] **Paso 1:** el encargo al backend.
  - Sacar de dev entre 30 y 60 diseños (publicados y borradores, de varios rubros, incluidos los 8 looks y uno de
    formato viejo sin `tema`).
  - Dejar solo la forma: tipos, versiones, ajustes, tema, paleta, marca.
  - Guardarlos como `pruebas/casos-diseno/<rubro>-<n>.json` en un archivo comprimido o en una ruta que la sesión de
    motion-kit pueda leer. La sesión del backend no escribe en motion-kit; motion-kit los copia.
  - Necesita la orden de Aquiles en la sesión del backend.
- [ ] **Paso 2:** avisar a la sesión del backend y seguir con las tareas 2 a 6 mientras llega la muestra. La tarea 3 la
  necesita para cerrar el paso 4.

### Task 2: El catálogo de diseño como datos

**Archivos:**
- Crear: `src/diseno/tipos.ts`, `src/diseno/datos.ts`, `src/diseno/index.ts`
- Crear: `scripts/diseno-del-backend.mjs` (`importar` y `revisar`); en `package.json`, `"diseno": "node scripts/diseno-del-backend.mjs revisar"`
- Test: `pruebas/diseno.test.ts`

**Interfaces:**
- Produce:
  - `BLOQUES: Record<TipoBloque, readonly string[]>`: la primera versión es la mínima y nunca cambia.
  - `AJUSTES: { fondo, corte, entrada, botones, aire, alineacion, ancho, tarjetas, espacio, efecto, alto, letras, botonFijo }`:
    cada uno un `readonly string[]`.
  - `FIJOS: { arriba: TipoBloque[]; abajo: TipoBloque[] }` y `POR_DEFECTO: { paleta: string; bloques: BloqueGuardado[] }`.
  - Los tipos `TipoBloque`, `Corte`, `Entrada`, `Alineacion`, `Ancho`, `Tarjetas`, `Espacio`, `Efecto`, `Alto`,
    `Letras`, `Fondo` y `BloqueGuardado`.
  - `valorDe<K extends keyof typeof AJUSTES>(k: K, v: unknown): (typeof AJUSTES)[K][number] | undefined`: devuelve el
    valor si está en la lista y `undefined` si no. Es lo que usa el marco para ignorar lo desconocido.

- [ ] **Paso 1: Pruebas que fallan** (`pruebas/diseno.test.ts`):
  - «el catálogo trae los 22 bloques y los 13 ajustes de diseno.json», con los nombres exactos de hoy;
  - «la primera versión de cada bloque es la de hoy»: `precios` → `boton`, `encabezado` → `centrado`;
  - «`valorDe` deja pasar lo de la lista e ignora lo demás»:
    - `valorDe("corte", "ola") === "ola"`;
    - `valorDe("corte", "zigzag") === undefined`;
    - `valorDe("efecto", 3) === undefined`.
- [ ] **Paso 2:** `npx tsx --test pruebas/diseno.test.ts` → falla (no existe `src/diseno`).
- [ ] **Paso 3:** `node scripts/diseno-del-backend.mjs importar` escribe `src/diseno/datos.ts` desde
  `../lamente-backend/contrato/diseno.json`, con el mismo orden. Desde ahí, la fuente es el archivo.
  - `revisar` compara en las dos direcciones contra `diseno.json`: lo que tiene uno y no el otro, y el orden.
  - Si el backend ya copió `diseno-motionkit.json`, compara contra esa copia.
  - Si no encuentra el backend, sale bien con un aviso, como `npm run temas`.
- [ ] **Paso 4:** `npx tsx --test pruebas/diseno.test.ts` y `npm run diseno` → bien.

### Task 3: El contrato `contrato/diseno-motionkit.json`

**Archivos:**
- Crear: `src/diseno/contrato.ts` (`textoContratoDiseno(): string`)
- Modificar: `scripts/generar-contrato.mjs`, `src/director/indice-contratos.ts` (suma `diseno-motionkit.json`, versión 1)
- Test: `pruebas/diseno.test.ts`, `pruebas/contratos.test.ts`

**Interfaces:**
- Consume: `BLOQUES`, `AJUSTES`, `FIJOS` y `POR_DEFECTO` (tarea 2); `TEMAS`, `PALETAS` y `MEZCLAS` de `src/temas/datos`.
- Produce: `contrato/diseno-motionkit.json` con **la misma forma que `diseno.json`**:
  - `$comentario`, `version: 1`;
  - `paletas: string[]` (los ids de `PALETAS`);
  - `bloques`, `temas: Record<id, { premium?: true }>` (los de `para: "pagina"`);
  - `mezclas: Record<id, { nombre, rubros, tema, paleta, porQue, retirada? }>`;
  - `fijos`, `ajustes` y `porDefecto`.

- [ ] **Paso 1: Pruebas que fallan:**
  - «el contrato de diseño es diseno.json del backend, salvo `$comentario` y `version`». Compara clave por clave y en
    el mismo orden contra `../lamente-backend/contrato/diseno.json`; si no está, salta con un aviso.
  - «las paletas, los temas y las mezclas del contrato de diseño son los del contrato de temas»: mismos ids, mismo
    orden.
  - «el índice lista `diseno-motionkit.json` con su versión».
  - «cada caso de `pruebas/casos-diseno/` cumple el contrato». Revisa tipo y versión de cada bloque, cada ajuste, el
    tema (o sin tema, el formato viejo), la paleta y los fijos arriba y abajo. Mientras la muestra no llegue, salta con
    un aviso.
- [ ] **Paso 2:** correr las pruebas → fallan.
- [ ] **Paso 3:** `textoContratoDiseno()` y sumarlo a `generar-contrato.mjs` y al índice. Correr `npm run contrato`.
- [ ] **Paso 4:** las pruebas y `npm run contrato -- --revisar` → bien.
  - Cuando llegue la muestra (tarea 1), copiarla a `pruebas/casos-diseno/` y correr de nuevo.
  - Si un caso no cumple, es un hallazgo: se suma al contrato lo que falte, sin cambiar nada de lo que hay.

### Task 4: `MarcoBloque`, el marco de cada bloque

**Archivos:**
- Crear: `src/pagina/MarcoBloque.tsx`, `src/pagina/marco-css.ts` (el CSS perezoso)
- Modificar: `src/entradas/pagina.ts`, `src/index.ts` (exportar `MarcoBloque`, `MarcoBloqueProps`, `AjustesMarco`, `Franja`)
- Crear: `demo/Marco.tsx` (`#marco`), `scripts/verificar-marco.mjs`; sumarlo a `scripts/verificar-cambios.mjs` (regla `src/pagina` → `marco`)
- Test: `scripts/verificar-marco.mjs`

**Interfaces:**
- Consume: `valorDe` y los tipos de la tarea 2.
- Produce `MarcoBloque(props: MarcoBloqueProps)`:
  ```ts
  type Franja = "fondo" | "superficie" | "acento" | "foto";
  interface AjustesMarco { corte?; entrada?; alineacion?; ancho?; tarjetas?; espacio?; efecto?; alto?; letras?; dibujo? } // valores de AJUSTES; dibujo = un fondo con dibujo
  interface MarcoBloqueProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    tipo: string; version: string; franja: Franja; ajustes?: AjustesMarco; aire?: "compacto" | "normal" | "amplio";
    aireFijo?: "compacto" | "normal" | "amplio"; portadaUrl?: string; amplio?: boolean; brillo?: boolean;
    capa?: ReactNode; pegadoAbajo?: boolean; delgado?: boolean; children: ReactNode;
  }
  ```
- Hace lo mismo que el `Marco` del front:
  - un `section` con `id={tipo}`, `data-bloque`, `data-version`, `data-franja` y cada ajuste como `data-*`. Un valor
    desconocido no sale: lo filtra `valorDe`;
  - la franja (`fondo`, `superficie`, `acento`; `foto` con el velo, y sin `portadaUrl` queda `fondo`);
  - sobre el acento, cambia `--mk-texto`, `--mk-suave`, `--mk-borde` y `--mk-superficie` por los de sobre el acento,
    igual que hace el front con sus `--lm-*`;
  - el corte (SVG con las mismas rutas), la capa de dibujo, el brillo, la capa del tema;
  - el aire (`compacto`, `normal` y `amplio`, con los mismos rellenos que los tokens del front) y el espacio;
  - el ancho (angosto, 30rem centrado; completo; el de la versión con `amplio`), el alto (`media` 60vh y `pantalla`
    100vh, centrado) y la alineación;
  - la entrada: `suave` y `escena` aparecen al llegar a la pantalla. Usa su propio `IntersectionObserver`, que marca
    `data-visto`, y anima con `opacity` y `translate`. Sin observer, o con movimiento reducido, se ve de una vez.
- Los colores leen `var(--mk-x, var(--lm-x, respaldo))`, con los nombres de `docs/un-solo-motor/tabla-de-nombres.md`.
- El «Con vida» de los bloques de botón **no** va en el marco: lo pone quien lo usa como hijo (así `pagina` no trae
  `momentos`).
- Las marcas de soporte llegan por las props del elemento.

- [ ] **Paso 1: Pruebas que fallan** (`verificar-marco`, en `#marco`, teléfono y escritorio). La vitrina tiene un
  bloque por cada valor de cada ajuste, una paleta oscura de acento claro y los casos de `pruebas/casos-diseno/`.
  Revisa:
  - cada `corte` dibuja su SVG con el color de su franja;
  - cada `dibujo` pone su capa;
  - `ancho`, `alto` y `alineacion` dan sus medidas: angosto ≤ 480 px; `pantalla` ≥ alto de la ventana;
  - `foto` sin portada queda `data-franja="fondo"`;
  - en la franja de acento con la paleta oscura, el título da AA contra su fondo;
  - lo desconocido (`corte: "zigzag"`, `efecto: "lluvia"`) no sale como `data-*` y la consola queda sin errores;
  - con entrada `suave`, el bloque aparece al bajar hasta él;
  - con movimiento reducido, todo se ve desde el comienzo;
  - en 390 px, nada se corre de lado.
- [ ] **Paso 2:** `node scripts/verificar-marco.mjs` → falla.
- [ ] **Paso 3:** implementar `MarcoBloque` y la vitrina.
- [ ] **Paso 4:** `verificar-marco` → bien. Revisar las capturas a ojo: el efecto tiene que verse a la primera en el
  teléfono.

### Task 5: Los efectos, las letras y las tarjetas del bloque

**Archivos:**
- Crear: `src/pagina/EfectoMarco.tsx` (el `EfectoBloque` del front: destellos, barrido, aurora, rayos, foco y los demás
  de `AJUSTES.efecto`)
- Modificar: `src/pagina/marco-css.ts`: suma las reglas de `TemaPagina.tsx` que le tocan al marco:
  - `[data-letras=…]`, que mueve las letras de un título marcado con `data-letras-texto`;
  - `[data-tarjetas=…]`, sobre `[data-tarjeta]`;
  - `[data-capa-dibujo=…]`.
- Test: `scripts/verificar-marco.mjs`, `pruebas/diseno.test.ts`

**Interfaces:**
- Consume: `MarcoBloque` (tarea 4).
- Produce: `MarcoBloque` dibuja `EfectoMarco` detrás del contenido cuando `efecto` no es `ninguno`. Lo carga perezoso:
  un bloque sin efecto no lo trae.
- El contrato con quien pone el contenido son los atributos de hoy: `data-letras-texto`, `data-letra` (con `--i`),
  `data-acento`, `data-cursor`, `data-ventana`, `data-ventana-texto`, `data-falla` y `data-tarjeta`.

- [ ] **Paso 1: Pruebas que fallan:**
  - cada efecto pone su capa y se mueve solo con `transform` u `opacity` (revisar `getAnimations()`);
  - cada `letras` mueve las letras de un título de muestra (`suben`, `maquina`, `onda`, `brillo`, `neon`, `falla`) o
    las dibuja quietas (`contorno`, `sombra`, `degradado`);
  - cada `tarjetas` cambia el borde y la sombra de `[data-tarjeta]`, y `inclinacion` se inclina al pasar;
  - con movimiento reducido, nada de eso se mueve;
  - en `pruebas/diseno.test.ts`: «el CSS del marco no anima propiedades que no sean transform u opacity» (lee
    `marco-css.ts`).
- [ ] **Paso 2:** fallan. **Paso 3:** implementar. **Paso 4:** `verificar-marco` y `npm test` → bien.

### Task 6: Se ve igual, pesos y paquete

**Archivos:**
- Modificar: `scripts/verificar-marco.mjs` (comparación con el front), `scripts/medir-paquete.mjs`, `scripts/probar-paquete.mjs`

- [ ] **Paso 1: la comparación con el front**, como `piezas-panel`.
  - Si la página pública del front está arriba en local (su puerto sale de `lamente-front/fronts/pagina-publica`), se
    abre una página de demo con los mismos bloques y ajustes y se comparan los estilos calculados de cada
    `[data-bloque]`: fondo, color, relleno, ancho del contenido, alto mínimo, el `d` del corte y la capa de dibujo.
  - Si no está arriba, se salta con un aviso.
- [ ] **Paso 2: pesos.**
  - Medir `motion-kit/pagina` y fijar su tope nuevo en el valor medido más 0,3 KB.
  - Agregar el grupo `motion-kit/pagina { MarcoBloque }`.
  - Revisar que `EfectoMarco` quede aparte.
- [ ] **Paso 3:** `probar-paquete`, caso nuevo: una página que solo usa `MarcoBloque` trae `motion-kit/pagina` y nada de
  `interfaz`, `momentos` ni `escena`.
- [ ] **Paso 4:** `npm run peso -- --revisar` y `npm run probar-paquete` → bien.

### Task 7: Encargos al backend y al front

**Archivos:**
- Crear: `cerebro-aquiles/lamente/ENCARGO_<fecha>_catalogo-de-pagina.md` (borrador hasta la etiqueta `v0.10.0`)

- [ ] **Paso 1: Backend.**
  - Copiar `diseno-motionkit.json` con el mismo `$origen` y apuntar a él los lectores de hoy:
    - `cores/paginas/src/diseno.mjs` (`validarDiseno`, `disenoConReceta`, `temaDe`), `colores.mjs`, `estudio.mjs` y
      `motionkit.mjs`;
    - los agentes (`director.mjs`, `arreglo.mjs`, `partes.mjs`) y su prueba;
    - `looks/cargas.mjs` y `muestras/completo.mjs`.
  - `diseno.json` queda como alias hasta que nada lo lea, y después se borra.
  - El caso `contrato/casos/protagonista-motionkit.json` da lo mismo.
  - Rehacer el JSON prearmado con `scripts/rearmar.mjs <amb>`.
- [ ] **Paso 2: Front.**
  - `scripts/sincronizar-contrato.mjs` toma `diseno-motionkit.json`.
  - El `Marco` de `@la-mente/ui` pasa a `MarcoBloque` **bloque por bloque**, con un interruptor por tipo de bloque
    (`MARCO_MK: Set<TipoBloque>`). Se parte por los bloques simples (`cinta`, `avisos`, `enlaces`) y se termina por
    `encabezado`.
  - La página declara `--mk-*` (`variablesDeTema(tema, { para: "pagina", paleta })`) junto a sus `--lm-*`.
  - Cuando todos los bloques usen `MarcoBloque`, se borran de `TemaPagina.tsx` las reglas que pasaron al marco y los
    alias `--lm-*` de la página que nadie lea. La tabla de nombres se pone al día.
- [ ] **Paso 3: Cómo se sabe que quedó bien:** capturas de una página por tema y por cada look, antes y después, con
  tope de 0,5 %. Además, los casos de la muestra de dev publicados en una página de prueba.

### Task 8: Cierre y v0.10.0

- [ ] **Paso 1:** `typecheck`, `npm test`, `build`, `peso`, `probar-paquete`, `npm run diseno`, `npm run temas`,
  `npm run contrato -- --revisar` y `npm run tabla`.
- [ ] **Paso 2:** `npm run verificar -- --desde=v0.9.1` y `npm run humo`.
- [ ] **Paso 3:** revisión final en Opus. Los críticos e importantes se arreglan con su prueba RED→GREEN; los menores
  se anotan.
- [ ] **Paso 4:**
  - versión 0.10.0, CHANGELOG;
  - catálogo: «Catálogo de página», «Paquete v0.10.0» y la regla de los contratos con el contrato nuevo;
  - README y `npm run contrato`.
- [ ] **Paso 5:**
  - commit, push y etiqueta;
  - `AVANCES.md` (leer antes de escribir, insertar solo la fila) y `MAPA_CONEXIONES.md` (el contrato nuevo);
  - los encargos dejan de ser borrador;
  - avisar al front y al backend.
