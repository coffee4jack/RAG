import { useEffect, useState } from "react";

const MARCAS = 12;

/** Rayitas que muestran la posición del scroll y permiten saltar a otra. */
export default function ScrollRail({ contenedor }) {
  const [activa, setActiva] = useState(0);

  useEffect(() => {
    const el = contenedor.current;
    const actualizar = () => {
      const recorrido = el.scrollHeight - el.clientHeight;
      const progreso = recorrido > 0 ? el.scrollTop / recorrido : 0;
      setActiva(Math.round(progreso * (MARCAS - 1)));
    };
    actualizar();
    el.addEventListener("scroll", actualizar, { passive: true });
    const observador = new ResizeObserver(actualizar);
    observador.observe(el);
    observador.observe(el.firstElementChild);
    return () => {
      el.removeEventListener("scroll", actualizar);
      observador.disconnect();
    };
  }, [contenedor]);

  const saltar = (i) => {
    const el = contenedor.current;
    el.scrollTo({
      top: (i / (MARCAS - 1)) * (el.scrollHeight - el.clientHeight),
      behavior: "smooth",
    });
  };

  return (
    <nav aria-label="Posición en la página" className="fixed left-4 top-1/2 -translate-y-1/2">
      {Array.from({ length: MARCAS }, (_, i) => {
        const esActiva = i === activa;
        const ancho = esActiva ? "w-5 bg-white" : Math.abs(i - activa) > 7 ? "w-[5px] bg-neutral-600" : "w-[9px] bg-neutral-500";
        return (
          <button
            key={i}
            type="button"
            onClick={() => saltar(i)}
            aria-label={`Ir a la posición ${i + 1} de ${MARCAS}`}
            aria-current={esActiva || undefined}
            className="group flex h-2.5 w-7 cursor-pointer items-center focus-visible:outline focus-visible:outline-white"
          >
            <span className={`h-[3px] rounded-full transition-all duration-200 group-hover:bg-white ${ancho}`} />
          </button>
        );
      })}
    </nav>
  );
}
