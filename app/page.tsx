"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight, BadgeCheck, Cctv, Fingerprint,
  Headset, MapPin, MonitorCog, RadioTower, ShieldCheck, Siren
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Brand } from "@/components/Brand";

const services = [
  { icon: ShieldCheck, title: "Guardias de Seguridad OS10", text: "Protección, control y vigilancia integral con personal preparado y acreditado para resguardar personas e instalaciones." },
  { icon: Fingerprint, title: "Control de Accesos", text: "Gestión profesional de entradas, visitas y permanencia de personas, con procedimientos claros y ordenados." },
  { icon: RadioTower, title: "Supervisión y Monitoreo 24/7", text: "Vigilancia continua, rondas y respuesta oportuna ante novedades." },
  { icon: Cctv, title: "Cámaras y Tecnología", text: "Apoyo tecnológico para una supervisión más completa y una respuesta oportuna ante cada situación." },
];

const technology = [
  { icon: Cctv, title: "Cámaras de Vigilancia", text: "Cobertura estratégica con evaluación del entorno." },
  { icon: MonitorCog, title: "Centro de Control", text: "Supervisión centralizada y trazabilidad operativa." },
  { icon: RadioTower, title: "Monitoreo 360°", text: "Información de terreno y alertas en tiempo real." },
];

const companies = [
  { name: "Icafal", logo: "/client-logos/icafal.png", width: 827, height: 318, className: "client-logo__image--icafal" },
  { name: "Inmobiliaria Noval", logo: "/client-logos/inmobiliaria-noval.png", width: 300, height: 300, className: "client-logo__image--noval" },
  { name: "Inmobiliaria PY", logo: "/client-logos/inmobiliaria-py.svg", width: 190, height: 64, className: "client-logo__image--py" },
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const revealTimer = window.setTimeout(() => {
      heroRef.current?.classList.add("hero--content-visible");
    }, 3000);

    function updateHeroFade() {
      frame = 0;
      const hero = heroRef.current;
      if (!hero) return;

      const progress = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
      hero.style.setProperty("--hero-fade", progress.toFixed(3));
    }

    function requestHeroFade() {
      if (!frame) frame = window.requestAnimationFrame(updateHeroFade);
    }

    updateHeroFade();
    window.addEventListener("scroll", requestHeroFade, { passive: true });
    window.addEventListener("resize", requestHeroFade);

    return () => {
      window.removeEventListener("scroll", requestHeroFade);
      window.removeEventListener("resize", requestHeroFade);
      if (frame) window.cancelAnimationFrame(frame);
      window.clearTimeout(revealTimer);
    };
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <section className="hero" id="inicio" ref={heroRef}>
          <video
            className="hero__video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Vista aérea de una instalación de seguridad"
          >
            <source src="/hero-background.mp4" type="video/mp4" />
          </video>
          <div className="hero__shade" />
          <div className="hero__scroll-fade" aria-hidden="true" />
          <div className="container hero__content">
            <div className="hero__copy">
              <h1>Vértice 360  Seguridad<br />Privada Integral</h1>
              <p className="hero__lead">Protección, control y visión integral para su empresa y tranquilidad.</p>
              <div className="hero__actions">
                <Link className="button button--gold" href="#contacto">Contratar Servicios</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section" id="servicios">
          <div className="container">
            <h2>Nuestros Servicios</h2>
            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article className="service-card" key={service.title}>
                    <Icon size={34} strokeWidth={1.35} />
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="technology-section" id="tecnologia">
          <div className="container">
            <h2>Tecnología e Innovación en Seguridad</h2>
            <p className="technology-lead">Nuestra propuesta combina tecnología, entrenamiento especializado y respuesta inmediata.</p>
            <div className="technology-grid">
              {technology.map((item) => {
                const Icon = item.icon;
                return <article key={item.title}><Icon size={41} strokeWidth={1.2} /><h3>{item.title}</h3><p>{item.text}</p></article>;
              })}
            </div>
          </div>
        </section>

        <section className="why-section" id="nosotros">
          <div className="container">
            <h2>Por Qué Elegir Vértice 360</h2>
            <div className="why-stats">
              <div><strong>99%</strong><span>Clientes Satisfechos</span></div>
              <div><strong>+500</strong><span>Guardias Acreditados</span></div>
              <div><strong>24/7</strong><span>Soporte Operativo</span></div>
            </div>
            <div className="certifications">
              <div><ShieldCheck size={42} /><span>OS10<br /><small>Carabineros de Chile</small></span></div>
              <div><BadgeCheck size={42} /><span>IEQ<br /><small>Certificación Operativa</small></span></div>
              <div><Siren size={42} /><span>ISO 9001<br /><small>Calidad de Servicio</small></span></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="container">
            <h2>Contacto y Cotización</h2>
            <div className="contact-grid">
              <ContactForm />
              <div className="contact__details">
                <div><MapPin size={24} /><span><small>Ubicación</small><strong>La Serena / Santiago, Chile</strong></span></div>
                <div><Headset size={24} /><span><small>Teléfono / WhatsApp</small><strong>+56 9 9085 9471</strong></span></div>
                <div><ArrowUpRight size={24} /><span><small>Email</small><strong>contacto@vertice360.cl</strong></span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="companies-section" aria-labelledby="companies-title">
          <div className="companies-carousel">
            <div className="companies-carousel__track">
              {[0, 1, 2, 3].map((group) => (
                <div className="companies-carousel__group" key={group} aria-hidden={group > 0}>
                  {companies.map((company) => (
                    <div className="company-logo" key={company.name}>
                      <Image
                        className={company.className}
                        src={company.logo}
                        width={company.width}
                        height={company.height}
                        sizes="190px"
                        alt={group === 0 ? company.name : ""}
                      />
                      <span>{company.name}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__top">
          <div><Brand light /><p>Precisión, principios y cobertura integral para la protección de personas, activos e instalaciones.</p></div>
          <div className="footer__nav"><span>EXPLORA</span><Link href="#nosotros">Nosotros</Link><Link href="#servicios">Servicios</Link><Link href="#tecnologia">Tecnología</Link><Link href="#contacto">Contacto</Link></div>
          <div className="footer__nav"><span>INFORMACIÓN</span><p>VÉRTICE 360 es una marca comercial de Seguridad Profesional del Norte SpA.</p><p>Región de Coquimbo · Chile</p></div>
        </div>
        <div className="container footer__bottom"><span>© {new Date().getFullYear()} VÉRTICE 360 · SEGURIDAD PRIVADA</span><span>PRECISIÓN · PRINCIPIOS · COBERTURA INTEGRAL</span></div>
      </footer>
      <WhatsAppButton />
    </>
  );
}
