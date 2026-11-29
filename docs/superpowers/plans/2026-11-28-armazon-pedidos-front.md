# Los tres pedidos del front sobre el armazón (v0.19.0)

> Para quien lo ejecute: superpowers:executing-plans, tarea por tarea, con TDD.

**Meta:** que el front pueda borrar su barra, su pie y su tema viejos (las páginas internas pasan a motion-kit), que el
botón «Soporte» del panel encuentre la portada y que sus pruebas cambien quién carga los relatos y el encabezado del
equipo.

**Origen:** mensaje de la sesión del front (28-11, «lamente-front-cb»), puntos 1 a 3. Aquiles: «si, haz los 3 puntos
del front». La base pública del front queda +6,26 KB gz (tope +2) porque `BarraNegocio`, `SelloLaMente` y `TemaPagina`
siguen vivos en 20 a 30 páginas internas.

**Arquitectura:** una entrada nueva, `motion-kit/armazon-interna`, con las piezas de alrededor de la página (tema,
barra, pie) y `PaginaInterna`, que las junta. `motion-kit/armazon` las sigue exportando desde los mismos módulos: el
build las deja en un pedazo común y la pública no baja dos veces. `hrefDe` sale de `componer.ts` a un módulo chico para
que la entrada liviana no arrastre la composición.

## Reglas

- Sin dependencias nuevas. Solo `transform` y `opacity` en lo que se anima (aquí no se anima nada nuevo).
- 44 px y AA: la barra y el pie ya los cumplen; `PaginaInterna` no agrega controles.
- Topes: `armazon-interna` = lo medido + 0,3; `armazon` sube solo lo que haga falta (+0,3 sobre lo medido).
- Pruebas: solo lo que cambia (`npm run verificar -- --desde=v0.18.0`, `npm run humo`).
- Rama local `armazon-front` desde `dev`; push y etiqueta solo con el OK de Aquiles.

## Puntos a revisar

1. Una página interna sin barra (Turnos, EnPausa) o sin nada más que el tema (las legales): no dibuja barra ni pie vacíos.
2. `barra.fija` explícito pisa a `pantallaCompleta` (Pedido deja la barra suelta cuando la carta es página).
3. Los atributos del encabezado llegan también cuando lo dibuja el encabezado del equipo, y mientras carga.
4. Cambiar el cargador por contexto no rompe la precarga ni la espera de 2,5 s / 4 s.
5. La entrada liviana no trae `Pagina`, los bloques ni `componer` (se mide en `npm run peso`).

---

### Tarea 1: `atributosEncabezado` y los cargadores exportados

**Archivos:** `src/armazon/Pagina.tsx`, `src/armazon/EncabezadoDelEquipo.tsx`, `src/entradas/armazon.ts`.
Prueba: `pruebas/armazon-front.test.ts`.

- `PaginaProps.atributosEncabezado?: Record<string, string | undefined>`: van al `<section data-bloque="encabezado">`
  del bloque y al del encabezado del equipo (prop nueva `atributos` de `EncabezadoDelEquipo`).
- `CargarEncabezadoArmazon = createContext<CargarModulo>(cargarEncabezado)`; `EncabezadoDelEquipo` lo usa cuando no
  le pasan `cargar`.
- `motion-kit/armazon` exporta `CargarRelatosArmazon`, `CargarEncabezadoArmazon`, `ESPERA_RELATOS_MS`.

Pruebas (fallan antes):
- `front: los atributos del encabezado llegan a su sección`: `atributosEncabezado: { "data-soporte": "pagina.encabezado" }`
  → `<section[^>]*data-bloque="encabezado"` con `data-soporte="pagina.encabezado"`.
- `front: con receta del equipo, los atributos también llegan`: con `motionkit.encabezado` y un cargador por contexto que
  resuelve un módulo de mentira, el `<section data-del-equipo>` lleva el atributo (render con act en jsdom no hay: se
  prueba el respaldo mientras carga con renderToStaticMarkup, y `EncabezadoDelEquipo` directo para el armado).
- `front: los cargadores se exportan desde motion-kit/armazon`: `CargarRelatosArmazon` y `CargarEncabezadoArmazon` son
  contextos (`.Provider`).

### Tarea 2: la entrada `motion-kit/armazon-interna`

**Archivos:** crear `src/armazon/enlace.ts` (`hrefDe`), `src/armazon/PaginaInterna.tsx`,
`src/entradas/armazon-interna.ts`; tocar `componer.ts` y `comunes.ts` (usan `enlace.ts`), `vite.config.ts`,
`package.json` (exports), `scripts/medir-paquete.mjs` (entrada y tope), `scripts/probar-paquete.mjs` (se importa).

- `PaginaInterna({ estilo, colores?, marca?, barra?, pie?, pantallaCompleta?, sinLetras?, children, ...resto })`:
  `TemaArmazon` con `data-pagina-interna=""`; dentro, `BarraPagina` si hay `barra` (`fija` = `barra.fija ??
  pantallaCompleta`), los hijos y `SelloPagina` si hay `pie`.
- Exporta: `PaginaInterna`, `TemaArmazon`, `variablesArmazon`, `BOTONES`, `BarraPagina`, `TEXTOS_BARRA`, `SelloPagina`,
  `TEXTOS_SELLO` y sus tipos.

Pruebas (fallan antes):
- `interna: barra, hijos y pie en orden, con el tema`.
- `interna: sin barra ni pie, solo el tema y los hijos`.
- `interna: barra.fija pisa a pantallaCompleta`.
- `interna: la entrada no trae Pagina ni la composición` (el archivo de la entrada y lo que importa no nombran
  `Pagina.tsx` ni `componer.ts`; se recorre con esbuild `metafile`).

### Tarea 3: vitrina, documentos y versión

- `#armazon`: una parte «Página interna» (una reserva de muestra con barra y pie) y su revisión en
  `verificar-armazon` (parte `interna`: barra, pie, 44 px, sin scroll de lado en 390, sin errores).
- `verificar-cambios`: `src/entradas/armazon-interna` y `PaginaInterna` → `armazon`.
- `docs/CATALOGO.md` («El armazón de la página»), `CLAUDE.md`, `CHANGELOG.md` 0.19.0, `package.json` 0.19.0.
- `npm test`, `npm run typecheck`, `npm run build`, `npm run peso`, `npm run probar-paquete`,
  `npm run verificar -- --desde=v0.18.0`, `npm run humo`.
