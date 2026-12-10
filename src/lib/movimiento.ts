const CONSULTA_MENOS_MOVIMIENTO = "(prefers-reduced-motion: reduce)";

export function menosMovimiento(): boolean {
  return window.matchMedia(CONSULTA_MENOS_MOVIMIENTO).matches;
}

/**
 * Marca para animar los bloques de cada sección que aún no lo están,
 * solo si quedan por debajo de la primera pantalla (así nada parpadea).
 */
function marcarBloques(): void {
  const limite = window.innerHeight;
  const grupos = document.querySelectorAll<HTMLElement>(
    "main section .contenedor, main section .contenedor > ul, main section .contenedor > ol, main section .contenedor > div",
  );

  grupos.forEach((grupo) => {
    let indice = 0;
    Array.from(grupo.children).forEach((hijo) => {
      if (!(hijo instanceof HTMLElement)) return;
      if (
        hijo.hasAttribute("data-revelar") ||
        hijo.querySelector("[data-revelar]")
      )
        return;
      if (hijo.getBoundingClientRect().top < limite) return;
      hijo.setAttribute("data-revelar", "");
      hijo.style.setProperty("--retraso", String(Math.min(indice, 5)));
      indice += 1;
    });
  });
}

/** Aparición suave de bloques al entrar en pantalla. */
export function prepararRevelados(): void {
  if (!menosMovimiento()) marcarBloques();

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
