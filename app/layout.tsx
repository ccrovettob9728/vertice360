import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.verticeseguridad.cl";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VÉRTICE SEGURIDAD | Seguridad privada en Coquimbo y zona norte",
    template: "%s | VÉRTICE SEGURIDAD",
  },
  description:
    "Soluciones de seguridad privada para empresas, industrias y comunidades. Guardias, supervisión móvil, rondas preventivas y asesoría en seguridad en la Región de Coquimbo y zona norte de Chile.",
  applicationName: "VÉRTICE SEGURIDAD",
  keywords: [
    "seguridad privada Coquimbo",
    "empresa de seguridad La Serena",
    "guardias de seguridad",
    "seguridad para condominios",
    "seguridad industrial",
    "supervisión móvil",
    "rondas preventivas",
    "asesoría en seguridad Chile",
  ],
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: siteUrl,
    siteName: "VÉRTICE SEGURIDAD",
    title: "VÉRTICE SEGURIDAD | Seguridad privada con cobertura integral",
    description: "Protección estratégica para personas, activos e instalaciones.",
    images: [{ url: "/og-cover.jpg", width: 1200, height: 630, alt: "VÉRTICE SEGURIDAD Seguridad Privada" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VÉRTICE SEGURIDAD | Seguridad privada",
    description: "Precisión, principios y cobertura integral.",
    images: ["/og-cover.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1424",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SecurityService",
    name: "VÉRTICE SEGURIDAD",
    description:
      "Servicios de seguridad privada, guardias, supervisión móvil, rondas preventivas y asesoría en seguridad.",
    areaServed: [
      { "@type": "AdministrativeArea", name: "Región de Coquimbo, Chile" },
      { "@type": "Country", name: "Chile" },
    ],
    parentOrganization: {
      "@type": "Organization",
      name: "Seguridad Profesional del Norte SpA",
    },
    url: siteUrl,
    telephone: "+56 9 1234 5678",
  };

  return (
    <html lang="es-CL">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
