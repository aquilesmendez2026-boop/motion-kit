# Membresía: precios «plan» (v0.24.0)

> Para quien lo ejecute: superpowers:executing-plans, con TDD.

**Origen:** Aquiles, «hace todo» (29-11), tras la lista de paquetes: membresía, temas desde el Estudio, bloques sueltos.
Fuente: Ni Tan Mal, `nitalmal/src/pages/PremiumPage.tsx` (tarjeta de plan: precio grande por mes, beneficios con
check, un botón ancho).

## Decisiones (mías, para revisar)

- **Sin datos nuevos del backend.** Un plan es un ítem de una lista de precios (formato «lista»), que el front pasa
  completa como en «cartel» (`ResumenLista.completa`):
  - `nombre`: el nombre del plan;
  - `precio`: el texto libre de siempre; si trae una barra (`$4.990 / mes`), lo de antes es el monto grande y lo de
    después el período;
  - `descripcion`: los beneficios, uno por línea (también separa `·` y `;`);
  - `ficha.etiquetas` con `recomendado`: el plan destacado (borde del acento y la marca «Recomendado»);
  - `agotado`: «Sin cupos» y sin botón.
- Cada tarjeta lleva el botón «Elegir», que va a la página de su lista (`enlaces.lista(listaId)`). Pagar en línea o
  la zona de miembros (contenido bloqueado, descargas) quedan fuera: piden cuentas y cobros.
- Las listas sin `completa` van como enlace, en su orden (como el cartel).
- Tarjetas centradas, de hasta 20rem, que se envuelven: con 1, 2 o 3 planes no quedan huérfanas a todo el ancho.
- Contrato: `plan` al final de `precios`.

## Puntos a revisar

1. Un precio sin barra o con varias barras; un precio vacío.
2. Una descripción vacía, con líneas en blanco o con un beneficio muy largo sin espacios (390).
3. Una lista completa en formato «tabla» (no son planes): va como enlace.
4. Muchos planes (6): se envuelven sin correrse de lado.
5. Con movimiento reducido no se mueve nada (las tarjetas no animan).

### Tarea 1: precios «plan»

**Archivos:** crear `src/bloques/PreciosPlan.tsx` (`Planes`, `estilosPlan`, `partirPrecio`, `beneficiosDe`); tocar
`src/bloques/BloquePrecios.tsx`, `src/diseno/datos.ts`, `src/bloques/ejemplos.ts` (una lista de planes en el ejemplo
de precios); pruebas en `pruebas/membresia.test.ts`.

- `partirPrecio("$4.990 / mes")` → `{ monto: "$4.990", periodo: "mes" }`; sin barra → `{ monto }`.
- `beneficiosDe("A\nB · C; D")` → `["A", "B", "C", "D"]`; vacía → `[]`.
- Render: una tarjeta por ítem (`data-plan`), `h3` con el nombre, monto y período, una lista con los beneficios,
  «Elegir» a la lista; el recomendado con `data-recomendado` y «Recomendado»; el agotado con «Sin cupos» y sin enlace;
  «tabla» como enlace.

### Tarea 2: vitrina, pruebas visuales, pesos, documentos y v0.24.0

- `verificar-bloques` ya recorre la versión nueva (lee el contrato y el ejemplo). Capturas en 390 y 1280.
- Topes (lo medido + 0,3), `docs/CATALOGO.md`, `CHANGELOG.md`, 0.24.0.
