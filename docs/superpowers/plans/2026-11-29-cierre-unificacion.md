# Cierre de la unificación: nombres, campos del encabezado y detalles (v0.27.0)

> Para quien lo ejecute: superpowers:executing-plans, con TDD. Rama local `cierre-unificacion` (sobre `bloques-sueltos`).

**Origen:** Aquiles, «sí, sigue con los 3 puntos y después publicamos todo» (29-11). Fase 5 de «Un solo motor»
(`docs/superpowers/specs/2026-11-28-un-solo-motor-design.md`): el Estudio y el editor leen todo de motion-kit, sin
copias. Análisis del front: `cerebro-aquiles/lamente/ANALISIS_2026-11-28_estudio-fase5.md`.

## Estado (para retomar)

- Ramas locales sin publicar, en cadena:
  - `membresia` (v0.24.0);
  - `temas-propios` (v0.25.0);
  - `bloques-sueltos` (v0.26.0, con arreglos `02b5da6`);
  - `cierre-unificacion` (esta).

  Al final se publica todo junto: pide el OK explícito de Aquiles; el permiso no deja pasar a `dev` sin él.
- Encargos pendientes de mandar al terminar: membresía, temas propios, bloques sueltos y este cierre.

## 1. Contrato de nombres (`contrato/nombres-motionkit.json`)

- **Fuente única:** `src/diseno/nombres.ts`, transcrito de lo que hoy el front escribe a mano.
  - En `lamente-front/fronts/panel/src/pages/EditorDiseno.tsx`: `NOMBRES` de bloques, `VERSIONES`, `TEXTO_*` y
    `OPCIONES_MARCA`, y los nombres de los valores de los ajustes.
  - En `fronts/panel/src/estudio/nombres.ts`: los nombres del encabezado del equipo.
  - En `PaginaEstudio.tsx`: `RELATOS_BLOQUE`, `RELATOS_FONDO`, `FIGURAS`, `NOMBRE_FONDO`, `NOMBRE_CORTE` y
    `MAX_CON_AJUSTE`.
- **Lo que trae:**
  - `bloques[tipo]`: el nombre;
  - `versiones[tipo][version]`: `{ nombre, frase }`, uno por cada versión del contrato de diseño, sin huecos;
  - `ajustes[ajuste][valor]`: el nombre;
  - `marca`: los botones y el botón fijo;
  - `encabezado` (los del Estudio);
  - `relatos` y `figuras`;
  - `reglas: { maxConAjuste: 3 }`.
- Lo genera `npm run contrato` y lo lista `indice.json`. Una prueba exige que cada tipo, versión y valor de ajuste del
  contrato de diseño tenga nombre.
- `componer.ts` usa estos nombres (no su copia `NOMBRES`).

## 2. Los campos de la receta del encabezado

- `contrato/encabezado-motionkit.json` suma `campos`: cada campo de la receta con su grupo (forma, movimiento,
  fondo, textos…), su nombre y su tipo (lista, texto con tope, número, sí/no).
- Así el Estudio ofrece las 15 listas y los campos que hoy no muestra (`luz`, `mover`, `ahorro`, `forma`, `altoCelular`,
  `apertura`, `fotoViva`…), sin escribirlos a mano.

## 3. Detalles menores (los de las revisiones)

- **Artículo:**
  - `alt=""` cuando hay pie (si no, el lector lo dice dos veces);
  - la flecha de «Volver» con `aria-hidden`;
  - párrafos también con `\r\n\r\n`;
  - las imágenes del cuerpo con proporción, para que no muevan la página;
  - datos `null` en `bloques` sin romper.
- **Directorio:** `key` de respaldo con ids repetidos o faltantes; datos o tarjetas `null` sin romper.
- **Registro:** `datos` indefinido sin romper.
- **En vivo:**
  - la url de la transmisión en `href` solo si es `http(s)`;
  - la cuenta deja su intervalo al llegar a cero;
  - un solo aviso del lector cuando están «directo» y el bloque a la vez.
- **Membresía:** el check con `SOBRE_ACENTO`.
- **Taller:** el tema y la paleta de la dirección se validan.

## Revisión final (Sonnet, 29-11)

- **Arreglado, cada uno con su prueba que falló primero:**
  - `iman` estaba descrito como «Botones imán»; es «Letras con imán» (grupo textos): aparta las letras del título.
  - Cinco listas del formulario sin nombres: `variante`, `luz`, `mover`, `ahorro`, `forma`. Una prueba exige nombre
    para cada valor de `LISTAS_RECETA`.
  - «Abrir en…» quedaba como botón muerto cuando la url no es web; ahora no se dibuja.
- **Menores, para después:**
  - `CuentaRegresiva` podría fijar la hora al empezar el efecto (hoy espera el primer segundo).
  - El taller acepta cualquier `propio-*` en la dirección; el armazón valida de verdad.
  - Las imágenes del artículo van sin proporción: el backend no guarda sus medidas.
  - Los adornos de los temas no salen en `estilos.css` (se inyectan al usarse).
