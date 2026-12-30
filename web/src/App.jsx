import { useRef, useState } from "react";
import Animacion from "./Animacion.jsx";
import ScrollRail from "./ScrollRail.jsx";

const esPdf = (f) => f.name.toLowerCase().endsWith(".pdf");
const tamano = (b) => (b < 1024 * 1024 ? `${Math.ceil(b / 1024)} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`);

export default function App() {
  const contenedor = useRef(null);
  const input = useRef(null);
  const [archivos, setArchivos] = useState([]);
  const [aviso, setAviso] = useState("");

  const agregar = (lista) => {
    const nuevos = Array.from(lista);
    setAviso(nuevos.some((f) => !esPdf(f)) ? "Por ahora solo se aceptan archivos PDF." : "");
    setArchivos((previos) => {
      // Un archivo con el mismo nombre reemplaza al anterior.
      const porNombre = new Map(previos.map((f) => [f.name, f]));
      nuevos.filter(esPdf).forEach((f) => porNombre.set(f.name, f));
      return [...porNombre.values()];
    });
  };

  return (
    <div
      ref={contenedor}
      className="sin-barra h-dvh overflow-y-auto bg-fondo font-sans text-neutral-100"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        agregar(e.dataTransfer.files);
      }}
    >
      <ScrollRail contenedor={contenedor} />

      <main className="mx-auto flex min-h-full max-w-xl flex-col justify-center px-12 py-16">
        <h1 className="text-3xl font-semibold tracking-tight">Sube tus documentos</h1>
        <p className="mt-2 text-neutral-400">Elige archivos PDF o arrástralos a esta página.</p>

        <input
          ref={input}
          type="file"
          accept=".pdf,application/pdf"
          multiple
          hidden
          onChange={(e) => {
            agregar(e.target.files);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          onClick={() => input.current.click()}
          className="mt-8 cursor-pointer self-start rounded-lg bg-white px-5 py-3 font-medium text-black transition-colors hover:bg-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Elegir archivos
        </button>
        <p role="alert" className="mt-3 text-sm text-amber-300">{aviso}</p>

        {archivos.length > 0 && (
          <section className="mt-6">
            <div className="flex items-center gap-6">
              <Animacion />
              <p role="status" className="text-lg">
                {archivos.length === 1 ? "1 archivo seleccionado" : `${archivos.length} archivos seleccionados`}
              </p>
            </div>
            <ul className="mt-6 divide-y divide-neutral-800">
              {archivos.map((f) => (
                <li key={f.name} className="flex items-center gap-4 py-3">
                  <span className="min-w-0 flex-1 truncate">{f.name}</span>
                  <span className="text-sm text-neutral-500">{tamano(f.size)}</span>
                  <button
                    type="button"
                    onClick={() => setArchivos((a) => a.filter((x) => x !== f))}
                    className="cursor-pointer text-sm text-neutral-400 hover:text-white"
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
