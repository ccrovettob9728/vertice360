"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Brand } from "./Brand";

const links = [
  ["Inicio", "#inicio"],
  ["Servicios", "#servicios"],
  ["Nosotros", "#nosotros"],
  ["Tecnología", "#tecnologia"],
  ["Contacto", "#contacto"],
  ["Trabaja con nosotros", "#trabaja-con-nosotros"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function updateHeader() {
      setScrolled(window.scrollY > 24);
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : "site-header--transparent"}`}>
      <nav className="nav container" aria-label="Navegación principal">
        <Brand />
        <button
          className="nav__toggle"
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`nav__links ${open ? "nav__links--open" : ""}`}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link className="button button--small button--outline" href="#contacto" onClick={() => setOpen(false)}>
            Solicitar propuesta <ArrowUpRight size={15} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
