# Systems Solutions

Página web estática de Systems Solutions para ofrecer servicios tecnológicos:

- Mini ERP y módulos
- Automatización de procesos
- Páginas web
- Apps dedicadas o web

## Desarrollo

```bash
pnpm install
pnpm dev
```

## Comandos

- `pnpm dev`: servidor de desarrollo
- `pnpm check`: verificación de tipos
- `pnpm build`: verificación y compilación
- `pnpm preview`: vista previa de la compilación
- `pnpm format`: formato con Prettier

## Configuración

- Datos del sitio y contacto: `src/datos/sitio.ts`
- Servicios: `src/datos/servicios.ts`
- Preguntas frecuentes: `src/datos/preguntas.ts`
- Paleta y tokens: `src/estilos/tokens.css`

El formulario envía a `endpointFormulario` (en `src/datos/sitio.ts`) cuando tiene una URL. Si está vacío, abre WhatsApp con el mensaje listo.
