"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft, ArrowUpRight, BadgeCheck, Cctv, ChevronLeft, ChevronRight, Fingerprint,
  Headset, MapPin, MonitorCog, RadioTower, ShieldCheck, Siren
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Brand } from "@/components/Brand";
import { WorkWithUsForm } from "@/components/WorkWithUsForm";

const services = [
  {
    icon: ShieldCheck,
    title: "Guardias de Seguridad OS10",
    text: "Protección, control y vigilancia integral con personal preparado y acreditado.",
    detail: "Personal de seguridad preparado para el resguardo de personas e instalaciones, con presencia preventiva y apoyo en el control diario de cada recinto.",
    image: "/services/guardias.jpg",
  },
  {
    icon: Fingerprint,
    title: "Control de Accesos",
    text: "Gestión profesional de entradas, visitas y permanencia de personas.",
    detail: "Procedimientos ordenados para gestionar ingresos, visitas y circulación de personas, de acuerdo con las necesidades de cada instalación.",
    image: "/services/accesos.jpg",
  },
  {
    icon: RadioTower,
    title: "Supervisión y Monitoreo 24/7",
    text: "Vigilancia continua, rondas y respuesta oportuna ante novedades.",
    detail: "Supervisión continua y rondas preventivas para mantener visibilidad de la operación y responder oportunamente ante novedades.",
    image: "/services/monitoreo.jpg",
  },
  {
    icon: Cctv,
    title: "Cámaras y Tecnología",
    text: "Apoyo tecnológico para una supervisión más completa y oportuna.",
    detail: "Tecnología de vigilancia y monitoreo como apoyo a la operación de seguridad, con cobertura estratégica y evaluación del entorno.",
    image: "/services/camaras.jpg",
  },
];

const technology = [
  { icon: Cctv, title: "Cámaras de Vigilancia", text: "Cobertura estratégica con evaluación del entorno." },
  { icon: MonitorCog, title: "Centro de Control", text: "Supervisión centralizada y trazabilidad operativa." },
  { icon: RadioTower, title: "Monitoreo Integral", text: "Información de terreno y alertas en tiempo real." },
];

