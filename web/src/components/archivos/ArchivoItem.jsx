export default function ArchivoItem({ archivo, onQuitar }) {
  return (
    <li className="flex items-center gap-4 py-3">
      <span className="min-w-0 flex-1 truncate">{archivo.name}</span>
      <span title={archivo.error} className="text-sm text-neutral-500">{archivo.status}</span>
      <button
        type="button"
        onClick={() => onQuitar(archivo.id)}
        className="cursor-pointer text-sm text-neutral-400 hover:text-white"
      >
        Borrar
      </button>
    </li>
  );
}
