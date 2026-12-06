/**
 * Red de nodos animada para el hero.
 * Carga Three.js de forma diferida y se detiene cuando no está visible.
 */
export type DetenerRed = () => void;

export async function iniciarRedNodos(
  lienzo: HTMLCanvasElement,
): Promise<DetenerRed> {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }
  if (!lienzo.isConnected) {
    return () => {};
  }

  if (window.innerWidth < 760) {
    return iniciarRedDosD(lienzo);
  }

  let THREE: typeof import("three");
  try {
    THREE = await import("three");
  } catch {
    lienzo.style.display = "none";
    return () => {};
  }

  const contenedor = lienzo.parentElement;
  if (!contenedor) return () => {};

  let renderizador: import("three").WebGLRenderer;
  try {
    renderizador = new THREE.WebGLRenderer({
      canvas: lienzo,
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
  } catch {
    lienzo.style.display = "none";
    return () => {};
  }

  renderizador.setClearColor(0x000000, 0);
  renderizador.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(55, 1, 0.1, 140);
  const grupo = new THREE.Group();
  escena.add(grupo);

  const anchoVentana = window.innerWidth;
  const angosto = anchoVentana < 1100;
  const cantidad = angosto ? 64 : 88;
  const limiteX = angosto ? 23 : 26;
  const limiteY = 14;
  const limiteZ = 10;
  const umbralConexion = angosto ? 7.2 : 6.5;

  camara.position.z = angosto ? 38 : 34;

  const posiciones = new Float32Array(cantidad * 3);
  const velocidades = new Float32Array(cantidad * 3);

  for (let i = 0; i < cantidad; i += 1) {
    const base = i * 3;
    posiciones[base] = (Math.random() * 2 - 1) * limiteX;
    posiciones[base + 1] = (Math.random() * 2 - 1) * limiteY;
    posiciones[base + 2] = (Math.random() * 2 - 1) * limiteZ;
    velocidades[base] = (Math.random() * 2 - 1) * 0.006;
    velocidades[base + 1] = (Math.random() * 2 - 1) * 0.006;
    velocidades[base + 2] = (Math.random() * 2 - 1) * 0.004;
  }

  const geometriaPuntos = new THREE.BufferGeometry();
  geometriaPuntos.setAttribute(
    "position",
    new THREE.BufferAttribute(posiciones, 3),
  );

  const leerColor = (): string => {
    const valor = getComputedStyle(document.documentElement)
      .getPropertyValue("--primary")
      .trim();
    return valor || "#0f6f6c";
  };

  const materialPuntos = new THREE.PointsMaterial({
    color: new THREE.Color(leerColor()),
    size: 0.24,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const puntos = new THREE.Points(geometriaPuntos, materialPuntos);
  grupo.add(puntos);

  const maximoPares = (cantidad * (cantidad - 1)) / 2;
  const posicionesLineas = new Float32Array(maximoPares * 6);
  const geometriaLineas = new THREE.BufferGeometry();
  geometriaLineas.setAttribute(
    "position",
    new THREE.BufferAttribute(posicionesLineas, 3),
  );

  const materialLineas = new THREE.LineBasicMaterial({
    color: new THREE.Color(leerColor()),
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
  });
  const lineas = new THREE.LineSegments(geometriaLineas, materialLineas);
  grupo.add(lineas);

  const raton = { x: 0, y: 0 };
  const rotacionActual = { x: 0, y: 0 };

  const manejarPuntero = (evento: PointerEvent) => {
    const caja = contenedor.getBoundingClientRect();
    if (caja.width === 0 || caja.height === 0) return;
    raton.x = (evento.clientX - caja.left) / caja.width - 0.5;
    raton.y = (evento.clientY - caja.top) / caja.height - 0.5;
  };

  const reiniciarPuntero = () => {
    raton.x = 0;
    raton.y = 0;
  };

  contenedor.addEventListener("pointermove", manejarPuntero);
  contenedor.addEventListener("pointerleave", reiniciarPuntero);

  const ajustarTamano = () => {
    const ancho = contenedor.clientWidth || 1;
    const alto = contenedor.clientHeight || 1;
    camara.aspect = ancho / alto;
    camara.updateProjectionMatrix();
    const factor = Math.min(1, Math.max(0.55, camara.aspect / 1.2));
    grupo.scale.setScalar(factor);
    renderizador.setSize(ancho, alto, false);
  };

  const observadorTamano = new ResizeObserver(ajustarTamano);
  observadorTamano.observe(contenedor);
  ajustarTamano();

  let animacion = 0;
  let ultimoCuadro = 0;
  let visible = true;

  const actualizarColores = () => {
    const color = new THREE.Color(leerColor());
    materialPuntos.color.copy(color);
    materialLineas.color.copy(color);
  };

  const consultaTema = window.matchMedia("(prefers-color-scheme: dark)");
  consultaTema.addEventListener("change", actualizarColores);

  const dibujar = (ahora: number) => {
    animacion = window.requestAnimationFrame(dibujar);

    const delta = Math.min((ahora - ultimoCuadro) / 1000 || 0.016, 0.05);
    ultimoCuadro = ahora;
    const tiempo = ahora / 1000;

    let indicePar = 0;

    for (let i = 0; i < cantidad; i += 1) {
      const base = i * 3;

      posiciones[base] += velocidades[base] * delta * 60;
      posiciones[base + 1] += velocidades[base + 1] * delta * 60;
      posiciones[base + 2] += velocidades[base + 2] * delta * 60;

      if (posiciones[base] > limiteX || posiciones[base] < -limiteX)
        velocidades[base] *= -1;
      if (posiciones[base + 1] > limiteY || posiciones[base + 1] < -limiteY)
        velocidades[base + 1] *= -1;
      if (posiciones[base + 2] > limiteZ || posiciones[base + 2] < -limiteZ)
        velocidades[base + 2] *= -1;

      posiciones[base] = Math.max(
        -limiteX,
        Math.min(limiteX, posiciones[base]),
      );
      posiciones[base + 1] = Math.max(
        -limiteY,
        Math.min(limiteY, posiciones[base + 1]),
      );
      posiciones[base + 2] = Math.max(
        -limiteZ,
        Math.min(limiteZ, posiciones[base + 2]),
      );

      for (let j = i + 1; j < cantidad; j += 1) {
        const otro = j * 3;
        const dx = posiciones[base] - posiciones[otro];
        const dy = posiciones[base + 1] - posiciones[otro + 1];
        const dz = posiciones[base + 2] - posiciones[otro + 2];
        const distancia = dx * dx + dy * dy + dz * dz;

        if (distancia > umbralConexion * umbralConexion) continue;

        const destino = indicePar * 6;
        posicionesLineas[destino] = posiciones[base];
        posicionesLineas[destino + 1] = posiciones[base + 1];
        posicionesLineas[destino + 2] = posiciones[base + 2];
        posicionesLineas[destino + 3] = posiciones[otro];
        posicionesLineas[destino + 4] = posiciones[otro + 1];
        posicionesLineas[destino + 5] = posiciones[otro + 2];
        indicePar += 1;
      }
    }

    geometriaPuntos.attributes.position.needsUpdate = true;
    geometriaLineas.attributes.position.needsUpdate = true;
    geometriaLineas.setDrawRange(0, indicePar * 2);

    rotacionActual.x +=
      (raton.y * 0.28 + Math.sin(tiempo * 0.22) * 0.05 - rotacionActual.x) *
      0.04;
    rotacionActual.y +=
      (raton.x * 0.36 + Math.cos(tiempo * 0.18) * 0.06 - rotacionActual.y) *
      0.04;
    grupo.rotation.x = rotacionActual.x;
    grupo.rotation.y = rotacionActual.y;

    materialPuntos.opacity = 0.72 + Math.sin(tiempo * 0.9) * 0.14;

    renderizador.render(escena, camara);
  };

  const iniciarBucle = () => {
    if (animacion !== 0) return;
    ultimoCuadro = performance.now();
    animacion = window.requestAnimationFrame(dibujar);
  };

  const detenerBucle = () => {
    if (animacion === 0) return;
    window.cancelAnimationFrame(animacion);
    animacion = 0;
  };

  const observadorVisibilidad = new IntersectionObserver(
    (entradas) => {
      visible = entradas[0]?.isIntersecting ?? true;
      if (visible && !document.hidden) iniciarBucle();
      else detenerBucle();
    },
    { threshold: 0 },
  );
  observadorVisibilidad.observe(lienzo);

  const manejarVisibilidadDocumento = () => {
    if (document.hidden) detenerBucle();
    else if (visible) iniciarBucle();
  };
  document.addEventListener("visibilitychange", manejarVisibilidadDocumento);

  iniciarBucle();

  return () => {
    detenerBucle();
    observadorVisibilidad.disconnect();
    observadorTamano.disconnect();
    document.removeEventListener(
      "visibilitychange",
      manejarVisibilidadDocumento,
    );
    contenedor.removeEventListener("pointermove", manejarPuntero);
    contenedor.removeEventListener("pointerleave", reiniciarPuntero);
    consultaTema.removeEventListener("change", actualizarColores);

    geometriaPuntos.dispose();
    geometriaLineas.dispose();
    materialPuntos.dispose();
    materialLineas.dispose();
    renderizador.dispose();
  };
}

type NodoRed = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

/** Versión liviana con Canvas 2D para pantallas pequeñas. */
function iniciarRedDosD(lienzo: HTMLCanvasElement): DetenerRed {
  const contexto = lienzo.getContext("2d");
  const contenedor = lienzo.parentElement;
  if (!contexto || !contenedor) return () => {};

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let ancho = 1;
  let alto = 1;
  let nodos: NodoRed[] = [];
  let colorActual = leerColorPrimario();
  let animacion = 0;
  let ultimoCuadro = 0;
  let visible = true;

  const ajustar = () => {
    ancho = contenedor.clientWidth || 1;
    alto = contenedor.clientHeight || 1;
    lienzo.width = Math.round(ancho * dpr);
    lienzo.height = Math.round(alto * dpr);
    contexto.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cantidad = Math.max(
      16,
      Math.min(44, Math.round((ancho * alto) / 30000)),
    );
    nodos = Array.from({ length: cantidad }, () => ({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      vx: (Math.random() * 2 - 1) * 0.18,
      vy: (Math.random() * 2 - 1) * 0.18,
    }));
  };

  const dibujar = (ahora: number) => {
    animacion = window.requestAnimationFrame(dibujar);
    const delta = Math.min((ahora - ultimoCuadro) / 1000 || 0.016, 0.05);
    ultimoCuadro = ahora;

    contexto.clearRect(0, 0, ancho, alto);

    const distanciaMaxima = Math.min(150, Math.max(90, ancho * 0.14));

    for (const nodo of nodos) {
      nodo.x += nodo.vx * delta * 60;
      nodo.y += nodo.vy * delta * 60;

      if (nodo.x < -12 || nodo.x > ancho + 12) nodo.vx *= -1;
      if (nodo.y < -12 || nodo.y > alto + 12) nodo.vy *= -1;

      nodo.x = Math.max(-12, Math.min(ancho + 12, nodo.x));
      nodo.y = Math.max(-12, Math.min(alto + 12, nodo.y));
    }

    contexto.lineWidth = 1;
    contexto.strokeStyle = colorActual;

    for (let i = 0; i < nodos.length; i += 1) {
      for (let j = i + 1; j < nodos.length; j += 1) {
        const dx = nodos[i].x - nodos[j].x;
        const dy = nodos[i].y - nodos[j].y;
        const distancia = Math.hypot(dx, dy);
        if (distancia > distanciaMaxima) continue;

        contexto.globalAlpha = (1 - distancia / distanciaMaxima) * 0.32;
        contexto.beginPath();
        contexto.moveTo(nodos[i].x, nodos[i].y);
        contexto.lineTo(nodos[j].x, nodos[j].y);
        contexto.stroke();
      }
    }

    contexto.globalAlpha = 0.72;
    contexto.fillStyle = colorActual;
    for (const nodo of nodos) {
      contexto.beginPath();
      contexto.arc(nodo.x, nodo.y, 1.7, 0, Math.PI * 2);
      contexto.fill();
    }
    contexto.globalAlpha = 1;
  };

  const iniciarBucle = () => {
    if (animacion !== 0) return;
    ultimoCuadro = performance.now();
    animacion = window.requestAnimationFrame(dibujar);
  };

  const detenerBucle = () => {
    if (animacion === 0) return;
    window.cancelAnimationFrame(animacion);
    animacion = 0;
  };

  const observadorTamano = new ResizeObserver(ajustar);
  observadorTamano.observe(contenedor);
  ajustar();

  const observadorVisibilidad = new IntersectionObserver(
    (entradas) => {
      visible = entradas[0]?.isIntersecting ?? true;
      if (visible && !document.hidden) iniciarBucle();
      else detenerBucle();
    },
    { threshold: 0 },
  );
  observadorVisibilidad.observe(lienzo);

  const manejarVisibilidadDocumento = () => {
    if (document.hidden) detenerBucle();
    else if (visible) iniciarBucle();
  };
  document.addEventListener("visibilitychange", manejarVisibilidadDocumento);

  const consultaTema = window.matchMedia("(prefers-color-scheme: dark)");
  const actualizarColor = () => {
    colorActual = leerColorPrimario();
  };
  consultaTema.addEventListener("change", actualizarColor);

  iniciarBucle();

  return () => {
    detenerBucle();
    observadorVisibilidad.disconnect();
    observadorTamano.disconnect();
    document.removeEventListener(
      "visibilitychange",
      manejarVisibilidadDocumento,
    );
    consultaTema.removeEventListener("change", actualizarColor);
  };
}

function leerColorPrimario(): string {
  const valor = getComputedStyle(document.documentElement)
    .getPropertyValue("--primary")
    .trim();
  return valor || "#0f6f6c";
}
