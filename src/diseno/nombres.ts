// Los nombres para mostrar del catálogo de página: cada bloque, cada versión (con su frase), cada valor de los ajustes,
// la marca, el encabezado del equipo, los relatos y las figuras. Solo datos: sin React y sin importar nada de fuera de
// src/diseno (lo lee un script en node).
// Transcritos el 29-11-2026 de lo que el front escribía a mano: EditorDiseno.tsx (NOMBRES, VERSIONES, TEXTO_*,
// OPCIONES_MARCA y los nombres de cada ajuste), estudio/nombres.ts y estudio/PaginaEstudio.tsx (RELATOS_BLOQUE,
// RELATOS_FONDO, FIGURAS, NOMBRE_FONDO, NOMBRE_CORTE, MAX_CON_AJUSTE). Desde ahora la fuente es este archivo: el front y
// el Estudio lo leen del contrato `nombres-motionkit.json` (`npm run contrato`), sin copias.
// Regla: solo se suma. Cada tipo, versión y valor de ajuste del catálogo (datos.ts) tiene su nombre; lo prueba
// pruebas/nombres.test.ts.

import type { BLOQUES } from "./datos";
import type { TipoBloque } from "./tipos";

type Nombre = { nombre: string; detalle?: string };
type Version = { nombre: string; frase: string };
type Boton = { nombre: string; etiqueta: string };
const n = (nombre: string, detalle?: string): Nombre => ({ nombre, ...(detalle ? { detalle } : {}) });

/** El nombre de cada tipo de bloque, para los menús del editor. */
export const NOMBRES_BLOQUES: Record<TipoBloque, string> = {
  encabezado: "Encabezado",
  precios: "Precios",
  contacto: "Contacto",
  ubicacion: "Dirección y horario",
  agenda: "Reservar hora",
  sellos: "Tarjeta de sellos",
  pedidos: "Pedidos",
  buzon: "Buzón",
  encuestas: "Encuestas",
  sorteos: "Sorteos",
  eventos: "Eventos",
  resenas: "Reseñas",
  novedades: "Novedades",
  enlaces: "Enlaces a redes",
  episodios: "Episodios del podcast",
  galeria: "Galería de fotos",
  secciones: "Secciones extra",
  clases: "Horario de clases",
  calendario: "Calendario",
  cotizaciones: "Pedir presupuesto",
  avisos: "Avisos",
  cinta: "Cinta",
  envivo: "En vivo",
  registro: "Únete",
  directorio: "Directorio",
};

/**
 * El nombre de cada versión y una frase de lo que hace (sin mayúscula inicial ni punto), para elegir sin tener que
 * probarlas todas. Un mismo id (`boton`, `tarjeta`, `viva`…) dice cosas distintas según el bloque, por eso va por tipo.
 */
