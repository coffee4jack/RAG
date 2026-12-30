import { useState } from "react";
import { preguntar } from "../services/preguntas.js";

export default function useChat() {
  const [mensajes, setMensajes] = useState([]);
  const [enviando, setEnviando] = useState(false);

  const agregar = (autor, texto) =>
    setMensajes((previos) => [...previos, { id: crypto.randomUUID(), autor, texto }]);

  const enviar = async (pregunta) => {
    agregar("usuario", pregunta);
    setEnviando(true);
    try {
      agregar("asistente", await preguntar(pregunta));
    } catch {
      agregar("asistente", "No se pudo enviar la pregunta. Inténtalo otra vez.");
    } finally {
      setEnviando(false);
    }
  };

  return { mensajes, enviando, enviar };
}