const companies = [
  { name: "Icafal", logo: "/client-logos/icafal.png", width: 827, height: 318, className: "client-logo__image--icafal" },
  { name: "Inmobiliaria Noval", logo: "/client-logos/inmobiliaria-noval.png", width: 300, height: 300, className: "client-logo__image--noval" },
  { name: "Inmobiliaria PY", logo: "/client-logos/inmobiliaria-py.svg", width: 190, height: 64, className: "client-logo__image--py" },
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const [activeService, setActiveService] = useState<number | null>(null);
  const serviceBackButtonRef = useRef<HTMLButtonElement>(null);
  const serviceButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const previousActiveService = useRef<number | null>(null);

  useEffect(() => {
    const previousService = previousActiveService.current;
    if (activeService !== null && previousService === null) serviceBackButtonRef.current?.focus();
    if (activeService === null && previousService !== null) serviceButtonRefs.current[previousService]?.focus();
    previousActiveService.current = activeService;
  }, [activeService]);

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
              <h1>Vértice Seguridad<br />Privada Integral</h1>
              <p className="hero__lead">Protección, control, visión integral y tranquilidad para su empresa..</p>
              <div className="hero__actions">
                <Link className="button button--gold" href="#contacto">Contratar Servicios</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section" id="servicios">
          <div className="container">
            <h2 hidden={activeService !== null}>Nuestros Servicios</h2>
            <div className="services-grid" hidden={activeService !== null}>
              {services.map((service, index) => {
                const Icon = service.icon;
                const isActive = activeService === index;
                return (
                  <article className={`service-card${isActive ? " service-card--active" : ""}`} key={service.title}>
                    <button
                      className="service-card__button"
                      type="button"
                      ref={(element) => { serviceButtonRefs.current[index] = element; }}
                      aria-controls="service-detail"
                      aria-expanded={isActive}
                      aria-pressed={isActive}
                      onClick={() => setActiveService(isActive ? null : index)}
                    >
                      <span className="service-card__image" style={{ backgroundImage: `url("${service.image}")` }} aria-hidden="true" />
                      <span className="service-card__content">
                        <Icon size={34} strokeWidth={1.35} aria-hidden="true" />
                        <span className="service-card__title" role="heading" aria-level={3}>{service.title}</span>
                        <span className="service-card__description">{service.text}</span>
                        <span className="service-card__hint">Ver servicio <ArrowUpRight size={15} aria-hidden="true" /></span>
                      </span>
                    </button>
                  </article>
                );
              })}
            </div>
            <div className="service-detail" id="service-detail" hidden={activeService === null} aria-live="polite">
              {activeService !== null && (() => {
                const service = services[activeService];
                return (
                  <div className="service-detail__frame">
                    <button
                      className="service-detail__arrow service-detail__arrow--previous"
                      type="button"
                      aria-label="Servicio anterior"
                      onClick={() => setActiveService((current) => current === null ? null : (current + services.length - 1) % services.length)}
                    >
                      <ChevronLeft size={25} aria-hidden="true" />
                    </button>
                    <div className="service-detail__panel">
                      <div className="service-detail__visual">
                        <Image
                          src={service.image}
                          alt={service.title}
                          width={1200}
                          height={800}
                          sizes="(min-width: 701px) 42vw, 100vw"
                        />
                        <span>VÉRTICE SEGURIDAD · SERVICIOS</span>
                      </div>
                      <div className="service-detail__content">
                        <div className="service-detail__topline">
                          <button
                            className="service-detail__back"
                            type="button"
                            aria-label="Volver a todos los servicios"
                            ref={serviceBackButtonRef}
                            onClick={() => setActiveService(null)}
                          >
                            <ArrowLeft size={19} aria-hidden="true" />
                            <span>Volver a servicios</span>
                          </button>
                          <span>{String(activeService + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
                        </div>
                        <div className="service-detail__icon-nav" role="group" aria-label="Navegar por servicios">
                          {services.map((item, index) => {
                            const ServiceIcon = item.icon;
                            const isSelected = index === activeService;
                            return (
                              <button
                                className={isSelected ? "service-detail__icon-button service-detail__icon-button--active" : "service-detail__icon-button"}
                                key={item.title}
                                type="button"
                                aria-label={`Ver ${item.title}`}
                                aria-pressed={isSelected}
                                title={item.title}
                                onClick={() => setActiveService(index)}
                              >
                                <ServiceIcon size={21} strokeWidth={1.5} aria-hidden="true" />
                              </button>
                            );
                          })}
                        </div>
                        <h3>{service.title}</h3>
                        <p>{service.detail}</p>
                        <div className="service-detail__footer">
                          <Link className="button button--gold button--small" href="#contacto">Cotizar servicio</Link>
                        </div>
                      </div>
                    </div>
                    <button
                      className="service-detail__arrow service-detail__arrow--next"
                      type="button"
                      aria-label="Siguiente servicio"
                      onClick={() => setActiveService((current) => current === null ? null : (current + 1) % services.length)}
                    >
                      <ChevronRight size={25} aria-hidden="true" />
                    </button>
                  </div>
                );
              })()}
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
            <h2>Por Qué Elegir Vértice Seguridad</h2>
            <div className="why-stats">
              <div><strong>99%</strong><span>Clientes Satisfechos</span></div>
              <div><strong>+500</strong><span>Guardias Acreditados</span></div>
              <div><strong>24/7</strong><span>Soporte Operativo</span></div>
            </div>
            <div className="certifications">
              <div><ShieldCheck size={42} /><span>OS10<br /><small>Carabineros de Chile</small></span></div>
              <div><BadgeCheck size={42} /><span>IEQ<br /><small>Certificación Operativa</small></span></div>
              <div><Siren size={42} /><span>ISO 9001<br /><small>Calidad de Servicio</small></span></div>
              <div className="certifications__item--sdp">
                <Image
                  className="certifications__logo"
                  src="/certifications/sdp.png"
                  alt="Subsecretaría de Prevención del Delito - Gobierno de Chile"
                  width={54}
                  height={48}
                />
                <span>SDP<br /><small>Subsecretaría de Prevención del Delito</small></span>
              </div>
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
                <div><Headset size={24} /><span><small>Teléfono / WhatsApp</small><strong>+56 9 2099 0951</strong></span></div>
                <div><ArrowUpRight size={24} /><span><small>Email</small><strong>contacto@verticeseguridad.cl</strong></span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="work-section" id="trabaja-con-nosotros">
          <div className="container">
            <div className="work-section__intro">
              <span>SUMA TU TALENTO</span>
              <h2>Trabaja con nosotros</h2>
              <p>Si quieres formar parte de VÉRTICE SEGURIDAD, envíanos tu correo y adjunta tu currículum o documentos de presentación.</p>
            </div>
            <WorkWithUsForm />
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
          <div className="footer__nav"><span>INFORMACIÓN</span><p>VÉRTICE SEGURIDAD es una marca comercial de Seguridad Profesional del Norte SpA.</p><p>Región de Coquimbo · Chile</p></div>
        </div>
        <div className="container footer__bottom"><span>© {new Date().getFullYear()} VÉRTICE SEGURIDAD · SEGURIDAD PRIVADA</span><span>PRECISIÓN · PRINCIPIOS · COBERTURA INTEGRAL</span></div>
      </footer>
      <WhatsAppButton />
    </>
  );
}
