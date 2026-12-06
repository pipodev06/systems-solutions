import { sitio } from "../datos/sitio";

export function enlaceWhatsapp(
  mensaje: string = sitio.mensajeWhatsapp,
): string {
  return `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export function mensajeDesdeFormulario(datos: {
  nombre: string;
  contacto: string;
  servicio: string;
  mensaje: string;
}): string {
  return [
    "Hola, soy " + datos.nombre + ".",
    "Servicio de interés: " + datos.servicio + ".",
    "Contacto: " + datos.contacto + ".",
    "Detalle: " + datos.mensaje,
  ].join("\n");
}
