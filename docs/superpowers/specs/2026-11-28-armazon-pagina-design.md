# El armazón de la página (`Pagina`) en motion-kit: diseño

Fecha: 28-11-2026. Pedido de Aquiles:
- «que no falta para crear paginas con todo motion kit» y, después, «si, parte por el armazón Pagina»;
- «el armazon debe ser de pagina web responsivo»;
- eligió el camino A: «si, vamos con A».

Hay un borrador para mirar en `#armazon?d=<diseño>`, que no se commitea: arma los 29 diseños de dev solo con motion-kit.

## Por qué

Los 22 bloques ya salen de motion-kit (v0.17.0), pero la página entera la sigue armando el front con
`PaginaNegocio` y `TemaPagina` (`@la-mente/ui`, unas 820 líneas con la barra y el pie):
- el orden de los bloques, las franjas y los bloques lado a lado;
- el tema, la letra y la forma de los botones de la marca;
- la barra de arriba, los botones del encabezado y el botón fijo del teléfono;
- el sello del pie y «lo más pedido»;
- los relatos y la pausa de lo que no está en pantalla.

Mientras eso viva allá, una página no sale «con todo motion-kit», y cada cambio de composición pasa por el front.
Con `Pagina` en motion-kit, el front solo trae los datos.

## Metas

- `Pagina` arma la página pública entera a partir del diseño guardado y los datos. El front pide los datos y arma las URL;
  nada más.
- **Se ve igual que la página de hoy**, salvo las diferencias a propósito anotadas.
- **Es responsiva y parte por el teléfono.** Mide el ancho de la página, no el de la ventana (container queries), así
  la vista previa angosta del panel se ve igual que un teléfono.
- Sirve a la página pública, a la vista previa del panel y al Estudio.

## No metas

- Las páginas internas de cada módulo (`/buzon`, `/reservar`, `/pedido`…), que van después, de a una.
- El Estudio (fase 5).
- Cambiar la API del backend o el contrato de diseño: solo se lee lo que ya hay.
- Bloques o versiones nuevos (otra fase).
- Lo que el front pone en `<head>` (título, metadatos, SEO).

## Anti-metas

- Que una página guardada se vea distinta o se rompa.
- Que la página pese más: la página base del front sube 2 KB como mucho, contando lo que el front borra.
- Que se arme a saltos: los bloques tienen que estar antes del primer dibujo.
- Atar motion-kit a la forma de la API del backend (por eso se descartó el camino B).

## Caminos considerados

1. **A, los datos de cada bloque ya preparados (elegido).** `Pagina({ diseno, negocio, bloques, enlaces, … })`, y
   motion-kit arma todo lo demás. Usa el mismo contrato que los bloques (`datos`, `enlaces`).
2. **B, la respuesta del servidor tal cual.** motion-kit calcularía también las URL y los textos del servidor. Ataría
   motion-kit a la API del backend y pediría un contrato nuevo. Descartado.
3. **C, solo la maqueta.** El front seguiría dibujando cada bloque. No cumple «todo motion-kit». Descartado.

## El diseño

### La pieza

Una entrada nueva, **`motion-kit/armazon`**, con `Pagina` y `precargarPagina(diseno)`. No va en `motion-kit/pagina`,
que ya es la de los relatos, para no hacerla pesar más.

```
<Pagina
  diseno={diseño guardado: { tema?, paleta?, colores?, marca?, bloques: BloqueGuardado[], motionkit?, partitura? }}
  negocio={{ nombre, slug, logoUrl?, portadaUrl?, descripcion?, lema?, horario?, direccion?, mapsUrl?, resenaGoogle?,
             contacto?, menu? }}
  bloques={{ [tipo]: { datos, enlaces?, ejemplo? } }}     // solo los tipos con datos: un tipo sin entrada no se dibuja
  enlaces={{ reservar?, pedido?, cuenta?, registro?, privacidad?, seguridad?, terminos? }}
  destacados?={…}                                          // «lo más pedido» (la tanda 7 ya tiene destacadosDe)
  sello?={{ sinMarca?, contacto? }}
  pantallaCompleta?                                        // la barra queda fija arriba (en la vista previa, no)
  alEditarDescripcion?                                     // solo en el editor del panel
/>
```

### Lo que pasa del front a motion-kit

