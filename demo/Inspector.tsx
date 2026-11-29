// La vitrina del inspector del Estudio (#inspector, alineación con el front, tanda 4): el oscuro completo de «lamente»
// con la densidad compacta y las piezas que el Estudio tomaba de Chakra (menú, diálogo, pestañas, tabla, botón de
// texto), junto a las de la tanda 2. Su prueba es scripts/verificar-inspector.mjs.
import { useState } from "react";
import { variablesDeTema } from "../src/entradas/temas";
import { BotonPanel, Campo, Dialogo, MenuPanel, Pastilla, Pestanas, Seccion, Selector, Tabla } from "../src/entradas/interfaz";

export function InspectorVitrina() {
  const [elegido, setElegido] = useState("");
  const [abierto, setAbierto] = useState(false);
  const [otro, setOtro] = useState(false);
  const [negrita, setNegrita] = useState(false);
  const vars = variablesDeTema("lamente", { para: "panel", oscuro: true, densidad: "compacta" }) as React.CSSProperties;
  return (
    <div data-prueba="inspector" style={{ ...vars, minHeight: "100vh", background: "var(--mk-fondo)", color: "var(--mk-texto)", fontFamily: "Inter, system-ui, sans-serif", padding: "16px" }}>
      <a href="#" style={{ color: "inherit" }}>
        ← Demo
      </a>
      <h1 style={{ fontSize: "1.3rem" }}>Inspector del Estudio</h1>
      <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
        <Seccion titulo="Encabezado" bajada="Lo que se ve arriba de la página." densa accion={<Pastilla tono="azul">Nuevo</Pastilla>}>
          <Pestanas
            etiqueta="Partes del encabezado"
            pestanas={[
              { id: "fondo", titulo: "Fondo", contenido: <p style={{ margin: 0 }}>El efecto de fondo y su variante.</p> },
              { id: "letra", titulo: "Letra", contenido: <p style={{ margin: 0 }}>La letra del título.</p> },
              { id: "mov", titulo: "Movimiento", contenido: <p style={{ margin: 0 }}>Cómo entra y cómo sale.</p> },
              { id: "extra", titulo: "Extras", contenido: "x", deshabilitada: true },
            ]}
          />
          <Selector etiqueta="Letra del título" id="letra-titulo" tamano="chico" defaultValue="anton">
            <option value="outfit">Outfit</option>
            <option value="anton">Anton</option>
          </Selector>
          <Campo etiqueta="Título" tamano="chico" ayuda="Una palabra entre asteriscos queda resaltada.">
            {(a11y) => <input {...a11y} defaultValue="Café de *barrio*" />}
          </Campo>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <BotonPanel tamano="icono" tono="fantasma" aria-label="Negrita" aria-pressed={negrita} onClick={() => setNegrita(!negrita)} data-prueba="negrita">
              B
            </BotonPanel>
            <MenuPanel etiqueta="Acciones" alElegir={setElegido} items={[{ id: "duplicar", texto: "Duplicar" }, { id: "archivar", texto: "Archivar", deshabilitado: true }, { id: "borrar", texto: "Borrar", peligro: true }]} />
            <BotonPanel tamano="chico" tono="texto" onClick={() => setAbierto(true)} data-prueba="abrir-dialogo">
              Renombrar
            </BotonPanel>
          </div>
          <p data-prueba="elegido" style={{ margin: 0 }}>
            {elegido ? `Elegiste: ${elegido}` : "Nada elegido"}
          </p>
        </Seccion>
        <Tabla
          titulo="Versiones guardadas"
          columnas={[
            { id: "fecha", titulo: "Fecha" },
            { id: "quien", titulo: "Quién" },
            { id: "cambios", titulo: "Cambios", alinear: "fin" },
            { id: "estado", titulo: "Estado" },
          ]}
          filas={[
            { id: "1", celdas: { fecha: "29-11 10:12", quien: "Aquiles", cambios: "12", estado: <Pastilla tono="verde">Publicada</Pastilla> } },
            { id: "2", celdas: { fecha: "28-11 18:40", quien: "Equipo de La Mente", cambios: "3", estado: <Pastilla tono="gris">Borrador</Pastilla> } },
            // Un menú en la última fila: no se recorta dentro de la tabla (revisión del 29-11).
            { id: "3", celdas: { fecha: "27-11 09:05", quien: "Aquiles", cambios: "1", estado: <MenuPanel etiqueta="⋯" aria-label="Acciones de la versión" tamano="icono" alinear="fin" alElegir={setElegido} items={[{ id: "restaurar", texto: "Restaurar" }, { id: "comparar", texto: "Comparar" }]} /> } },
          ]}
        />
      </div>
      <Dialogo
        abierto={abierto}
        alCerrar={() => setAbierto(false)}
        titulo="Renombrar la sección"
        descripcion="El nombre se ve en el menú de la página."
        ancho="chico"
        acciones={
          <>
            <BotonPanel tamano="chico" tono="fantasma" onClick={() => setAbierto(false)}>
              Cancelar
            </BotonPanel>
            <BotonPanel tamano="chico" tono="principal" onClick={() => setAbierto(false)}>
              Guardar
            </BotonPanel>
          </>
        }
      >
        <Campo etiqueta="Nombre" tamano="chico">
          {(a11y) => <input {...a11y} defaultValue="Encabezado" data-prueba="nombre-dialogo" />}
        </Campo>
        {/* Un menú dentro del diálogo: su Escape cierra el menú, no el diálogo (revisión del 29-11). */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <MenuPanel etiqueta="Más" alElegir={setElegido} items={[{ id: "copiar", texto: "Copiar el nombre" }, { id: "limpiar", texto: "Limpiar" }]} />
          <BotonPanel tamano="chico" tono="texto" data-prueba="cambiar-dialogo" onClick={() => (setOtro(true), setAbierto(false))}>
            Ver el historial
          </BotonPanel>
        </div>
      </Dialogo>
      <Dialogo abierto={otro} alCerrar={() => setOtro(false)} titulo="Historial" ancho="chico">
        <p style={{ margin: 0 }}>Tres cambios hoy.</p>
      </Dialogo>
    </div>
  );
}
