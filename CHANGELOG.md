# Cambios

## 0.32.0 (29-11-2026)

Para «Crear tema» del Estudio (pedido del front, que viene de Aquiles):

- **Entrada nueva, `motion-kit/vitrina`:** `TodasLasVersiones({ estilo, colores?, tipo?, alCambiarTipo?, sinSelector?, portadaUrl?, nuevas? })`.
  - Dibuja cada versión de un tipo de bloque con el tema que se está armando, con el mismo estilo que `Pagina`, y
    corta lo heredado (el oscuro del Estudio no se cuela).
  - Cada versión va con su nombre y su frase, con los datos de muestra y sin enlaces.
  - Trae el selector de tipo, o lo deja al Estudio.
  - Sin paleta, un tema sin colores propios usa la suya por defecto.
  - Cada tipo baja aparte (`precargarVitrina`). Tope 15,7 KB; el Estudio la carga solo al abrir el editor.
- Página local `#todas?tipo=<tipo>&tema=<id>`, sobre la misma pieza.

## 0.31.1 (29-11-2026)

Pedidos del front después de pasar sus páginas internas a `motion-kit/formulario`:

- `MensajePagina` pasa `id`, `tabIndex` y los demás atributos.
- `SelectorPagina`: un `select` con el aspecto de los campos (antes usaban la clase interna `mk-fp-control`).
- `CantidadPagina` acepta `textoQuitar` y `textoAgregar`.
- `ElegirPagina` acepta `leyendaOculta` (una casilla suelta).

## 0.31.0 (29-11-2026)

Alineación con el front, tanda 4: lo último que el Estudio tomaba de Chakra o de su propia capa.

- **En `motion-kit/interfaz`:** `MenuPanel`, `Dialogo`, `Pestanas` y `Tabla`; `BotonPanel` con `tono="texto"`;
  `TONOS_OSCURO` y `TEXTO_TONO_OSCURO`.
- **`densidad: "compacta"`** en `variablesDe` y `variablesDeTema` (`DENSIDAD_COMPACTA`): la capa del Estudio.
- **En `motion-kit/piezas-pagina`, los textos del front:** `promedioLegible`, `totalLegible`, `fechaResena`,
  `nombreDeRed`, `cuposLegible`, `lunesDe`, `etiquetaDiaMes`, `etiquetaFechaALas` y `ahoraEnChile`.
- Vitrina `#inspector` y prueba visual `verificar-inspector`.
- **Topes:**
  - `interfaz` 30,9 y `piezas-pagina` 6,3;
  - las piezas sueltas con `BotonPanel` (Toast 3,6, BotonQueGuarda 2,4, Copiar 2,1, BotonPanel 2 y
    BarraLateral 3,5).

## 0.30.0 (29-11-2026)

Alineación con el front, tanda 3: los formularios de las páginas internas (plan:
`docs/superpowers/plans/2026-11-29-alineacion.md`).

- **Entrada nueva, `motion-kit/formulario`** (3,8 KB): `FormularioPagina`, `CampoPagina`, `EntradaPagina`,
  `TextoLargoPagina`, `ElegirPagina`, `BotonPagina`, `CantidadPagina`, `TituloPaso`, `PasosPagina`, `MensajePagina` y
  `TarjetaPagina`, con los colores de la página. El flujo y los datos los pone el front.
- Vitrina `#formulario` y prueba visual `verificar-formulario`.
- Topes: `formulario` 4,1; `motion-kit` 109,7 y `interfaz { …Seccion, Selector }` 3,6 (por la tanda 2); `temas` 8,8 por el oscuro completo de «lamente» (Aquiles, 29-11).
- Arreglos de la revisión final: `BotonPagina` es `button` si no se dice; bordes de campos y opciones en 3:1; `Campo`
  y `Selector` chicos en 16 px con el dedo; los temas claros no cortan `--mk-bien`, `--mk-aviso` ni los estados.

## 0.29.0 (29-11-2026)

Alineación con el front, tanda 2: las piezas del Estudio (plan: `docs/superpowers/plans/2026-11-29-alineacion.md`).

- `Seccion` suma `densa`; `Campo` y `Selector` suman `tamano: "chico"` (44 px con el dedo); `Selector` pasa su `id`.
- `BotonPanel` suma `tamano: "icono"` y `tono: "fantasma"`, y marca `aria-pressed`.
- `Pastilla` suma el tono `azul`; `TONOS_OSCURO` y `TEXTO_TONO_OSCURO` (AA sobre oscuro).
- **El tema «lamente» trae su oscuro completo:** acento, sobre el acento y cartel, y `oscuroDetalle` (campo nuevo de
  `Tema`: bien, mal, aviso, cielo, foco y estados). `--mk-estado-azul` se suma a `VARIABLES_TODAS`.

## 0.28.0 (29-11-2026)

Alineación con el front, tanda 1 (plan: `docs/superpowers/plans/2026-11-29-alineacion.md`).

- **Entrada nueva, `motion-kit/piezas-pagina`** (4,7 KB al cargar, sin los bloques): `ConVida` (con
  `CargarMomentosBloques` y `SiFalla`), `TarjetaSellos`, `EncabezadoSeccion`, `ParAntesDespues`, `paresDe`, las fechas
  legibles (`fechaCorta` y las demás), `esLinkResenaGoogle` y `EncabezadoDelEquipo` suelto.
- `EncabezadoDelEquipo` suma `mientrasCarga: "espacio" | "respaldo"` (por defecto «espacio», el de siempre).
- **El contrato de diseño suma `ajustesDe`** (`bloque` y `marca`) **y `conEscena`** (la hamburguesa del encabezado:
  tema, entrada y versiones). El encabezado lee `CON_ESCENA`. Así el front deja de escribirlos a mano.
- Tope: `piezas-pagina` 5,8.

## 0.27.2 (29-11-2026)

- **`Pagina` suma `atributosBloque(tipo)`** (pedido del front): atributos sueltos para cada bloque, como `data-soporte="pagina.<tipo>"` del botón «Soporte» del panel. Llegan también a los que `Pagina` arma sola (`registro`, `envivo`), que no reciben nada del front. Lo que trae `bloques[tipo]` manda sobre ellos.

## 0.27.1 (29-11-2026)

- **El por defecto del diseño trae cada tipo del catálogo** (pedido del backend: su `normalizarDiseno` suma al final los tipos que faltan y su por defecto tiene que ser el del contrato). Al final de `porDefecto.bloques`: `envivo` «video», `registro` «beneficios» **oculto** (decisión de Aquiles: ninguna página con «Mi cuenta» muestra «Únete» sin que el dueño lo prenda) y `directorio` «tarjetas». Los otros dos no dibujan nada sin datos.
- Una prueba exige que cada tipo esté en el por defecto con su primera versión.

## 0.27.0 (29-11-2026)

Cierre de «Un solo motor» (fase 5, el Estudio): el front y el Estudio leen todo de motion-kit, sin copias (plan:
`docs/superpowers/plans/2026-11-29-cierre-unificacion.md`).

- **Contrato nuevo, `contrato/nombres-motionkit.json`** (fuente: `src/diseno/nombres.ts`): el nombre de cada bloque, una
  frase por versión (76, sin huecos), el nombre de cada valor de ajuste (68), la marca, las listas del encabezado del
  equipo, los relatos, las figuras y las reglas sueltas (`maxConAjuste: 3`). Transcrito de lo que el front escribía a
  mano (`EditorDiseno.tsx`, `estudio/nombres.ts`, `PaginaEstudio.tsx`). Un tipo de dato obliga a nombrar cada versión
  nueva. Lo lista `indice.json`.
- **El contrato del encabezado suma `formulario` y `grupos`:** cada campo de la receta con su grupo, su nombre, su tipo
  y su lista o tope. El Estudio puede ofrecer las 15 listas y todos los campos.
- **Detalles de las revisiones:**
  - artículo: sin pie doble, flecha escondida para el lector, párrafos con `\r\n`, datos raros sin romper;
  - directorio y registro sin datos o con tarjetas raras sin romper;
  - en vivo: solo urls http(s) en los botones, la cuenta deja de contar en cero y no se anuncia dos veces;
  - el check del plan con el color sobre el acento;
  - el taller valida tema y paleta.

## 0.26.0 (29-11-2026)

Bloques sueltos, para cualquier página: local, influencer, podcast o streamer (plan:
`docs/superpowers/plans/2026-11-29-bloques-sueltos.md`).

- **Bloque nuevo `registro`** («Únete», versión `beneficios`): invita a crear una cuenta, con hasta 4 beneficios que
  salen de los bloques de la página (sellos, agenda, pedidos, eventos, sorteos, encuestas, clases) y «Crear mi cuenta».
  `Pagina` lo arma sola con `enlaces.cuenta`: sin datos del front.
- **Bloque nuevo `directorio`** (versión `tarjetas`): tarjetas con imagen, título, descripción y enlace (http(s); los de
  afuera en otra pestaña), hasta 24. Necesita que el backend guarde las tarjetas.
- **Entrada nueva, `motion-kit/articulo`:** `Articulo`, la entrada de una novedad para su página interna: título,
  fecha, resumen, portada y los bloques que el backend ya guarda (texto, imagen con pie, video de YouTube sin cookies y
  perezoso). Un bloque raro se salta. Vitrina `#armazon?articulo`, parte `articulo` de `verificar-armazon`.
- Contrato: tipos `registro: ["beneficios"]` y `directorio: ["tarjetas"]`, al final.
- Topes: `bloques` 4,7; `bloques-todos` 66,4; `articulo` 2,6; cinta sola 7,9.

## 0.25.0 (29-11-2026)

Temas propios: los temas de página creados en el Estudio (plan: `docs/superpowers/plans/2026-11-29-temas-propios.md`).

- **Entrada nueva, `motion-kit/temas-propios`:** `validarTemaPropio(dato)` revisa lo que guarda el backend y lo arma
  como un `Tema` (para `Pagina`, en `estilo.tema`); `catalogoPropio()` dice qué se puede elegir.
  - Un tema propio parte de un tema de página de la casa (su base) y cambia los 7 colores (con contraste AA revisado),
    la letra de los títulos (catálogo cerrado, con su archivo de Google), su peso, mayúsculas y espaciado, el radio de
    botones y tarjetas, y la capa del encabezado (o «ninguna»). Hereda el resto de su base.
  - El id empieza con `propio-`: nunca choca con un tema de la casa.
- **El contrato de temas** suma el catálogo (`propio`), para que el backend valide y el Estudio ofrezca lo mismo.
- **La página:** `data-tema` lleva la base (hereda su titileo, brillo o escena), `data-mk-tema` el id propio, y el
  encabezado usa la capa elegida (`capa` nuevo en `BloqueEncabezado`). `Tema` suma `base?` y `capa?`.
- El taller trae un tema propio de muestra («Propio: café tostado»).

## 0.24.0 (29-11-2026)

Membresía (plan: `docs/superpowers/plans/2026-11-29-membresia.md`).

- `precios` **«plan»**: cada ítem de una lista completa (formato «lista») es un plan de membresía, como el de Ni Tan
  Mal: el nombre, el precio grande con su período (`$4.990 / mes`), los beneficios con un check (la descripción, uno
  por línea; también separan `·` y `;`) y «Elegir», que va a la página de la lista. El recomendado (la estrella) se
  marca y el agotado dice «Sin cupos». Sin datos nuevos del backend: el front pasa `completa`, como en «cartel».
- Topes: precios 13,7; `bloques-todos` 63,5.

## 0.23.0 (29-11-2026)

«En vivo»: la página dice cuándo el negocio transmite (diseño `docs/superpowers/specs/2026-11-29-en-vivo-design.md`).

- **`encabezado` «directo»:** en vivo, la píldora «EN VIVO» con su punto que late, el título y «Ver en vivo»; con una
  próxima transmisión, su título y la cuenta regresiva; sin nada, como «centrado».
- **Bloque nuevo `envivo`** (versión `video`): el video incrustado (YouTube sin cookies, Twitch o Kick; carga perezosa,
  sin reproducir solo, sin chat) y «Abrir en…»; o la tarjeta de la próxima con su cuenta. Sin nada, no se dibuja.