Se lee de `PaginaNegocio.tsx`, `TemaPagina.tsx`, `BarraNegocio.tsx` y `SelloLaMente.tsx`, en la copia fija del front.

- **Qué se dibuja:** un bloque sale si es visible en el diseño y tiene datos (hoy, `seDibuja`). El encabezado sale
  siempre. Avisos va arriba, fuera del orden. La cinta sale si hay lema.
- **Las franjas:**
  - fondo y superficie alternadas;
  - en acento: la cinta, la ubicación «tarjeta» y los pedidos «destacado»;
  - el fondo que eligió el dueño manda, y los fondos con dibujo van sobre el color que le toca.
- **Bloques lado a lado (`junto`):** hasta 3 por fila, nunca los fijos. Desde 40rem de ancho de página van en columnas;
  en el teléfono, uno bajo el otro.
- **El tema:**
  - las `--mk-*` con `variablesDe`, y `colores` (la base de colores de La Mente) pisa la paleta;
  - la letra del tema;
  - el estilo de los títulos (peso, espaciado, mayúsculas y brillo);
  - la forma de los botones de la marca (`marca.botones`) y sus dibujos (dura, doble, neón, sello, subrayado);
  - el parpadeo de neón;
  - el aire (`marca.aire`).
- **La barra de arriba:**
  - el logo, el nombre, los enlaces a las secciones y el botón destacado (reservar; si no, pedir; si no, WhatsApp);
  - «Mi cuenta» con `enlaces.cuenta`;
  - el «Menú a tu medida» (`negocio.menu`);
  - queda fija arriba con `pantallaCompleta`.
- **Los botones del encabezado:** reservar, «Ver precios» (si hay precios) y «Escríbenos» (el canal de contacto), dos
  como mucho. La franja de «banda» lleva horario, dirección y pedidos o reservas.
- **«Lo más pedido»** va justo debajo del encabezado.
- **El encabezado del equipo:** con una receta de motion-kit en el diseño (`diseno.motionkit.encabezado`), sale
  `motion-kit/encabezado` cargado aparte (con su partitura), y el encabezado de siempre queda de respaldo.
- **Los relatos:** con relatos en la receta, se carga `motion-kit/pagina` aparte, igual que hoy `ConRelatos`.
- **La pausa:** lo que sale de la pantalla se marca `data-quieto`.
- **El botón fijo del teléfono:** según `marca.botonFijo` (auto, pedir, reservar, whatsapp o ninguno). Va bajo los
  40rem, respeta el borde de la pantalla (`safe-area`) y deja espacio para no tapar el pie.
- **El sello del pie:** «Hecho con La Mente», con el enlace de registro; sin marca, solo lo legal; y el correo del
  dueño para los datos de las personas.

### Responsivo

- **Todo mide el ancho de la página** (container queries sobre el `<article>`).
- **Teléfono (bajo 40rem):**
  - la barra lleva el logo, el nombre, el botón destacado y **un menú que se abre** con las secciones;
  - los bloques «junto» se apilan;
  - el botón fijo aparece abajo.
- **Tablet y escritorio:** la barra va con todos sus enlaces, los bloques «junto» en columnas y los encabezados a dos
  columnas donde ya lo hacen.

### Lo que se queda en el front

- Pedir los datos al servidor y armar cada `datos` y cada `enlaces` (con `linkNegocio`).
- La analítica y lo que va en `<head>`.
- La edición del panel (`alEditarDescripcion`).
- Las marcas de soporte (`data-soporte`), que se pasan como atributos, como en los bloques.

### Cómo se sabe que quedó bien

- **En motion-kit:**
  - la vitrina `#armazon` con los 29 diseños de dev y los datos de muestra;
  - su prueba visual (`verificar-armazon`): sin errores, sin correrse de lado en 390 px, el menú del teléfono con
    teclado (abrir, Escape, foco), el botón fijo solo en el teléfono, AA y movimiento reducido;
  - `probar-paquete`: una página con 3 bloques trae solo esos 3 y el armazón;
  - los pesos.
- **Contra el front:** la página entera de `PaginaNegocio` contra `Pagina`, con los mismos datos, al 0,5 % en
  1280 y 390 px. Las diferencias a propósito son las de los bloques y el menú del teléfono.

