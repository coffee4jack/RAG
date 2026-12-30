import { useRef } from "react";
import ScrollRail from "./ScrollRail.jsx";

/** Fondo con gradiente, contenedor con scroll y zona para soltar archivos. */
export default function Pagina({ onSoltar, children }) {
  const contenedor = useRef(null);

  return (
    <div
      ref={contenedor}
      className="h-dvh overflow-y-auto bg-linear-to-br from-indigo-950 via-slate-900 to-teal-950 font-['Instrument_Sans_Variable',system-ui,sans-serif] text-neutral-100 scheme-dark [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        onSoltar(e.dataTransfer.files);
      }}
    >
      <ScrollRail contenedor={contenedor} />
      <main className="mx-auto flex min-h-full max-w-xl flex-col justify-center gap-4 px-8 py-12">
        {children}
      </main>
    </div>
  );
}