- **La marca «En vivo»** en los enlaces de la red que transmite («botones», «marquesina» y «redes»).
- **`Pagina`** reparte `negocio.envivo` y `negocio.proxima`; reloj inyectable (`ahora`). `CuentaRegresiva`,
  `PildoraVivo` y lo puro (`restante`, `textoRestante`, `incrustable`) salen de `motion-kit/bloques-todos`.
- **Contrato:** tipo nuevo `envivo: ["video"]` y `directo` al final de `encabezado` (sin cambiar su versión).
- Topes: `bloques` 4,4; `bloques-todos` 62,6; enlaces 10,5; encabezado 15,6; `BloqueEnVivo` solo 9,2.

## 0.22.0 (29-11-2026)

Dos pedidos del front.

- **`destacadosDe` vive solo** (`src/bloques/carta/destacados.ts`) y sale también de `motion-kit/armazon`. La página
  principal arma «lo más pedido» sin arrastrar el componente `LoMasPedido`, que sigue bajando aparte (~3,9 KB menos al
  cargar en el front). `motion-kit/carta` lo sigue exportando.
- **`cargarLetra` sale de `motion-kit/armazon-interna` y `motion-kit/armazon`:** es el mismo cargador que usa
  `TemaArmazon`, así una letra se pide una sola vez.
- **Limpieza** (lo que dejaron las revisiones de v0.19.0 a v0.21.0):
  - en el teléfono, con menú, «Mi cuenta» va dentro del menú: el nombre del negocio ya no se corta a una letra;
  - en una página interna corta, el pie queda abajo;
  - el ícono de cada red se mezcla con el color del texto (Kick, WhatsApp y Spotify se ven);
  - «redes» con 1 o 3 enlaces queda centrada;
  - en el cartel, una celda vacía dice «—», los datos incompletos no rompen y las listas quedan en su orden;
  - un texto que llega como `undefined` deja el de siempre (`conTextos`).

## 0.21.0 (29-11-2026)

Versiones nuevas, tanda 2 (plan: `docs/superpowers/plans/2026-11-29-versiones-tanda-2.md`).

- `precios` **«cartel»**: cada lista completa como un cartel de imprenta (de cba): tabla de celdas sueltas o grupos
  con banderín, con el trío de su ícono y su animación. `ResumenLista` suma `completa?` (la lista entera).
- `encabezado` **«reserva»**: un botón por calendario de la agenda, hasta 3. `Pagina` los arma sola con
  `bloques.agenda`; suelto, `DatosEncabezado.calendarios`.
- El ejemplo de precios trae dos listas completas (para la vitrina y la vista de ejemplo).
- Topes: precios 12,7; encabezado 14,3; `bloques-todos` 58,7.

## 0.20.0 (29-11-2026)

Las primeras versiones nuevas de bloques y el taller (plan: `docs/superpowers/plans/2026-11-29-versiones-tanda-1.md`).

- **Versiones nuevas** (al final de cada lista del contrato; la versión del contrato no cambia):
  - `enlaces` **«marquesina»**: una banda de píldoras con el color de cada red que corre sola. Se para con el cursor,
    con el foco o con «Pausar», y con movimiento reducido no corre.
  - `enlaces` **«redes»**: una grilla de tarjetas con el ícono de la red sobre su color.
  - `eventos` **«riel»**: una agenda con las fechas en columna y un riel, hasta 6.
  - `eventos` **«destacado»**: la próxima en grande y hasta 3 más en filas.
  - `encabezado` **«neon»**: el logo (o el nombre) es un letrero que enciende titilando.
- **`EventoProximo` suma `descripcion` y `lugar`** (opcionales; «riel» y «destacado» los muestran).
- **Sin logos de marcas:** `src/bloques/redes.ts` trae el nombre, el color y el tipo de cada red; cinco íconos genéricos
  nuevos.
- **Cada bloque pesa ~1,3 KB menos:** dejó de llevar los íconos que no usa (`NOMBRES_ICONOS` marcado como puro).
- **El taller de bloques** (`#taller`, solo la demo): la página entera con una barra para cambiar cómo se ve cada bloque.
- Topes: `bloques` 4,0; `bloques-todos` 55,1; enlaces 9,9; encabezado 13,7; el buzón vuelve a 9,2.

## 0.19.0 (28-11-2026)

Los tres pedidos del front sobre el armazón (plan: `docs/superpowers/plans/2026-11-28-armazon-pedidos-front.md`).

- **Entrada nueva, `motion-kit/armazon-interna`:** lo de alrededor de una página interna, para que el front deje su
  barra, su pie y su tema viejos.
  - `PaginaInterna({ estilo, barra?, pie?, pantallaCompleta?, … })` junta el tema, la barra, lo propio y el pie.
  - `TemaArmazon`, `BarraPagina` y `SelloPagina` también van sueltos.
  - Pesa 5,7 KB al cargar. Comparte su pedazo con `motion-kit/armazon`: la pública y las internas no lo bajan dos veces.
  - No trae la página, los bloques, el contrato ni el CSS del marco.
- **`atributosEncabezado`** en `Pagina`, como `atributosBarra`: el `data-soporte` del panel llega a la portada, también
  cuando es el encabezado del equipo.
- **Para las pruebas del front:** `motion-kit/armazon` exporta `CargarRelatosArmazon`, `CargarEncabezadoArmazon`
  (nuevo) y `ESPERA_RELATOS_MS`.
- **`motion-kit/armazon` baja de 18,2 a 15,3 KB al cargar:** los colores comunes van en su archivo
  (`src/bloques/colores.ts`) y el CSS del marco ya no viaja con la página: baja con el primer bloque.
- Tope de `BloqueBuzon` solo: 9,2 → 9,3 (16 bytes del archivo de colores).

## 0.18.0 (28-11-2026)

El armazón de la página: con esto, la página pública entera sale de motion-kit (diseño:
`docs/superpowers/specs/2026-11-28-armazon-pagina-design.md`).

- **Entrada nueva, `motion-kit/armazon`:**
  - `Pagina({ diseno, estilo, negocio, bloques, enlaces, destacados?, sello?, … })` arma la página entera: el tema, avisos,
    la barra, el encabezado con sus botones y su banda, «lo más pedido», los bloques en filas, el pie y el botón fijo
    del teléfono;
  - con receta del equipo, el encabezado del equipo, y con relatos, los relatos, los dos cargados aparte;
  - la pausa de lo que no está en pantalla.
  - **`precargarPagina(diseno)`** deja todo listo antes del primer dibujo y nunca rechaza.
  - **El front solo trae los datos:** el diseño guardado, el tema y la paleta resueltos de su contrato, los datos del
    negocio y de cada bloque, y las URL.
- **Responsiva:** todo mide el ancho de la página. Bajo 40rem, la barra lleva **un menú que se abre** con las secciones
  (es nuevo), los bloques «junto» se apilan y el botón fijo queda abajo.
- **Se ve igual que la página del front,** comparada por partes (la barra, cada bloque y el pie) en una muestra de 6
  diseños de dev con temas y bloques distintos. Los 29 diseños pasan por la vitrina (sin desbordes, 44 px y AA).
- **Como el front, aunque el diseño venga raro:** el encabezado sale siempre y primero, un tipo repetido sale una vez y
  una entrada `undefined` en `bloques` no se dibuja. Con `pantallaCompleta`, la página llena la pantalla.
- **`precargarPagina(diseno, { bloques, negocio })`** baja solo los bloques que se van a dibujar.
- **`atributosBarra` y `atributosPie`:** los atributos de soporte del panel llegan a la barra y al pie.
- **El contrato de diseño trae la carta según el look** (`carta`: estilos, `sinFotos`, `conFotos`), para que el
  backend arme la carta acorde al tema al crear una página.
- **Diferencias a propósito:**
  - el menú del teléfono;
  - 44 px de toque en la barra, el pie y su correo;
  - el pie deja el espacio del botón fijo (en el front, el botón lo tapaba);
  - **el acento como color de texto:** si el acento de la paleta no llega a AA sobre el fondo o la superficie, los
    textos en acento (etiquetas, «Ver todos», cupos, precios) van en el color del texto (`--mk-acento-texto`). En las
    paletas que cumplen no cambia nada.
- **Las piezas, también sueltas:** `TemaArmazon` (con `variablesArmazon`), `BarraPagina`, `SelloPagina`, `BotonFijo` y
  la composición pura (`bloquesVisibles`, `franjaDe`, `filasDe`, `datosBarra`…).
- **`enlacesDeContacto` y `esLinkResenaGoogle`** pasan a módulos chicos: el armazón no trae los bloques de contacto ni
  de ubicación al cargar.
- **La vitrina `#armazon`** tiene los 29 diseños, más los casos largo y vacío y uno con relato. Su prueba es
  `verificar-armazon`.
- **Peso:** una página entera pesa 16,4 KB al cargar, sin los bloques, que bajan aparte. Tope de `armazon`: 18,3.

## 0.17.0 (28-11-2026)

La carta de precios en motion-kit y `variablesDe` para el front.

- **Entrada nueva `motion-kit/carta`:** la carta de cada lista de precios (la página `/precios/<lista>` y la vista del
  editor del panel). No es un bloque.
  - **Piezas:** `PreciosLista` (clásica, tabla y lista), `CartaConEstilo` (fotos, fila, revista, carrusel, pizarra y el
    libro con `LibroQueSeAbre`), `FichaProducto` y `LoMasPedido` con `destacadosDe`.
  - **Sin Chakra ni `lucide-react`.**
  - **La letra de la pizarra** se pide con `alNecesitarLetra` (por defecto, `cargarLetra` de motion-kit).
  - **Se ve igual:** 14 casos (6 estilos, la tabla, el caso largo y la animada) con 0 % de diferencia contra el front en
    clásico 1280, 768 y 390, neón 1280 y rústico.
- **Diferencias a propósito:**
  - los platos tocables y los botones de la ficha miden 44 px, sin mover nada;
  - las palabras largas se cortan;
  - la estrella de la pizarra se lee como «recomendado».
- **Arreglo:** `CartaConEstilo` se partió en `Libro` y `CartaTocable`. En el front, el libro volvía antes de los hooks y
  rompía su orden si cambiaba el estilo.
- **Entrada nueva `motion-kit/variables`:** `variablesDe(tema, { para, paleta, oscuro })` arma las `--mk-*` con los
  objetos del contrato que ya tiene quien la usa, sin los datos de motion-kit (0,9 KB).
  - Por defecto corta todo lo que una pieza puede heredar: las del tema, las de detalle y las del panel (`--mk-bien`,
    `--mk-mal`, `--mk-aviso`, `--mk-estado-*`, `--mk-campo-*`).
  - `variablesDeTema` la usa por dentro y da lo mismo que antes.
- **Esquinas:** los íconos de precios, el cerrar del aviso y el punto de pedidos siguen a las esquinas del tema, como en
  el front.
- **La vitrina `#carta-precios`** y la parte `carta` de `verificar-bloques`.
- **Arreglos de la revisión final (Opus):**
  - **`precargarBloques` nunca rechaza:** devuelve los tipos que no bajaron.
  - **`Bloque`:** avisa en la consola si un bloque no baja, y un bloque que falla al dibujarse no tumba la página
    (`SiFalla`; caso `#bloques?roto` en la vitrina).
  - **Tipos del prototipo:** `toString` o `constructor` ya no hacen lanzar al cargador.
  - **Sobre la franja de acento:**
    - el texto suave pasa del 78 al 95 % (`MarcoBloque`): en rock y en la paleta bosque no llegaba a AA;
    - los cupos de clases y la marca del calendario van en el color sobre el acento.
  - **El aviso:**
    - de ejemplo, no avisa al cerrarse;
    - su «Ver más» se valida como en el front.
  - **La licencia ISC de lucide** queda en `THIRD_PARTY_LICENSES.md`, que ahora viaja con el paquete.
- **Topes:** `carta` 14,4, `variables` 1,2, `temas` 8,4 y `bloques-todos` 51.

## 0.16.0 (28-11-2026)

Los bloques de la página en motion-kit, tanda 6: el encabezado. Con esto, los 22 bloques salen de `motion-kit/bloques`.

- **`encabezado`,** la portada, en sus 9 composiciones: centrado, editorial, partido, tarjeta, gigante, banda, foto, logo
  y mínimo. Lleva el nombre con `LetrasTitulo` y hasta dos botones.
  - Recibe `tema`: pone su capa detrás y el brillo en «clásico».
  - Recibe `alEditarDescripcion`: en el editor del panel, la descripción se escribe tocándola.
  - Recibe la franja de datos de «banda» en `datos.banda`.
  - **Se ve igual:** 756 casos (con las 9 letras), bajo el 0,5 % en clásico (1280 y 390 px), rock y andino.
