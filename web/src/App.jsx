import Chat from "./components/chat/Chat.jsx";
import ListaArchivos from "./components/archivos/ListaArchivos.jsx";
import SelectorArchivos from "./components/archivos/SelectorArchivos.jsx";
import Pagina from "./components/layout/Pagina.jsx";
import useArchivos from "./hooks/useArchivos.js";

export default function App() {
  const { archivos, aviso, agregar, quitar } = useArchivos();

  return (
    <Pagina onSoltar={agregar}>
      <SelectorArchivos aviso={aviso} onSeleccionar={agregar} />
      <ListaArchivos archivos={archivos} onQuitar={quitar} />
      <Chat />
    </Pagina>
  );
}
