export default function ListaMensajes({ mensajes }) {
  return (
    <ul aria-live="polite" className="mb-4 flex flex-col gap-3 empty:hidden">
      {mensajes.map(({ id, autor, texto }) => (
        <li
          key={id}
          className={`max-w-[85%] whitespace-pre-wrap break-words rounded-xl px-4 py-2 ${
            autor === "usuario" ? "self-end bg-white/10" : "self-start text-neutral-400"
          }`}
        >
          {texto}
        </li>
      ))}
    </ul>
  );
}