export const NOMBRES_VERSIONES: { [T in TipoBloque]: Record<(typeof BLOQUES)[T][number], Version> } = {
  encabezado: {
    centrado: { nombre: "Centrado", frase: "logo, nombre y descripción al medio" },
    editorial: { nombre: "Editorial", frase: "el texto a un lado y el logo al otro" },
    partido: { nombre: "Partido", frase: "el texto a un lado y la foto de portada al otro" },
    tarjeta: { nombre: "Tarjeta", frase: "el texto en una tarjeta sobre la foto de portada" },
    gigante: { nombre: "Gigante", frase: "el nombre enorme, como un afiche" },
    banda: { nombre: "Banda", frase: "la portada con tus datos en una franja abajo" },
    foto: { nombre: "Foto", frase: "tu foto de portada de lado a lado, con el texto encima" },
    logo: { nombre: "Logo", frase: "tu logo grande al centro, con el nombre debajo" },
    minimo: { nombre: "Mínimo", frase: "solo el nombre y la frase, para que se vean los bloques de inmediato" },
    neon: { nombre: "Neón", frase: "tu logo o tu nombre enciende titilando y queda con brillo" },
    reserva: { nombre: "Reserva", frase: "un botón por calendario que lleva a sus horas" },
    directo: { nombre: "Directo", frase: "la píldora «En vivo» y el título de la transmisión, o la cuenta regresiva de la próxima" },
  },
  precios: {
    boton: { nombre: "Botón", frase: "un botón «Ver precios»" },
    tarjetas: { nombre: "Tarjetas", frase: "una tarjeta por cada lista" },
    lista: { nombre: "Lista", frase: "una fila por lista, como un índice" },
    mosaico: { nombre: "Mosaico", frase: "baldosas grandes con su ícono" },
    pestanas: { nombre: "Pestañas", frase: "una fila de botones" },
    carta: { nombre: "Carta", frase: "como la carta de un restorán, con línea de puntos" },
    destacada: { nombre: "Destacada", frase: "la primera lista en grande y de color" },
    iconos: { nombre: "Íconos", frase: "íconos redondos, como las apps de un teléfono" },
    viva: { nombre: "Con vida", frase: "tu carta se abre para mostrar las listas" },
    cartel: { nombre: "Cartel", frase: "cada lista entera, como un cartel de imprenta" },
    plan: { nombre: "Plan", frase: "cada lista es un plan: el precio grande, sus beneficios con check y «Elegir»" },
  },
  contacto: {
    botones: { nombre: "Botones", frase: "uno debajo del otro" },
    partido: { nombre: "Partido", frase: "una invitación a un lado y los datos al otro" },
    viva: { nombre: "Con vida", frase: "un dibujo animado acompaña tus botones de contacto" },
  },
  ubicacion: {
    simple: { nombre: "Simple", frase: "dirección y horario en texto" },
    tarjeta: { nombre: "Tarjeta", frase: "caja de color con «Cómo llegar»" },
    viva: { nombre: "Con vida", frase: "un mapa se dibuja hasta tu dirección" },
  },
  agenda: {
    boton: { nombre: "Botón", frase: "un botón «Reservar hora»" },
    calendarios: { nombre: "Calendarios", frase: "una tarjeta por calendario" },
    viva: { nombre: "Con vida", frase: "un dibujo animado acompaña tu botón «Reservar hora»" },
  },
  sellos: {
    boton: { nombre: "Botón", frase: "un botón «Ver mi tarjeta»" },
    tarjeta: { nombre: "Tarjeta", frase: "una tarjeta de muestra con el premio" },
    viva: { nombre: "Con vida", frase: "los sellos se estampan en la tarjeta" },
  },
  pedidos: {
    boton: { nombre: "Botón", frase: "un botón «Hacer pedido»" },
    destacado: { nombre: "Destacado", frase: "una franja de color con «Hacer pedido» y si está abierto" },
    viva: { nombre: "Con vida", frase: "un dibujo animado acompaña tu botón «Hacer pedido»" },
  },
  buzon: {
    boton: { nombre: "Botón", frase: "un botón «Dejar un mensaje»" },
    viva: { nombre: "Con vida", frase: "un dibujo animado acompaña tu botón «Dejar un mensaje»" },
  },
  encuestas: {
    tarjeta: { nombre: "Tarjeta", frase: "la pregunta abierta y un botón «Votar»" },
    viva: { nombre: "Con vida", frase: "un dibujo animado acompaña tu encuesta" },
  },
  resenas: {
    tarjetas: { nombre: "Tarjetas", frase: "el promedio con sus estrellas y las tres reseñas más nuevas" },
    viva: { nombre: "Con vida", frase: "tus reseñas aparecen en una pila que se reparte" },
  },
  sorteos: {
    tarjeta: { nombre: "Tarjeta", frase: "el sorteo abierto con su premio y «Participar»" },
    viva: { nombre: "Con vida", frase: "el ganador aparece al raspar, con fuegos artificiales" },
  },
  eventos: {
    lista: { nombre: "Lista", frase: "los próximos eventos y un botón «Ver eventos»" },
    riel: { nombre: "Agenda", frase: "las fechas en columna, unidas por una línea" },
    destacado: { nombre: "Destacado", frase: "el próximo en grande y tres más abajo" },
  },
  novedades: {
    tarjetas: { nombre: "Tarjetas", frase: "una tarjeta por novedad" },
    viva: { nombre: "Con vida", frase: "tus novedades llegan una a una, como cartas" },
  },
  enlaces: {
    botones: { nombre: "Botones", frase: "uno debajo del otro" },
    viva: { nombre: "Con vida", frase: "tus enlaces caen como fichas de dominó" },
    marquesina: { nombre: "Marquesina", frase: "tus redes en una banda que corre, cada una con su color" },
    redes: { nombre: "Redes", frase: "una tarjeta por red, con su ícono sobre su color" },
  },
  episodios: {
    lista: { nombre: "Lista", frase: "los últimos 3 episodios con su reproductor" },
    viva: { nombre: "Con vida", frase: "una onda se mueve mientras suena el episodio" },
  },
  galeria: {
    mosaico: { nombre: "Mosaico", frase: "las fotos de tus álbumes en una grilla" },
    viva: { nombre: "Con vida", frase: "tus fotos caen y arman el mosaico; al tocar una, se agranda" },
    carrusel: { nombre: "Carrusel", frase: "tus fotos en un anillo que gira con el dedo" },
  },
  secciones: {
    apiladas: { nombre: "Apiladas", frase: "tus secciones una debajo de la otra" },
    viva: { nombre: "Con vida", frase: "tus secciones se abren con movimiento al llegar a ellas" },
  },
  clases: {
    semana: { nombre: "Semana", frase: "las clases de hoy y mañana con «Ver el horario»" },
    viva: { nombre: "Con vida", frase: "las clases de hoy se ordenan solas y los cupos se mueven al llenarse" },
  },
  calendario: {
    proximas: { nombre: "Próximas", frase: "lo que viene, con «Ver el calendario»" },
    viva: { nombre: "Con vida", frase: "tus fechas aparecen una tras otra y la próxima se marca sola" },
  },
  cotizaciones: {
    boton: { nombre: "Botón", frase: "un botón «Pedir presupuesto»" },
    viva: { nombre: "Con vida", frase: "un dibujo animado acompaña tu botón «Pedir presupuesto»" },
  },
  avisos: {
    franja: { nombre: "Franja", frase: "una línea arriba de todo con el aviso de hoy" },
    viva: { nombre: "Con vida", frase: "el aviso se despliega desde arriba" },
  },
  cinta: {
    corre: { nombre: "Corre", frase: "tu lema pasa de lado a lado" },
    quieta: { nombre: "Quieta", frase: "tu lema en una franja" },
    viva: { nombre: "Con vida", frase: "tu lema corre con impulso y se frena al tocarlo" },
  },
  envivo: {
    video: { nombre: "Video", frase: "la transmisión incrustada con su título y «Abrir en»; sin transmisión, la próxima con su cuenta regresiva" },
  },
  registro: {
    beneficios: { nombre: "Beneficios", frase: "una invitación a crear tu cuenta, con los beneficios de lo que tiene tu página y «Crear mi cuenta»" },
  },
  directorio: {
    tarjetas: { nombre: "Tarjetas", frase: "una tarjeta por elemento, con su imagen, título, descripción y enlace" },
  },
};

