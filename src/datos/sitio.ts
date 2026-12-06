export const sitio = {
  nombre: "Systems Solutions",
  descripcion:
    "Sistemas y soluciones tecnológicas para ordenar tu operación: mini ERP, automatización, páginas web y aplicaciones a medida.",
  telefono: "955791570",
  whatsapp: "51955791570",
  correo: "contacto@systemssolutions.pe",
  // Endpoint para el formulario. Déjalo vacío para usar el fallback a WhatsApp.
  endpointFormulario: "",
  mensajeWhatsapp:
    "Hola, quiero información sobre los servicios de Systems Solutions.",
} as const;

export type Sitio = typeof sitio;
