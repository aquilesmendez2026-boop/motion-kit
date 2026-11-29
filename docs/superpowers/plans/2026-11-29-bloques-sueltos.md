# Bloques sueltos: registro, directorio y artículo (v0.26.0)

> Para quien lo ejecute: superpowers:executing-plans, con TDD.

**Origen:** Aquiles, «hagamos lo que falta en motion para cerrar» y «la página de La Mente puede ser para influencer,
podcast y streamer; se debe adaptar a cualquier necesidad» (29-11). Fuente: cba (`BeneficiosRegistro`) y Ni Tan Mal
(`PodcastsPage`, `BlogPostPage`).

## Decisiones (mías, para revisar)

1. **Bloque nuevo `registro`** (versión `beneficios`): invita a crear una cuenta en la página.
   - Título, hasta 4 beneficios con check y el botón «Crear mi cuenta», que va a «Mi cuenta» (`enlaces.cuenta`, que
     el armazón ya recibe).
   - **Los beneficios salen de lo que la página tiene:**
     - sellos: «Junta sellos y canjéalos por premios»;
     - agenda: «Reserva más rápido y ve tus horas»;
     - pedidos: «Pide de nuevo en un toque»;
     - eventos: «Inscríbete a los eventos»;
     - sorteos: «Participa en los sorteos»;
     - encuestas: «Vota en las encuestas»;
     - clases: «Inscríbete a las clases».

     Sin ninguno, «Guarda tus datos para la próxima vez».
   - Sin enlace a la cuenta, no se dibuja. **Sin backend nuevo.**
2. **Bloque nuevo `directorio`** (versión `tarjetas`): tarjetas con imagen, título, descripción y enlace, para lo que
   el dueño quiera listar (los podcasts de una red, los canales de un streamer, las marcas de un influencer, los locales
   de una cadena).
   - `datos.tarjetas: { tarjetaId, titulo, descripcion?, imagenUrl?, url? }[]`, hasta 24, en grilla.
   - **Pide backend:** un módulo que guarde las tarjetas (encargo).
3. **`Articulo`** (entrada nueva `motion-kit/articulo`): la entrada de una novedad, para su página interna.
   - Título, fecha, resumen, portada y los bloques que el backend ya guarda: texto, imagen con pie, y video de YouTube
     (sin cookies, perezoso, como «en vivo»).
   - Con el enlace para volver.
   - **Sin backend nuevo:** el front cambia su `Novedades.tsx` por esta pieza.
4. Contrato: `registro: ["beneficios"]` y `directorio: ["tarjetas"]`, al final de los tipos.

## Puntos a revisar

1. Registro sin módulos que den beneficios, y con más de 4.
2. Directorio con tarjetas sin imagen, sin enlace, con textos largos sin espacios (390); con 1 tarjeta.
3. Artículo con un bloque de tipo desconocido, un video sin id, una imagen sin url: no rompe.
4. Enlaces del directorio: otra pestaña solo si son de afuera (https).
5. 44 px y AA en los botones y enlaces de los tres.

### Tarea 1: `registro`
### Tarea 2: `directorio`
### Tarea 3: `Articulo` y su entrada
### Tarea 4: vitrina, pesos, documentos, v0.26.0
