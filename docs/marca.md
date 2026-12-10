# Systems Solutions · Personalidad y sistema de marca

Versión 1.0 · 2026-12-10 · Diseño final del proyecto.
Referencias elegidas: Bsale, Very Good Ventures, Holded y Making Sense.

## 1. Quiénes somos, en una frase

**El equipo técnico que tu negocio todavía no tiene.** Construimos el sistema que reemplaza al cuaderno, al Excel y a los mensajes sueltos, por etapas y hablando claro.

## 2. Personalidad

Tomamos un rasgo de cada referencia:

| Rasgo | De dónde viene | Cómo se nota en la web |
|---|---|---|
| **Cercana** | Bsale | Hablamos de tú, con ejemplos de bodegas, ferreterías, distribuidoras y talleres del Perú. Explicamos con ilustraciones propias, no con fotos de stock. |
| **Directa** | Holded | Frases cortas. Primero el resultado y después la explicación. Nada de "soluciones integrales" ni "transformación digital". |
| **Segura** | Very Good Ventures | Titulares grandes que afirman, sin pedir permiso. Ofrecemos formas concretas de empezar, con plazo orientativo. |
| **Orientada a resultados** | Making Sense | Cada servicio termina en algo que se puede comprobar: "sabes qué tienes en stock", "el reporte llega solo". |

**Lo que no somos:** ni una consultora corporativa, ni una startup que promete "tecnología para todo", ni un freelancer improvisado.

### Arquetipo
**El maestro de obra de confianza.** Llega, entiende cómo trabajas, te dice qué conviene hacer primero y entrega por partes. No te deslumbra con palabras: te deja algo que funciona.

## 3. Voz y tono

- **Tú**, siempre. Somos cercanos, no informales: nada de jerga ni de chistes.
- Las **frases cortas**, de 15 palabras o menos, y un solo dato por frase.
- **Verbos de oficio:** ordenar, controlar, conectar, entregar, avisar. Ni "potenciar", ni "impulsar", ni "revolucionar".
- **Números cuando existan:** plazos, etapas, horas ahorradas. Nunca cifras inventadas.
- **Sin muletillas de plantilla:** "a medida", "sin compromiso", "de principio a fin", "llevamos tu negocio al siguiente nivel".

| En lugar de… | Decimos… |
|---|---|
| Soluciones tecnológicas a medida para tu empresa | Sistemas que ordenan tu operación |
| Transformamos tus procesos con automatización | El reporte del día llega solo. |
| Contáctanos sin compromiso | Cuéntanos cómo trabajas hoy. |
| Un proceso claro, de principio a fin | Empezamos por lo que más te duele. |

## 4. Sistema visual

### Logo
- **Símbolo:** tres capas apiladas. Abajo están **tus datos** (petróleo), en medio **tu sistema** (turquesa) y arriba **tus reportes** (fucsia apagado). Es la misma idea de la ilustración principal: la información suelta se ordena en capas.
- **Nombre:** "**Systems** Solutions", en Host Grotesk, con "Systems" en negrita y "Solutions" en peso normal.
- **Versiones:** la normal para fondos claros y una versión clara para fondos oscuros (el pie). El favicon es el símbolo sobre fondo blanco.
- **Archivos:** `src/componentes/Logo.astro` y `public/favicon.svg`.

### Tipografía
- **Host Grotesk** (Google Fonts), una sola familia para todo. Es la misma letra de Very Good Ventures: grotesca, con carácter y sin la frialdad de Inter.
- Títulos en peso 600, interlineado de 0.95 a 1.05 y tracking de -0.03em. Siempre en minúscula normal, como una frase.
- Texto en 18 px, peso 400 e interlineado 1.55.
- **Prohibido:** letra monoespaciada, etiquetas en MAYÚSCULAS pequeñas y palabras resaltadas con otro color dentro de un título.

### Color (paleta final)
| Rol | Hex | Uso |
|---|---|---|
| Tinta | `#102A30` | Texto principal |
| Texto secundario | `#44585D` | Textos de apoyo |
| Fondo | `#FFFFFF` | Página |
| Superficie | `#F3F6F6` | Bloques y fondos alternos |
| Turquesa profundo | `#237C76` | Color principal: botones, enlaces, ilustraciones (texto blanco encima) |
| Turquesa suave | `#E7F1F0` | Fondos de bloques destacados |
| Petróleo | `#183238` | Bloque de llamada final y pie |
| Fucsia apagado | `#9E4F72` | Solo acento puntual: alertas y detalles de ilustraciones, nunca fondos grandes |

### Forma
- **Botones:** rectangulares, con esquinas de 8 px y 48 px de alto. El primario va en turquesa con texto blanco y el secundario en gris claro.
- **Bloques e imágenes:** esquinas de 14 px (18 px en la llamada final), sin sombras y sin bordes finos.
- **Separación:** por espacio y por cambios de tono, nunca con líneas de 1 px.
- **Espacio entre secciones:** de 72 a 112 px.
- **Ancho máximo del contenido:** 1280 px.
- **Tamaños de letra:** título principal hasta 72 px, títulos de sección hasta 48 px y texto de 17 px.

### Imágenes
- **Sin fotos de terceros.** Somos un sistema: explicamos con **ilustraciones propias** en los colores de marca.
- **Ilustración principal:** un render 3D hecho en CSS con tres capas (tus datos, tu sistema y tus reportes), que flotan y se inclinan con el puntero.
- **Ilustraciones planas** para explicar cómo trabajamos: conversar, proponer, construir por etapas y acompañar.
- **Prohibido:** paneles falsos con cifras inventadas, iconos de línea dentro de cuadraditos y fotos de stock.

### Movimiento
- Entrada escalonada y discreta del contenido de cada sección.
- Respuesta inmediata al pasar el cursor o pulsar los botones.
- Siempre se respeta "reducir movimiento".
- **Sin numeraciones** decorativas (01, 02, 03…).
- **Sin tema oscuro** por ahora: la web es solo clara.

## 5. Pendiente de decidir entre los dos
- [x] Logotipo: tres capas apiladas (datos, sistema y reportes).
- [ ] Capturas reales de un sistema entregado, cuando exista.
- [ ] Plazos y precios orientativos de cada forma de empezar (hoy son provisionales en `src/datos/servicios.ts`).
- [ ] Revisar todos los textos con esta guía de voz.
