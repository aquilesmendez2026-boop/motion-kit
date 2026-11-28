# Los bloques de la página en motion-kit — diseño

Fecha: 28-11-2026. Pedido de Aquiles: «primero crea en motion kit todos los bloques en orden» (la opción A: los bloques
mismos, no solo sus versiones nuevas). Viene de su pedido al backend: «el bloque del buzón aparte de tener un tema se
debe poder cambiar la forma en que se presenta».

## Por qué

Hoy el contenido de cada bloque de la página pública vive en el front, en `@la-mente/ui` (`packages/ui/src/bloques/`).
motion-kit le pone el marco (`MarcoBloque`, fase 4 de «Un solo motor») y los momentos de la versión «viva». Cada versión
nueva de un bloque (un buzón que es un sobre, un evento en cartelera) pasa por el front.

Aquiles quiere que **el diseño de la página viva entero en motion-kit**: cada versión, la de hoy y las nuevas, se hace
aquí, y el front solo le pasa los datos. Así:
- sumar una versión es trabajo de motion-kit y del contrato, sin tocar el front;
- se cumple la regla de Aquiles: todo diseño reutilizable se crea en motion-kit;
- se cierra «Un solo motor» por el lado de la página.

## Lo que hay hoy (leído el 28-11)

- **22 bloques**, unas 3.300 líneas en `@la-mente/ui`. Cada uno es un componente (`BloqueBuzon`, `BloqueEventos`…) que
  recibe sus datos por props desde `PaginaNegocio`. **Ninguno pide datos al servidor.**
- **Usan:**
  - Chakra, en 29 archivos;
  - los íconos de `lucide-react`, en 18;
  - `linkNegocio`, para armar los enlaces;
  - `EncabezadoSeccion`, el título de cada sección;
  - `ConVida`, que carga los momentos de motion-kit en la versión «viva»;
  - `Marco`, que la fase 4 pasa a `MarcoBloque`.
- **Las versiones:** 13 bloques tienen dos o menos («eventos», una sola). `precios` y `encabezado` tienen 9 cada uno.
- **Quién los usa:** la página pública, la vista previa del panel (`EjemploPagina`, `DisenosDeLaMente`) y el Estudio.
  Todos lo hacen a través de `@la-mente/ui`.

## Metas

- Los 22 bloques, con todas sus versiones de hoy, salen de motion-kit. El front solo les pasa los datos y los enlaces.
- **Se ven igual que hoy** (captura al 0,5 %, la misma comparación que hizo el front con el marco).
- Cada bloque es una pieza que se baja sola: la página trae los bloques que tiene, no los 22.
- Queda listo para sumar versiones nuevas en motion-kit (la fase siguiente).

## No metas

- **Versiones nuevas en esta fase** (sobre, cartelera, muro…). Van en la fase siguiente, con lo que Aquiles elija.
- **Cambiar lo que hace un bloque:** el buzón sigue llevando a su página `/buzon` y los pedidos a la suya. Un formulario
  dentro del bloque o mensajes públicos son trabajo del backend, con su propio diseño.
- Tocar el backend o los contratos que ya existen (solo se suma, si hace falta).

## Anti-metas (sería un fracaso aunque funcione)

- **Que la página se vea distinta** después de migrar un bloque (salvo las diferencias a propósito que se anoten).
- **Que la página pese más:** la página base no sube más de 2 KB comprimidos por fase. Lo que se suma en motion-kit
  reemplaza lo que el front borra.
- **Meter Chakra o `lucide-react` en motion-kit** (la regla: sin dependencias nuevas en lo que viaja al navegador).
- Que un diseño guardado se rompa.

## Restricciones

- Las de motion-kit: sin dependencias; solo `transform` y `opacity` en lo que se anima; movimiento reducido; AA; 44 px;
  móvil primero; CSS perezoso; pesos medidos.
- Los repos de La Mente se leen y no se tocan desde aquí: el front migra con un encargo.
- El contrato de diseño solo suma.

## Caminos considerados

