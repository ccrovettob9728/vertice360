import Link from "next/link";

type BrandProps = { light?: boolean; compact?: boolean };

export function Brand({ light = false, compact = false }: BrandProps) {
  return (
    <Link href="#inicio" className={`brand ${light ? "brand--light" : ""}`} aria-label="Vértice Seguridad, inicio">
      <span className="brand__symbol" aria-hidden="true">
        <svg viewBox="0 0 64 64" role="img">
          <circle cx="32" cy="32" r="28" />
          <circle cx="32" cy="32" r="23" />
          <path d="M17 19 L32 47 L47 19" />
          <path d="M23 19 L32 36 L41 19" className="brand__inner" />
        </svg>
      </span>
      {!compact && (
        <span className="brand__wordmark">
          <strong>VÉRTICE SEGURIDAD</strong>
          <small>SEGURIDAD PRIVADA</small>
        </span>
      )}
    </Link>
  );
}
