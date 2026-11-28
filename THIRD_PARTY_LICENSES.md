# Código de terceros

Aquí se registra todo código copiado o adaptado de otros proyectos, junto con su
licencia. La licencia MIT exige conservar el aviso de copyright original.

Los efectos de esta librería están escritos desde cero. Lo único copiado son los trazos de unos íconos (abajo).

### Íconos de los bloques y de la carta (`src/bloques/iconos.tsx`, `src/bloques/carta/iconos-carta.ts`)
- Origen: Lucide, https://lucide.dev (lucide-react v0.563.0)
- Licencia: ISC (y MIT para las partes que vienen de Feather)
- Copyright: © 2013-2022 Cole Bemis (Feather, MIT); © 2022 Lucide Contributors (ISC)
- Qué se tomó y qué se modificó: solo los trazos SVG de los íconos que usan los bloques y la carta de La Mente; se
  dibujan con un componente propio (`Icono`). No se trae la librería.

Texto de la licencia ISC:

> ISC License
>
> Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright
> (c) for Lucide are held by Lucide Contributors 2022.
>
> Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby
> granted, provided that the above copyright notice and this permission notice appear in all copies.
>
> THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL
> IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
> INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN
> AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
> PERFORMANCE OF THIS SOFTWARE.

## Cómo agregar una entrada

```
### Nombre del componente
- Origen: URL del repositorio o página
- Licencia: MIT / Apache-2.0 / otra
- Copyright: © año autor
- Qué se tomó y qué se modificó:
```

## Reglas del proyecto

- Solo se copia código con licencia MIT o Apache-2.0.
- No se copia nada de planes Pro o de pago.
- No se incluye código de GSAP dentro de la librería (su licencia prohíbe
  redistribuirlo); si se usa, va como dependencia opcional.
- Con React Bits (MIT + Commons Clause) no se copia código tal cual.