1. **Copiar los bloques tal cual, con Chakra.** Es lo más rápido, pero mete Chakra en motion-kit (una dependencia
   grande) y hace pesar la página. Va contra la regla. Descartado.
2. **Rehacerlos en motion-kit sin Chakra, con los datos por props (elegido).** Cada bloque se reescribe con HTML y el CSS
   perezoso de motion-kit, lee `--mk-*` y va dentro de `MarcoBloque`. El front pasa los datos y los enlaces ya armados.
   Cuesta más, pero queda liviano y dentro de las reglas.
3. **Solo las versiones nuevas en motion-kit (la opción B).** Aquiles la descartó: el contenido seguiría en el front.

## El diseño

### Las piezas

- **Una entrada nueva, `motion-kit/bloques`.** Trae los 22 bloques, y cada uno se baja aparte (`import()` por tipo),
  como `EfectoMarco`. La entrada liviana exporta un `Bloque({ tipo, version, … })` que carga el que toca, más cada
  bloque por su nombre para quien lo quiera directo.
- **Cada bloque** es un componente con:
  - `version` (del catálogo; una desconocida cae a la primera, como hace el backend al normalizar);
  - `franja`, `ajustes`, `aire` y `portadaUrl`, que pasa a `MarcoBloque`;
  - `datos`: lo que hoy recibe por props, con su tipo exportado (`DatosBuzon`, `DatosEventos`…);
  - `enlaces`: las URL ya armadas por el front (`linkNegocio` se queda allá);
  - `ejemplo`, para la vista previa con datos de muestra;
  - `textos?`, para cambiar los textos de la casa si hace falta. Los textos de hoy («Buzón de sugerencias», «Dejar un
    mensaje») vienen por defecto.
- **Lo común:** `EncabezadoSeccion` pasa a motion-kit (etiqueta, título, frase, rayita), y también un juego chico de
  íconos propios en SVG, solo los que usan los bloques, en lugar de `lucide-react`.
- **La versión «viva»** usa los momentos de motion-kit directo, cargados aparte, sin el `ConVida` del front.

### El orden

De lo más simple a lo más pesado, así lo aprendido en uno sirve al siguiente:

1. `cotizaciones`, `buzon`, `encuestas`, `cinta` y `enlaces`;
2. `episodios`, `sellos`, `eventos`, `novedades` y `sorteos`;
3. `galeria`, `agenda`, `pedidos`, `calendario`, `ubicacion` y `clases`;
4. `resenas`, `avisos`, `contacto` y `secciones`;
5. `precios` (con `PreciosLista`, `CartaEstilos` y `FichaProducto`);
6. `encabezado` al final. Es el más grande (9 versiones, `LetrasTitulo`, la receta del equipo) y en parte ya sale de
   motion-kit.

Cada tanda es una versión de motion-kit con su encargo al front.

### Cómo llega al front

- El front cambia cada `BloqueX` por el de motion-kit **bloque por bloque**, con un interruptor por tipo (como
  `MARCO_MK`).
- Compara con la página que ya armó para el marco: el bloque viejo contra el nuevo, con los mismos datos, al 0,5 %.
- Al terminar cada tanda borra lo suyo: el componente, sus estilos y los íconos que ya no use.

### Cómo se sabe que quedó bien

- **En motion-kit:**
  - una vitrina `#bloques` con cada bloque en cada versión, con datos de muestra y en las tres franjas;
  - su prueba visual: sin errores, sin correrse de lado en 390 px, AA y movimiento reducido;
  - los 29 diseños de dev dibujados con sus bloques;
  - `probar-paquete`: una página con un bloque solo trae ese bloque;
  - los pesos.
- **En el front:** la comparación por bloque al 0,5 % y las suites de la página, del panel y del Estudio en verde.

## Decisiones tomadas al revisar el diseño (mías; Aquiles puede corregirlas)

Un revisor leyó el diseño como constructor. Lo que se resuelve sin cambiar lo que se construye:

