# El armazón de la página: registro

Plan: `2026-11-28-armazon-pagina.md`. Diseño: `../specs/2026-11-28-armazon-pagina-design.md`. Rama local `armazon`,
sin push hasta el OK de Aquiles.

## Borrador del encargo al front (al publicar la v0.18.0)

**Encargo: la página pública sale de motion-kit (`motion-kit/armazon`, v0.18.0)**

Va después de migrar los bloques (encargo `ENCARGO_2026-11-28_bloques-motion-kit.md`).

1. **Subir a la v0.18.0.** Cambiar `PaginaNegocio` por `Pagina` con un interruptor (`PAGINA_MK`), como hiciste con los
   bloques.
2. **La precarga:** antes del primer dibujo, `precargarPagina(diseno, { loMasPedido: destacados.length > 0 })`, en
   paralelo con la armada. Nunca rechaza.
3. **Qué se pasa:**
   - **`estilo`:** el tema y la paleta del diseño, desde tu copia del contrato de temas. Si no hay paleta, la del tema.
   - **`negocio`:** nombre, slug, logo, portada, descripción, lema, horario, dirección, mapsUrl, resenaGoogle, contacto
     y menú.
   - **`bloques`:** `{ [tipo]: { datos, enlaces, ejemplo } }`, solo los tipos con datos. Son los mismos del encargo de
     los bloques.
   - **`enlaces`:**
     - `reservar`, solo con calendarios, y `pedido`, solo con pedidos;
     - `cuenta`;
     - `registro`, con `?ref=` del negocio;
     - `privacidad`, `seguridad` y `terminos`, con `nuevaPestana` en la vista previa.
   - **Lo demás:**
     - `destacados` y `enlaceLista`, para «lo más pedido»;
     - `sello: { sinMarca, contacto }`;
     - `urlArchivos`;
     - `pantallaCompleta`, en la página pública;
     - `alEditarDescripcion` y `alCerrarAviso`;
     - los atributos de soporte (`data-soporte`…).
4. **Comparar** con tu página de hoy, por partes, al 0,5 %. Las diferencias a propósito son:
   - el menú del teléfono;
   - el espacio del botón fijo en el pie;
   - el acento como texto en las paletas que no llegan a AA.
5. **Borrar:** `PaginaNegocio`, `TemaPagina` (si nada más lo usa), `BarraNegocio` y `SelloLaMente`, y medir la página
   base (+2 KB como mucho).
