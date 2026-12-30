import { useRef } from "react";
import Tarjeta from "../layout/Tarjeta.jsx";
import { TIPOS } from "../../utils/archivos.js";

export default function SelectorArchivos({ aviso, onSeleccionar }) {
  const input = useRef(null);

  return (
    <Tarjeta>
      <h1 className="text-3xl font-semibold tracking-tight">Sube tus documentos</h1>
      <p className="mt-2 text-neutral-400">Elige PDF o imágenes, o arrástralos a esta página.</p>

      <input
        ref={input}
        type="file"
        accept={TIPOS}
        multiple
        hidden
        onChange={(e) => {
          onSeleccionar(e.target.files);
          e.target.value = "";
        }}
      />
      <button
        type="button"
        onClick={() => input.current.click()}
        className="mt-6 cursor-pointer rounded-lg bg-white px-5 py-3 font-medium text-black transition-colors hover:bg-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        Elegir archivos
      </button>

      <p role="alert" className="mt-3 text-sm text-amber-300 empty:hidden">{aviso}</p>
    </Tarjeta>
  );
}
