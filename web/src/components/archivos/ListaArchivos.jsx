import Tarjeta from "../layout/Tarjeta.jsx";
import Animacion from "./Animacion.jsx";
import ArchivoItem from "./ArchivoItem.jsx";

export default function ListaArchivos({ archivos, onQuitar }) {
  if (archivos.length === 0) return null;

  return (
    <Tarjeta>
      <div className="flex items-center gap-6">
        {archivos.some((a) => a.status === "pendiente" || a.status === "procesando") && <Animacion />}
        <p role="status" className="text-lg">
          {archivos.length === 1 ? "1 documento" : `${archivos.length} documentos`}
        </p>
      </div>
      <ul className="mt-6 divide-y divide-neutral-800">
        {archivos.map((archivo) => (
          <ArchivoItem key={archivo.id} archivo={archivo} onQuitar={onQuitar} />
        ))}
      </ul>
    </Tarjeta>
  );
}
