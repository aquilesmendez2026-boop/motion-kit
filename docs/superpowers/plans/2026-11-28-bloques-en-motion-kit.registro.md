# Bloques en motion-kit: registro

Plan: `2026-11-28-bloques-en-motion-kit.md`. Diseño: `../specs/2026-11-28-bloques-en-motion-kit-design.md`. Rama local
`bloques`, sin push hasta el OK de Aquiles («me avisas antes de pasar a dev»).

## Lo que quedó

| Versión | Commit | Qué |
|---|---|---|
| v0.11.0 | `6ec541a` | Lo común, `motion-kit/bloques` y `bloques-todos`, la vitrina `#bloques` y la tanda 1: cotizaciones, buzón, encuestas, cinta y enlaces |
| v0.12.0 | `1bb1618` | Tanda 2: episodios, sellos, eventos, novedades y sorteos |
| v0.13.0 | `3f8c000` | Tanda 3: galería, agenda, pedidos, calendario, ubicación y clases |
| v0.14.0 | `06ee567` | Tanda 4: reseñas, avisos, contacto y secciones |
| v0.15.0 | `36db372` | Tanda 5: precios (9 versiones) |
| v0.16.0 | `e150ca0` | Tanda 6: encabezado, CapaTema y EscenaHamburguesa |
| (sin versión) | `7b248ed` | `variablesDe` liviana (`motion-kit/variables`) y las esquinas del tema en tres círculos |
| v0.17.0 | (este) | La carta de precios (`motion-kit/carta`), hecha por un agente (Sonnet) y revisada aquí: 14 casos al 0 % contra el front |

## Cómo se comparó con el front

- La página `.superpowers/comparar-bloques/` (local, puerto 5197) dibuja cada caso de `casos.tsx` del front dos veces: con
  el bloque del front (en una copia fija de su `packages/ui`, la fase 4 terminada de las 17:22) y con el de motion-kit.
  Los dos van dentro del mismo `TemaPagina`.
- **Resultado:** bajo el 0,5 % en 1280 y 390 px en clásico, y en rock (390) y andino.
- **Lo que pasa el umbral es a propósito:**
  - sobre la franja de acento, la etiqueta y la rayita del encabezado de sección, los botones del encabezado, las
    pestañas y el «Ver» de precios, y «Ver mi tarjeta» se leen; en el front quedaban del color del acento;
  - en el encabezado «tarjeta» sobre acento, el nombre se lee (en el front, blanco sobre blanco);
  - la fecha de calendario sola de episodios ya no muestra el día anterior (el front ya lo arregló);
  - los efectos «foco» y «rayos» de `EfectoMarco` dependen del momento de la captura: es la misma pieza a los dos lados.
- **Advertencia:** en zsh, `node comparar.mjs $a` no separa `$a`. Hay que pasar los argumentos sueltos.

## Borrador del encargo al front (al publicar)

**Encargo: los bloques de la página salen de motion-kit (v0.11.0 a v0.16.0)**

1. **Subir la dependencia** a la última etiqueta.
2. **Cambiar cada `BloqueX` por el de motion-kit, de a uno,** con un interruptor por tipo, como hiciste con `MARCO_MK`.
   - Antes del primer dibujo: `precargarBloques(tiposDeLaPagina)`.
   - Después: `<Bloque tipo={b.tipo} version franja ajustes aire portadaUrl datos enlaces textos? ejemplo? {...marcaSoporte(tipo)} />`.
3. **Lo que se pasa:**
   - `datos`: las props de hoy, sin `slug`, `urlPublica`, `version`, `franja` ni `ejemplo`. Los tipos son `Datos<Nombre>`.
   - `enlaces`: las URL ya armadas con `linkNegocio`. Las que dependen de un id van como función:
     `enlaces.lista(id)` en precios, `enlaces.calendario(id)` en agenda y `enlaces.entrada(id)` en novedades. Con
     `urlPublica`, se pasa `{ href, nuevaPestana: true }`.
   - `semilla` (el link del negocio), en sellos, sorteos y galería, para «viva».
4. **Los que cambian de forma:**
   - **avisos:** `datos.aviso` sin `enlace`; el enlace va en `enlaces.verMas`. Lo valida como hoy: una ruta de la
     página o un enlace web; si no, no se dibuja. Lo cerrado se recuerda con
     `alCerrar(avisoId)`: el front lo guarda y no lo vuelve a dibujar.
   - **encabezado:** recibe `tema` y `alEditarDescripcion`; la franja de «banda» va en `datos.banda`.
   - **cinta:** `datos.palabras = true` con relatos.
   - **calendario:** `datos.hoy`.
5. **Comparar cada tipo** con los mismos datos, al 0,5 %. Las diferencias a propósito están arriba.
6. **Borrar lo del front, con cuidado:** solo los `Bloque*.tsx` que ya migraste y, al final, `CapaTema` y
   `EscenaHamburguesa`.
   - **No borres lo que usan tus otras páginas:**
     - `Sellos.tsx` usa `ConVida`, `TarjetaSellos` y `EncabezadoSeccion`;
     - `Buzon.tsx`, `Galeria.tsx`, `Novedades.tsx` y `Pedido.tsx` usan `EncabezadoSeccion`;
     - `Galeria.tsx` usa `ParAntesDespues` y `paresDe`;
     - `Novedades.tsx` usa `fechaNovedad`;
     - `BarraNegocio.tsx` usa `esLinkResenaGoogle`.
   - **Esas piezas se quedan en el front por ahora.** `motion-kit/bloques-todos` las tiene, pero importarlas de ahí
     trae todos los bloques. Cuando haga falta, motion-kit les arma una entrada liviana.
   - **Las pruebas de `BloquesConVida` y `MarcoBloque`** tienen que fijar `CargarMomentosBloques` (de
     `motion-kit/bloques`), además de su `CargarMomentosContext`.
   - **`precargarBloques(tipos)` nunca rechaza:** devuelve los tipos que no bajaron. Dibuja igual: `Bloque` los vuelve
     a pedir, y un bloque que falla al dibujarse no tumba la página.
7. **Medir la página base:** +2 KB como mucho.
8. **`variablesDe`:** la página puede armar sus `--mk-*` con `variablesDe(tema, { para: "pagina", paleta })` desde
   `motion-kit/variables`, con los objetos de su contrato. **Ojo:** pásale siempre una paleta. Si el negocio no eligió
   una, o la que eligió no existe, pásale la del tema (`tema.paleta`): 12 temas de página no traen colores propios. Corta en `initial` todo lo que hereda: `--mk-campo-*`,
   `--mk-bien`, `--mk-mal` y `--mk-estado-*`.
9. **La carta de precios** (`PreciosLista`, `CartaConEstilo`, `FichaProducto`, `LoMasPedido`) sale de
   `motion-kit/carta`. `LoMasPedido` recibe `enlaceLista(id)`, y la pizarra pide su letra con `alNecesitarLetra`.
10. **Los datos de muestra** (`EJEMPLOS`) salen de motion-kit: la vista previa del panel los puede tomar de ahí.