/** Los ajustes: el nombre de cada valor de cada lista de `AJUSTES`. */
export const NOMBRES_AJUSTES: Record<string, Record<string, string>> = {
  fondo: { liso: "Liso", superficie: "Superficie", acento: "Color de acento", foto: "Foto de portada", degradado: "Degradado", malla: "Malla de color", puntos: "Puntos", rejilla: "Rejilla", rayas: "Rayas", grano: "Grano" },
  corte: { recto: "Recto", ola: "Ola", diagonal: "Diagonal", rasgado: "Rasgado" },
  entrada: { ninguna: "Ninguna", suave: "Suave", escena: "Escena" },
  botones: { pildora: "Píldora", redondo: "Redondeados", cuadrado: "Rectos", dura: "Sombra dura", doble: "Doble borde", neon: "Neón", sello: "Sello", subrayado: "Subrayado" },
  aire: { compacto: "Compacto", normal: "Normal", amplio: "Amplio" },
  alineacion: { izquierda: "Izquierda", centro: "Centro", derecha: "Derecha" },
  ancho: { angosto: "Angosto", normal: "Normal", completo: "Completo" },
  tarjetas: { plano: "Planas", borde: "Con borde", sombra: "Con sombra", inclinacion: "Con inclinación" },
  espacio: { compacto: "Compacto", normal: "Normal", amplio: "Amplio" },
  efecto: { ninguno: "Ninguno", destellos: "Destellos", barrido: "Brillo", aurora: "Aurora", letras: "Letras", flotar: "Flotar", parallax: "Parallax", rayos: "Rayos que giran", foco: "Foco que sigue" },
  alto: { normal: "Normal", media: "Media pantalla", pantalla: "Pantalla completa" },
  letras: { ninguno: "Sin efecto", suben: "Suben una a una", maquina: "Máquina de escribir", onda: "Onda", brillo: "Brillo", neon: "Neón", falla: "Falla de señal", contorno: "Contorno", sombra: "Sombra larga", degradado: "Degradado" },
  botonFijo: { auto: "Automático", pedir: "Pedir", reservar: "Reservar", whatsapp: "WhatsApp", ninguno: "Ninguno" },
};

