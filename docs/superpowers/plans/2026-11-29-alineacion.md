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
