import { useState } from "react";
import { esPdf } from "../utils/archivos.js";

export default function useArchivos() {
  const [archivos, setArchivos] = useState([]);
  const [aviso, setAviso] = useState("");

  const agregar = (lista) => {
    const nuevos = Array.from(lista);
    setAviso(nuevos.every(esPdf) ? "" : "Por ahora solo se aceptan archivos PDF.");
    setArchivos((previos) => {
      // Un archivo con el mismo nombre reemplaza al anterior.
      const porNombre = new Map(previos.map((a) => [a.name, a]));
      nuevos.filter(esPdf).forEach((a) => porNombre.set(a.name, a));
      return [...porNombre.values()];
    });
  };

  const quitar = (nombre) =>
    setArchivos((previos) => previos.filter((a) => a.name !== nombre));

  return { archivos, aviso, agregar, quitar };
}