/** La marca: la forma de los botones y el botón fijo del teléfono. `nombre` es el texto corto; `etiqueta`, la del lector de pantalla. */
export const NOMBRES_MARCA: { botones: Record<string, Boton>; botonFijo: Record<string, Boton> } = {
  botones: {
    pildora: { nombre: "Píldora", etiqueta: "Botones en píldora" },
    redondo: { nombre: "Redondeados", etiqueta: "Botones redondeados" },
    cuadrado: { nombre: "Rectos", etiqueta: "Botones cuadrados" },
    dura: { nombre: "Sombra dura", etiqueta: "Botones con sombra dura" },
    doble: { nombre: "Doble borde", etiqueta: "Botones con doble borde" },
    neon: { nombre: "Neón", etiqueta: "Botones de neón" },
    sello: { nombre: "Sello", etiqueta: "Botones tipo sello" },
    subrayado: { nombre: "Subrayado", etiqueta: "Botones subrayados" },
  },
  botonFijo: {
    auto: { nombre: "Auto", etiqueta: "Botón fijo: Automático" },
    pedir: { nombre: "Pedir", etiqueta: "Botón fijo: Pedir" },
    reservar: { nombre: "Reservar", etiqueta: "Botón fijo: Reservar" },
    whatsapp: { nombre: "WhatsApp", etiqueta: "Botón fijo: WhatsApp" },
    ninguno: { nombre: "Ninguno", etiqueta: "Botón fijo: Ninguno" },
  },
};

/**
 * Los nombres claros de las opciones del encabezado en el Estudio (lo que ve el equipo en vez del id interno), con una
 * línea de qué hace. Un valor nuevo que todavía no está aquí se muestra con su id: nada se rompe.
 */
