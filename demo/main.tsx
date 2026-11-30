import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { Landing } from "./plantillas/Landing";
import { Galeria } from "./Galeria";
import { Piezas } from "./Piezas";
import { Estudio } from "./Estudio";
import { Plantilla } from "./Plantilla";
import { Encabezados } from "./Encabezados";
import { Biblioteca } from "./Biblioteca";
import { Vista } from "./Vista";
import { Relatos } from "./Relatos";
import { Hilos } from "./Hilos";
import { Pagina } from "./Pagina";
import { Momentos } from "./Momentos";
import { Banco } from "./Banco";
import { Director } from "./Director";
import { Profundidad } from "./Profundidad";
import { LuzVitrina } from "./Luz";
import { PanelVitrina } from "./Panel";
import { PanelVivo } from "./PanelVivo";
import { Growshop } from "./Growshop";
import { TemasVitrina } from "./Temas";
import { MarcoVitrina } from "./Marco";
import { FormularioVitrina } from "./Formulario";
import { InspectorVitrina } from "./Inspector";
import { PreciosTodasVitrina } from "./PreciosTodas";
import { BloquesVitrina } from "./Bloques";
import { ArmazonVitrina } from "./Armazon";
import { Taller } from "./Taller";
import { TallerVista } from "./taller/Vista";
import { CartaVitrina } from "./Carta";
import { ComicVitrina } from "./Comic";
import { PropuestaVitrina } from "./Propuesta";
import { GuiaVitrina } from "./Guia";
import { ToastProvider } from "../src";
import "./demo.css";

// Navegación mínima por hash: "#landing" muestra la plantilla de ejemplo.
// Sin hash o con «#» solo es la portada (los enlaces «← Demo» y el botón atrás del navegador llegan así).
const RUTAS = /^(#(landing|efectos|piezas|estudio|encabezados(?:\?id=[\w-]+)?|biblioteca|relatos|hilos|momentos|profundidad|director(?:\?d=[\w-]*)?|luz(?:\?d=[\w-]*)?|panel-piezas|panel(?:\?s=[\w-]+)?|comic|growshop|temas|marco|inspector|precios-todas(?:\?[\w=&-]*)?|todas(?:\?[\w=&-]*)?|formulario(?:\?[\w=&-]*)?|bloques(?:\?[\w=&-]*)?|armazon(?:\?[\w=&-]*)?|taller(?:\?[\w=&.%-]*)?|carta-precios(?:\?[\w=&-]*)?|propuesta|guia|pagina(?:\?d=[\w-]*)?|vista\?d=[\w-]*|banco\?d=[\w-]*|plantilla\/[\w-]+)?)?$/;

// Navegación mínima por hash. Los enlaces internos de una página (#carta, #contacto) solo desplazan.
function Root() {
  const [ruta, setRuta] = useState(RUTAS.test(window.location.hash) ? window.location.hash : "");

  useEffect(() => {
    const onChange = () => {
      const h = window.location.hash;
      if (RUTAS.test(h)) {
        setRuta(h);
        window.scrollTo(0, 0);
      } else {
        document.getElementById(h.slice(1))?.scrollIntoView({ behavior: "smooth" });
      }
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  if (ruta === "#efectos") return <Galeria />;
  if (ruta === "#piezas") return <Piezas />;
  if (ruta === "#estudio") return <Estudio />;
  if (ruta.startsWith("#encabezados")) return <Encabezados key={ruta} id={ruta.startsWith("#encabezados?id=") ? ruta.slice(16) : undefined} />;
  if (ruta === "#biblioteca") return <Biblioteca />;
  if (ruta === "#relatos") return <Relatos />;
  if (ruta === "#hilos") return <Hilos />;
  if (ruta === "#momentos") return <Momentos />;
  if (ruta === "#profundidad") return <Profundidad />;
  if (ruta.startsWith("#director")) return <Director key={ruta} d={ruta.startsWith("#director?d=") ? ruta.slice(12) : undefined} />;
  if (ruta.startsWith("#panel-piezas")) return <PanelVitrina key={ruta} />;
  if (ruta === "#panel" || ruta.startsWith("#panel?")) return <PanelVivo key={ruta} />;
  if (ruta === "#growshop") return <Growshop />;
  if (ruta === "#temas") return <TemasVitrina />;
  if (ruta === "#marco") return <MarcoVitrina />;
  if (ruta.startsWith("#formulario")) return <FormularioVitrina key={ruta} />;
  if (ruta === "#inspector") return <InspectorVitrina />;
  if (ruta.startsWith("#precios-todas")) return <PreciosTodasVitrina key={ruta} tipoFijo="precios" />;
  if (ruta.startsWith("#todas")) return <PreciosTodasVitrina key={ruta} />;
  if (ruta.startsWith("#bloques")) return <BloquesVitrina key={ruta} />;
  if (ruta.startsWith("#armazon")) return <ArmazonVitrina key={ruta} />;
  // El taller no se vuelve a montar con cada cambio: la barra y la vista guardan su estado en la dirección sin hashchange.
  if (ruta.startsWith("#taller?vista")) return <TallerVista />;
  if (ruta.startsWith("#taller")) return <Taller />;
  if (ruta.startsWith("#carta-precios")) return <CartaVitrina key={ruta} />;
  if (ruta === "#comic") return <ComicVitrina />;
  if (ruta === "#propuesta") return <PropuestaVitrina />;
  if (ruta === "#guia") return <GuiaVitrina />;
  if (ruta.startsWith("#luz")) return <LuzVitrina key={ruta} d={ruta.startsWith("#luz?d=") ? ruta.slice(7) : undefined} />;
  if (ruta.startsWith("#pagina")) return <Pagina key={ruta} d={ruta.startsWith("#pagina?d=") ? ruta.slice(10) : undefined} />;
  if (ruta.startsWith("#vista?d=")) return <Vista d={ruta.slice(9)} />;
  if (ruta.startsWith("#banco?d=")) return <Banco key={ruta} d={ruta.slice(9)} />;
  if (ruta.startsWith("#plantilla/")) return <Plantilla id={ruta.slice(11)} />;
  return ruta === "#landing" ? <Landing /> : <App />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ToastProvider>
      <Root />
    </ToastProvider>
  </StrictMode>
);
