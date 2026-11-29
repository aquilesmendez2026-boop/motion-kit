# Alineación con el front: piezas sueltas, piezas del Estudio y formularios de página (v0.28.0 a v0.30.0)

> Para quien lo ejecute: superpowers:executing-plans, con TDD. Rama local `alineacion`, sobre `dev` (v0.27.2).

**Origen:** Aquiles, «hacelo todo para que quedemos alineados y envía los mensajes a los otros repos» (29-11). Pedido
del front (sesión `lamente-front-cb`, 29-11) para cerrar «Un solo motor»: borrar sus copias de piezas, el Estudio sin
estilos propios y las páginas internas sin Chakra ni el puente `--lm-*`. Análisis del front:
`cerebro-aquiles/lamente/ANALISIS_2026-11-28_estudio-fase5.md`, sección 5.

## Decisiones (mías, para revisar)

1. **Tanda 3 son piezas, no flujos.** motion-kit pone cómo se ven los formularios de las páginas internas. El front
   conserva sus flujos (pasos, carrito, validación, llamadas al backend).
   - **Por qué:** llevar Reservar, Pedido o Buzón enteros a motion-kit lo ataría a las rutas del backend.
   - **Qué piezas:** las que las pantallas usan hoy de Chakra: campo, texto largo, elegir (radio y casillas, en chips o
     filas), botón, cantidad, título del paso, pasos, mensaje y tarjeta.
2. **Colores:** las piezas de página leen `--mk-*` con respaldo `--lm-*`, como los bloques (`src/bloques/colores.ts`).
   Así sirven antes y después de que el front borre el puente.
3. **Revisión final:** una sola, con Opus, de las tres tandas juntas (tanda grande).

## Tanda 1 (v0.28.0): `motion-kit/piezas-pagina`

- **Entrada liviana nueva** con:
  - `ConVida`, `CargarMomentosBloques` y `SiFalla`;
  - `TarjetaSellos`;
  - `EncabezadoSeccion`;
  - `ParAntesDespues`, `paresDe` y `nombreDelPar`;
  - las fechas de `src/bloques/fechas.ts` (`fechaCorta` y las demás);
  - `esLinkResenaGoogle`;
  - `EncabezadoDelEquipo`, `CargarEncabezadoArmazon` y `cargarEncabezado`.
- **`EncabezadoDelEquipo` suma `mientrasCarga?: "espacio" | "respaldo"`.**
  - `"espacio"`, el de hoy y por defecto: el de siempre invisible, con su alto.
  - `"respaldo"`: el de siempre a la vista (las vistas previas del panel).
- **Pruebas:**
  - la entrada exporta cada pieza;
  - `mientrasCarga="respaldo"` deja el respaldo visible;
  - peso con tope (lo medido + 0,3);
  - `probar-paquete` la importa.

## Tanda 2 (v0.29.0): piezas del Estudio (`motion-kit/interfaz`)

- `Seccion` con `densa`: menos aire y título chico, para el inspector.
- `Campo` y `Selector` con `tamano?: "normal" | "chico"`, y `Selector` pasa el `id`, como `Campo`.
- `BotonPanel` con `tamano: "icono"` y `tono: "fantasma"`; acepta `aria-pressed`, y su estilo marca el presionado.
- `Pastilla` con el tono `azul`, y tintas que se leen sobre fondo oscuro (`data-sobre="oscuro"` o su variable).
- Modo `oscuro` completo de «lamente» para el panel: los 7 colores, más bien, mal, aviso y los estados, todos AA
  sobre su fondo.
- **Pruebas:** AA de cada tinta sobre claro y sobre oscuro, `id` y `aria-pressed` en el HTML, y el tamaño chico con al
  menos 44 px de toque en lo que se toca.

## Tanda 3 (v0.30.0): `motion-kit/formulario`, piezas de formulario de página

- **Las piezas:**
  - `FormularioPagina`: `<form noValidate>` con su espacio entre campos;
  - `CampoPagina`: etiqueta, ayuda y error con sus id, como `Campo`;
  - `EntradaPagina` y `TextoLargoPagina`: 16 px (el teléfono no se acerca) y alto mínimo de 48 px;
  - `ElegirPagina`: fieldset y leyenda; radio o casillas; `como: "chips" | "filas"`; opción con detalle, precio o
    deshabilitada; error;
  - `BotonPagina`: principal, secundario o texto; `cargando`; enlace si trae `href`; `aria-disabled` en vez de
    `disabled` para que siga siendo enfocable;
  - `CantidadPagina`: «−» y «+» con nombre y el número anunciado;
  - `TituloPaso`: h2 enfocable, con la letra de títulos;
  - `PasosPagina`: «Paso n de m»;
  - `MensajePagina`: error, bien o info, con `role` alert o status;
  - `TarjetaPagina`.
- **Vitrina:** `#formulario`, con un buzón, un pedido y una reserva de muestra. Prueba visual `verificar-formulario`
  en 390 y 1280, que revisa los 44 px, AA en cuatro temas, foco visible y movimiento reducido.