- **`CapaTema`,** la capa de efectos de los 11 temas con capa, y **`EscenaHamburguesa`.**
  - Las capas del front que animaban `background-position` (rock, andino, peruano) o `stroke-dashoffset` (mano, deco)
    ahora mueven el elemento entero con `translate`, `scale` u `opacity`. Quietas se ven igual.
  - Rock lleva una capa quieta aparte para el movimiento reducido.
- **Títulos y temas:** las reglas de los títulos de los bloques usan `:where(h1|h2|h3)`, así el peso, el espaciado y las
  mayúsculas que pone el tema mandan igual que en el front (en rock, «mínimo» salía con un grueso inventado).
- **Diferencias a propósito, sobre la franja de acento:**
  - los dos botones se leen (en el front, el de contorno no se veía);
  - en «tarjeta», el nombre y la tarjeta se leen (en el front, blanco sobre blanco).
- **Tabla de nombres:** `--mk-esquina` y `--mk-esquina-redonda` (en el front, las `--chakra-radii-*` que pone el tema).
- **Topes:** encabezado 13,2, `bloques` 3,7 y `bloques-todos` 48,6.

## 0.15.0 (28-11-2026)

Los bloques de la página en motion-kit, tanda 5: precios.

- **`precios`** con sus 9 versiones: botón, tarjetas, lista, mosaico, pestañas, carta, destacada, íconos y viva.
  - Lleva a cada lista con `enlaces.lista(id)` y al índice con `enlaces.precios`.
  - **Se ve igual:** comparado contra el front en las 9 versiones, porque las 6 que `casos.tsx` no trae se dibujaron
    aparte con los mismos datos.
  - Con las tandas anteriores son 1368 casos: bajo el 0,5 % en 1280 y en 390 px (clásico), salvo las diferencias a
    propósito.
- **La carta completa de cada lista** (`PreciosLista`, `CartaEstilos`, `FichaProducto`) y **`LoMasPedido`** no son
  parte del bloque: son la página `/precios/<lista>` y el editor del panel. Van en una tanda aparte.
- **Diferencias a propósito:**
  - sobre la franja de acento, las pestañas y el «Ver» de la carta van en el color sobre el acento;
  - el nombre de una lista larga en «carta» se corta en vez de salirse de lado;
  - los enlaces del índice de «viva» y los renglones de «carta» miden 44 px de toque, sin mover nada.
- **Topes:** precios 11 y `bloques-todos` 40,6.

## 0.14.0 (28-11-2026)

Los bloques de la página en motion-kit, tanda 4 de 6.

- **Bloques:** `resenas` (con `Estrellas`), `avisos`, `contacto` y `secciones` (preguntas, equipo, pasos y texto), con
  todas sus versiones de hoy.
  - **Se ven igual:** 1200 casos de las tandas 1 a 4 quedan bajo el 0,5 % en 1280 y 390 px.
  - **Avisos** va sin marco (es su propio `<aside>`):
    - recuerda que se cerró mientras dure la visita;
    - entre visitas lo recuerda quien lo usa, con `alCerrar(avisoId)`;
    - el enlace llega armado en `enlaces.verMas`.
- **`Icono`** suma `relleno` (la estrella llena) y **`BotonBloque`**, `className`.
- **Diferencias a propósito:**
  - «Ver más» del aviso mide 44 px de toque, también en `AvisoQueSeDespliega` de `motion-kit/momentos`;
  - el botón de cerrar el aviso mide 44 px;
  - el cargo del equipo y el texto de los pasos se leen sobre la franja de acento;
  - la versión «viva» del aviso no repite el id `avisos`.
- **`verificar-bloques`** revisa cualquier `[data-bloque]`, no solo `section`: así cubre el aviso.
- **Topes:**
  - reseñas 10,1, avisos 4,2, contacto 10 y secciones 10,1;
  - `bloques` 3,3 y `bloques-todos` 37,9.

## 0.13.0 (28-11-2026)

Los bloques de la página en motion-kit, tanda 3 de 6.

- **Bloques:** `galeria` (con `ParAntesDespues` y `paresDe`), `agenda`, `pedidos`, `calendario`, `ubicacion` (con
  `BotonResenaGoogle`) y `clases`, con todas sus versiones de hoy.
  - **Se ven igual:** 1008 casos de las tandas 1 a 3 quedan bajo el 0,5 % en 1280 y 390 px. En «rústico», los que pasan el
    umbral son las diferencias a propósito.
  - **Los enlaces que dependen de un id** van como función: `enlaces.calendario(id)` en agenda.
- **`BotonBloque`** suma `invertirEnAcento`: sobre la franja de acento va en el color sobre el acento, como el del
  calendario.
- **Diferencias a propósito:**
  - el enlace de la dirección en ubicación mide 44 px de toque, sin mover nada;
  - en la franja de acento, la etiqueta y la rayita del encabezado se ven (en «rústico» eso pasa el 0,5 % en los bloques
    chicos).
- **`LoMasPedido`** no es parte del bloque de pedidos: es una franja aparte que lee las listas de precios. Va en la tanda
  5, con precios.
- **Topes:**
  - galería 8,7, agenda 9,8, pedidos 9,9, calendario 10,2, ubicación 10,1 y clases 10,2;
  - `bloques` 2,9 y `bloques-todos` 30,9.

## 0.12.0 (28-11-2026)

Los bloques de la página en motion-kit, tanda 2 de 6.

- **Bloques:** `episodios`, `sellos` (con `TarjetaSellos`), `eventos`, `novedades` y `sorteos`, con todas sus versiones de
  hoy y los datos por props.
  - **Se ven igual:** 576 casos de las tandas 1 y 2 quedan bajo el 0,5 % en 1280 y 390 px, comparados contra la fase 4
    terminada del front.
  - **Los enlaces de cada entrada de novedades** van como función: `enlaces.entrada(id)`.
- **Piezas comunes nuevas:**
  - `VerTodos`: el enlace de texto al pie, con 44 px de toque sin mover nada;
  - `fechas`: `etiquetaFechaHora`, `fechaCorta`, `duracionLegible`, `cupos`, `textoGanador` y las de calendario.
- **Diferencias a propósito:**
  - «Ver todos» y «Ver todas» miden 44 px de toque (en el front, 24);
  - sobre la franja de acento, esos enlaces y «Ver mi tarjeta» van en el color sobre el acento (en el front, acento sobre
    acento);
  - una fecha de calendario sola («2026-11-20») sale con su día: en el front salía el anterior. El front ya lo arregló.
- **Topes:**
  - episodios 8,4, sellos 10, eventos 9,6, novedades 8,5 y sorteos 9,6;
  - `bloques` 2,2 (por las muestras; una página que solo usa `Bloque` las descarta) y `bloques-todos` 21,2.

## 0.11.0 (28-11-2026)

Los bloques de la página pasan a motion-kit (diseño: `docs/superpowers/specs/2026-11-28-bloques-en-motion-kit-design.md`).
Tanda 1 de 6.

- **Entrada nueva, `motion-kit/bloques`:**
  - `Bloque({ tipo, … })` baja cada bloque aparte con `import()`, así una página trae solo los suyos;
  - `precargarBloques(tipos)` los deja listos antes del primer dibujo, para que la página no se arme a saltos;
  - también trae `cargarBloque`, `CargarMomentosBloques` (lo cambian las pruebas), `EJEMPLOS` (los datos de muestra) y
    los tipos de cada bloque.
- **`motion-kit/bloques-todos`:** cada bloque por su nombre, más `EncabezadoSeccion`, `BotonBloque`, `MarcaEjemplo` y
  los íconos.
- **Bloques de esta tanda:** `cotizaciones`, `buzon`, `encuestas`, `cinta` y `enlaces`, con todas sus versiones de hoy.
  - Se rehicieron sin Chakra ni `lucide-react`. Reciben `datos`, `enlaces` (las URL ya armadas) y `textos` (los de hoy,
    por defecto). Una versión desconocida cae a la primera.
  - Se ven igual que en el front: 288 casos bajo el 0,5 % en 1280 y 390 px, en «clásico», «neón» y «rústico».
- **Íconos:** los 22 que usan los bloques, con los trazos de lucide (licencia ISC), cada uno en su constante.
- **Diferencia a propósito:** en la franja de acento, la etiqueta y la rayita del encabezado de cada sección van en el
  color sobre el acento. En el front quedaban del color del acento y no se veían.
- **La vitrina `#bloques`** y su prueba, `verificar-bloques`:
  - revisa sin errores, nada que se corra de lado en 390 px, 44 px, AA en el texto de enlaces y botones, y nada sin fin
    con movimiento reducido;
  - con `?disenos`, dibuja los 29 diseños de dev.
- **Topes:**
  - `bloques` 1,7 KB y `bloques-todos` 13,7;
  - cada bloque solo, con el marco: cotizaciones 9,3, buzón 9,2, encuestas 9,4, cinta 7,6 y enlaces 7,8;
  - `pagina` 22,7 y `marco` 6,3 (+0,1-0,2 por el pedazo que comparten con los bloques).

## 0.10.1 (28-11-2026)

Tanda de menores (grupo 1: lo que se ve), anotados en los registros de las fases de «Un solo motor». El contrato de
temas cambia sus colores en cuatro temas del panel (solo valores; ningún id).

- **Contraste (AA) en los 14 temas del panel**, con una prueba que los recorre todos:
  - el texto sobre el acento (la sección elegida, los botones de acento) pasa a `#111111` en «pastel» (4,09 → 4,62),
    «calma» (3,98 → 4,75) y «patitas» (3,17 → 5,95);
  - la tinta sobre el cartel de «cancha» pasa a la del tema, `#0c1a33` (3,45 → 5,02).
- **`IconoCaja` y `BotonPanel`:** sin `--mk-sobre-sol`, usan la tinta del tema (`--mk-texto`) y no un azul marino fijo.
- **`Campo`:**
  - el «!» del error va en el color de la superficie, y se distingue de su círculo rojo (3:1) en los 14 temas;
  - al pasar el mouse sobre un campo con error, el borde sigue rojo.
- **`SubirImagen`:** Cambiar y Quitar llevan `data-mk-adorno="boton"` y toman la firma del tema.
- **`Confirmar`:** si «Sí» tiene el foco y se deshabilita, el foco pasa a «No» y no cae a la página.
- **`BarraLateral`:** contraída, la elegida no lleva relleno extra (en «barbería», el ícono se recortaba).
- **`PrecioQueRueda`:** la cifra que rueda ya no se recorta de lado (solo en vertical).
- **`Globo`:** la cola mide lo mismo con cualquier trazo (de 1 a 4 px) y queda alineada con el borde.
- **`MarcoBloque`:** sobre una foto o un dibujo, el efecto «letras» entra solo (aparece y se desliza), sin el rectángulo
  del color de la franja.
- **`PrecioQueRueda`, respaldo:** `overflow:hidden` antes del recorte nuevo, para que en un navegador viejo (Safari < 16)
  la tira no quede a la vista entera.
- **`BarraLateral` y `SubirImagen`:** la misma tinta de respaldo que `IconoCaja` y `BotonPanel`. Contraída, el poste de
  «barbería» ya no tapa el ícono.
- **Los diseños guardados de dev** (29, del backend, `93ba3b9`) están en `pruebas/casos-diseno/`: cumplen el contrato de
  diseño y la vitrina `#marco` los dibuja sin errores ni desbordes. La última prueba saltada ya corre.
- **Topes:** `motion-kit` 109 KB; `motion-kit/marco { MarcoBloque, LetrasTitulo }` 7,2.

## 0.10.0 (28-11-2026)

Fase 4 de «Un solo motor»: **el catálogo de página**. El diseño de la página (bloques, versiones, ajustes, fijos y lo
de por defecto) y el marco de cada bloque pasan del backend y del front de La Mente a motion-kit.

