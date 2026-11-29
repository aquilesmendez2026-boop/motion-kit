# Tabla de nombres: de las variables de La Mente al ADN de motion-kit

Fase 0 de «Un solo motor» (`docs/superpowers/specs/2026-11-28-un-solo-motor-design.md`). Dice a qué variable `--mk-*`
va cada variable del front de La Mente. La revisa `npm run tabla`, que lee el front (solo lectura) y falla si aparece
una variable que no está aquí: así la tabla sigue al día aunque el front sume temas.

Destinos:
- `--mk-…`: la variable del ADN que la reemplaza. En la fase 1 el front la traduce (un archivo por front); en la fase 3
  (panel) y la 4 (página) las piezas leen `--mk-*` directo y la variable de La Mente se borra.
- **fase 2 (firma)**: es parte de la firma de un tema; pasa al contrato de temas en la fase 2.
- **fase 3 (pieza)**: es un detalle de una pieza del panel (botón, campo, fila, ícono); pasa con esa pieza en la fase 3.
- **se queda**: es distribución de una pantalla o una marca interna del front; no es del ADN.

Leído del front el 28-11-2026: `packages/ui/src`, `fronts/pagina-publica/src` y `fronts/panel/src` (sin pruebas).

## Color

| Variable de hoy | Destino | Nota |
|---|---|---|
| `--lm-fondo` | `--mk-fondo` | página (paleta) |
| `--lm-superficie` | `--mk-superficie` | |
| `--lm-texto` | `--mk-texto` | |
| `--lm-textoSuave` | `--mk-suave` | |
| `--lm-borde` | `--mk-borde` | |
| `--lm-acento` | `--mk-acento` | |
| `--lm-sobreAcento` | `--mk-sobre-acento` | |
| `--lm-sol` | `--mk-cartel` | panel: el amarillo de carteles y foco |
| `--lmt-sol` | `--mk-cartel` | |
| `--lmt-sobre-sol` | `--mk-texto` | la tinta sobre el amarillo |
| `--lmt-acento` | `--mk-acento` | cada tema del panel; borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-sobre-acento` | `--mk-sobre-acento` | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-tinta` | `--mk-texto` | |
| `--lmt-tinta-suave` | `--mk-suave` | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-hoja-fondo` | `--mk-superficie` | |
| `--lmt-campo-fondo` | `--mk-superficie` | borrada del panel del front (fase 3, v0.9.2, 28-11): ya nadie la lee |
| `--lmt-fantasma-borde` | `--mk-fantasma-borde` | borde del botón fantasma (la definen los temas del panel; «lamente», el 28 % del texto) |
| Chakra `fondo` | `--mk-fondo` | ya traducido en `theme.ts` |
| Chakra `superficie` | `--mk-superficie` | ya traducido |
| Chakra `tinta` | `--mk-texto` | ya traducido |
| Chakra `tinta-suave` | `--mk-suave` | ya traducido |
| Chakra `borde` | `--mk-borde` | ya traducido |
| Chakra `purple-600` | `--mk-acento` | ya traducido |
| Chakra `green-600` | `--mk-bien` | ya traducido |
| Chakra `red-600` | `--mk-mal` | ya traducido |

## Forma

| Variable de hoy | Destino | Nota |
|---|---|---|
| `--lmt-trazo` | `--mk-trazo` | `2.5px solid <tinta>` en «lamente» |
| `--lm-trazo` | `--mk-trazo` | alias del panel |
| `--lmt-hoja-borde` | `--mk-trazo` | |
| `--lmt-hoja-radio` | `--mk-radio-tarjeta` | hojas, globos, tarjetas |
| `--lmt-sombra` | `--mk-sombra` | `6px 6px 0 <tinta>`; borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-hoja-sombra` | `--mk-sombra` | |
| `--lmt-boton-radio` | `--mk-radio-boton` | |
| `--lm-boton` | `--mk-radio-boton` | página: la forma de los botones de la marca |
| `--chakra-radii-*` (que pone `TemaPagina`) | `--mk-esquina` | página: las esquinas de tarjetas y botones de los bloques (`motion-kit/bloques`, desde la v0.11.0). Mientras dure la transición, los bloques leen `--chakra-radii-*` de respaldo |
| `--chakra-radii-full` (que pone `TemaPagina`) | `--mk-esquina-redonda` | página: lo redondo de los bloques (rayitas, iniciales, el logo) |
| `--lmt-boton-sombra` | `--mk-sombra-suave` | `3px 3px 0 <tinta>` |
| `--lmt-boton-hundir` | `--mk-hundir` | `translate(2px, 2px)` |
| `--lmt-campo-radio` | `--mk-radio-campo` | borrada del panel del front (fase 3, v0.9.2, 28-11): ya nadie la lee |
| `--lmt-boton-ancho` | fase 3 (pieza) | ancho del trazo del botón |
| `--lmt-boton-sombra-suave` | fase 3 (pieza) | botón fantasma |
| `--lmt-boton-radio-grande` | fase 3 (pieza) | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-hundir-grande` | fase 3 (pieza) | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-pildora` | fase 3 (pieza) | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-levantar` | fase 3 (pieza) | al pasar el mouse; borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-sombra-pasar` | fase 3 (pieza) | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-sombra-chica` | fase 3 (pieza) | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-sombra-mini` | fase 3 (pieza) | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-sombra-hundida` | fase 3 (pieza) | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-elegida-sombra` | fase 3 (pieza) | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-cabeza-sombra` | fase 3 (pieza) | `EncabezadoModulo` → `CabezaSeccion` |
| `--lmt-radio-icono` | fase 3 (pieza) | `IconoModulo`; borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-radio-icono-chico` | fase 3 (pieza) | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-radio-foto` | fase 3 (pieza) | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-fila-borde` | fase 3 (pieza) | `TarjetaItem` |
| `--lmt-fila-radio` | fase 3 (pieza) | |
| `--lmt-campo-borde` | fase 3 (pieza) | `Campo`; borrada del panel del front (fase 3, v0.9.2, 28-11): ya nadie la lee |
| `--lmt-campo-alto` | fase 3 (pieza) | borrada del panel del front (fase 3, v0.9.2, 28-11): ya nadie la lee |
| `--lmt-campo-pasar` | fase 3 (pieza) | borrada del panel del front (fase 3, v0.9.2, 28-11): ya nadie la lee |
| `--lmt-campo-foco` | fase 3 (pieza) | borrada del panel del front (fase 3, v0.9.2, 28-11): ya nadie la lee |
| `--lmt-campo-error` | fase 3 (pieza) | borrada del panel del front (fase 3, v0.9.2, 28-11): ya nadie la lee |
| `--lmt-campo-levantar` | fase 3 (pieza) | borrada del panel del front (fase 3, v0.9.2, 28-11): ya nadie la lee |

