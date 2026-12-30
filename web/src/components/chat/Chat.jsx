import useChat from "../../hooks/useChat.js";
import Tarjeta from "../layout/Tarjeta.jsx";
import EntradaChat from "./EntradaChat.jsx";
import ListaMensajes from "./ListaMensajes.jsx";

export default function Chat() {
  const { mensajes, enviando, enviar } = useChat();

  return (
    <Tarjeta>
      <ListaMensajes mensajes={mensajes} />
      <EntradaChat enviando={enviando} onEnviar={enviar} />
    </Tarjeta>
  );
}