- **Contrato nuevo, `contrato/diseno-motionkit.json`** (versión 1, en `indice.json`).
  - Tiene la misma forma que el `diseno.json` del backend, y una prueba exige que sean iguales clave por clave, salvo
    el comentario y la versión.
  - Las paletas, los temas y las mezclas salen del catálogo de temas.
  - La fuente es `src/diseno/datos.ts`, importado una vez del backend. `npm run diseno` revisa en las dos direcciones
    que sigan dando lo mismo.
- **`src/diseno`**: el catálogo (`BLOQUES`, `AJUSTES`, `FIJOS`, `POR_DEFECTO`), sus tipos y `valorDe`. `valorDe` deja
  pasar un ajuste del catálogo e ignora lo demás, así un diseño guardado nunca se rompe.
- **`MarcoBloque`** (en `motion-kit/marco`, entrada nueva y liviana, y en `motion-kit/pagina`): el `Marco` del front
  sin Chakra.
  - Dibuja la franja (fondo, superficie, acento, y foto con velo, que sin portada queda fondo) y los colores de sobre
    el acento.
  - También el corte, los 6 dibujos, el aire y el espacio, el ancho, el alto, la alineación y la entrada suave al
    llegar a la pantalla.
  - Los efectos (destellos, barrido, aurora, rayos y foco) van en una capa que se baja aparte (`EfectoMarco`).
    Letras, flotar, parallax y las tarjetas se aplican con CSS.
  - Lee `--mk-*` con respaldo `--lm-*`.
- **`LetrasTitulo`**: el título con las letras del bloque (suben, máquina, onda, brillo, neón, falla, contorno, sombra,
  degradado). Trae sus reglas, así que un bloque sin letras no las carga.
- **Cambios a propósito:**
  - el efecto «letras» ya no anima `clip-path`: una capa del color de la franja se desliza con `transform`;
  - con movimiento reducido, todo queda quieto y visible, y las tarjetas con «inclinación» no giran;
  - sobre una franja de acento, la palabra en acento del título va en el color de sobre el acento.
- **Demo:** la vitrina `#marco` (un bloque por cada valor de cada ajuste, una paleta oscura de acento claro, valores
  que no existen y los diseños de dev cuando lleguen). Prueba nueva: `verificar-marco`.
- **Pesos:**
  - `motion-kit/marco`: 5,7 de 6 KB. El marco solo pesa 5,4 KB y con las letras 6,8; los efectos van aparte.
  - `motion-kit/pagina`: 22,5 KB, antes 17.
  - `motion-kit`: 108,5 KB, antes 105.
- **Tabla de nombres:** 28 alias `--lmt-*` que el front borró en su fase 3 quedan marcados.

## 0.9.2 (28-11-2026)

Dos pedidos del front de La Mente para terminar su fase 3, con unos 170 controles que `Campo` no cubría. Ningún contrato
cambia.

- **El control suelto:** `useEstilosControl()` (en `motion-kit/interfaz` y `motion-kit`) y la clase `.mk-control`. Es
  para un `input`, `textarea` o `select` sin etiqueta visible, con su `aria-label`, dentro de una fila (un precio, una
  hora). Se ve y se comporta como el de un `Campo`: se marca al pasar, se levanta con el foco, punteado si está
  deshabilitado y rojo con `aria-invalid`. Una casilla suelta con `.mk-control` toma el acento. Solo trae el CSS de
  `Campo`. **Obligatorio:** un nombre accesible (`aria-label`, `aria-labelledby` o un `<label>`). Con error, el mensaje
  va enlazado con `aria-describedby`, porque el color solo no basta.
- **`Campo` con `id`:** un id propio (único en la página) para el control, para enfocarlo desde afuera con
  `getElementById`. La ayuda y el error usan `<id>-ayuda` y `<id>-error`. Vacío, usa uno único.

## 0.9.1 (28-11-2026)

Dos pedidos del front de La Mente, mientras pasa su panel a las piezas de la v0.9.0. Ningún contrato cambia.

- **`useEstilosBotonPanel()`** (en `motion-kit/interfaz` y `motion-kit`): carga los estilos de `BotonPanel` sin
  montar uno. Sirve para lo que se ve como botón sin ser un `button`, como un enlace, una etiqueta con su casilla o el
  botón de `Copiar`. Se les pone `className="mk-bp"`, `data-tamano` (y `data-tono`) y `data-mk-adorno="boton"`. Solo
  trae el CSS del botón. Para eso, `BotonPanel` ahora:
  - quita el subrayado de un enlace;
  - con `aria-disabled="true"` se ve deshabilitado y no reacciona al mouse;
  - en una etiqueta que envuelve su casilla, muestra el foco de la casilla.
- **`Seccion` con `nivel`** (`2` por defecto, o `3`): el título va en `h2` o en `h3`, con la misma marca y la misma
  letra. Es para una sección dentro de otra (los packs del panel).

## 0.9.0 (28-11-2026)

Fase 3 de «Un solo motor»: **las piezas del panel**. Lo que el front de La Mente tenía en `Modulo.tsx`, `modulo.css`,
`temaPanel.css` y `barraLateral.css` pasa a `motion-kit/interfaz`. El inventario, pieza por pieza, está en
`docs/un-solo-motor/piezas-del-panel.md`. El contrato de temas suma una línea: el rojo de «noche».

- **Piezas nuevas en `motion-kit/interfaz`.** Leen el tema (`--mk-*`, con los valores de «lamente» de respaldo) y se
  marcan para la firma (`data-mk-adorno`):
  - `IconoCaja`;
  - `BotonPanel` (grande o chico; tono principal o peligro);
  - `Pastilla` (verde, gris, naranjo, morado o rojo; AA en los 14 temas del panel; su texto lee `--mk-estado-texto`);
  - `CabezaSeccion`;
  - `GrillaTarjetas`;
  - `TarjetaFila`;
  - `Seccion` (en `motion-kit` se llama `SeccionPanel`);
  - `Selector`;
  - `BarraLateral`: grupos con su color, la elegida con `aria-current`, flechas, Inicio y Fin; contraída, solo íconos
    con su nombre; insignia de novedad, nombre corto, textos al pasar (abierta y contraída) y atributos por sección;
    atributos del botón de contraer (`propsContraer`). Se ve como la barra del front (10 partes comparadas).
  Con «lamente», se ven como las del front: borde, esquina, sombra, colores, letra y relleno comparados contra su guía.
- **Las conductas del panel, en las piezas que ya existían:**
  - `SubirImagen`:
    - rayas, se levanta al pasar y el ícono se inclina;
    - al arrastrar se agranda y el ícono salta;
    - mientras sube, una franja de luz la cruza, y la foto entra revelándose;
    - Cambiar y Quitar como botón chico.
  - `ListaViva`: el destello es un marco de cartel y tinta que late dos veces.
  - `Campo`:
    - se marca al pasar y se levanta con el foco;
    - deshabilitado, punteado;
    - el error con su «!»;
    - las casillas en el color del acento.
  Lo que el front animaba en sombra o fondo ahora cambia al instante. El barrido y el revelado se rehicieron con
  `transform` y `opacity`.
- **Temas:**
  - «noche» trae su rojo (`#ff7a7a`). El de respaldo no se leía sobre su superficie (2,71); ahora da 7,05.
  - El «al pasar» de «taller» también calza con `BarraLateral`.
  - `npm run temas` revisa que el front no vuelva a declarar temas y que tenga su copia del contrato.
- **Demo:**
  - `#temas` es la guía completa: todas las piezas, con los 14 temas del panel y los 12 de la página. Era la guía del
    front, que en `#guia` queda como historial.
  - `#panel` usa `BarraLateral`.
  - `#panel-piezas` muestra las piezas nuevas.
- **Pesos:**
  - Topes nuevos: `BotonPanel` 1,5 KB; `IconoCaja` y `Pastilla` 1,5; `TarjetaFila` 2,5; `CabezaSeccion`, `Seccion`,
    `GrillaTarjetas` y `Selector` 3,1; `BarraLateral` 3. La entrada `interfaz` queda en 26,3 de 28 KB.
  - Topes subidos por las conductas, con el OK de Aquiles: `SubirImagen` 4,8 KB y `Campo` 2,1 KB.

## 0.8.0 (28-11-2026)

Fase 2 de «Un solo motor»: **los temas como datos**. Una entrada nueva, `motion-kit/temas`, y un contrato nuevo,
`contrato/temas-motionkit.json` (versión 1). Ningún otro contrato cambia.

- **El catálogo:** 12 paletas, 25 temas y 24 mezclas.
  - Los temas son los 12 de la página y los 14 del panel; `rock` está en los dos lados, con su versión del panel aparte.
  - Se importaron del front de La Mente (`scripts/temas-del-front.mjs`). Desde ahora la fuente es motion-kit.
  - `npm run temas` revisa que el catálogo dé lo mismo que el CSS del front, hasta que el front borre el suyo.
- **Aplicar un tema:** `variablesDeTema(id, { para, paleta?, oscuro? })` declara todas las `--mk-*`. Lo que el tema no
  define va como `initial`: cada pieza usa su respaldo y se corta lo que viene de afuera.
- **El componente `<Tema tema para>`:** marca su caja con `data-mk-tema`, pone sus variables, monta su firma y carga su
  letra. También: `buscarTema` (un id desconocido cae a «lamente» o «clasico») y `cargarLetra`.
- **Las firmas, como 13 adornos con nombre** (`cinta-peligro`, `poste-barbero`, `pulso`…):
  - Apuntan a partes marcadas con `data-mk-adorno` (`hoja`, `titulo`, `icono`, `barra`, `grupo`, `cabeza`, `estado`,
    `boton`, `vacio`), nunca a clases de quien las usa.
  - Se bajan aparte, y solo si el tema tiene firma.
  - Tres animaciones se rehicieron con `transform` y `opacity`: el aura de «calma», el poste de «barbería» y el pulso
    de «clínica».
- **Pesos:** `motion-kit/temas` 7,8 de 8 KB (tope de Aquiles, 28-11). Las mezclas no van en la entrada: el Estudio y el
  backend las leen del contrato.
- **Demo:** `#temas` (todos los temas, con un selector y una vista previa que no hereda el tema del panel). El panel
  vivo cambia su selector «Forma» por los 14 temas del panel. Prueba nueva: `verificar-temas`.

## 0.7.0 (28-11-2026)

Fase 1 de «Un solo motor» (decisión de Aquiles del 28-11): **el ADN**. Las piezas de `motion-kit/interfaz` y
`motion-kit/comic` leen, además de los colores, la forma, la letra y el ritmo desde variables `--mk-*`. Sin esas
variables se ven exactamente como en la 0.6.0 (50 capturas iguales). **Dentro de un `Estilo`** (que ya define
`--mk-radio-tarjeta`, `--mk-radio-boton` y `--mk-fuente-texto`), las piezas en línea (globos, `Copiar`, `TabBar`) toman
esas esquinas y esa letra. Las que se dibujan en `<body>` (avisos, `Confirmar`, `Guia`, `useCelebrar`) toman la forma de
`:root` o de `body`, no la de su caja. Ningún contrato cambia.

- **Forma**: `--mk-trazo`, `--mk-radio-tarjeta`, `--mk-radio-boton`, `--mk-radio-campo`, `--mk-sombra`, `--mk-sombra-suave`,
  `--mk-hundir`. **Letra**: `--mk-fuente-texto`, `--mk-fuente-titulo`, `--mk-fuente-cartel`. **Ritmo**: `--mk-ritmo-tiempo` y
  `--mk-ritmo-fuerza` (`quieto`, `suave`, `vivo` = el de siempre, `manga`).
- `variablesTema()` arma todo (también `ritmo`); nuevas `f()`, `letra()`, `tiempo()`, `fuerza()`, `ritmoDe()` y
  `RITMOS`, para piezas propias. `motion-kit/comic` exporta `variablesTema` y `RITMOS`.
- Los botones de `Confirmar`, `Guia` y los avisos se hunden al tocarlos si el tema lo pide (`--mk-hundir`).
- Arreglo: Chromium hacía caer la pestaña con una animación de la propiedad `scale` con variable; `Copiar`,
  `Confirmar` y `Celebrar` animan con `transform` (una prueba lo cuida).
- Topes por pieza (decisión de Aquiles del 28-11): `SubirImagen` 4,2 KB, avisos 3,2, `Copiar` 1,8.
- **`Confirmar`** (pedidos del front): `propsSi` y `propsNo` (atributos para cada botón, como `data-soporte-accion`),
  `aria-describedby` con el detalle y el contenido (el lector de pantalla los lee) y `siHabilitado` («Sí» bloqueado
  hasta, por ejemplo, escribir el nombre). `BottomSheet` suma `describe`. Nada cambia para quien ya lo usa.
