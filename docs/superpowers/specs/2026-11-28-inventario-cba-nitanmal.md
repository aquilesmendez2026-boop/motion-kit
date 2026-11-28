# Bloques de cba y Ni Tan Mal para traer a motion-kit: inventario

Fecha: 28-11-2026. Pedido de Aquiles: «los agentes deben revisar los bloques que tiene cada uno y los traemos».

Lo revisaron dos agentes (solo lectura) en `cba/src` y `nitalmal/src`. `nitanmal-web` (el legado) solo tiene el login.
Ninguno de los dos repos tiene un registro de tipos de bloque: las portadas están cableadas a mano. Lo más cercano a
«versiones elegibles» son los talleres:
- cba: `#/lab`, en `src/pages/LabPage.tsx:49-170`, con 9 grupos y 28 variantes;
- Ni Tan Mal: `/hero-lab`, en `src/pages/HeroLabPage.tsx`, con 8 grupos.

En los dos, el movimiento es solo CSS, sin framer-motion ni GSAP, y respeta el movimiento reducido. Encaja con las reglas
de motion-kit.

## Para decidir: qué se trae

Fuera de esto quedan:
- lo privado y del panel: la cuenta del cliente, la zona de miembros, el acceso y los diálogos;
- los textos legales;
- la barra y el pie: la página de La Mente ya tiene los suyos (`BarraNegocio`, `SelloLaMente`).

### A. Versiones nuevas de bloques que ya existen (los datos ya están en La Mente)

| Bloque | Versiones nuevas | De dónde |
|---|---|---|
| encabezado | editorial (texto y logo a los lados), reserva (un botón por calendario), en vivo (cuenta regresiva y estado), neón, kinético (titular gigante con clip-path), giro (logo que gira) | cba `organisms/heroes/`; NTM `organisms/heroes/HeroLive.tsx:72`, `HeroNeon:13`, `HeroKinetic:12`, `atoms/LogoGiro.tsx:35` |
| precios | cartel de imprenta: tabla de filas × columnas (por ejemplo, peso × tipo de pelo) y lista con banderín, con animación elegible (aparecer o flotar) y viñeta de 12 íconos; plan o membresía (precio, beneficios con check y botón) | cba `molecules/PreciosRender.tsx:112`; NTM `pages/PremiumPage.tsx:19` |
| eventos | charlas: fecha en forma de calendario, categoría y cupos; la próxima en grande; línea de tiempo | cba `CharlasSection.tsx:20`, `blocks/CharlasDestacado.tsx:18`, `blocks/CharlasAgenda.tsx:17`; NTM `blocks/HorariosTimeline.tsx` |
| agenda | reserva directa (calendarios como pestañas); la semana (tira de 7 días con hoy resaltado) | cba `blocks/ReservaDirecta.tsx:10`; NTM `SemanaStrip.tsx:31` |
| enlaces (redes sociales) | marquesina de redes con seguidores y punto «en vivo»; tarjetas con el color de cada red | NTM `blocks/CanalesMarquesina.tsx:56`; cba `blocks/RedesMarquesina.tsx:9`, `RedesSection.tsx:29` |
| episodios | destacado (el último en grande con su miniatura y dos compactos) | NTM `blocks/EpisodiosDestacado.tsx:46` |
| novedades | editorial (la entrada destacada con portada y velo, más dos filas) | NTM `blocks/BlogEditorial.tsx:21` |
| buzon | partido (invitación a un lado, el acceso al otro); neón | cba `blocks/BuzonPartido.tsx:15`; NTM `blocks/BuzonSplit.tsx:16` |
| encuestas | compacta (tarjeta ancha) | cba `blocks/EncuestaCompacta.tsx:8` |
| contacto | partido (datos en filas con ícono, el mapa junto a la dirección); tarjeta de cajas | cba `blocks/ContactoPartido.tsx:8`, `ContactSection.tsx:11` |
| secciones | pilares (cuatro tarjetas con ícono, título y frase); partido; preguntas en acordeón en dos columnas (con JSON-LD) | cba `NosotrosSection.tsx:34`, `blocks/NosotrosPartido.tsx:12`; NTM `blocks/FaqDosColumnas.tsx:49` |
| sorteos | banner del sorteo activo con premio y fecha | NTM `organisms/BeneficiosRegistro.tsx:17` |

### B. Bloques nuevos (piden un dato que La Mente no tiene: van con el backend)

| Bloque | Qué es | De dónde | Qué pide al backend |
|---|---|---|---|
| equipo | personas: foto o inicial, nombre, rol y bio. **Ya existe** como tipo «equipo» de `secciones` (inicial, nombre, cargo y descripción): lo de Ni Tan Mal sería una versión nueva de secciones, con foto | NTM `organisms/ConductoresSection.tsx:21` | la foto de cada persona (el resto ya está en `secciones`) |
| servicios | tarjetas con ícono, etiqueta, descripción y «Reservar hora» (abre la agenda), en 5 formas: grilla, mosaico, lista, escalonado y foco que sigue al cursor | cba `ServicesSection.tsx:20`, `blocks/Servicios*.tsx` | los servicios con su agenda (cba: `ServicioHome`) |
| envivo | reproductor de YouTube con su chat cuando hay señal; si no, la cuenta regresiva al próximo show | NTM `LiveSection.tsx:57`, `blocks/Live*.tsx` | el estado en vivo (videoId) y el próximo evento |
| articulo | una guía o entrada con bloques de texto, imagen y video (YouTube, Instagram, TikTok) | cba `molecules/ArticuloRender.tsx:28`; NTM `pages/BlogPostPage.tsx:19` | un cuerpo por bloques en `novedades` |
| registro | invitación a crear cuenta con beneficios | NTM `organisms/BeneficiosRegistro.tsx:17` | la cuenta de clientes (`clientes`) |
| ficha por QR | la ficha pública de algo con QR (mascota, garantía, equipo): carnet de datos y «si me encuentras, avisa» | cba `pages/MascotaPage.tsx:~85` | es una página aparte, no un bloque; ver con `fichas` |

### C. Lo de movimiento que vale traer como pieza

- **De Ni Tan Mal:**
  - `Entrada`: un revelado con clip-path desde cada lado, o con parpadeo de neón, en escalón;
  - `Spotlight`: un borde de luz que sigue al cursor;
  - `BotonDireccional`: un relleno que entra por el lado del cursor;
  - `DigitoTick`;
  - los keyframes `neonFlicker`, `blurSwap`, `livePulse` y `marquee`.
- **De cba:**
  - el foco que sigue al cursor de `ServiciosSpotlight`;
  - el esqueleto con brillo;
  - la entrada escalonada (240 ms, con 60 ms de escalón).

## Propuesta de orden

1. Terminar los 22 bloques de hoy (la fase en curso). Sin eso, cada versión nueva habría que hacerla dos veces.
2. **Versiones nuevas (A):** solo piden motion-kit y sumar las versiones a `contrato/diseno-motionkit.json`. El backend
   copia el contrato. Partir por enlaces (redes sociales), precios (el cartel y el plan), encabezado y eventos.
3. **Bloques nuevos (B):** cada uno con su encargo al backend (el dato) y al front (pasarlo). Partir por equipo y
   servicios, que sirven a casi todos los negocios.
4. Las piezas de movimiento (C) entran cuando una versión las pide.
