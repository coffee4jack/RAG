import { useState } from "react";
import { preguntar } from "../services/api.js";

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
    } catch (error) {
      agregar("asistente", `No se pudo responder: ${error.message}`);
    } finally {
      setEnviando(false);
    }
  };

  return { mensajes, enviando, enviar };
}