- Arreglos que dejó a la vista la página del growshop: `PrecioQueRueda` ya no deja hueco tras un «1» con letras de
  números de ancho variable (cada columna mide su cifra final); en la composición «letrero», el antetítulo va montado
  sobre el borde del marco y centrado (la entrada en cascada lo corría y tapaba el título).
- Demo: `#growshop`, la página de muestra de Raíz Growshop armada solo con motion-kit (datos del front), con su prueba
  `verificar-growshop`.
- Herramientas: `npm run tabla` (la tabla de nombres de La Mente contra el front) y `npm run capturas` («se ve igual»).
  Demo: el selector «Forma» en el panel vivo (`#panel`).

## 0.6.0 (27-11-2026)

Una entrada nueva, `motion-kit/comic` (el cómic del panel), y piezas nuevas en `motion-kit/interfaz`. Ningún contrato
cambia de versión. `BottomSheet` suma `rol`, `focoInicial` y `capa` (opcionales: nada cambia para quien ya la usa).

- **`motion-kit/interfaz`**: `BotonQueGuarda` (guardando, guardado, no se pudo), `Copiar` (con su globo), `Campo`
  (etiqueta, ayuda y error accesibles) y `Confirmar` (globo o hoja, foco atrapado, `ocupado`). Tope 28 KB.
- **`motion-kit/comic`** (nueva): la `Mano` de cómic que apunta y toca, `Globo`, `Estallido`, `Colgante`, `Vacio`,
  `Oferta`, `CartelNovedad`, la `Guia` que recorre la pantalla y `useCelebrar`. Tope 14 KB.
- El tope de `motion-kit` (todo) sube a 105 KB (decisión de Aquiles del 27-11).
- **Contratos** (encargo del backend del 27-11): `contrato/partituras-casa-motionkit.json` (las partituras de la casa
  en JSON, con qué hace cada una) y `contrato/indice.json` (la versión del paquete y la de cada contrato).
- Demo: `#panel` es ahora el panel vivo (las 41 secciones, estilo manga); las piezas sueltas pasan a `#panel-piezas`.

## 0.5.5 (26-11-2026)

Una entrada nueva, `motion-kit/interfaz` (encargo del front de La Mente), y las piezas del panel de cada negocio.
Ningún contrato cambia. **Cambia cómo se ven** `BottomSheet`, `Toast`, `Skeleton` y `TabBar`: toman los colores del
tema (la hoja y la barra dejan de ser oscuras fijas; la barra pone el color del texto del tema).

- **`motion-kit/interfaz`**: solo las piezas de interfaz y sus hooks (acordeón, contador, aparecer, pestañas, hoja de
  abajo, avisos, tarjeta, botón brillante, textos animados, `useReducedMotion`, `useInView`, `useScrollProgress`,
  `useViewTransition`, `transicionVista`, y las piezas nuevas de abajo), sin fondos, encabezados, relatos ni registros.
  Toda la entrada pesa 18,0 KB gzip al cargar (tope 20); un panel con `{ Accordion, CountUp }`, 1,6 KB. Las piezas
  siguen también en `motion-kit`.
- **Colores del tema**: las piezas de interfaz leen variables `--mk-*` (fondo, superficie, texto, suave, borde, acento,
  bien, mal); `variablesTema()` las arma. Van en `:root`.
- **`SubirImagen`** (nueva): arrastrar y soltar, la foto a la vista mientras sube con su anillo de avance, un ✓ al
  terminar y errores claros (tipo y peso revisados antes de subir).
- **Avisos**: `tipo` (`bien`, `mal`, `info`), `accion` («Deshacer»), cerrar con × o deslizándolos, la cuenta se pausa.
  `toast("Hola")` sigue igual; el aviso ya no se cierra al tocarlo entero.
- **`Cargando`** (nueva): el esqueleto con la forma de lo que viene, sin parpadeo en cargas cortas.
- **`ListaViva`, `Contador` e `Interruptor`** (nuevas): lo que llega entra con un destello y se reordena deslizándose;
  el contador late al subir; un interruptor accesible.
- Las piezas que se comparten en `dist` se pueden descartar si no se usan (marcas `/* @__PURE__ */` y CSS armado al
  montarse): un panel con dos piezas pesa menos.

## 0.5.4 (25-11-2026)

Un relato de página nuevo, `esfera`. El contrato de página suma ese valor (solo agrega); el del encabezado y el de la
partitura no cambian. Los hilos y las ramas se ven igual.

### Esfera de puntos

- **`relatoPagina: "esfera"`**: arriba de la página, una esfera de 400 puntos chicos que flota a la derecha y gira. Al
  bajar se disuelve y sus puntos se acomodan en los bloques de toda la página (el contorno de tarjetas, fotos y botones o
  el borde de cada franja), donde se quedan y bajan con ella; al volver arriba, se vuelve a armar. Nunca tapa el
  contenido (lo borra del dibujo, también fuera de la página) y sobre un fondo del color del acento toma el del texto.
  Descansa cuando nadie baja. Con «reducir movimiento», no hay esfera; en liviano, los puntos acomodados y quietos. El
  contrato de página suma `esfera` (solo agrega).
- La medición fina pasó a un hook compartido (`useMedidaFina`) y el contraste de colores a `hilos/color.ts`.

## 0.5.3 (25-11-2026)

Un relato de página nuevo, `ramas`. El contrato de página suma ese valor (solo agrega); el del encabezado y el de la
partitura no cambian. Los hilos se ven igual.

### Ramas: el Hilo de fondo que se divide

- **`relatoPagina: "ramas"`**: un tronco que baja ondulando hasta el fondo y de 4 a 9 ramas. Unas chocan justo antes
  de un contenido (o con el borde) y se apagan con una chispa; otras se abren y se juntan con el tronco al fondo. Cada
  una con su grosor, su opacidad y su tono (profundidad). Van sobre el fondo de los bloques y bajo su contenido (una
  máscara las corta donde hay texto, fotos, tarjetas, botones o enlaces): se ven en las franjas sólidas del teléfono y
  nunca tapan lo que se lee. Como los hilos, cada punto se dibuja cuando pasa por el 60 % de la pantalla: el encabezado
  ya va dibujado al cargar. En la vista previa del Estudio, enteras y quietas. Sin scroll nativo o con «reducir
  movimiento», no hay ramas. El contrato de página suma `ramas` (solo agrega).
- `medirPagina` suma un modo fino (`{ fino: true }`) para la máscara de las ramas; los hilos miden igual que antes. El
  CSS de la medición pasó a `hilos/medir.ts` (`CSS_MIDIENDO`).
- Vitrinas: `#hilos` con «Con espacio entre bloques»; `#pagina` ofrece todos los relatos de página.

## 0.5.2 (25-11-2026)

Un hilo de página nuevo, `enredadera`, y un arreglo para las páginas donde hace scroll el `body`. El contrato de
página suma `enredadera` (solo agrega); el del encabezado y el de la partitura no cambian.

### Enredadera: un tallo con hojas y una flor

- **`relatoPagina: "enredadera"`**: el hilo como un tallo, por el recorrido de `rulos`. Le brotan hojas al bajar,
  alternando el lado; nunca sobre el contenido (se achican, se pegan al tallo o no van). **Se mecen con el viento del
  scroll**: mientras más rápido se baja, más se pliegan hacia el tallo, y al parar vuelven con un rebote. Al final el
  tallo llega por abajo a una flor que se abre con tiempo. Con «reducir movimiento», solo la flor, quieta. El contrato
  de página suma `enredadera` (solo agrega).
- El archivo aparte de los hilos sube a 15,3 KB gzip (ESM; antes 12,9).
- **Arreglo, para todos los relatos:** cuando quien hace scroll es el `body` (con `html` en `overflow: hidden`), se
  toma como el contenedor de scroll. Antes los hilos iban enteros y quietos ahí, y los relatos medían la ventana.
- Pruebas: `pruebas/enredadera.test.ts` y la parte `enredadera` de `scripts/verificar-hilos.mjs`, también con el motor
  de Safari.

## 0.5.1 (25-11-2026)

Un hilo de página nuevo, `rastro`. El contrato de página suma ese valor (solo agrega); el del encabezado y el de la
partitura no cambian.

### Rastro: huellas por el recorrido

- **`relatoPagina: "rastro"`**: sin línea, huellas que aparecen una tras otra por el recorrido del hilo, alternando el
  lado y mirando hacia donde van. La forma sale de `figura` (patitas, granos de café, sésamo, puntadas, corazones,
  pisadas, estrellitas). Nunca sobre el contenido: donde hay poco lugar se achican y donde no cabe, no van. Solo
  `opacity` y `scale`. El contrato de página suma `rastro` a `relatoPagina` (solo agrega).
- Pruebas: `pruebas/rastro.test.ts` y la parte `rastro` de `scripts/verificar-hilos.mjs`, también con el motor de Safari.

## 0.5.0 (25-11-2026)

Una sola luz para la página (`motion-kit/luz`), cuatro momentos que se manejan con el dedo, tres hilos nuevos para la
página (con el material de cada estilo) y el encabezado listo para moverse con una partitura. El contrato de página
suma valores (los hilos, `figura` y `semilla`); el del encabezado y el de la partitura no cambian. **Cambia cómo se
ven** los botones con forma (el arreglo de abajo). El tope de la entrada principal sube a 90 KB.

### Luz y materia: una sola luz para la página

- **Entrada nueva `motion-kit/luz`** (y `motion-kit/estilos-luz.css`): `Luz` (la luz de la página: la mueven el
  cursor, el dedo, el scroll, la inclinación del teléfono o la hora del reloj), `Materia` (superficies de papel, mate,
  vidrio, metal y holográfico, con su altura), `TarjetaHolografica`, `TituloConVolumen` y `usePermisoInclinacion`.
- **Dentro de una `Luz`,** lo que ya existía mejora solo: las tarjetas y los botones dejan su sombra hacia el lado
  contrario de la luz y los botones se hunden hacia ella; el libro sombrea la hoja que gira; el carrusel oscurece las
  fichas que le dan la espalda a la luz y deja sombra y reflejo en el piso. Fuera de una `Luz` nada cambia.
- Regla de la casa cumplida: solo se corren y se funden capas ya dibujadas; con la página quieta no se pide ningún
  cuadro; con «reducir movimiento» la luz queda fija.
- Pesos (gzip): `luz` 6,6 KB al cargar (tope 8, fijado por Aquiles). El tope de `momentos` pasa de 13 a 17 (lo fijó
  Aquiles para la tanda que sigue, «Con el dedo»; hoy mide 12,9). Las demás entradas no suben al cargar
  (`motion-kit` 79,4 de 80 por el arreglo de abajo); el libro y el carrusel, que se bajan aparte, suman 0,8 KB entre
  los dos; `estilos-momentos.css` pasa de 8,3 a 8,9 KB.
- Pruebas: `pruebas/luz.test.ts` y `scripts/verificar-luz.mjs` (55 revisiones), también con el motor de Safari.
- Con el scroll, cada superficie se ilumina según por dónde va en la pantalla (lo lleva el navegador, sin código,
  donde hay animaciones atadas al scroll).

### El encabezado dentro de una partitura

- **`Encabezado` marca sus partes** con `data-mk-parte` (`antetitulo`, `titulo`, `bajada`, `botones`, `media`,
  `contenido`): una partitura (`ConPartitura`) las encuentra sin pasarle un mapa.
- **`sinEntrada`** (prop nueva de `Encabezado`): sin la entrada del encabezado ni el efecto de su título, para cuando
  los mueve una partitura. `TextoCinetico` gana `cuando="nunca"`.
- Sin `sinEntrada`, nada cambia. Detalle en «El encabezado dentro de una partitura» de `docs/CATALOGO.md`.

### Hilos: tres relatos de página nuevos

- **`relatoPagina: "rulos" | "hebras" | "figura"`**: un hilo que va por delante de los bloques, por lo libre de cada
  uno. Serpentea con un rulo en cada cruce; con `hebras` se abre donde hay tarjetas, deja un nudo en cada una y se
  junta; con `figura`, al final dibuja una figura del rubro de un solo trazo.