## Decisiones tomadas (mías; Aquiles puede corregirlas)

- **El nombre de la entrada es `motion-kit/armazon`,** no `motion-kit/pagina`: esa ya es la de los relatos.
- **El menú del teléfono es nuevo.** Hoy, bajo 40rem, la barra solo muestra el logo, el nombre y el botón, y no hay cómo
  llegar a las secciones. Se suma por «responsivo», como diferencia a propósito.
- **Solo se dibujan los tipos que traen datos en `bloques`.** El front decide qué hay; motion-kit no pregunta por
  módulos.
- **`precargarPagina(diseno)`** baja los bloques del diseño y, si hace falta, el encabezado del equipo y los relatos.
  El front la espera antes del primer dibujo, y nunca rechaza.

## Respuestas a la revisión del constructor (28-11, mías; Aquiles puede corregirlas)

1. **La forma de `datos`** es la de los bloques de motion-kit, la misma del encargo de la v0.17.0. El front ya las arma
   al migrar los bloques: `Pagina` no suma una capa nueva.
2. **«Se ve igual» se compara por partes,** no la página entera de una vez:
   - la barra, cada bloque (`[data-bloque]`), «lo más pedido», el pie y el botón fijo, cada uno al 0,5 %;
   - el alto total, con 2 px de diferencia como mucho;
   - las diferencias a propósito de los bloques (lo que ahora se lee sobre el acento) y el menú del teléfono quedan
     fuera, anotadas.
3. **El menú del teléfono** es un botón con `aria-expanded` que abre una lista de enlaces. Se cierra con Escape, al
   elegir un enlace o al tocar afuera, y el foco vuelve al botón. Es un poco de estado de React, sin librería. Se mide
   por el ancho de la página (container query), igual que el botón fijo.
4. **La barra y el botón fijo** van dentro del `<article>` con `container-type: inline-size`, como hoy en el front.
   Probado el 28-11: un `position: fixed` adentro sigue pegado a la ventana al bajar. La barra usa `sticky`.
5. **Las letras del tema** se cargan como ya lo hace `Tema` de motion-kit (`cargarLetra`), con `sinLetras` para quien
   las cargue por su cuenta. Es lo mismo que hoy (Google Fonts); cambiarlo es otra decisión.
6. **No hay armado en el servidor:** la página pública es solo del navegador (`createRoot`; la «página prearmada» es un
   JSON con los datos, no HTML). El front corre `precargarPagina(diseno)` junto con ese JSON y dibuja al tener los dos.
   `Pagina` no muestra nada en blanco: un bloque que todavía no está deja su lugar sin contenido, y la precarga evita
   que pase.
7. **Un tipo que motion-kit no conoce se salta en silencio,** y una versión que no conoce cae a la primera
   (`versionDe`). `Pagina` normaliza solo eso; el resto de `normalizarDiseno` queda en el front.
8. **`alEditarDescripcion`** pasa directo al encabezado, que ya la soporta (v0.16.0). Ningún contrato cambia.
9. **«Tiene datos» lo decide el front:** solo pone en `bloques` los tipos que tienen algo que mostrar. `Pagina` no
   revisa por dentro. Las cuentas que hoy hace `datosBarra` (barra, botones, banda, botón fijo) salen de qué tipos
   llegaron y de `enlaces`.
10. **Va como v0.18.0.** El front migra después de los bloques, con un interruptor (`PAGINA_MK`), y la comparación
    usa la página del front de la copia fija (`.superpowers/comparar-bloques`, que ya dibuja componentes del front).
11. **Los datos de prueba:** los 29 diseños con las muestras, más dos casos por diseño, uno «largo» (textos sin
    espacios, listas largas) y uno «vacío» (solo el encabezado).
12. **El peso** se mide comprimido (gzip), como siempre. El armazón va en su entrada, con un tope medido. La barra y el
    pie son chicos: se parten solo si el tope lo pide.

## Lo que queda al constructor

- La forma exacta de `negocio`, `enlaces` y `sello`, que sale de las props de `PaginaNegocio`.
- Cómo se cargan las letras del tema: con `cargarLetra` de motion-kit o con un callback.
- Los topes de peso, medidos.
- El orden de las tareas: el tema, después la composición, la barra, el botón fijo, el pie, los relatos y el
  encabezado del equipo.
