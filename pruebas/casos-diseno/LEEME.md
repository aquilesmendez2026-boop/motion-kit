# Casos de diseño

Diseños de página guardados en dev, solo con su forma: tema, paleta, marca y bloques con su versión y sus ajustes. No
llevan datos personales: ni nombres, ni textos, ni fotos, ni ids de negocios. Fase 4 de «Un solo motor» (plan
`docs/superpowers/plans/2026-11-28-un-solo-motor-fase-4.md`, tarea 1).

- **De dónde salen:** el backend los saca de dev con la orden de Aquiles. Los deja en
  `lamente-backend/contrato/casos/disenos-dev/` (encargo `cerebro-aquiles/lamente/ENCARGO_2026-11-28_muestra-disenos.md`)
  y se copian aquí tal cual.
- **Para qué:**
  - `pruebas/diseno.test.ts` revisa que cada caso cumpla `contrato/diseno-motionkit.json`;
  - la vitrina `#marco` (`scripts/verificar-marco.mjs`) dibuja cada uno con `MarcoBloque`.
- **Regla:** si un caso no cumple, se suma al contrato lo que falte. Nunca se cambia ni se quita lo que hay, porque un
  diseño guardado nunca se rompe.
