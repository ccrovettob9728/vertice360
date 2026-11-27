# VÉRTICE 360 — Landing page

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

1. Edita `app/layout.tsx` y `app/sitemap.ts` para reemplazar `www.tudominio.cl` por el dominio real.
2. Configura `.env.local` con el teléfono de WhatsApp y correo comercial reales.
3. Reemplaza el isotipo SVG provisional de `components/Brand.tsx` por el logotipo vectorial oficial.
4. Revisa y reemplaza las fotografías de Unsplash por fotografías propias o con licencia adecuada.
5. Revisa con la empresa las afirmaciones de acreditación, cobertura y cumplimiento normativo antes de publicarlas.
6. Conecta el formulario a un backend, CRM o servicio de formularios. Actualmente prepara un correo mediante `mailto:`; no almacena ni envía datos a un servidor.
7. Actualiza los datos estructurados y crea Google Search Console para el dominio definitivo.

## Estructura

- `app/page.tsx`: página principal.
- `app/globals.css`: sistema visual responsive.
- `app/layout.tsx`: layout, metadata y fuentes.
- `app/robots.ts` y `app/sitemap.ts`: SEO técnico.
- `components/`: navegación, marca, secciones y formulario.

## Contenido

La propuesta se basa en el dossier comercial entregado de VÉRTICE 360. La empresa operadora se presenta como **Seguridad Profesional del Norte SpA**. Los datos comerciales que el dossier deja pendientes se mantienen como variables de entorno o marcadores configurables.

## Comandos

```bash
npm run dev
npm run lint
npm run build
npm start
```
