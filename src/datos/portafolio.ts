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
      "Ventas y stock en un solo lugar. Sabes qué reponer.",
    problema:
      "Las ventas iban al cuaderno y el stock a un Excel atrasado. Nadie sabía qué había en almacén.",
    solucion:
      "Un mini ERP con ventas, inventario y reportes. Cada venta descuenta stock y queda registrada.",
    construccion: [
      "Registro de ventas con búsqueda de productos y medios de pago",
      "Inventario con alertas de stock bajo y historial de movimientos",
      "Reporte diario de ventas y productos más rotados",
      "Usuarios con permisos según el rol de cada persona",
    ],
    stack: ["Astro", "TypeScript", "PostgreSQL", "Supabase"],
    resultado:
      "El cierre del día es un reporte, no una suma de papeles.",
    variante: "tablero",
    destacado: true,
  },
  {
    id: "reportes-distribuidora",
    titulo: "Reportes automáticos para distribuidora",
    categoria: "Automatización",
    tipoNegocio: "Distribuidora",
    resumen:
      "El resumen del día llega solo al equipo.",
    problema:
      "Cada mañana alguien copiaba datos de varias planillas. Era lento y se colaban errores.",
    solucion:
      "Un proceso programado lee las planillas, valida los datos y envía el reporte. Si algo falla, avisa.",
    construccion: [
      "Lectura y validación de las fuentes existentes",
      "Reporte consolidado con pedidos, entregas y pendientes",
      "Envío programado al equipo por el canal que ya usan",
      "Registro de ejecuciones y alertas ante errores",
    ],
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Docker"],
    resultado:
      "El reporte llega antes de empezar. Nadie pierde la primera hora copiando.",
    variante: "flujo",
  },
  {
    id: "web-estudio-arquitectura",
    titulo: "Sitio web para estudio de arquitectura",
    categoria: "Web",
    tipoNegocio: "Estudio de arquitectura",
    resumen:
      "Una web propia para mostrar proyectos y recibir consultas.",
    problema:
      "El estudio solo mostraba su trabajo en redes. Las consultas llegaban por cualquier lado.",
    solucion:
      "Un sitio con proyectos, servicios y contacto. El formulario está a un clic desde cualquier página.",
    construccion: [
      "Portada con un proyecto destacado",
      "Galería de proyectos con fichas individuales",
      "Página de servicios y proceso de trabajo",
      "Formulario de contacto con aviso de privacidad",
    ],
    stack: ["Astro", "TypeScript", "CSS"],
    resultado:
      "Cada consulta llega por un solo canal y con el contexto para responder.",
    variante: "web",
  },
  {
    id: "app-campo-instalaciones",
    titulo: "App web para cuadrillas en campo",
    categoria: "Apps",
    tipoNegocio: "Servicios de instalación",
    resumen:
      "Visitas, fotos y observaciones registradas desde el celular.",
    problema:
      "Los técnicos anotaban en papel y lo pasaban al día siguiente. Se perdían fotos y detalles.",
    solucion:
      "Una app web para el celular. El técnico ve su agenda, sube fotos y cierra la visita.",
    construccion: [
      "Agenda de visitas asignadas por técnico",
      "Registro de inicio, cierre y observaciones",
      "Carga de fotos desde el celular",
      "Panel de oficina con estado de cada trabajo",
    ],
    stack: ["Astro", "TypeScript", "PostgreSQL", "Supabase Storage"],
    resultado:
      "La oficina ve el estado de cada trabajo sin esperar a la cuadrilla.",
    variante: "movil",
  },
  {
    id: "crm-consultoria",
    titulo: "Seguimiento comercial para consultoría",
    categoria: "Sistemas",
    tipoNegocio: "Consultoría",
    resumen:
      "Prospectos, reuniones y propuestas en un CRM simple.",
    problema:
      "Las oportunidades vivían en el correo y en notas sueltas. Nadie sabía qué retomar.",
    solucion:
      "Un CRM con las etapas reales del equipo y sus próximas acciones.",
    construccion: [
      "Registro de prospectos con origen y responsable",
      "Etapas comerciales y próximas acciones",
      "Historial de reuniones y propuestas enviadas",
      "Vista de pendientes para el equipo",
    ],
    stack: ["Astro", "TypeScript", "PostgreSQL"],
    resultado:
      "El equipo sabe a quién llamar hoy y qué propuesta está detenida.",
    variante: "inventario",
  },
  {
    id: "catalogo-pedidos-mayorista",
    titulo: "Catálogo y pedidos para mayorista",
    categoria: "Web",
    tipoNegocio: "Comercio mayorista",
    resumen:
      "Un catálogo web que arma el pedido y lo envía por WhatsApp.",
    problema:
      "Las listas de precios circulaban en versiones distintas. Cada pedido se confirmaba producto por producto.",
    solucion:
      "Un catálogo con búsqueda y un carrito. El cliente envía el pedido por WhatsApp en un clic.",
    construccion: [
      "Catálogo con categorías y búsqueda",
      "Fichas de producto con presentación y precio referencial",
      "Carrito que arma el resumen del pedido",
      "Envío del pedido por WhatsApp",
    ],
    stack: ["Astro", "TypeScript", "CSS"],
    resultado:
      "El pedido llega ordenado y con la lista de precios vigente.",
    variante: "catalogo",
  },
];

export function obtenerCaso(id: string): Caso | undefined {
  return casos.find((caso) => caso.id === id);
}