- **Chakra y las variables.**
  - Los tokens de Chakra que usan los bloques (espacios, tamaños de letra, radios) son valores fijos en rem: se copian
    sus valores.
  - Los colores y las letras van por `--mk-*` (la tabla de nombres ya los cubre: fondo, superficie, texto, suave, borde,
    acento, sobre acento, letra del título y del texto).
  - Si falta una variable, se suma a la tabla antes de la tanda que la usa.
- **AA y 44 px contra «se ve igual»:** si hoy algo no llega a AA o a 44 px, se arregla y se anota como diferencia a
  propósito, como en la fase 3 con los botones chicos. No cuenta como falla de la comparación.
- **Lo interactivo.**
  - El bloque guarda su propio estado de pantalla: abrir, cerrar, la foto que se mira.
  - Lo que sale del bloque va por props con funciones: guardar algo, avisar a la analítica, navegar fuera de un enlace.
    Por ejemplo `alCerrar` en avisos. Si un aviso cerrado se recuerda, lo recuerda el front.
- **La lógica que no se ve.**
  - Lo que solo sirve para dibujar el bloque se va con él, por ejemplo agrupar los pares antes/después de la galería.
  - Lo propio del front se queda allá y llega ya hecho:
    - las URL, en `enlaces` (`linkNegocio`, `linkInterno`);
    - las marcas de soporte, como atributos (como `atributos` en `BarraLateral`).
  - `SelloLaMente` (el sello de la marca La Mente al pie) se queda en el front.
- **El alcance de «los 22 bloques».**
  - Migran con su bloque las piezas que son parte de él: `TarjetaSellos` (sellos), `LoMasPedido` (pedidos),
    `ParAntesDespues` (galería) y `BotonResenaGoogle` (reseñas).
  - Ya están en motion-kit: `EfectoBloque` y `LetrasNombre` (fase 4, `EfectoMarco` y `LetrasTitulo`) y los relatos
    (`ConRelatos` usa `motion-kit/pagina`, y queda como el puente que ya es).
  - `CapaTema` y `EscenaHamburguesa` son la firma de los temas de la página: van a motion-kit en la tanda 6, con el
    encabezado, porque es ahí donde se ven.
- **Cómo se prueba «se ve igual» desde motion-kit.**
  - El front ya tiene la página local que dibuja cada bloque con los dos marcos (fase 4). motion-kit la lee (leer el front
    en local está permitido) y compara contra su vitrina con los mismos datos de muestra, antes de entregar cada tanda.
  - Después, el front repite la comparación con sus datos.
  - Si la página del front no está arriba, se entrega con la vitrina propia y la comparación queda para el front.
- **El peso.**
  - Cada bloque tiene su tope en motion-kit desde la tanda 1 (lo medido + 0,3 KB), y `probar-paquete` revisa que una
    página con un bloque traiga solo ese.
  - La página base (+2 KB como mucho) se mide en el front al cerrar cada tanda, con lo viejo ya borrado.
- **Los datos de muestra.**
  - Los `ejemplo` de cada bloque se copian una vez del front a motion-kit, que desde ahí es la fuente. La vista previa
    del panel los toma de motion-kit.
  - Los 29 diseños de dev (`pruebas/casos-diseno/`) se dibujan con esos datos de muestra.
- **El encabezado.**
  - La receta del equipo (`EncabezadoDelEquipo`) ya sale de `motion-kit/encabezado` y no se toca.
  - La tanda 6 es el encabezado «de siempre» de `Encabezado.tsx` (373 líneas, 9 versiones, con `LetrasTitulo`), más
    `CapaTema` y `EscenaHamburguesa`.

## Lo que queda al constructor

- La forma exacta de `datos` de cada bloque: sale de las props de hoy de cada `BloqueX`.
- Los íconos que hacen falta (se cuentan al migrar cada tanda).
- Si `Bloque({ tipo })` va en `motion-kit/bloques` o en `motion-kit/marco`: lo decide el peso.
- Los topes de cada bloque, medidos.
