import usePosicionScroll from "../../hooks/usePosicionScroll.js";

const MARCAS = 12;

/** Rayitas a la izquierda que muestran la posición del scroll. */
export default function ScrollRail({ contenedor }) {
  const { activa, saltar } = usePosicionScroll(contenedor, MARCAS);

  return (
    <nav aria-label="Posición en la página" className="fixed left-2 top-1/2 -translate-y-1/2">
      {Array.from({ length: MARCAS }, (_, i) => {
        const esActiva = i === activa;
        const forma = esActiva
          ? "w-3 bg-white"
          : Math.abs(i - activa) > 7
            ? "w-[3px] bg-white/30"
            : "w-1.5 bg-white/50";

        return (
          <button
            key={i}
            type="button"
            onClick={() => saltar(i)}
            aria-label={`Ir a la posición ${i + 1} de ${MARCAS}`}
            aria-current={esActiva || undefined}
            className="group flex h-1.5 w-4 cursor-pointer items-center focus-visible:outline focus-visible:outline-white"
          >
            <span className={`h-0.5 rounded-full transition-all duration-200 group-hover:bg-white ${forma}`} />
          </button>
        );
      })}
    </nav>
  );
}
