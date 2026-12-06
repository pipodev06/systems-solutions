import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

const CONSULTA_MENOS_MOVIMIENTO = "(prefers-reduced-motion: reduce)";
const CONSULTA_PUNTERO_FINO = "(pointer: fine)";
const DESPLAZAMIENTO_CABECERA = 84;

let lenis: Lenis | null = null;

export function menosMovimiento(): boolean {
  return window.matchMedia(CONSULTA_MENOS_MOVIMIENTO).matches;
}

export function punteroFino(): boolean {
  return window.matchMedia(CONSULTA_PUNTERO_FINO).matches;
}

/** Desplazamiento suave con Lenis sincronizado con ScrollTrigger. */
export function iniciarDesplazamientoSuave(): Lenis | null {
  if (lenis) return lenis;
  if (menosMovimiento()) return null;

  lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.4,
    syncTouch: false,
  });

  lenis.on("scroll", () => ScrollTrigger.update());

  gsap.ticker.add((tiempo) => {
    lenis?.raf(tiempo * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  document.addEventListener("click", (evento) => {
    const origen = evento.target;
    if (!(origen instanceof Element)) return;

    const enlace = origen.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!enlace) return;

    const destinoId = enlace.getAttribute("href");
    if (!destinoId || destinoId === "#") return;

    const destino = document.querySelector<HTMLElement>(destinoId);
    if (!destino) return;

    evento.preventDefault();
    lenis?.scrollTo(destino, {
      offset: -DESPLAZAMIENTO_CABECERA,
      duration: 1.15,
    });

    window.history.replaceState(null, "", destinoId);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  });

  const refrescar = () => ScrollTrigger.refresh();
  window.addEventListener("load", refrescar);
  if (document.fonts) {
    void document.fonts.ready.then(refrescar);
  }

  return lenis;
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
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );

  elementos.forEach((elemento) => observador.observe(elemento));
}

/** Acordeón con altura animada sobre <details> nativo. */
export function prepararAcordeones(): void {
  const detalles = Array.from(
    document.querySelectorAll<HTMLDetailsElement>("details[data-acordeon]"),
  );
  if (detalles.length === 0) return;
  if (menosMovimiento()) return;

  detalles.forEach((detalle) => {
    const resumen = detalle.querySelector("summary");
    const contenido = detalle.querySelector<HTMLElement>(".respuesta");
    if (!resumen || !contenido) return;

    contenido.style.overflow = "hidden";

    resumen.addEventListener("click", (evento) => {
      evento.preventDefault();

      if (detalle.open) {
        gsap.to(contenido, {
          height: 0,
          opacity: 0,
          duration: 0.26,
          ease: "power2.inOut",
          onComplete: () => {
            detalle.open = false;
            contenido.style.height = "";
            contenido.style.opacity = "";
          },
        });
        return;
      }

      detalle.open = true;
      const altura = contenido.scrollHeight;
      gsap.fromTo(
        contenido,
        { height: 0, opacity: 0 },
        {
          height: altura,
          opacity: 1,
          duration: 0.34,
          ease: "power2.out",
          onComplete: () => {
            contenido.style.height = "auto";
          },
        },
      );
    });
  });
}

/** Botones con atracción magnética al puntero (solo escritorio). */
export function activarBotonesMagneticos(): void {
  if (menosMovimiento() || !punteroFino()) return;

  const botones = Array.from(
    document.querySelectorAll<HTMLElement>("[data-magnetico]"),
  );
  const fuerza = 7;

  botones.forEach((boton) => {
    const moverX = gsap.quickTo(boton, "x", {
      duration: 0.4,
      ease: "power3.out",
    });
    const moverY = gsap.quickTo(boton, "y", {
      duration: 0.4,
      ease: "power3.out",
    });

    boton.addEventListener("pointermove", (evento) => {
      const caja = boton.getBoundingClientRect();
      const relativoX =
        (evento.clientX - (caja.left + caja.width / 2)) / (caja.width / 2);
      const relativoY =
        (evento.clientY - (caja.top + caja.height / 2)) / (caja.height / 2);
      moverX(gsap.utils.clamp(-1, 1, relativoX) * fuerza);
      moverY(gsap.utils.clamp(-1, 1, relativoY) * fuerza);
    });

    boton.addEventListener("pointerleave", () => {
      gsap.to(boton, {
        x: 0,
        y: 0,
        duration: 0.4,
        ease: "power3.out",
        onComplete: () => gsap.set(boton, { clearProps: "transform" }),
      });
    });
  });
}

/** Arranca todo lo global de la página. */
export function iniciarAplicacion(): void {
  document.documentElement.classList.add("js-activo");
  iniciarDesplazamientoSuave();
  prepararRevelados();
  prepararAcordeones();
  activarBotonesMagneticos();
}
