import { useEffect, useState } from "react";

/** Divide el scroll de un contenedor en `marcas` posiciones. */
export default function usePosicionScroll(contenedor, marcas) {
  const [activa, setActiva] = useState(0);

  useEffect(() => {
    const el = contenedor.current;
    const actualizar = () => {
      const recorrido = el.scrollHeight - el.clientHeight;
      const progreso = recorrido > 0 ? el.scrollTop / recorrido : 0;
      setActiva(Math.round(progreso * (marcas - 1)));
    };
    actualizar();
    el.addEventListener("scroll", actualizar, { passive: true });
    const observador = new ResizeObserver(actualizar);
    observador.observe(el);
    observador.observe(el.querySelector("main"));
    return () => {
      el.removeEventListener("scroll", actualizar);
      observador.disconnect();
    };
  }, [contenedor, marcas]);

  const saltar = (indice) => {
    const el = contenedor.current;
    el.scrollTo({
      top: (indice / (marcas - 1)) * (el.scrollHeight - el.clientHeight),
      behavior: "smooth",
    });
  };

  return { activa, saltar };
}
