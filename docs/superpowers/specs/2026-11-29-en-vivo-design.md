# «En vivo»: la página dice cuándo el negocio transmite

29-11-2026. Paquete 1 de la fase de bloques nuevos. Orden de Aquiles: «si, parte por el 1, en vivo» y «si, a mano,
avanza con tu propuesta».

## Para qué

Que la página de un negocio que transmite (un podcast como Ni Tan Mal, una iglesia, clases en línea, un local que
hace directos) muestre **cuándo está en vivo** y **cuándo es la próxima transmisión**, y lleve a verla. Hoy La Mente no
tiene nada de esto: el negocio lo avisa por sus redes y la página no se entera.

## Qué se ve (tres piezas)

1. **Encabezado «directo»** (versión nueva de `encabezado`):
   - **en vivo:** una píldora «EN VIVO» con un punto que late, el título de la transmisión (o el nombre del negocio) y un
     botón «Ver en vivo» (al bloque «en vivo» si la página lo tiene; si no, a la transmisión, en otra pestaña);
   - **con próxima transmisión:** la píldora «PRÓXIMA TRANSMISIÓN», su título y una cuenta regresiva (días, horas,
     minutos y segundos); al llegar a cero dice «Comienza pronto»;
   - **sin nada:** como «centrado» (logo, nombre, frase y los botones de siempre).
2. **Bloque nuevo «en vivo»** (`envivo`, versión `video`):
   - **en vivo:** el video incrustado (16:9), su título y «Abrir en <plataforma>»;
   - **con próxima transmisión:** una tarjeta con la fecha, el título y la cuenta regresiva;
   - **sin nada:** no se dibuja.
3. **El punto «en vivo» en las redes:** en el bloque `enlaces` (versiones «botones», «marquesina» y «redes»), el enlace de
   la plataforma que está transmitiendo lleva un punto rojo que late y la palabra «En vivo».

## Cómo se entera la página (decidido: a mano)

- En el panel, en **Redes**, el dueño prende **«Estoy en vivo»**, pega el enlace de la transmisión (YouTube, Twitch o
  Kick) y, si quiere, un título. **Se apaga solo a las 4 horas** (para que no quede «en vivo» si se le olvida); prenderlo
  de nuevo vuelve a contar.
- En el mismo lugar, **«Próxima transmisión»**: fecha, hora (de Chile) y título. Se borra sola cuando pasa.
- Detectarlo solo (consultando YouTube, Twitch o Kick) queda para después.

## Lo que pide cada uno

### lamente-backend (núcleo `contenido`, módulo `enlaces`)

- Guardar por negocio, junto a sus enlaces:
  - `envivo: { url, titulo?, desde, hasta }`;
  - `proxima: { fecha, hora, titulo }`.
- Validar `url` con los dominios de su red (los de `REDES`: youtube, twitch, kick).
- `titulo`: hasta 120 caracteres.
- `hasta = desde + 4 h`.
- `GET /publico/enlaces/{slug}` suma, **solo si corresponde**:
  - `envivo: { plataforma: "youtube"|"twitch"|"kick", url, videoId?, canal?, titulo? }`, mientras `ahora < hasta`.
    `videoId` sale con `idYoutube` (el de novedades); `canal` es el usuario de Twitch o Kick sacado de la url.
  - `proxima: { inicio, titulo }`, mientras no haya pasado. `inicio` va **en ISO con el desfase de Chile**
    (`2026-12-05T21:00:00-03:00`), calculado con `America/Santiago`: la cuenta no depende del reloj del visitante.
- La caché pública sigue en 60 s: la página puede tardar hasta un minuto en enterarse.
- Copiar el contrato de motion-kit (tipo de bloque nuevo `envivo`, versión `directo`).

### lamente-front

- **Panel:** en Redes, el interruptor, el enlace, el título y la próxima transmisión.
- **Página:** pasa `envivo` y `proxima` a `Pagina` (en `negocio`).
- **Editor:** el bloque «En vivo» y la versión «Directo» del encabezado, con sus nombres.
- Volver a pedir `/publico/enlaces` cada 60 s mientras la página esté a la vista es opcional (no está en esta tanda).

### motion-kit

- `NegocioPagina` suma `envivo?` y `proxima?`, y `Pagina` los reparte: al encabezado «directo», al bloque `envivo` y al
  bloque `enlaces` (para el punto).
- **El encabezado «directo»:** una versión más, en `BloqueEncabezado`.
- **El bloque `envivo`:** nuevo, que baja aparte como los demás. Ve en la vitrina, el taller y las pruebas visuales.
- **El punto en las redes.**
- **Contrato:** `envivo: ["video"]` y `directo` al final de `encabezado`. Se suma, no cambia la versión del contrato.