## Letra

| Variable de hoy | Destino | Nota |
|---|---|---|
| `--lmt-cartel` | `--mk-fuente-cartel` | ya traducido en el panel |
| `--lm-fuenteTitulo` | `--mk-fuente-titulo` | |
| `--lm-fuenteTexto` | `--mk-fuente-texto` | |
| `--lm-tituloPeso` | `--mk-titulo-peso` | del tema de la página (catálogo de temas) |
| `--lm-tituloMayusculas` | `--mk-titulo-mayusculas` | del tema de la página (catálogo de temas) |
| `--lm-tituloEspaciado` | `--mk-titulo-espaciado` | del tema de la página (catálogo de temas) |
| `--lm-tituloBrillo` | `--mk-titulo-brillo` | del tema de la página (catálogo de temas) |

## Ritmo

El front no tiene hoy una variable de ritmo. La página tiene el ajuste `entrada` (`ninguna`, `suave`, `escena`) por
bloque, que es otra cosa (cómo entra un bloque) y pasa con el catálogo en la fase 4. El panel parte con `--mk-ritmo-*`
sin definir (el ritmo de hoy, «vivo»).

## Firma de temas y marcas de pantalla

| Variable de hoy | Destino | Nota |
|---|---|---|
| `--lmt-mantel` | fase 2 (firma) | tema «picada»; borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-cielo` | fase 2 (firma) | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-poste` | fase 2 (firma) | tema «barberia»; borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lmt-pulso` | fase 2 (firma) | borrada del panel del front (fase 3, 28-11): ya nadie la lee |
| `--lm-grupo` | `--mk-grupo` | el color de cada grupo de la barra lateral; el front lo sigue declarando en cada grupo (los temas lo usan en sus sombras) |
| `--lm-paso` | se queda | el color de cada paso en las tarjetas de pasos |
| `--lm-hueco` | se queda | distribución de `PreciosLista` |

## Temas (se juntan en la fase 2)

| De dónde | Ids |
|---|---|
| Página: paletas (`contrato-diseno.json`) | clasica, arena, bosque, oceano, terracota, ciruela, noche, menta, neon, papel, rock, rustico |
| Página: temas | clasico, papel, rock, rustico, neon, mano, retro, bruto, deco, andino, hamburgueseria, peruano |
| Página: mezclas | 24 (cafe-de-barrio, hamburguesa-de-noche, cocina-de-la-casa, …) |
| Panel: `data-tema-panel` | lamente, barberia, calma, cancha, clinica, cuaderno, cultivo, noche, pastel, patitas, picada, rock, salon, taller |
| motion-kit: `ESTILOS` | boton, neon, retro, rock, anime, pelicula |

Repetidos a mirar en la fase 2: `rock` (los tres), `neon` (página y motion-kit), `noche` (paleta y panel), `retro`
(página y motion-kit), `papel` (paleta y tema).
