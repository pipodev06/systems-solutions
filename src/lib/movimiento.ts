const CONSULTA_MENOS_MOVIMIENTO = "(prefers-reduced-motion: reduce)";

export function menosMovimiento(): boolean {
  return window.matchMedia(CONSULTA_MENOS_MOVIMIENTO).matches;
}

/** Aparición suave de bloques al entrar en pantalla. */
export function prepararRevelados(): void {
  const elementos = Array.from(
    document.querySelectorAll<HTMLElement>("[data-revelar]"),
  );

  if (elementos.length === 0) return;

  const mostrarTodo = () => {
    elementos.forEach((elemento) => elemento.classList.add("es-visible"));
  };

  if (menosMovimiento() || !("IntersectionObserver" in window)) {
    mostrarTodo();
    return;
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("es-visible");
        observador.unobserve(entrada.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
  );

  elementos.forEach((elemento) => observador.observe(elemento));
}

/** Arranca el comportamiento global del sitio. */
export function iniciarAplicacion(): void {
  document.documentElement.classList.add("js-activo");
  prepararRevelados();
}
