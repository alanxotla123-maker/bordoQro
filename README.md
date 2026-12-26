# Bordo.

Sitio minimalista para cotizar prendas personalizadas con previsualizacion en vivo de bordado y estampado (sin base de datos en esta primera etapa).

## Scripts

```bash
npm run dev
npm run build
npm run start
```

## Variables opcionales

Crea `.env.local` para definir el numero real de WhatsApp (codigo de pais + numero sin `+` ni espacios):

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=524420000000
```

## Estructura

- `src/app/` - Rutas (`/`, `/catalogo`, `/cotizar/[slug]`, `/api/quotes`)
- `src/features/catalog/` - Catalogo local, tipos y tarjetas
- `src/features/customizer/` - Canvas Konva, geometria de prendas y controles
- `src/features/quote/` - Motor de precios, validacion Zod y resumen/WhatsApp
- `public/brand/` - Logotipos limpios de Bordo.
- `public/textures/` - Textura de puntada para previsualizar bordado
