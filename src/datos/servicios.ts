export type Servicio = {
  id: string;
  nombre: string;
  resumen: string;
  paraQuien: string;
  incluye: string[];
  resultado: string;
  etiquetas: string[];
  destacado?: boolean;
};

export const servicios: Servicio[] = [
  {
    id: "mini-erp",
    nombre: "Mini ERP y módulos",
    resumen:
      "Un sistema a la medida de tu operación para controlar lo importante sin depender de hojas sueltas.",
    paraQuien:
      "Negocios que manejan ventas, inventario, clientes o compras y necesitan ver su información en un solo lugar.",
    incluye: [
      "Módulos de ventas, inventario, clientes o compras según tu operación",
      "Reportes claros para tomar decisiones",
      "Usuarios y permisos por rol",
      "Implementación por etapas, empezando por lo más urgente",
    ],
    resultado:
      "Sabes qué tienes, qué vendiste y qué falta, con datos confiables y al día.",
    etiquetas: ["Ventas", "Inventario", "Reportes"],
    destacado: true,
  },
  {
    id: "automatizacion",
    nombre: "Automatización de procesos",
    resumen:
      "Conectamos tareas y sistemas para que el trabajo repetitivo deje de consumir tiempo de tu equipo.",
    paraQuien:
      "Equipos que pierden horas copiando datos, generando reportes manuales o enviando información entre sistemas.",
    incluye: [
      "Revisión del flujo actual y detección de tareas repetitivas",
      "Automatización de reportes, avisos y registros",
      "Integración entre herramientas que ya usas",
      "Registro de lo que se ejecuta para tener control",
    ],
    resultado:
      "Menos errores manuales, respuestas más rápidas y más tiempo para lo que sí importa.",
    etiquetas: ["Integraciones", "Reportes", "Alertas"],
    destacado: true,
  },
  {
    id: "paginas-web",
    nombre: "Páginas web",
    resumen:
      "Una presencia web clara y rápida que explica lo que haces y facilita que te contacten.",
    paraQuien:
      "Negocios y profesionales que necesitan presentar sus servicios con seriedad y recibir consultas.",
    incluye: [
      "Estructura de contenido orientada a tus clientes",
      "Diseño adaptable a celular y escritorio",
      "Carga rápida y buena base de posicionamiento",
      "Formulario y canales de contacto integrados",
    ],
    resultado:
      "Tus clientes entienden tu oferta y tienen un camino directo para escribirte.",
    etiquetas: ["Diseño", "SEO base", "Formularios"],
  },
  {
    id: "apps",
    nombre: "Apps dedicadas o web",
    resumen:
      "Aplicaciones hechas para un flujo concreto, ya sea de uso interno o para tus clientes.",
    paraQuien:
      "Operaciones que necesitan una herramienta específica que no resuelve una hoja de cálculo ni un software genérico.",
    incluye: [
      "Definición del flujo y las pantallas necesarias",
      "Aplicación web accesible desde navegador",
      "Paneles y formularios según el proceso",
      "Entrega con documentación y soporte inicial",
    ],
    resultado:
      "Tu equipo trabaja sobre una herramienta pensada para su forma real de operar.",
    etiquetas: ["Web", "Paneles", "Permisos"],
  },
];

export function obtenerServicio(id: string): Servicio | undefined {
  return servicios.find((servicio) => servicio.id === id);
}