- **Campos nuevos en la receta de página** (y props de `PaginaRelato`): `figura` (once figuras; `figuraDeRubro` dice
  cuál le toca a cada rubro) y `semilla` (el slug del negocio). El contrato de página los suma: solo agrega.
- Nunca pasa sobre un texto, una foto, una tarjeta o un botón; donde no cabe, pasa por debajo. Sobre un fondo del
  color del acento cambia de color. El final (la figura) se dibuja con tiempo cuando se ve. En una página sin el
  estilo del kit toma `--lm-acento`; en una vista previa achicada sin scroll propio va entero y quieto. El Hilo de
  siempre no cambia.
- **El hilo de cada estilo:** tubo de luz (neón), lana (retro), cable (rock), cinta (anime), rieles (película).
- Lo dibuja el navegador, atado al scroll; se baja aparte (9,9 KB gzip). El tope de la entrada principal `motion-kit` sube de 80 a 90 KB
  (lo fijó Aquiles; hoy mide 80,3). Detalle en «Hilos» de `docs/CATALOGO.md`.
- Pruebas: `pruebas/hilos.test.ts` y `scripts/verificar-hilos.mjs` (53 revisiones), también con el motor de Safari.
  Vitrina `#hilos`.

### Con el dedo: cuatro momentos que se manejan como objetos

- **Cuatro piezas nuevas en `motion-kit/momentos`** (cada una se baja aparte): `CuponQueSeArranca` (una franja con
  dientes que se arranca y deja el código), `StickerQueSeDespega` (se dobla por donde va el dedo y deja ver lo de
  abajo), `SellosConTimbre` (los sellos nuevos se timbran al verse; cada marca es distinta) y `RuletaDePremios` (se
  lanza con el dedo, gira con peso y se detiene en el premio que le digan).
- **La ruleta no decide quién gana:** recibe `resultado` o lo pide con `alGirar` (puede ser una promesa). Nunca frena
  de golpe ni retrocede. Si la consulta falla, frena sola y avisa con `null`.
- Todas tienen su botón para quien no arrastra, anuncian lo que queda a la vista y, en quieto, lo muestran de
  inmediato. Solo se mueven `rotate`, `translate`, `scale` y `opacity`.
- El scroll manda: el dedo que sube o baja sobre la ruleta mueve la página y no gasta la vuelta. Los índices de la
  ruleta son los de la lista que se pasa, aunque traiga premios vacíos.
- Pesos (gzip): cupón 4,0 KB, sticker 3,8, sellos con timbre 3,1, ruleta 5,7 (aparte). `momentos` al cargar: 13,1 KB
  (tope 17). `estilos-momentos.css` pasa de 8,9 a 11,3 KB.
- Pruebas: `pruebas/momentos4.test.ts`, `pruebas/momentos4-dibujo.test.ts` y `scripts/verificar-momentos4.mjs` (69
  revisiones), también con el motor de
  Safari. Detalle en «Con el dedo» de `docs/CATALOGO.md`.

### Arreglos

- **Las formas de `Boton` nunca se aplicaban** (`recto`, `tecla`, `ticket`, `sello`, `pixel`, `subrayado`,
  `circulo`): su selector perdía una barra en el código y el navegador botaba las reglas; todos salían como pastilla,
  desde el 23-11-2026 hasta la 0.4.0. Corregido. **Cambia cómo se ven** los botones con forma y los paquetes que las
  usan: ahora se ven como se diseñaron.
- Vitrina del Director: el ejemplo «Paralaje» no dejaba ver el efecto (capas lisas, poco recorrido y la profundidad
  al revés). Ahora es un amanecer por capas.

### Conocido, sin resolver

- En el motor de Safari de las pruebas, el libro en dos páginas deja en blanco la página derecha (con luz y sin luz;
  es anterior a esta tanda). Falta mirarlo en un Safari de verdad. Ver «Safari» en `docs/CATALOGO.md`.

## 0.4.0 (24-11-2026)

El Director (el motor de animación propio) con la Partitura versión 1 y su lenguaje en español, la foto profunda, los
efectos vistosos, la segunda tanda de momentos y los fondos vivos de lienzo. Los contratos del encabezado y de la
página no cambian de versión (solo suman valores); se suma un tercero, `contrato/partitura-motionkit.json`.

Lo que puede cambiar para quien venía de la 0.3.0: con cinco fondos más, «Sorpréndeme» puede dar otro encabezado con
la misma semilla. Nada más cambia de lo que ya existía.

### Director, fase 2: el lenguaje en español, Partitura versión 1 e inclinación en 3D

- **Entrada nueva `motion-kit/partitura`** (para quien crea; no viaja a las páginas): `leerPartitura(texto)` y
  `escribirPartitura(partitura)` (el lenguaje en español), `subirPartitura` (de la versión 0 a la 1), `CASA` (16
  partituras de la casa) y `sorprender(semilla, partes)`.
- **Partitura versión 1.** `Cambio` suma `inclinaX` e `inclinaY` (grados; la profundidad, 900 px, la pone el
  Director). Lo que sigue al puntero o a la velocidad lleva su cambio en `a`. `reparto` en lo atado al scroll. En lo
  continuo un paso gira o se inclina, no las dos. **Cambio que rompe respecto de la versión 0** (que era
  experimental): el Director corre solo la 1; una versión 0 se sube antes con `subirPartitura`.
- **Contrato `partitura-motionkit.json`, versión 1:** ya no dice experimental y trae los números de las curvas y los
  resortes, la profundidad y las fórmulas de los tramos de scroll.
- Cada animación del Director lleva nombre (`id`: `mk-verse`, `mk-estado`, `mk-vista`, `mk-scroll`).
- **No se reemplazó ninguna pieza:** medido, los efectos de texto pesan 3,4 KB y el Director 9.
- Vitrina `#director`: cada ejemplo se edita en español o como dato; «De la casa» (con el título con volumen y la
  tarjeta holográfica) y «Sorpréndeme».
- Pruebas: `pruebas/director2.test.ts` (20), `pruebas/partitura-texto.test.ts` (19) y las partes `inclina` y `casa`
  de `verificar-director` (110 revisiones en total), que ahora pasa entero también en Safari/WebKit.
- Pesos al cargar (gzip): `director` 9,8 KB (9.814 bytes; tope 10) y `partitura` 8,1 KB (8.133 bytes; tope 9,
  fijado por Aquiles).
- **De la revisión final:** un texto cortado por palabra lleva cada palabra en su caja (sin ella la inclinación se
  veía plana); la profundidad no se le borra a una página que puso la suya; el lector no se vuelve lento con
  separadores de línea raros, lee los porcentajes sin ruido de decimales, entiende una escena sin dos puntos y no le
  cambia las tildes al nombre de un actor; `subirPartitura` no pierde una `a` que ya venía; `escribirPartitura` exige
  una partitura que vale; el contrato suma `inclinacion`, `porDefecto`, `seguir` y casos calculados, y ya no dice que
  una versión 0 se sube sola.
- **Arreglo de la fase 1:** apuntar muchas veces algo con `estado` ya no gasta el tope de animaciones.
- **Límite conocido:** la profundidad va en el padre de lo que se inclina (en lo continuo y en `estado`); mientras
  está puesta, un hijo `position: fixed` de ese padre se ubica respecto de él. Ver «Director, fase 2» en el catálogo.

### Safari: sondeo de todas las pruebas y un arreglo en la galería

- **Arreglo:** en la galería (`MosaicoQueSeArma` con `viva` o `visor`), arrastrar sobre una foto ya no inicia el
  «arrastrar imagen» del navegador. En Safari eso se tragaba el toque siguiente y el visor no abría.
- `scripts/en-safari.mjs <prueba> [parte]`: corre una prueba visual con el motor de Safari (WebKit), sin tocarla.
- Resultado del sondeo (las quince pruebas, una vez) en `docs/CATALOGO.md`, sección «Safari». Lo demás que apareció
  no eran errores, o es el comportamiento previsto donde no hay animaciones atadas al scroll (Safari antes de la 26).
- Vitrina `#profundidad`: se quitó la herramienta «Prueba con tu foto», que bajaba un modelo de internet (decisión de
  Aquiles del 24-11: por ahora, sin modelos de IA).

### Efectos vistosos: fuegos artificiales, carrusel giratorio y libro que se abre

- **Tres piezas nuevas en `motion-kit/momentos`**, que se bajan aparte y aceptan `respaldo`:
  - `FuegosArtificiales` (`semilla`, `rafagas?`, `alTerminar?`): ráfagas de chispas en un lienzo que cubre a su
    contenedor; dura unos 3 segundos y se quita sola.
  - `CarruselGiratorio` (`fichas`, `etiqueta?`): fichas con foto en un anillo que gira con el dedo, con impulso, y se
    detiene justo en una; botones y flechas del teclado. En liviano o quieto, una fila que desliza el navegador.
  - `LibroQueSeAbre` (`tapa`, `hojas`): la carta de precios como un libro; dos páginas en pantalla ancha y una en el
    teléfono. En liviano o quieto, la carta plana.
- **`SorteoRaspe` suma `celebracion?: "confeti" | "fuegos"`** (por defecto `confeti`, como antes). Los fuegos se bajan
  solo si se piden.
- Fichas y líneas aceptan `agotado`. Una carta larga se parte en hojas de 10 líneas (hasta 16 hojas).
- **Revisión final (24-11), arreglada entera** (5 importantes y 10 menores): el libro dibuja en 3D solo las hojas
  cercanas (memoria en teléfonos) y lleva el texto completo aparte para lectores; los fuegos usan un color festivo si
  el del tema no tiene color; en el carrusel, un arrastre con el dedo ya no se traga el Enter que sigue, una foto
  corregida vuelve a verse, y el foco espera en el carrusel mientras gira; los botones del libro no se corren; las
  pruebas de «nada se sale de lado» ahora miden de verdad.
- Vitrina `#momentos`, sección «Efectos vistosos». Prueba nueva `scripts/verificar-momentos3.mjs` (66 revisiones,
  también en Safari/WebKit) y `pruebas/momentos3.test.ts` (18).
- Pesos al cargar (gzip): `momentos` 12,9 KB (tope 13); las demás entradas no cambian. Aparte: fuegos 2,4 KB, libro 4,3
  y carrusel 5,2.

### Foto profunda: profundidad real en la foto del encabezado

- **Receta del encabezado (v2, sin versión nueva): campo `fotoProfunda`.** Solo en las composiciones con foto. Si la
  receta trae también `fotoViva` o `tomas`, queda apagada, con aviso. El contrato está regenerado: La Mente tiene que
  copiarlo antes de que el Estudio mande ese campo.
- **`Encabezado` suma las props `fotoProfunda` y `mapasFotos`** (la dirección del mapa de profundidad de cada foto de
  `imagenes`, en el mismo orden; se usa el de la primera). Los mapas no van en la receta: los pasa quien arma la página.
- **El efecto** (se baja aparte, unos 4,5 KB; WebGL a mano): lo que está cerca se mueve distinto de lo que está lejos, con el
  cursor, con el paso del encabezado por la pantalla y con la inclinación del teléfono. Solo en nivel completo; dibuja
  solo mientras algo cambia. Si no hay WebGL, si la foto o el mapa no cargan o no dan permiso (CORS), o si se pierde
  el contexto, queda la foto normal.
- **El mapa** es una imagen en grises, más claro es más cerca (se recomienda 256 px de ancho: pesa de 2 a 5 KB; tiene que tener la proporción de la foto). Se
  calcula una vez por foto con un modelo abierto (Depth Anything V2 Small, Apache-2.0). **El modelo no es parte del
  paquete:** corre donde se sube la foto.
- Vitrina `#profundidad`: tres fotos de ejemplo con su mapa (`demo/fotos/`, licencia libre). La herramienta para
  soltar una foto propia (bajaba un modelo de internet) se quitó el 24-11: por decisión de Aquiles todavía no se usan
  modelos de IA. El efecto queda en el kit, dormido hasta que haya de dónde sacar los mapas.
