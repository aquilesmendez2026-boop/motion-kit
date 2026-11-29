# Versiones nuevas, tanda 2 (v0.21.0)

> Para quien lo ejecute: superpowers:executing-plans, tarea por tarea, con TDD.

**Meta:** `precios` «cartel» (el cartel de imprenta de cba) y `encabezado` «reserva» (un botón por calendario, de cba).
Orden de Aquiles: «si, parte por la tanda 2». Estudio: el del 29-11 (tanda 1, misma fuente).

## Decisiones (mías, para revisar)

- **Cartel:** cada `ResumenLista` puede traer `completa?: ListaPrecios` (la lista entera, de
  `/publico/precios/{slug}/{listaId}`: el front la pide y la pasa). Cada lista completa se dibuja como cartel: título con
  el trío de su ícono, y
  - formato «tabla»: una tabla de verdad con celdas sueltas (cabeceras en el acento, nombres de fila teñidos), que se
    desliza de lado en el teléfono;
  - formato «lista»: cada grupo en una caja de borde marcado con su nombre en un **banderín** de puntas en V montado
    sobre el borde; nombre y precio por fila. Dos columnas desde 48rem.
  Las listas sin `completa` van como enlaces (como «boton»). Al final, el botón «Ver precios». La animación de la lista
  («aparecer» o «flotar») se respeta, solo con transform y opacity; «flotar» se para fuera de pantalla y con
  movimiento reducido no hay ninguna. Un ítem agotado dice «Agotado».
- **Reserva:** `DatosEncabezado.calendarios?: { nombre, href, externo? }[]` (hasta 3): el logo, el nombre, la frase y
  un botón por calendario (ícono, nombre, «Ver horas disponibles», flecha), con el acento del tema (los calendarios no
  tienen color). Sin calendarios, los botones de siempre. **El armazón los arma solo** desde `bloques.agenda`
  (`datos.calendarios` y `enlaces.calendario(id)`) cuando el encabezado es «reserva»: el front no cambia nada.
- **Contrato:** al final de cada lista, como en la tanda 1. El backend copia el contrato de v0.21.0.

## Puntos a revisar

1. Una tabla con muchas columnas en 390: se desliza dentro de su caja, la página no se corre de lado.
2. Un banderín con un nombre de grupo largo: no se sale de la caja (se corta con «…» y el nombre completo queda en
   `title`).
3. «flotar» con movimiento reducido y fuera de pantalla: quieto.
4. «reserva» sin agenda, con 1 calendario y con 5 (muestra 3); un calendario con nombre largo en 390.
5. «cartel» con todas las listas sin `completa`: igual se ve (enlaces) y no queda vacío.

---

### Tarea 1: `precios` «cartel»

**Archivos:** `src/diseno/datos.ts`, `src/bloques/BloquePrecios.tsx`, `src/bloques/precios-css.ts` (o un CSS propio
del cartel), `src/bloques/ejemplos.ts` (una lista completa de cada formato), `pruebas/versiones-tanda2.test.ts`.

- Pruebas: contrato; tabla con `<table>`, cabeceras y filas; lista con un banderín por grupo y sus ítems; enlace «Ver»
  a `enlaces.lista(id)`; lista sin `completa` como enlace; agotado; el CSS de «flotar» se para con `data-quieto` y no
  hay animación con movimiento reducido.

### Tarea 2: `encabezado` «reserva» y el armazón

**Archivos:** `src/diseno/datos.ts`, `src/bloques/BloqueEncabezado.tsx`, `src/bloques/encabezado-css.ts`,
`src/armazon/Pagina.tsx`.

- Pruebas: contrato; con calendarios, un enlace por calendario (hasta 3) con «Ver horas disponibles»; sin calendarios,
  los botones de siempre; `Pagina` con encabezado «reserva» y `bloques.agenda` arma los enlaces; con otra versión, el
  encabezado no recibe calendarios.

### Tarea 3: pesos, contrato, documentos, v0.21.0

- `npm run contrato`, topes (lo medido + 0,3), `docs/CATALOGO.md`, `CHANGELOG.md`, versión 0.21.0.
- Capturas en 390 y 1280; `verificar --desde=v0.20.0`; humo.
