export type CategoriaCaso = "Sistemas" | "Automatización" | "Web" | "Apps";

export type Caso = {
  id: string;
  titulo: string;
  categoria: CategoriaCaso;
  tipoNegocio: string;
  resumen: string;
  problema: string;
  solucion: string;
  construccion: string[];
  stack: string[];
  resultado: string;
  variante: "tablero" | "inventario" | "flujo" | "web" | "movil" | "catalogo";
  destacado?: boolean;
};

/**
 * Casos ilustrativos. No representan clientes reales: sirven para mostrar
 * el tipo de problema y de solución que se trabaja.
 */
export const casos: Caso[] = [
  {
    id: "control-ventas-ferreteria",
    titulo: "Control de ventas y stock para ferretería",
    categoria: "Sistemas",
    tipoNegocio: "Ferretería",
    resumen:
      "Un panel único para registrar ventas, revisar existencias y detectar productos por reponer.",
    problema:
      "Las ventas se anotaban en un cuaderno y el stock vivía en una hoja de cálculo que nadie actualizaba a tiempo. Cerrar el día tomaba demasiado y siempre quedaban dudas sobre lo que había en almacén.",
    solucion:
      "Se planteó un mini ERP con los módulos esenciales: ventas, inventario y reportes. Cada venta descuenta stock y deja un registro consultable por fecha, producto y usuario.",
    construccion: [
      "Registro de ventas con búsqueda de productos y medios de pago",
      "Inventario con alertas de stock bajo y historial de movimientos",
      "Reporte diario de ventas y productos más rotados",
      "Usuarios con permisos según el rol de cada persona",
    ],
    stack: ["Astro", "TypeScript", "PostgreSQL", "Supabase"],
    resultado:
      "La operación queda con un solo registro de ventas y existencias, y el cierre del día se resuelve con un reporte en lugar de sumar papeles.",
    variante: "tablero",
    destacado: true,
  },
  {
    id: "reportes-distribuidora",
    titulo: "Reportes automáticos para distribuidora",
    categoria: "Automatización",
    tipoNegocio: "Distribuidora",
    resumen:
      "Un flujo que consolida la información del día y envía el resumen al equipo sin intervención manual.",
    problema:
      "Cada mañana alguien copiaba datos de varias planillas para armar un reporte de pedidos y entregas. Era un proceso lento, repetitivo y propenso a errores de copiado.",
    solucion:
      "Se conectaron las fuentes de datos a un proceso programado que valida la información, genera el reporte y lo comparte con el equipo. Si algo falla, se registra el motivo para revisarlo.",
    construccion: [
      "Lectura y validación de las fuentes existentes",
      "Reporte consolidado con pedidos, entregas y pendientes",
      "Envío programado al equipo por el canal que ya usan",
      "Registro de ejecuciones y alertas ante errores",
    ],
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Docker"],
    resultado:
      "El reporte llega listo al empezar la jornada y el equipo deja de dedicar la primera hora a copiar y pegar información.",
    variante: "flujo",
  },
  {
    id: "web-estudio-arquitectura",
    titulo: "Sitio web para estudio de arquitectura",
    categoria: "Web",
    tipoNegocio: "Estudio de arquitectura",
    resumen:
      "Una web sobria para presentar proyectos, explicar el servicio y recibir consultas de nuevos clientes.",
    problema:
      "El estudio dependía de redes sociales para mostrar su trabajo. No tenía un lugar propio donde ordenar los proyectos ni un canal claro para recibir consultas.",
    solucion:
      "Se armó un sitio con portada, proyectos, servicios y contacto. La estructura prioriza las imágenes y deja el formulario a pocos clics desde cualquier página.",
    construccion: [
      "Portada con proyecto destacado y propuesta de valor",
      "Galería de proyectos con fichas individuales",
      "Página de servicios y proceso de trabajo",
      "Formulario de contacto con aviso de privacidad",
    ],
    stack: ["Astro", "TypeScript", "CSS"],
    resultado:
      "El estudio tiene una vitrina propia, ordenada y rápida, y las consultas llegan con el contexto necesario para responder mejor.",
    variante: "web",
  },
  {
    id: "app-campo-instalaciones",
    titulo: "App web para cuadrillas en campo",
    categoria: "Apps",
    tipoNegocio: "Servicios de instalación",
    resumen:
      "Una herramienta móvil para registrar visitas, fotos y observaciones desde el lugar del trabajo.",
    problema:
      "Los técnicos anotaban las visitas en papel y las pasaban a la oficina al día siguiente. Se perdían detalles, las fotos no llegaban ordenadas y el cliente no tenía un estado claro del trabajo.",
    solucion:
      "Se construyó una app web pensada para el celular: cada técnico ve su agenda, marca el inicio y el cierre de la visita, adjunta fotos y deja observaciones que la oficina ve al instante.",
    construccion: [
      "Agenda de visitas asignadas por técnico",
      "Registro de inicio, cierre y observaciones",
      "Carga de fotos desde el celular",
      "Panel de oficina con estado de cada trabajo",
    ],
    stack: ["Astro", "TypeScript", "PostgreSQL", "Supabase Storage"],
    resultado:
      "La oficina sabe qué se hizo y qué falta sin esperar el regreso de la cuadrilla, y el historial de cada visita queda ordenado.",
    variante: "movil",
  },
  {
    id: "crm-consultoria",
    titulo: "Seguimiento comercial para consultoría",
    categoria: "Sistemas",
    tipoNegocio: "Consultoría",
    resumen:
      "Un CRM simple para ordenar prospectos, reuniones y propuestas sin pagar una herramienta enorme.",
    problema:
      "Las oportunidades se seguían en el correo y en notas sueltas. No había una vista clara de quién había respondido, qué propuesta estaba pendiente ni cuándo tocaría retomar el contacto.",
    solucion:
      "Se diseñó un CRM acotado al proceso real: etapas del prospecto, próximas acciones y registro de conversaciones. Solo las pantallas que el equipo iba a usar.",
    construccion: [
      "Registro de prospectos con origen y responsable",
      "Etapas comerciales y próximas acciones",
      "Historial de reuniones y propuestas enviadas",
      "Vista de pendientes para el equipo",
    ],
    stack: ["Astro", "TypeScript", "PostgreSQL"],
    resultado:
      "El equipo sabe qué tocar hoy y qué oportunidades están detenidas, sin adaptarse a un software lleno de funciones que no usa.",
    variante: "inventario",
  },
  {
    id: "catalogo-pedidos-mayorista",
    titulo: "Catálogo y pedidos para mayorista",
    categoria: "Web",
    tipoNegocio: "Comercio mayorista",
    resumen:
      "Un catálogo claro que permite armar un pedido y enviarlo listo por WhatsApp.",
    problema:
      "Los clientes pedían el catálogo por chat y las listas de precios circulaban en versiones distintas. Cada pedido obligaba a confirmar producto por producto.",
    solucion:
      "Se creó un catálogo web con categorías, búsqueda y un carrito que genera un resumen del pedido. El cliente lo envía por WhatsApp con un solo clic.",
    construccion: [
      "Catálogo con categorías y búsqueda",
      "Fichas de producto con presentación y precio referencial",
      "Carrito que arma el resumen del pedido",
      "Envío del pedido por WhatsApp",
    ],
    stack: ["Astro", "TypeScript", "CSS"],
    resultado:
      "El cliente encuentra lo que busca con una lista actualizada y el pedido llega ordenado, sin idas y vueltas para confirmar cada producto.",
    variante: "catalogo",
  },
];

export function obtenerCaso(id: string): Caso | undefined {
  return casos.find((caso) => caso.id === id);
}