- **Revisión final (24-11), arreglada entera:**
  - La foto de abajo va acercada el mismo 6 % que el lienzo mientras el efecto esté pedido (`data-foto-profunda` en la
    caja de la foto): antes, al aparecer o al irse el lienzo, la foto saltaba.
  - Una foto enorme se sube achicada (lado mayor de 1600 px) y el sombreador pide precisión alta: menos memoria y más
    nitidez en teléfonos.
  - Si la caché del navegador devuelve la foto sin permiso CORS, se pide de nuevo saltándose la caché. Eso ahora vive
    en `src/fotos/imagen.ts`, que comparten la foto profunda y las fotos vivas.
  - La inclinación del teléfono va de a un grado y con holgura: el temblor de la mano ya no despierta al efecto. Con
    el teléfono acostado no se usa, y al girarlo parte de cero.
  - Con la entrada `zoom`, el lienzo espera a que la foto termine de entrar.
  - Un mapa con otra proporción que la foto (más de un 4 %) no se usa. La receta apaga `fotoProfunda` si no hay
    ninguna foto, con aviso. El mapa se suaviza según el ancho del lienzo (de 64 a 160 puntos). El movimiento va igual
    de rápido en pantallas de 60 y de 120 cuadros por segundo. En una composición sin foto, la pieza no se baja.
  - Vitrina: la revisión del modelo quedó fija, y si el modelo no baja se puede reintentar.
- Prueba: parte `profunda` de `scripts/verificar-fotos.mjs` (34 revisiones) y `pruebas/profunda.test.ts` (12).
- Pesos al cargar (gzip): principal 79,3 KB (tope 80), encabezado 34,0 (35), página 15,5 (17), momentos 12,6 (13),
  escena 14,4 (16), receta 9,7 (10) y director 9,1 (10). El efecto, aparte: 3,8 KB más 0,8 KB de lo compartido.

### Director: el motor de animación propio, fase 1 (versión 0, experimental)

- **Entrada nueva `motion-kit/director`** (9,1 KB gzip al cargar, tope 10; lo que sigue al cursor o a la velocidad
  son 1,5 KB más, que se bajan aparte solo si la partitura lo usa). No se exporta desde la entrada principal.
- **Un movimiento es un dato.** Una **partitura** dice quién se mueve (actores: partes de la página con
  `data-mk-parte`), con qué señal (`verse`, `estado`, `vista`, `scroll`, `puntero`, `velocidad`), qué cambia (solo `x`,
  `y`, `escala`, `giro` y `opacidad`) y cuándo (`en`, `luego`, `junto`, `cada`). No es código: no tiene ciclos,
  funciones ni selectores, y trae topes.
- **`montar(raiz, partitura, opciones)`** la hace correr con lo que el navegador ya trae: animaciones nativas para el
  tiempo, líneas de tiempo de scroll nativas (o un respaldo que da lo mismo) y un solo bucle, que duerme, para lo que
  sigue al cursor o a la velocidad. Para React: **`ConPartitura`** y `usePartitura`.
- **Las reglas de la casa van en el motor:** con movimiento reducido no hay animaciones; fuera de la vista o con la
  pestaña oculta todo se detiene; lo que se aprieta no se mueve bajo el cursor ni bajo el foco; al terminar y al
  desmontar no queda nada vivo; el texto que corta (palabras o letras) se lee igual con lector de pantalla y vuelve a
  su forma original, también si React lo cambia a medio camino.
- `validarPartitura` (mensajes en español, con el campo) y el contrato `contrato/partitura-motionkit.json`
  (**versión 0, experimental: La Mente todavía no lo copia**). Las seis partituras de ejemplo están en
  `src/director/partituras.ts` y en la vitrina; todavía no viajan en el paquete.
- **Topes pensados para partituras que guarda un usuario:** el estado final de una entrada no puede esconder nada ni
  sacarlo de su lugar; una partitura arma a lo más 600 animaciones y 100 elementos que siguen; `ConPartitura` recorta en
  los dos sentidos, para que una parte agrandada o corrida no tape el resto de la página.
- Vitrina `#director`: cada ejemplo se ve, se repite y su dato se edita ahí mismo.
- Pruebas: `pruebas/director.test.ts` (34) y `scripts/verificar-director.mjs`, una prueba genérica que revisa las
  reglas de la casa en cualquier partitura (57 revisiones sobre los seis ejemplos, más señales, React, navegador
  incompleto, partituras rotas u hostiles y lo que encontró la revisión final: 86 en total).
- **Revisión final de la fase** (2 críticos, 7 importantes y 14 menores): resueltos los 2 críticos, los 7 importantes y
  11 menores, cada uno con su prueba. Lo más importante: un enlace con el foco o el cursor encima nunca queda escondido;
  una sección mucho más alta que la pantalla igual parte; el texto cortado vuelve a estar entero cuando termina la
  entrada; un actor con transformación propia en el CSS no salta de lugar; al rearmar no se repite lo que ya pasó.

Segunda tanda de momentos (los bloques que faltaban) y cinco fondos vivos de lienzo.

### Momentos, segunda tanda

- **Nueve piezas nuevas en `motion-kit/momentos`**, todas se bajan aparte y aceptan `respaldo` (lo que se ve mientras
  llega su archivo, y si no llega): `FechasQueVienen` (calendario), `ClasesDeHoy`, `NovedadesQueLlegan`,
  `EnlacesDomino`, `EpisodiosOnda`, `SeccionesVivas`, `AvisoQueSeDespliega`, `CintaConImpulso` y `LlamadoConVida`.
- **`LlamadoConVida`** es para los seis bloques que son solo un botón a otra página: una escena chica en SVG por
  bloque (`agenda`, `pedidos`, `buzon`, `cotizaciones`, `encuestas`, `contacto`). Es decoración: no recibe toques ni la
  lee el lector de pantalla.
- Reglas de siempre: el texto real se lee desde el primer cuadro, los enlaces y botones no se mueven al apuntarles ni
  al apretarlos, tres niveles, y los datos raros (listas vacías, fechas malas, enlaces inseguros) no rompen nada.
- **Tope de `momentos`: de 12 a 13 KB** (mide 12,6; lo que suma son los nueve cargadores). Aquiles aprobó hasta 14
  como máximo el 24-11; se subió solo lo necesario.
- Prueba nueva: `scripts/verificar-momentos2.mjs [url] [parte]`. Su parte `cierre` revisa que al salir no queden
  bucles, oyentes ni observadores, que a 360 px nada se salga y que todo el texto se lea antes de bajar.

### Fondos vivos de lienzo

- **Receta del encabezado (v2, sin versión nueva):** `efecto` suma `bandada`, `luciernagas`, `corrientes`, `gotas` y
  `relieve`. El contrato está regenerado: La Mente tiene que copiarlo antes de que el Estudio mande esos valores.
- Los cinco siguen al dedo o al cursor, corren a 30 dibujos por segundo, se detienen fuera de la vista y con la
  pestaña oculta, y con movimiento reducido o en nivel liviano dejan un solo cuadro quieto. Sin azar: todo sale de una
  semilla.
- `src/efectos/fondos/fondo.ts` (`montarFondo`) junta lo común; `cantidadFondo` en `src/efectos/lienzo.ts`.
- `scripts/verificar-dedo.mjs` suma la parte `fondos`, y los cinco entran a `limpieza`, `sinlienzo` y `angosto`.

### Arreglos

- **Título del encabezado (`TextoCinetico`): los efectos por palabra no movían nada.** «Revelar» (el que viene por
  defecto), «impacto» y «trailer» animan cada palabra con una transformación, pero cada palabra era un elemento en
  línea, y el navegador no transforma elementos en línea. Estaba así desde el primer commit. Ahora cada palabra es un
  bloque en línea: **el título sí entra palabra por palabra.** De paso, en «revelar» la palabra parte más abajo, para
  que no asome la tilde de una Ñ. Lo destapó la prueba de la fase 0 del motor de animación, al comparar parte por
  parte en instantes fijos. Prueba nueva en `scripts/verificar-estilos.mjs`.
- **Momentos (base):** la medición de fluidez seguía pidiendo cuadros 4 segundos con «reducir movimiento» activado.
  Ahora se corta cuando ya nadie espera el resultado.
- **Momentos (base):** el observador común de los momentos quedaba vivo al salir de la página, aunque ya no miraba
  nada. Ahora se suelta.
- `descifrar`, `cuadroDescifrar` y `duracionDescifrar` aceptan un tope de duración opcional (el aviso usa 800 ms).
- **Enlaces (`esEnlaceSeguro`):** un `javascript:` disfrazado con saltos de línea, tabuladores o caracteres de control
  («java\nscript:») pasaba por ruta de la misma página. Ahora se mira lo que va a ver el navegador. También se
  rechazan las dos barras invertidas al comienzo.
- **Emoji compuestos:** el título (`TextoCinetico`) y el aviso partían por código una bandera 🇨🇱, un ❤️ o una familia,
  y quedaban rotos. Ahora se parte por letra visible (`Intl.Segmenter`; `src/utils/grafemas.ts`).
- **Revisión final de esta tanda** (1 crítico, 5 importantes y 15 menores, todos resueltos):
  - el texto del aviso va para lectores en un span aparte (un `aria-label` sobre un párrafo no se lee);
  - los enlaces del dominó y las tarjetas de novedades ahora sí se detienen bajo el cursor (la regla anterior perdía
    por especificidad), con pausa y no quitando la animación;
  - la cinta suma copias del lema hasta cubrir el bloque (con un lema corto asomaba un hueco) y tiene respaldo de
    recorte para Safari antes de la 16;
  - «cerrado» en el calendario va tachado con una raya que se dibuja;
  - «Hoy», «Mañana» y «Próxima» se ponen al día si la página queda abierta (`src/momentos/reloj.ts`);
  - cada reproductor de episodio lleva su nombre para lectores, y la onda funciona sin `IntersectionObserver`;
  - el sobre del buzón queda abierto también en liviano y con movimiento reducido, y el punto de «pedidos abierto»
    aparece antes de latir;
  - las secciones ya no ponen `id` (los pone quien arma la página) ni aceptan tipos como «constructor»;
  - «corrientes» dibuja la estela de nuevo en cada cuadro (antes iba borrando y dejaba un velo con el tiempo); las
    luciérnagas serpentean en vez de girar en círculo; la bandada y las luciérnagas reponen lo que sacaron al volver
    de la versión quieta;
  - una palabra más ancha que la franja del aviso se parte; una fecha sin hora en los episodios ya no se corre un día.
- **Regla precisa de los fotogramas** (aislada con un experimento): lo que hace caer la pestaña en Chromium es la
  propiedad `scale` suelta con `calc()` dentro de un `@keyframes`. `transform: scale(…)`, `translate` y `rotate` con
  variables no fallan. Hay una prueba unitaria que lo vigila en todo `src/`.
- Pesos al cargar (gzip): principal 79,1 KB (tope 80), encabezado 33,7 (35), página 15,4 (17), momentos 12,6 (13),
  escena 14,4 (16) y receta 9,6 (10).

## 0.3.0 (24-11-2026)

Receta del encabezado v2, relatos y receta de página, momentos por bloque, fotos vivas y dedo y física. La Mente
copia los contratos de esta etiqueta (`contrato/*.json`).

### Dedo y física (nueve efectos)

- **Receta del encabezado (v2, sin versión nueva):** campos `iman` y `colgante` (este solo con la composición
  `letrero`; con otra queda apagado y avisa); `efectoTexto` suma `descifrar`; `efecto` suma `granos`, `tijeras`,
  `huellas`, `pesas`, `lapices` y `constelacion`; `shader` suma `lava`. `Encabezado` suma las props `iman` y `colgante`.
- **Receta de página (v1, sin versión nueva):** `relato` suma `pila`, `relatoPagina` suma `impulso` y hay un campo
  nuevo, `estela`. `PaginaRelato` suma la prop `estela`. Los dos contratos están regenerados.
- **Cartas apiladas**, **texto que se descifra**, **letras con imán**, **letrero colgante**, **inclinación por
  velocidad**, **objetos del rubro que caen** (con física propia), **constelación**, **lámpara de lava** y **estela y
  chispas**. Todos se bajan aparte y solo corren en nivel completo; en liviano o con movimiento reducido quedan
  quietos o no se montan.
- Para sitios con CSP, el CSS de lo nuevo viaja en `estilos-encabezado.css` y `estilos-pagina.css`.
- Prueba nueva: `scripts/verificar-dedo.mjs [url] [parte]`. Su parte `limpieza` revisa que al salir no queden bucles,
  oyentes ni lienzos.