export const NOMBRES_ENCABEZADO: Record<string, Record<string, Nombre>> = {
  estilo: { neon: n("Neón", "Luces de neón sobre oscuro."), retro: n("Retro", "Colores y letras de los 70 y 80."), rock: n("Rock", "Fuerte, de contraste y letra pesada."), anime: n("Anime", "Viñetas, líneas de velocidad y color."), pelicula: n("Película", "Como el comienzo de una película.") },
  composicion: {
    centrado: n("Centrado", "Todo al centro, sobre el efecto de fondo."),
    izquierda: n("A la izquierda", "Texto a la izquierda, el efecto respira a la derecha."),
    dividido: n("Dividido", "Texto a un lado y foto al otro (en celular, la foto arriba)."),
    gigante: n("Título gigante", "El título ocupa todo el ancho; el resto va abajo en una fila."),
    tarjeta: n("Tarjeta flotante", "Foto de fondo y el texto en una tarjeta de vidrio."),
    imagen: n("Foto completa", "Foto a pantalla completa con degradado y texto abajo."),
    letrero: n("Letrero", "El título dentro de un marco iluminado, como un cartel."),
    poster: n("Póster", "Título apilado y datos en columna, como afiche de gira."),
    boleto: n("Boleto", "El texto en una entrada de cine con talón."),
    pantalla: n("Pantalla", "Dentro de un monitor antiguo."),
    vinetas: n("Viñetas", "Texto junto a un collage de paneles de cómic."),
    marquesina: n("Marquesina", "El título gigante corre detrás, el texto al frente."),
  },
  entrada: { ninguna: n("Sin entrada"), cascada: n("Cascada (uno tras otro)"), deslizar: n("Deslizar (texto y foto se cruzan)"), zoom: n("Zoom (la foto se acerca)"), foco: n("Foco (se enciende la luz)"), telon: n("Telón (se abre)"), golpe: n("Golpe (aparece y sacude)") },
  efectoTexto: {
    revelar: n("Revelar", "Las letras aparecen de a poco."),
    voltear: n("Voltear", "Las letras giran y quedan de frente."),
    rebote: n("Rebote", "Las letras caen y rebotan."),
    encender: n("Encender", "El título se prende como un tubo de neón."),
    glitch: n("Glitch", "Una falla de pantalla que se repite (se mueve sin parar)."),
    maquina: n("Máquina de escribir", "Las letras se escriben una a una."),
    impacto: n("Impacto", "El título llega de golpe."),
    temblor: n("Temblor", "Las letras tiemblan (se mueve sin parar)."),
    caer: n("Caer", "Las letras caen desde arriba."),
    trailer: n("Tráiler", "Como el título de un tráiler de cine."),
    onda: n("Onda", "Una ola recorre las letras (se mueve sin parar)."),
    descifrar: n("Descifrar", "Letras al azar que se ordenan hasta formar el título."),
  },
  pack: {
    clasico: n("Clásico"),
    minimal: n("Mínimo"),
    "neon-tubo": n("Tubo de neón"),
    arcade: n("Arcade"),
    tecla: n("Tecla"),
    sello: n("Sello"),
    ticket: n("Entrada de cine"),
    manga: n("Manga"),
    vidrio: n("Vidrio"),
    degradado: n("Degradado"),
    flecha: n("Flecha"),
    borde: n("Borde giratorio"),
  },
  variante: { "1": n("Variante 1"), "2": n("Variante 2"), "3": n("Variante 3") },
  luz: { puntero: n("Sigue al dedo", "Un foco de luz sigue al dedo o al cursor."), barrido: n("Barrido", "Un brillo cruza cada tanto, como sobre vidrio o metal.") },
  mover: {
    puntero: n("El dedo o el cursor", "La escena sigue al dedo o al cursor."),
    scroll: n("Al bajar", "La escena se mueve mientras bajas la página."),
    inclinacion: n("Inclinar el teléfono", "La escena sigue cómo inclinas el teléfono (en iPhone pide permiso con el primer toque)."),
  },
  ahorro: {
    auto: n("Automático", "Baja los efectos con ahorro de datos, conexión lenta o poca memoria."),
    siempre: n("Siempre", "Efectos livianos en todos los teléfonos."),
    nunca: n("Nunca", "Todos los efectos, sin mirar las señales del teléfono."),
  },
  forma: { caja: n("Caja"), lata: n("Lata"), tarjeta: n("Tarjeta") },
  alto: { pantalla: n("Pantalla completa"), grande: n("Grande"), medio: n("Medio"), compacto: n("Compacto"), auto: n("Lo justo") },
  efecto: {
    cafe: n("Café", "Una taza humeante (comida)."),
    petalos: n("Pétalos", "Pétalos que caen (belleza)."),
    pulso: n("Pulso", "Un latido en línea (salud)."),
    abecedario: n("Abecedario", "Letras que flotan (clases)."),
    letrero: n("Letrero de neón", "Un cartel que parpadea (barrio)."),
    cometas: n("Cometas", "Cometas que cruzan el cielo."),
    niebla: n("Niebla", "Una niebla suave que se mueve."),
    burbujas: n("Burbujas", "Burbujas que suben."),
    olas: n("Olas", "Olas tranquilas."),
    puntos: n("Puntos que respiran", "Una grilla de puntos que late."),
    lluvia: n("Lluvia de luz", "Gotas de luz que caen."),
    estrellas: n("Estrellas", "Un cielo con estrellas."),
    rejilla: n("Rejilla neón", "Una grilla de neón en perspectiva."),
    tubo: n("Pantalla de tubo", "Líneas de un televisor antiguo."),
    ecualizador: n("Ecualizador", "Barras que siguen un ritmo."),
    velocidad: n("Líneas de velocidad", "Como en un cómic en movimiento."),
    grano: n("Grano de película", "El grano de una película antigua."),
    granos: n("Granos que caen", "Granos de café que caen (comida)."),
    tijeras: n("Tijeras que caen", "Tijeras que caen (belleza)."),
    huellas: n("Huellas que caen", "Huellas de mascota que caen."),
    pesas: n("Pesas que caen", "Pesas que caen (salud y deporte)."),
    lapices: n("Lápices que caen", "Lápices que caen (clases)."),
    constelacion: n("Constelación", "Puntos que se unen al pasar el dedo."),
    bandada: n("Bandada", "Una bandada de pájaros que vuela junta."),
    luciernagas: n("Luciérnagas", "Luces que flotan y se encienden."),
    corrientes: n("Corrientes", "Líneas que fluyen como agua."),
    gotas: n("Gotas", "Gotas que caen y dejan ondas."),
    relieve: n("Relieve", "Un relieve que se mueve con el dedo."),
  },
  shader: {
    aurora: n("Aurora", "Cortinas de luz que ondulan y se corren hacia el dedo."),
    liquido: n("Líquido", "Colores que se mezclan como tinta en agua; el dedo los revuelve."),
    humo: n("Humo", "Humo lento que sube, con el color del estilo."),
    luz: n("Foco de luz", "Un foco con rayos que sigue al dedo o al cursor."),
    lava: n("Lámpara de lava", "Manchas de color que suben, bajan y se funden; el dedo suma una."),
  },
  tratamiento: { duotono: n("Dos tonos", "La foto en dos colores de la paleta."), grano: n("Grano", "Grano de película sobre la foto."), trama: n("Trama", "Puntos de imprenta, como un afiche."), bn: n("Blanco y negro") },
  salida: { ninguna: n("Sin salida"), achicar: n("Achicar"), desvanecer: n("Desvanecer"), abrir: n("Abrir"), barra: n("Queda una barra arriba"), telon: n("Telón") },
};

