# El taller de bloques (`#taller`): diseño corto

Fecha: 28-11-2026. Aprobado por Aquiles: «si, apruebo el diseño, sigue con el plan».

## Para qué

Aquiles quiere **ver el esqueleto en motion-kit**: la página entera de un negocio, con una barra lateral para cambiar
cómo se ve cada bloque. Es el lugar donde se van a mirar las versiones nuevas de la fase que viene (las del inventario
de cba y Ni Tan Mal: `2026-11-28-inventario-cba-nitanmal.md`). Pedido: «quiero ver el esqueleto en motion kit, debe
tener una barra lateral para cambiar como se ve el bloque».

## Qué es

- Una vitrina de la demo, `#taller`. **No va en el paquete** (no suma peso). Si después la quiere el panel, se publica.
- **Al centro**, la página entera con `Pagina` (motion-kit/armazon) y los datos de muestra de la vitrina `#armazon`.
- **La barra lateral:**
  - tema y paleta (de `motion-kit/temas`);
  - ancho de la vista: teléfono (390 px) o escritorio;
  - la lista de bloques de la página, en su orden;
  - del bloque elegido: su versión, cada ajuste del contrato (`fondo`, `corte`, `entrada`, `alineacion`, `ancho`,
    `tarjetas`, `espacio`, `efecto`, `alto`, `letras`, o «el de siempre»), si se ve y si va junto al siguiente;
  - la marca de la página: botones, aire y botón fijo;
  - copiar el enlace y volver a empezar.
- **Todo sale del contrato** (`BLOQUES`, `AJUSTES`, `FIJOS`): una versión nueva aparece sola en la barra.
- **Tocar un bloque en la página** también lo elige, y elegirlo en la barra lo marca y lo trae a la vista.
- **En el teléfono** (la demo abierta en un teléfono, bajo 48rem), la página ocupa el ancho y la barra es una hoja que
  sube desde abajo (`BottomSheet`), con un botón «Ajustar».
- **Lo elegido queda en la dirección** (`#taller?tema=…&precios.version=…`): se comparte o se abre por QR
  (`npm run dev:red`).

## Cómo (decisiones de quien construye)

- **La página va en un `<iframe>`** con la ruta `#taller?vista&…`. Así el ancho «teléfono» es una ventana de verdad de
  390 px: el botón fijo, la barra fija y las container queries se portan como en un teléfono. Con un `<div>` angosto el
  botón fijo quedaba pegado a la ventana grande.
- Barra e iframe se hablan con `postMessage` (mismo origen): la barra manda el estado; la vista avisa qué bloque se tocó.
  En la vista, un toque elige el bloque y no sigue los enlaces.
- La dirección se actualiza con `history.replaceState` (sin llenar el historial).
- El estado es puro y se prueba aparte (`demo/taller/estado.ts`): leer y escribir la dirección, validar contra el
  contrato (lo desconocido se descarta) y armar el diseño. El encabezado no se esconde y un fijo no va junto, como en
  `normalizarDiseno` del front.
- Los datos de muestra salen de `demo/Armazon.tsx` a `demo/datos-muestra.ts`, para que las dos vitrinas usen los mismos.
- La barra usa piezas de `motion-kit/interfaz` (`Selector`, `Interruptor`, `Copiar`) y `BottomSheet`.

## Enfoques que se descartaron

- **Una barra encima de `#bloques`:** muestra cada bloque suelto, no la página entera. Aquiles pidió el esqueleto.
- **Publicar el taller como pieza del paquete:** suma peso y API que nadie usa todavía. Se puede hacer después.

## Fuera

- Guardar diseños (eso es del panel y del backend).
- Editar textos o datos de los bloques: el taller cambia cómo se ve, no qué dice.
