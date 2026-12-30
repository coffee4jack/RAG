import { formatearTamano } from "../../utils/archivos.js";

export default function ArchivoItem({ archivo, onQuitar }) {
  return (
    <li className="flex items-center gap-4 py-3">
      <span className="min-w-0 flex-1 truncate">{archivo.name}</span>
      <span className="text-sm text-neutral-500">{formatearTamano(archivo.size)}</span>
      <button
        type="button"
        onClick={() => onQuitar(archivo.name)}
        className="cursor-pointer text-sm text-neutral-400 hover:text-white"
      >
        Quitar
      </button>
    </li>
  );
}
