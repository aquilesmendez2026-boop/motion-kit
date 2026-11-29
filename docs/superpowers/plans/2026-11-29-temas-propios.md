# Temas propios: crear temas de página desde el Estudio (v0.25.0, parte de motion-kit)

> Para quien lo ejecute: superpowers:executing-plans, con TDD.

**Origen:** Aquiles, «¿ya podemos crear temas completos desde el Estudio?» y «hace todo» / «hagamos lo que falta en
motion para cerrar» (29-11). Hoy el Estudio solo elige entre los 12 temas de página programados en motion-kit.

## Decisiones (mías, para revisar)

- **Un tema propio parte de un tema base** (uno de los de página) y cambia lo que se ve:
  - los 7 colores;
  - la letra de los títulos (de un catálogo cerrado: las que ya usan los temas, con su archivo de Google), su peso,
    las mayúsculas y el espaciado;
  - la forma de los botones y de las tarjetas;
  - la capa del encabezado (de las que ya existen, o «ninguna»).

  Hereda el resto de su base: movimiento, titileo del neón, brillo del clásico y escena de la hamburguesería. Así
  ninguna pieza programada queda sin dueño.
- **El dato** (lo que guarda el backend y edita el Estudio):
  `{ id: "propio-<…>", nombre, base, colores?, fuente?, peso?, mayusculas?, espaciado?, radioBoton?, radioTarjeta?, capa? }`.
- **`validarTemaPropio(dato)` lo revisa y lo arma** como un `Tema` de motion-kit, o devuelve los errores en español.
  Revisa:
  - el prefijo `propio-`, para que nunca choque con un tema de la casa;
  - que la base exista;
  - los colores en `#rrggbb` y con **contraste AA** (texto sobre fondo y sobre superficie, suave sobre fondo, sobre el
    acento sobre el acento: 4,5);
  - que la letra, el peso, el espaciado, los radios y la capa sean del catálogo.
- **El catálogo va en el contrato de temas** (`temas-motionkit.json`, clave nueva `propio`): bases, letras, pesos,
  espaciados, radios, capas y el contraste mínimo. El backend valida con lo mismo y el Estudio ofrece lo mismo.
- **La página:** `TemaArmazon` marca `data-tema` con la base (hereda sus reglas) y `data-mk-tema` con el id propio.
  `Pagina` pasa al encabezado la base (para el brillo y la escena) y la capa elegida. Con colores propios, quien usa
  la página no pasa paleta.
- **Fuera:**
  - los adornos con nombre del panel, que son del panel y no de la página;
  - temas propios para el panel;
  - el editor del Estudio y el guardado (encargos al front y al backend).

## Puntos a revisar

1. Un dato con un campo de más, un tipo raro (número en vez de texto) o un id de 200 caracteres: errores claros, no
   se rompe.
2. Colores que no cumplen AA: se rechaza con el par que falla.
3. Base «clasico» (sin letra ni forma propias): la letra y la forma propias igual se aplican.
4. Capa «ninguna» sobre una base que tiene capa (rock): sin capa.
5. Un tema propio basado en neón conserva el titileo; uno basado en hamburguesería, la escena.

### Tarea 1: `validarTemaPropio` y el catálogo

**Archivos:**
- crear `src/temas/propio.ts` (`PREFIJO_PROPIO`, `catalogoPropio()`, `validarTemaPropio()`);
- crear `src/bloques/capas.ts` (la lista de capas, que `CapaTema` vuelve a exportar);
- `src/temas/tipos.ts` (`Tema.base?`, `Tema.capa?`);
- `src/temas/contrato.ts` (clave `propio`);
- `src/entradas/temas.ts`;
- `pruebas/temas-propios.test.ts`.

### Tarea 2: la página lo usa

**Archivos:** `src/armazon/TemaArmazon.tsx`, `src/armazon/Pagina.tsx`, `src/bloques/BloqueEncabezado.tsx`
(`capa?`), `demo/datos-muestra.ts` y el taller (`tema=propio-demo`), pruebas.

### Tarea 3: documentos, contrato, pesos y v0.25.0

`npm run contrato`, topes, `docs/CATALOGO.md`, `CHANGELOG.md`, `verificar --desde=v0.24.0`, humo.