- Pesos al cargar (gzip): principal 78,8 KB, encabezado 33,4, página 15,4, momentos 11,9, escena 14,4 y receta 9,5.
  Ningún tope cambió.

### Arreglos

- **Shaders (`ShaderFondo`):** al volver a montarse (al cambiar de shader, o siempre en el modo estricto de React en
  desarrollo) el fondo quedaba de un color parejo, porque el programa nuevo no recibía el tamaño del lienzo.
- **Shaders:** piden precisión alta cuando el teléfono la tiene. Con la media, en muchos teléfonos el fondo se veía
  trabado al poco rato.
- **Peso:** `motion-kit/pagina` ya no carga el componente `Estilo` solo por leer su contexto (queda en 15,4 KB aun
  con lo nuevo; antes medía 16,6).
- **Revisión final de «dedo y física»** (2 críticos, 4 importantes y 11 menores, todos resueltos): las cartas apiladas
  ya no saltan al hacer clic con el mouse (se despegan solo con el foco del teclado); apretar un botón del letrero
  colgante no lo balancea, y el letrero queda quieto con el cursor encima; el scroll lo ladea con tope y solo si se ve;
  el imán deja de calcular con el cursor quieto, mueve letras también en los títulos por palabra y mide de nuevo al
  despertar; un título que cambia a mitad del descifrado queda con el texto nuevo; las chispas salen con un toque y no
  al empezar a bajar; la constelación dibuja a 30 por segundo; los lienzos sueltan su memoria al salir.
- **Pruebas:** la medida de «sin scroll horizontal» a 360 px estaba ciega en modo teléfono (restaba `innerWidth`, que
  crece junto con lo que se sale) en `verificar-efectos`, `-encabezados`, `-estilos` y `-piezas`. Ahora mide contra el
  ancho fijo del teléfono.

### Fotos vivas

- **Receta v2: campo nuevo `fotoViva`** (y en el contrato). Solo en las composiciones con foto; no cuenta como
  protagonista. `Encabezado` suma las props `fotoViva` y `origenesFotos`.
- **Foto viva del encabezado** (WebGL a mano, se baja aparte): la foto se arma desde partículas al entrar (una vez por
  carga, y no si hay apertura), ondula bajo el dedo o el cursor y, con varias tomas, cambia con un borde líquido.
  Respeta el tratamiento de foto y la profundidad. Solo en nivel completo.
- **Galería (`MosaicoQueSeArma`)**: `viva` (la foto que se toca ondula, con un solo lienzo que pasa de foto en foto) y
  `visor` (un toque abre la foto, que crece hasta llenar la pantalla; diálogo con Anterior, Siguiente y Cerrar, flechas,
  Escape y gestos). Los gestos, el motor y el visor se bajan aparte con el primer toque.
- **Fotos de otros sitios:** el motor solo pide la textura al mismo sitio, a `data:`/`blob:` y a los orígenes de
  `origenesFotos`; si el servidor no da permiso CORS, queda la foto normal. A lo más dos lienzos WebGL por página.
- Prueba nueva: `scripts/verificar-fotos.mjs`.

### Momentos por bloque (primera tanda)

- Entrada nueva **`motion-kit/momentos`** (11,9 KB gzip al cargar, tope 12; el sorteo, el antes y después, el confeti
  y lo de las fotos vivas se bajan aparte, y si no bajan la página sigue) y su CSS en archivo,
  `motion-kit/estilos-momentos.css`. La entrada exporta las piezas, `useMomento`, el resorte, `faltaPara` y los
  formatos de Chile; los cálculos internos no son parte del paquete.
- El efecto propio de cada bloque de La Mente, con los datos del bloque: `SellosEstampa`, `ResenasPila`,
  `CartaQueSeAbre`, `PrecioQueRueda`, `CuentaRegresiva` (hora del negocio, cambio de hora incluido), `MapaDibujado`,
  `MosaicoQueSeArma`, `AntesDespues` y `SorteoRaspe` (con `Confeti`).
- **Resorte** con curva CSS `linear()` y uno por estilo (`resorte`, `RESORTES_DE_ESTILO`); retro va por pasos.
- Tres niveles (completo, liviano, quieto), texto legible desde el primer cuadro y colores de La Mente (`--lm-*`)
  cuando no hay `Estilo` alrededor.
- **No se exportan desde la entrada principal** `motion-kit` (está en su tope): se importan de `motion-kit/momentos`.

### Encabezado de película (receta v2)

- **Receta v2** (acepta la v1 y la guarda como v2; contrato con `versiones: [1, 2]`): apertura, tomas, foto en las
  letras, tratamiento, estado, palabras que rotan, hora del día, `shader`, `objeto`, `logo` y `nombre`; salidas
  `barra` y `telon`. Protagonista: tomas, fondo animado (efecto o shader, uno solo), palabras, título y luz.
- **Apertura** de película una vez por sesión; **varias tomas** con acercamiento lento; **palabras que rotan** en la
  palabra resaltada, con el ancho reservado.
- **Barra al bajar** (logo o nombre y el mismo botón principal, `inert` mientras se ve el encabezado; `barraPropia`
  para La Mente) y **telón** al bajar.
- **Estado del negocio** (abierto, cerrado, próxima hora libre) con los datos que pasa quien dibuja.
- **Foto dentro de las letras** (con contorno; sin foto o si no carga, el título queda con su color), **tratamiento de
  foto** (duotono, grano, trama, blanco y negro) y **hora del día**.
- **Colores desde la foto**: `paletaDeFoto` propone paleta y tema de La Mente (solo en `motion-kit`, es del editor).
- Shader, objeto 3D y video se cargan aparte con `import()`: `motion-kit/encabezado` queda en 33,7 KB gzip.

### Cambios que pueden romper

- Los medidores del editor (`MedidorPeso`, `MedidorFluidez`, `MedidorCarga`, `SemaforoContraste` y lo de `peso` y
  `calidad`) ya no salen por la entrada principal `motion-kit`: se importan de `motion-kit/escena`, donde ya estaban.
  Libera espacio en la entrada principal (decisión de Aquiles, 23-11).
- `contratoEncabezado`/`textoContrato` ya no salen de `motion-kit/receta` ni de `motion-kit/encabezado`, y
  `contratoPagina`/`textoContratoPagina` no salen de `motion-kit/pagina`: son herramientas de desarrollo y quedan solo en
  `motion-kit`. Lo que usa La Mente son los archivos `contrato/*.json`.
- `paletaDeFoto` está solo en `motion-kit` (es del editor).
- Receta: `palabras` son de 1 a 3 alternativas a la palabra resaltada (antes se pedían 2 o más); `tomas` solo se guardan
  en composiciones con foto.

### Relatos

- **Relatos** (`motion-kit/pagina`): nueve maneras de contar la página al bajar. De bloque: Escenas que aparecen,
  Película continua, Cuento por capítulos, Profundidad, Iris, Carrete y Subtítulos; de página: Hilo y Luz que cambia.
  CSS con animaciones ligadas al scroll (`animation-timeline`), respaldo propio con un solo `IntersectionObserver`, niveles
  completo, liviano y quieto, y movimiento base con el sabor de cada estilo (entrada y cursor sobre las tarjetas).
- `<PaginaRelato>`, `<Relato>` y `<FraseRelato>`. Los bloques marcan sus partes con `data-mk-parte` (`linea`, `foto`,
  `tarjeta`, `frase`); sin las marcas que pide su relato, un bloque se cuenta como Escenas.
- **Receta de página v1**: `validarPagina`, `normalizarPagina`, `relatoDeBloque` y el contrato
  `contrato/pagina-motionkit.json`.
- `motion-kit/estilos-pagina.css` (2,5 KB gzip) para usar con `sinInyectarEstilos()`.
- Demos `#relatos` y `#pagina` (con QR); `scripts/verificar-relatos.mjs`.

- **Biblioteca de diseños** (paso 4): `DisenoBiblioteca` con nombre, rubro, etiquetas, estado (borrador, aprobado,
  archivado), autor, receta y tema/paleta de La Mente para verlo igual; `validarDiseno`, `crearDiseno`, `editarDiseno`,
  `duplicarDiseno`, `filtrarDisenos`, `exportarBiblioteca` e `importarBiblioteca` (gana la edición más nueva; lo que no
  sirve se informa en español) y `almacenLocal()` detrás de la interfaz `AlmacenBiblioteca`, que en el paso 5 se cambia
  por la API de La Mente. Misma forma que la tabla que tendrá La Mente.
- Demo `#biblioteca`: miniaturas con el encabezado de verdad (quieto), filtros, aprobar, archivar, duplicar, borrar con
  confirmación, exportar e importar `.json`, y 10 ejemplos por rubro. El editor guarda en la biblioteca, abre un diseño
  con `#encabezados?id=…` y, si se cambia uno aprobado, vuelve a borrador. `scripts/verificar-biblioteca.mjs`.
- El editor conserva los `href` de los botones de una receta abierta y solo guarda `mover` si no es el de siempre.

### Peso

La biblioteca está solo en `motion-kit` (no en `encabezado` ni `receta`): suma unos 2 KB gzip.

`motion-kit/pagina`: 15,8 KB gzip sola; sobre el encabezado suma unos 7,5 KB. Topes (con «hace todo» de Aquiles):
`pagina` 17 KB y `motion-kit` 80 KB (era 70; con los relatos y la biblioteca mide 72,7).

## 0.2.0 (23-11-2026)

Lo que hace falta para que La Mente guarde y dibuje encabezados de motion-kit.

### Nuevo

- **Receta del encabezado v1** (`motion-kit/receta`): `RecetaEncabezado`, `validarReceta` (errores en español, con el
  campo; topes de largo; enlaces solo `https:`, `#` o rutas de la página), `normalizarReceta` (nunca lanza; un solo
  protagonista) y `recetaAProps`. Solo niveles 1 y 2: shader, objeto 3D y video quedan para la v2.
- **Contrato** `contrato/encabezado-motionkit.json`, generado desde el código con `npm run contrato`. Viaja en el
  paquete (`motion-kit/contrato/encabezado-motionkit.json`).
- **Puente con La Mente**: `estiloDesdeLaMente({ tema, paleta, base })` y `<EstiloLaMente>`. Colores de la paleta y
  letra, mayúsculas, peso, brillo y esquinas del tema; el estilo de motion-kit queda de base.
- **Entradas separadas**: `motion-kit/encabezado` (lo que una página necesita para dibujar un encabezado desde su
  receta), `motion-kit/escena` y `motion-kit/receta` (sin React). `motion-kit` sigue trayendo todo.
- **CSS en archivo**: `motion-kit/estilos.css` (todo) y `motion-kit/estilos-encabezado.css` (solo el encabezado). Con
  `sinInyectarEstilos()` o `<meta name="motion-kit-estilos" content="archivo">` no se inserta ningún `<style>`: sirve
  con una CSP sin `'unsafe-inline'` en `style-src`. Las variables que se ponen con `style={…}` van por CSSOM, que la CSP
  no bloquea.
- **Pruebas**: `npm test` (`node --test`), `npm run peso` (tope por entrada), `npm run probar-paquete` (instala el
  paquete en un proyecto de prueba e importa solo el encabezado) y `scripts/verificar-lamente.mjs`.

### Peso (gzip, minificado, react afuera)

| Entrada | Al cargar | Perezoso (efectos de fondo) | Tope (confirmado por Aquiles) |
|---|---|---|---|
| `motion-kit/encabezado` | 31,6 KB | 12,0 KB | 35 KB |
| `motion-kit/receta` | 8,4 KB | — | 10 KB |
| `motion-kit/escena` | 14,0 KB | — | 16 KB |
| `motion-kit` | 63,7 KB | 10,9 KB | 70 KB |
| `estilos-encabezado.css` | 11,4 KB | — | — |

### Cambios que pueden romper

- `sideEffects` pasa de `false` a `["**/*.css"]`, para que el bundler no bote el `import "motion-kit/estilos.css"`.
- `ALTOS` y `SALIDAS` viven ahora en `encabezados/catalogo.ts` (se siguen exportando igual desde `motion-kit`).

### Arreglos

- Demo: «← Demo» y el botón atrás del navegador vuelven a la portada sin recargar.

## 0.1.0

Primera versión: 27 componentes y 4 hooks; efectos, estilos, encabezados y escena viva sin librerías.
