// La vitrina de los formularios de página (#formulario, alineación con el front del 29-11): un buzón, un pedido y una
// reserva de muestra con las piezas de motion-kit/formulario, en cuatro temas de página (uno oscuro). `?tema=<id>`
// muestra uno solo. Su prueba es scripts/verificar-formulario.mjs.
import { useRef, useState } from "react";
import { Tema } from "../src/entradas/temas";
import {
  BotonPagina,
  CampoPagina,
  CantidadPagina,
  ElegirPagina,
  EntradaPagina,
  FormularioPagina,
  MensajePagina,
  PasosPagina,
  SelectorPagina,
  TarjetaPagina,
  TextoLargoPagina,
  TituloPaso,
} from "../src/entradas/formulario";

const TEMAS = [
  { tema: "clasico", paleta: "clasica" },
  { tema: "rock", paleta: "rock" },
  { tema: "neon", paleta: "noche" },
  { tema: "papel", paleta: "papel" },
];

function Buzon() {
  const [categoria, setCategoria] = useState<string>();
  const [mensaje, setMensaje] = useState("");
  const [errores, setErrores] = useState<{ categoria?: string; mensaje?: string }>({});
  const [enviando, setEnviando] = useState(false);
  const [listo, setListo] = useState(false);
  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const err = { categoria: categoria ? undefined : "Elige de qué se trata.", mensaje: mensaje.trim() ? undefined : "Escribe tu mensaje." };
    setErrores(err);
    if (err.categoria || err.mensaje) return;
    setEnviando(true);
    setTimeout(() => (setEnviando(false), setListo(true)), 900);
  };
  return (
    <TarjetaPagina data-prueba="buzon">
      <TituloPaso>Buzón</TituloPaso>
      {listo && <MensajePagina tono="bien" titulo="¡Gracias!">Recibimos tu mensaje.</MensajePagina>}
      <FormularioPagina onSubmit={enviar}>
        <ElegirPagina
          leyenda="¿Qué nos quieres contar?"
          nombre="categoria"
          opciones={[
            { valor: "felicitar", etiqueta: "Felicitar" },
            { valor: "sugerir", etiqueta: "Sugerir" },
            { valor: "reclamo", etiqueta: "Reclamo" },
          ]}
          valor={categoria}
          alCambiar={(v) => setCategoria(v)}
          error={errores.categoria}
        />
        <CampoPagina etiqueta="Tu mensaje" ayuda="Hasta 1.000 letras." error={errores.mensaje}>
          {(a11y) => <TextoLargoPagina {...a11y} value={mensaje} onChange={(e) => setMensaje(e.target.value)} maxLength={1000} />}
        </CampoPagina>
        <CampoPagina etiqueta="Tu nombre (opcional)">{(a11y) => <EntradaPagina {...a11y} autoComplete="name" />}</CampoPagina>
        <BotonPagina type="submit" cargando={enviando} completo data-prueba="enviar">
          {enviando ? "Enviando…" : "Enviar"}
        </BotonPagina>
      </FormularioPagina>
    </TarjetaPagina>
  );
}

const PRODUCTOS = [
  { id: "cafe", nombre: "Café con leche", precio: "$2.500" },
  { id: "pan", nombre: "Pan amasado con palta y una descripción larga que se corta en el teléfono", precio: "$3.200" },
];

function Pedido() {
  const [cant, setCant] = useState<Record<string, number>>({ cafe: 1 });
  const [agregados, setAgregados] = useState<string[]>(["avena"]);
  return (
    <TarjetaPagina data-prueba="pedido">
      <TituloPaso>Tu pedido</TituloPaso>
      {PRODUCTOS.map((p) => (
        <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: "space-between", flexWrap: "wrap" }}>
          <span style={{ minWidth: 0, overflowWrap: "anywhere", flex: "1 1 12rem" }}>
            {p.nombre} · {p.precio}
          </span>
          <CantidadPagina nombre={p.nombre} valor={cant[p.id] ?? 0} max={5} alCambiar={(v) => setCant({ ...cant, [p.id]: v })} />
        </div>
      ))}
      <ElegirPagina
        leyenda="Agregados del café"
        nombre="agregados"
        multiple
        como="filas"
        opciones={[
          { valor: "avena", etiqueta: "Leche de avena", extra: "+$500" },
          { valor: "doble", etiqueta: "Doble", detalle: "Dos cargas de café", extra: "+$700" },
          { valor: "canela", etiqueta: "Canela", detalle: "Se acabó por hoy", deshabilitada: true },
        ]}
        valor={agregados}
        alCambiar={(v, si) => setAgregados(si ? [...agregados, v] : agregados.filter((x) => x !== v))}
      />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <BotonPagina type="button" variante="secundario">
          Seguir eligiendo
        </BotonPagina>
        <BotonPagina type="button">Pedir</BotonPagina>
        <BotonPagina href="#formulario" variante="texto">
          Vaciar
        </BotonPagina>
      </div>
    </TarjetaPagina>
  );
}