/** Los relatos de la página: cómo entran los bloques (`bloque`) y qué corre por detrás (`fondo`). */
export const NOMBRES_RELATOS: { bloque: Record<string, Nombre>; fondo: Record<string, Nombre> } = {
  bloque: {
    escenas: n("Escenas que aparecen", "Cada bloque entra al bajar, con el movimiento del estilo."),
    pelicula: n("Película continua", "El encabezado se aleja como un plano que termina y cada bloque entra tras un telón del color del acento."),
    cuento: n("Cuento por capítulos", "El bloque se queda quieto mientras bajas y cuenta su parte línea por línea (secciones, clases, calendario, eventos)."),
    profundidad: n("Profundidad", "Capas que se mueven a distinta velocidad y tarjetas que suben en cascada (precios, reseñas, novedades)."),
    iris: n("Iris", "El bloque se revela desde un círculo de luz que crece, como en el cine antiguo."),
    carrete: n("Carrete", "Al bajar, las fotos o tarjetas pasan de lado como una tira de película (galería, precios)."),
    subtitulos: n("Subtítulos", "Una frase grande se enciende palabra por palabra mientras bajas (la cinta quieta)."),
    pila: n("Cartas apiladas", "Cada bloque queda pegado arriba y el siguiente sube y lo tapa."),
  },
  fondo: {
    hilo: n("Hilo", "Una línea une los bloques mientras bajas y una luz viaja contigo."),
    luz: n("Luz que cambia", "El cielo de la página pasa por las horas del día mientras bajas."),
    impulso: n("Inclinación por velocidad", "Mientras más rápido bajas, más se inclinan los bloques."),
    // Los hilos de motion-kit v0.5 (encargo ENCARGO_2026-11-25_hilos): van por delante de los bloques, por su relleno.
    rulos: n("Hilo con rulos", "Baja serpenteando por la orilla y hace un rulo cada vez que cruza de un bloque al siguiente."),
    hebras: n("Hebras", "Donde hay tarjetas se abre en varias hebras, deja un nudo en cada una y se vuelve a juntar."),
    figura: n("Hilo que dibuja", "Al final de la página, el mismo hilo dibuja una figura de un solo trazo."),
    rastro: n("Rastro", "Sin línea: huellas de la figura aparecen por el recorrido."),
    enredadera: n("Enredadera", "Un tallo con hojas que se mecen baja por la página y termina en una flor."),
    // motion-kit v0.5.5 (tanda 1 del backend, 27-11).
    ramas: n("Ramas", "Un tronco baja hasta el final; unas ramas chocan con el contenido con una chispa y otras vuelven al tronco."),
    esfera: n("Esfera de puntos", "Arriba gira una esfera de puntos; al bajar se disuelve y sus puntos dibujan el contorno de los bloques."),
  },
};

/** Las figuras del contrato de página (lista cerrada), con su nombre. */
export const NOMBRES_FIGURAS: Record<string, string> = {
  taza: "Taza",
  hamburguesa: "Hamburguesa",
  plato: "Plato",
  poste: "Poste de barbería",
  tijera: "Tijera",
  huella: "Huella",
  pesa: "Pesa",
  lapiz: "Lápiz",
  bolsa: "Bolsa",
  corazon: "Corazón",
  estrella: "Estrella",
};

/** Las reglas del diseño. `maxConAjuste`: cuántos bloques pueden llevar fondo o corte, contando los fijos (el tope del backend, MAX_BLOQUES_CON_AJUSTE). */
export const REGLAS_DISENO = { maxConAjuste: 3 } as const;