## Decisiones de detalle (mías, tras la revisión del diseño)

1. **Ruta aparte en el backend:** `PUT /panel/tenants/{id}/envivo` con `{ activo, url?, titulo?, proxima? }`. El
   `PUT .../enlaces` de hoy reemplaza la lista entera y no acepta otros campos: así un guardado de enlaces nunca borra el
   «en vivo». `exportar` y el borrado de un negocio dado de baja los incluyen. El backend puede elegir otro nombre.
2. **El servidor pone la hora:** el panel manda `{ activo: true, url, titulo }` y el servidor fija
   `desde = ahora` y `hasta = ahora + 4 h`. Si ya estaba en vivo (`ahora < hasta`), guardar de nuevo cambia el enlace o
   el título y **conserva** las 4 h. Apagar es `{ activo: false }`. Prenderlo de nuevo después de apagarse vuelve a
   contar.
3. **El punto en las redes** va en cada enlace cuya `red` es la plataforma que transmite. Si el negocio no tiene esa
   red en sus enlaces, no se agrega nada: el encabezado y el bloque ya avisan.
4. **El bloque `envivo` no tiene datos propios en el diseño:** solo versión, visible y ajustes, como `contacto` o
   `ubicacion`. `Pagina` le pasa `negocio.envivo` y `negocio.proxima`. Se dibuja si hay uno de los dos; si no, se salta.
   Lo mismo para el punto de `enlaces` y para el encabezado «directo».
5. **Un front viejo que no conoce `envivo`** no lo dibuja: `Bloque` con un tipo desconocido no dibuja nada (ya hay
   prueba). El editor del front lo ofrece cuando suba de versión. El backend acepta el tipo al copiar el contrato
   (encargo).
6. **El video:**
   - YouTube se incrusta solo con `videoId`;
   - Twitch y Kick, con su canal; Twitch lleva `parent` = `location.hostname`, que se lee al montarse, así funciona en
     el dominio propio, la vista previa y la demo.
   - Si no se puede incrustar (una url de canal sin video, o una plataforma sin canal), queda solo el botón
     «Abrir en <plataforma>», sin caja vacía.
7. **Reloj inyectable:** el encabezado y el bloque aceptan `ahora?: () => number` (por defecto `Date.now`). La
   vitrina, el taller y las pruebas fijan la hora; así las capturas no cambian.
8. **La hora es siempre de Chile** (`America/Santiago`), como los eventos. Una próxima transmisión con fecha pasada se
   rechaza al guardar (400). Si pasa estando guardada, deja de mostrarse.

## Reglas y cuidados

- **El video:**
  - YouTube con `youtube-nocookie.com`;
  - Twitch con `player.twitch.tv` (pide `parent` = el dominio de la página);
  - Kick con `player.kick.com`.
  - Todos con `loading="lazy"`, sin reproducir solos, con `title` y el `sandbox` y el `referrerPolicy` que ya usa
    `Novedades.tsx` del front.
  - **Sin chat** en esta tanda.
- **Movimiento:**
  - el punto late con `opacity`; con movimiento reducido queda fijo; fuera de pantalla (`data-quieto`) se para;
  - la cuenta cambia los números cada segundo, sin animación (con movimiento reducido igual se actualiza: es
    información, no adorno).
- **Hora:** la cuenta usa `inicio` con su desfase. Una fecha inválida o pasada no se muestra.
- **Accesible:**
  - 44 px y AA;
  - la cuenta tiene un texto para el lector de pantalla («Comienza en 2 días y 3 horas»), que se actualiza a lo más
    cada minuto (no cada segundo);
  - el punto «en vivo» va con su texto.
- **Peso:** el bloque `envivo` baja aparte (tope: lo medido + 0,3). El encabezado y los enlaces suben lo que suban,
  medido.

## Fuera de esta tanda

- La detección automática.
- El chat.
- Que la página se entere sola sin recargar (opcional del front).
- Las notificaciones.
- Grabar la transmisión.
- Más de una transmisión a la vez.

## Lo que queda a quien construye

- Los textos exactos (en español de Chile, cortos).
- El dibujo fino de la píldora y de la cuenta, con el estilo de los bloques de hoy.
- Cómo se ve en los temas del taller.
- La vitrina y la parte de `verificar-bloques`.

## Fuente

Ni Tan Mal:
- `nitalmal/src/organisms/heroes/HeroLive.tsx`;
- `organisms/LiveSection.tsx`;
- `blocks/Live*`;
- el backend `GET /live` y `PUT /live`, más la agenda.

De ahí se toma la idea. No se copia su manejo de la hora, que usa la del visitante, ni su video, que carga sin
`nocookie` y reproduce solo.