const PASOS = ["Servicio", "Hora", "Tus datos"];

function Reserva() {
  const [paso, setPaso] = useState(2);
  const [hora, setHora] = useState<string>();
  const titulo = useRef<HTMLHeadingElement>(null);
  // Un ref de botón común, como lo usa el front (revisión final: el tipo antes lo rechazaba).
  const siguiente = useRef<HTMLButtonElement>(null);
  const ir = (n: number) => {
    setPaso(n);
    requestAnimationFrame(() => titulo.current?.focus());
  };
  return (
    <TarjetaPagina data-prueba="reserva">
      <PasosPagina actual={paso} nombres={PASOS} />
      <TituloPaso ref={titulo}>{paso === 2 ? "Elige tu hora" : paso === 3 ? "Tus datos" : "Elige el servicio"}</TituloPaso>
      {paso === 2 && (
        <ElegirPagina
          leyenda="Viernes 5 de diciembre"
          nombre="hora"
          opciones={["10:00", "10:30", "11:00", "12:30", "16:00"].map((h) => ({ valor: h, etiqueta: h, deshabilitada: h === "11:00" }))}
          valor={hora}
          alCambiar={(v) => setHora(v)}
        />
      )}
      {paso === 3 && (
        <FormularioPagina>
          <CampoPagina etiqueta="Teléfono" error="Revisa el número: le faltan dígitos.">
            {(a11y) => <EntradaPagina {...a11y} type="tel" inputMode="tel" autoComplete="tel" defaultValue="+56 9 12" />}
          </CampoPagina>
          <CampoPagina etiqueta="Comuna">
            {(a11y) => (
              <SelectorPagina {...a11y} defaultValue="nunoa">
                <option value="nunoa">Ñuñoa</option>
                <option value="providencia">Providencia</option>
              </SelectorPagina>
            )}
          </CampoPagina>
          <ElegirPagina leyenda="Términos" leyendaOculta nombre="terminos" multiple opciones={[{ valor: "si", etiqueta: "Acepto los términos de la reserva" }]} valor={[]} alCambiar={() => {}} />
          <MensajePagina tono="info" id="aviso-confirmacion">Te mandamos la confirmación por WhatsApp.</MensajePagina>
        </FormularioPagina>
      )}
      {paso === 1 && <MensajePagina tono="error" titulo="No pudimos cargar los servicios">Revisa tu conexión y vuelve a intentar.</MensajePagina>}
      <div style={{ display: "flex", gap: 8, justifyContent: "space-between" }}>
        <BotonPagina type="button" variante="secundario" deshabilitado={paso === 1} onClick={() => ir(paso - 1)}>
          Atrás
        </BotonPagina>
        <BotonPagina ref={siguiente} type="button" deshabilitado={paso === 2 && !hora} onClick={() => ir(Math.min(3, paso + 1))} data-prueba="siguiente">
          Siguiente
        </BotonPagina>
      </div>
    </TarjetaPagina>
  );
}

export function FormularioVitrina() {
  const solo = new URLSearchParams(location.hash.split("?")[1] ?? "").get("tema");
  const temas = TEMAS.filter((t) => !solo || t.tema === solo);
  return (
    <div data-prueba="formulario" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      <header style={{ padding: "20px 16px", background: "#fff", color: "#1c1a22" }}>
        <a href="#">← Demo</a>
        <h1 style={{ margin: ".3em 0 .2em" }}>Formularios de página</h1>
        <p style={{ margin: 0, maxWidth: "60ch" }}>Las piezas de motion-kit/formulario con los colores de cada tema: el front pone el flujo y los datos.</p>
      </header>
      {temas.map((t) => (
        <Tema key={t.tema} tema={t.tema} para="pagina" paleta={t.paleta}>
          <section data-prueba={`tema-${t.tema}`} style={{ background: "var(--mk-fondo)", color: "var(--mk-texto)", padding: "24px 16px" }}>
            <h2 style={{ margin: "0 0 16px", fontSize: "1rem", opacity: 0.8 }}>Tema «{t.tema}»</h2>
            <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,22rem),1fr))", alignItems: "start" }}>
              <Buzon />
              <Pedido />
              <Reserva />
            </div>
          </section>
        </Tema>
      ))}
    </div>
  );
}