- Regla de `verificar-cambios` para `src/formulario`, y peso con tope.

## Al final

Revisión con Opus, arreglos con prueba, `verificar --desde=v0.27.2` y `humo`, documentos (CATALOGO y CHANGELOG),
encargo al front, avance y mapa, y el OK de Aquiles para publicar.

## Revisión final (Opus, 29-11)

Sin críticos. Pruebas de las tres tandas: `verificar --desde=v0.27.2` (10 pruebas) y `humo`, todo bien.

- **Arreglado, cada uno con una prueba que falló primero:**
  - `BotonPagina` era `submit` si no se decía: un botón suelto enviaba el formulario. Ahora es `button`, como el
    Button de Chakra y `BotonPanel`.
  - Los bordes de campos, opciones y cantidad daban 1,3:1. Ahora salen del texto (`color-mix`, 62 %) y dan 3:1 o
    más. `verificar-formulario` los mide en los cuatro temas.
  - `Campo` y `Selector` chicos quedaban en 14 px y el iPhone acercaba la página. Con el dedo, vuelven a 16 px.
  - El oscuro de «lamente» hacía que todos los temas cortaran `--mk-bien`, `--mk-aviso` y los estados, y lo que el
    front pone en `:root` dejaba de llegar. `oscuroDetalle` ya no entra en la lista de corte.
  - `.mk-fp-control` animaba `border-color`, y solo se anima transform y opacity.
  - El `ref` de `BotonPagina` no aceptaba un `useRef<HTMLButtonElement>`. La vitrina lo usa y el chequeo de tipos
    lo revisa.
- **Menores, para después:**
  - Un `MensajePagina` «bien» que se monta ya con su texto puede no leerse: dejar la región montada o darle el foco.
  - El foco de una opción sale solo con `:has()` (Firefox anterior a la 121 y WebView anterior a la 105, sin foco
    visible). Sumar `:focus-within` de respaldo.
  - `ElegirPagina`: `aria-invalid` en el `fieldset` no lo lee nadie; falta `role="radiogroup"` o marcar cada control.
    Un radio con un arreglo como valor marca varios.
  - `BotonPagina` ocupado se anuncia como «no disponible», no como «enviando». Con `href`, el clic del medio navega.
  - `CantidadPagina`: el número no queda unido a los botones (usar `<output>` o `aria-describedby`).
  - `PasosPagina` con `nombres` vacío o `actual` NaN; el paso actual y los hechos se ven iguales.

## Tanda 4 (v0.31.0) y su revisión (Sonnet, 29-11)

Pedido del front después de la v0.30.0, con la misma orden de Aquiles:
- la densidad compacta del Estudio;
- `MenuPanel`, `Dialogo`, `Pestanas`, `Tabla` y `BotonPanel` de texto;
- sus textos y fechas en `piezas-pagina`.

Vitrina `#inspector`, con su prueba visual `verificar-inspector`. Las capturas mostraron dos fallas que las pruebas no
veían: el diálogo salía en claro en el Estudio oscuro, y las pastillas de la tabla se cortaban a mitad de palabra.
Arreglé las dos, cada una con su prueba.

- **Arreglado tras la revisión, cada uno con su prueba que falló primero:**
  - Escape o Tab en un menú (o en un Confirmar) dentro de un diálogo también actuaban sobre el diálogo: lo cerraban o
    le movían el foco. Ahora el diálogo solo atiende lo suyo, `enfocables` salta lo que tiene `tabindex=-1`, y Tab en
    el menú vuelve al botón y sigue desde ahí.
  - Dos diálogos que se cierran en otro orden dejaban la página bloqueada. Ahora hay un contador.
  - El diálogo no cortaba lo que el tema de donde se abre deja vacío; ahora lo pasa como `initial`.
  - Las pestañas quedaban sin panel ni foco si la activa no existía o estaba deshabilitada; ahora cae en la primera
    habilitada.
  - El menú se recortaba dentro de una tabla o un diálogo. Ahora va fijo, junto al botón y dentro de la pantalla, y
    se cierra al desplazar.
  - Documentación: `DENSIDAD_COMPACTA` sale por `motion-kit/variables` y su comentario quedó en su lugar.
- **Menores, para después:**
  - El vacío de la tabla no queda centrado (especificidad).
  - La tabla es siempre `region` y se enfoca aunque no desborde.
  - Pestanas: ids con espacios.
  - MenuPanel controlado sin `alCambiarAbierto`; la lista sin nombre; el foco con `box-shadow` (no se ve en colores
    forzados); el rojo de respaldo da 4,38:1.
  - Dialogo:
    - con `cerrarAfuera={false}`, tocar el fondo saca el foco de la trampa;
    - no pone la letra del tema;
    - su z-index queda bajo el de Chakra mientras convivan;
    - en iOS, `overflow:hidden` no frena del todo el desplazamiento de atrás.
  - La densidad con un tema sin `--mk-borde` deja el borde sin valor.
  - Faltan topes por pieza para las cuatro piezas nuevas.
