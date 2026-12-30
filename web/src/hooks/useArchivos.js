import { useCallback, useEffect, useState } from "react";
import * as api from "../services/api.js";
import { esAceptado } from "../utils/archivos.js";

export default function useArchivos() {
  const [archivos, setArchivos] = useState([]);
  const [aviso, setAviso] = useState("");

  const refrescar = useCallback(
    () => api.listarDocumentos().then(setArchivos).catch((e) => setAviso(e.message)),
    [],
  );

  // Consulta el estado mientras la página esté abierta.
  useEffect(() => {
    refrescar();
    const intervalo = setInterval(refrescar, 3000);
    return () => clearInterval(intervalo);
  }, [refrescar]);

  const agregar = async (lista) => {
    const nuevos = Array.from(lista);
    setAviso(nuevos.every(esAceptado) ? "" : "Solo se aceptan PDF, PNG o JPG.");
    for (const archivo of nuevos.filter(esAceptado)) {
      await api.subirDocumento(archivo).catch((e) => setAviso(e.message));
      await refrescar();
    }
  };

  const quitar = async (id) => {
    await api.borrarDocumento(id).catch((e) => setAviso(e.message));
    await refrescar();
  };

  return { archivos, aviso, agregar, quitar };
}
