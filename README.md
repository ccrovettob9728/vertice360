# VÉRTICE SEGURIDAD — Landing page

Landing page corporativa construida con Next.js App Router, React y TypeScript.

## Requisitos

- Node.js 20.9 o superior
- npm

## Instalación

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre http://localhost:3000.

## Antes de publicar

1. Configura `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER` y `NEXT_PUBLIC_CONTACT_EMAIL` en `.env.local` para desarrollo. En Cloudflare Pages, configura esas variables en los ajustes de entorno de compilación del proyecto.
2. Reemplaza el isotipo SVG provisional de `components/Brand.tsx` por el logotipo vectorial oficial.
3. Revisa y reemplaza las fotografías de Unsplash por fotografías propias o con licencia adecuada.
4. Revisa con la empresa las afirmaciones de acreditación, cobertura y cumplimiento normativo antes de publicarlas.
5. El formulario de cotización mantiene el flujo mediante `mailto:`. El formulario de postulaciones se envía mediante `/api/work-with-us` y requiere que Cloudflare Email Routing y el dominio estén verificados.
6. Actualiza los datos estructurados y crea Google Search Console para el dominio definitivo.

## Publicar en Cloudflare Pages

Este sitio se exporta como archivos estáticos en `out/`; no requiere Workers ni OpenNext.

1. En Cloudflare, crea un proyecto de **Pages** y conecta el repositorio GitHub.
2. Usa `npm run build` como comando de compilación y `out` como directorio de salida.
3. Agrega las variables públicas de `.env.example` en la configuración de compilación del proyecto Pages. Next.js las incorpora al generar los archivos estáticos.
4. En el proyecto Pages, abre **Custom domains** y agrega tu dominio.

También puedes probar localmente con `npm run preview` o publicar desde la terminal con `npm run deploy` después de crear el proyecto Pages `vertice360` y autenticar Wrangler con `npx wrangler login`.

## Seguridad de publicación

Ningún sitio puede garantizarse «inhackeable» ni evitar por completo una caída. Esta landing sirve contenido estático en Cloudflare Pages; el único endpoint dinámico recibe postulaciones. `public/_headers` configura CSP y encabezados contra MIME sniffing, clickjacking y filtración innecesaria del referer. El endpoint limita el cuerpo y los campos, comprueba el origen y valida tamaño, tipo y firma básica del archivo. La CSP permite scripts inline porque Next.js los genera para hidratar la exportación estática.

Antes de publicar y periódicamente:

1. En Cloudflare, activa MFA para todas las cuentas con acceso, usa roles mínimos y protege la cuenta registradora del dominio con MFA y bloqueo de transferencia. No compartas tokens; limita los tokens API al proyecto y permisos necesarios.
2. Activa DNSSEC y configura TLS en modo **Full (strict)**. Habilita las reglas administradas de WAF disponibles en tu plan y una regla de rate limiting para `POST /api/work-with-us` (por ejemplo, limitar por IP y bloquear al superar 5 solicitudes en 10 minutos). Ajusta el umbral si afecta postulaciones legítimas.
3. En GitHub, protege `main`, exige revisión para cambios y limita quién puede publicar/configurar Cloudflare. Mantén dependencias actualizadas y revisa los logs/alertas de Cloudflare.
4. No guardes secretos `NEXT_PUBLIC_*`: quedan visibles en los archivos del sitio. No abras adjuntos recibidos directamente; la validación del formato no reemplaza un antivirus.

## Estructura

- `app/page.tsx`: página principal.
- `app/globals.css`: sistema visual responsive.
- `app/layout.tsx`: layout, metadata y fuentes.
- `app/robots.ts` y `app/sitemap.ts`: SEO técnico.
- `components/`: navegación, marca, secciones y formulario.

## Contenido

La propuesta se basa en el dossier comercial entregado de VÉRTICE SEGURIDAD. La empresa operadora se presenta como **Seguridad Profesional del Norte SpA**. Los datos comerciales que el dossier deja pendientes se mantienen como variables de entorno o marcadores configurables.

## Comandos

```bash
npm run dev
npm run lint
npm run build
npm run preview
```
