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
5. Conecta el formulario a un backend, CRM o servicio de formularios. Actualmente prepara un correo mediante `mailto:`; no almacena ni envía datos a un servidor.
6. Actualiza los datos estructurados y crea Google Search Console para el dominio definitivo.

## Publicar en Cloudflare Pages

Este sitio se exporta como archivos estáticos en `out/`; no requiere Workers ni OpenNext.

1. En Cloudflare, crea un proyecto de **Pages** y conecta el repositorio GitHub.
2. Usa `npm run build` como comando de compilación y `out` como directorio de salida.
3. Agrega las variables públicas de `.env.example` en la configuración de compilación del proyecto Pages. Next.js las incorpora al generar los archivos estáticos.
4. En el proyecto Pages, abre **Custom domains** y agrega tu dominio.

También puedes probar localmente con `npm run preview` o publicar desde la terminal con `npm run deploy` después de crear el proyecto Pages `vertice-seguridad-landing` y autenticar Wrangler con `npx wrangler login`.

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
