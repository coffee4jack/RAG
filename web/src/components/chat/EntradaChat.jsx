import { useState } from "react";

export default function EntradaChat({ enviando, onEnviar }) {
  const [texto, setTexto] = useState("");
  const vacio = texto.trim() === "";

  const enviar = () => {
    if (vacio || enviando) return;
    onEnviar(texto.trim());
    setTexto("");
  };

  const alPresionarTecla = (e) => {
    // Enter envía; Shift+Enter agrega una línea.
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      enviar();
    }
  };

  return (
    <div className="flex items-end gap-2 rounded-xl border border-white/10 p-2 focus-within:border-white/40">
      <textarea
        rows={1}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onKeyDown={alPresionarTecla}
        aria-label="Tu pregunta"
        placeholder="Pregunta sobre tus documentos"
        className="field-sizing-content max-h-40 min-w-0 flex-1 resize-none bg-transparent px-2 py-2 outline-none placeholder:text-neutral-500"
      />
      <button
        type="button"
        onClick={enviar}
        disabled={vacio || enviando}
        className="cursor-pointer rounded-lg bg-white px-4 py-2 font-medium text-black transition-colors hover:bg-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default disabled:opacity-40"
      >
        Enviar
      </button>
    </div>
  );
}
