"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contacto@verticeseguridad.cl";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const company = String(data.get("company") || "");
    const phone = String(data.get("phone") || "");
    const service = String(data.get("service") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Solicitud de propuesta — ${name}`);
    const body = encodeURIComponent(
      `Nombre: ${name}\nEmpresa/Comunidad: ${company}\nTeléfono: ${phone}\nServicio: ${service}\n\nMensaje:\n${message}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Nombre y apellido<input name="name" placeholder="Tu nombre" required /></label>
        <label>Empresa o comunidad<input name="company" placeholder="Nombre de la organización" /></label>
        <label>Teléfono de contacto<input name="phone" type="tel" placeholder="+56 9 ..." required /></label>
        <label>Servicio de interés
          <select name="service" defaultValue="" required>
            <option value="" disabled>Selecciona un servicio</option>
            <option>Guardias de seguridad para obras de construcción</option>
            <option>Seguridad corporativa e industrial</option>
            <option>Condominios y comunidades</option>
            <option>Supervisión móvil y rondas</option>
            <option>Asesoría y estudios de seguridad</option>
            <option>Otro / No estoy seguro</option>
          </select>
        </label>
      </div>
      <label>Cuéntanos qué necesitas<textarea name="message" rows={4} placeholder="Describe brevemente tu instalación o necesidad de seguridad" /></label>
      <button className="button button--copper" type="submit">Enviar solicitud <ArrowUpRight size={17} /></button>
      {sent && <p className="form-note" role="status"><CheckCircle2 size={16} /> Se abrirá tu aplicación de correo para completar el envío.</p>}
      <p className="form-legal">Al enviar, autorizas el uso de estos datos únicamente para responder tu solicitud comercial.</p>
    </form>
  );
}
