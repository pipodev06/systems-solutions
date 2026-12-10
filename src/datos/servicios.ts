export type Servicio = {
  id: string;
  nombre: string;
  resumen: string;
  paraQuien: string;
  incluye: string[];
  resultado: string;
  /** Situación de hoy del cliente, en una frase (portada). */
  hoy: string;
  /** PROVISIONAL: plazo orientativo, confirmar antes de publicar. */
  plazo: string;
  destacado?: boolean;
};

export const servicios: Servicio[] = [
  {
    id: "mini-erp",
    hoy: "Si llevas ventas y stock en cuaderno o Excel",
    plazo: "6 a 10 semanas",
    nombre: "Mini ERP y módulos",
    resumen:
      "Ventas, inventario y clientes en un solo sistema. Sin hojas sueltas.",
    paraQuien:
      "Para negocios que hoy llevan ventas, stock o compras en un cuaderno o en Excel.",
    incluye: [
      "Módulos de ventas, inventario, clientes o compras",
      "Reportes que entiendes de un vistazo",
      "Usuarios con permisos según su rol",
      "Entrega por etapas, primero lo más urgente",
    ],
    resultado:
      "Sabes qué tienes, qué vendiste y qué falta reponer.",
    destacado: true,
  },
  {
    id: "automatizacion",
    hoy: "Si copias planillas a mano cada día",
    plazo: "2 a 4 semanas",
    nombre: "Automatización de procesos",
    resumen:
      "El trabajo repetitivo pasa solo. Tu equipo deja de copiar datos.",
    paraQuien:
      "Para equipos que pierden horas pasando datos de una planilla a otra.",
    incluye: [
      "Revisamos tu flujo y encontramos lo repetitivo",
      "Reportes, avisos y registros que se arman solos",
      "Conexión entre las herramientas que ya usas",
      "Historial de cada tarea que se ejecuta",
    ],
    resultado:
      "El reporte del día llega solo. Nadie copia datos a mano.",
    destacado: true,
  },
  {
    id: "paginas-web",
    hoy: "Si solo atiendes por redes y WhatsApp",
    plazo: "2 a 3 semanas",
    nombre: "Páginas web",
    resumen:
      "Una web rápida que explica lo que vendes y recibe consultas.",
    paraQuien:
      "Para negocios que responden lo mismo por WhatsApp todos los días.",
    incluye: [
      "Textos pensados para tus clientes",
      "Se ve bien en celular y en computadora",
      "Carga rápida y base para aparecer en Google",
      "Formulario y WhatsApp conectados",
    ],
    resultado:
      "Te encuentran, entienden tu oferta y te escriben.",
  },
  {
    id: "apps",
    hoy: "Si tu proceso no encaja en ningún programa",
    plazo: "6 a 12 semanas",
    nombre: "Apps dedicadas o web",
    resumen:
      "Una herramienta para un flujo concreto, para tu equipo o tus clientes.",
    paraQuien:
      "Para procesos que ningún Excel ni programa de caja cubre.",
    incluye: [
      "Definimos el flujo y las pantallas",
      "App web que abre en cualquier navegador",
      "Paneles y formularios para tu proceso",
      "Documentación y soporte al entregar",
    ],
    resultado:
      "Tu equipo usa una herramienta hecha para su forma de trabajar.",
  },
];

export function obtenerServicio(id: string): Servicio | undefined {
  return servicios.find((servicio) => servicio.id === id);
}
